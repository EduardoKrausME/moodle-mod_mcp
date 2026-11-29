// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Small, dependency-free SDK running inside sandbox="allow-scripts".
 * The trusted parent owns AJAX, session, sesskey and authorization checks.
 *
 * @copyright 2026 Eduardo Kraus {@link https://eduardokraus.com}
 * @license   http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
(function(window) {
    "use strict";

    if (Object.prototype.hasOwnProperty.call(window, "MoodleMCP")) {
        return;
    }

    const pending = new Map();
    let sequence = 0;
    let requestResize = null;
    const inheritedThemeProperties = new Set();
    let originalThemeMode;
    
    /**
     * Set the trusted parent's CSS custom properties on a dedicated stylesheet, not on
     * the authored document. setProperty() avoids interpreting values as CSS markup.
     * The parent is checked by WindowProxy because sandboxed iframes have opaque origins.
     */
    const applyTheme = function(msg) {
        const doc = window.document;
        if (!doc || !doc.documentElement || typeof doc.getElementById !== "function") {
            return;
        }
        const tag = doc.getElementById("mod-mcp-theme-vars");
        const rule = tag && tag.sheet && tag.sheet.cssRules && tag.sheet.cssRules[0];
        if (!rule || !rule.style || !msg.variables ||
                typeof msg.variables !== "object" || Array.isArray(msg.variables)) {
            return;
        }
        const style = rule.style;
        for (const name of inheritedThemeProperties) {
            style.removeProperty(name);
        }
        inheritedThemeProperties.clear();

        let count = 0;
        for (const [name, value] of Object.entries(msg.variables)) {
            if (count >= 256) {
                break;
            }
            if (!/^--[a-zA-Z][a-zA-Z0-9_-]{0,127}$/.test(name) ||
                    typeof value !== "string" || !value.trim() || value.length > 4096) {
                continue;
            }
            style.setProperty(name, value);
            inheritedThemeProperties.add(name);
            count++;
        }

        const root = doc.documentElement;
        if (typeof root.getAttribute !== "function" || typeof root.setAttribute !== "function") {
            return;
        }
        if (originalThemeMode === undefined) {
            originalThemeMode = root.getAttribute("data-bs-theme");
        }
        if (msg.mode === "light" || msg.mode === "dark") {
            root.setAttribute("data-bs-theme", msg.mode);
        } else if (originalThemeMode === null) {
            root.removeAttribute("data-bs-theme");
        } else {
            root.setAttribute("data-bs-theme", originalThemeMode);
        }
    };

    window.addEventListener("message", function(event) {
        if (event.source !== window.parent) {
            return;
        }
        const msg = event.data;
        if (!msg || msg.channel !== "mod_mcp") {
            return;
        }
        if (msg.type === "theme") {
            applyTheme(msg);
            return;
        }
        if (msg.type === "measure") {
            if (requestResize) {
                // A lost initial resize must be recoverable even if the measured height is unchanged.
                requestResize(true);
            }
            return;
        }
        if (msg.type !== "response" || typeof msg.id !== "string") {
            return;
        }
        const request = pending.get(msg.id);
        if (!request) {
            return;
        }
        pending.delete(msg.id);
        clearTimeout(request.timer);
        if (msg.ok) {
            request.resolve(msg.result);
        } else {
            request.reject(new Error(String(msg.error || "requestfailed")));
        }
    });

    /**
     * Dispatch a single operation. This identifier is for matching only;
     * it is not a token and is never used as proof of authorization.
     *
     * @param {string} action Allowlisted Moodle action.
     * @param {Object} payload Optional argument object.
     * @returns {Promise<Object>} Validated server result.
     */
    const request = function(action, payload = {}) {
        return new Promise(function(resolve, reject) {
            if (window.parent === window) {
                reject(new Error("MoodleMCP requires an embedded Moodle activity"));
                return;
            }
            const id = "mcp-" + (++sequence).toString(36) + "-" +
                Math.random().toString(36).slice(2, 12);
            const timer = setTimeout(function() {
                pending.delete(id);
                reject(new Error("MoodleMCP request timed out"));
            }, 20000);
            pending.set(id, {resolve: resolve, reject: reject, timer: timer});
            window.parent.postMessage({
                channel: "mod_mcp", type: "request", id: id,
                action: action, payload: payload
            }, "*");
        });
    };

    const api = {
        activity: Object.freeze({getContext: () => request("activity.getContext")}),
        course: Object.freeze({
            getActivities: () => request("course.getActivities"),
            getNavigation: () => request("course.getNavigation")
        }),
        completion: Object.freeze({
            get: () => request("completion.get"),
            complete: () => request("completion.complete")
        }),
        progress: Object.freeze({
            load: () => request("progress.load"),
            save: (state) => request("progress.save", state),
            getStatus: () => request("progress.getStatus"),
            saveStatus: (status) => request("progress.saveStatus", status)
        }),
        attempt: Object.freeze({
            get: () => request("attempt.get"),
            start: () => request("attempt.start"),
            finish: () => request("attempt.finish")
        }),
        questions: Object.freeze({
            get: () => request("questions.get"),
            submit: (responses, finish = false) =>
                request("questions.submit", {responses: responses, finish: finish})
        }),
        tracking: Object.freeze({
            record: (event) => request("tracking.record", event),
            summary: () => request("tracking.summary")
        })
    };
    Object.defineProperty(window, "MoodleMCP", {
        value: Object.freeze(api), writable: false, configurable: false
    });

    /**
     * Report the document's actual height without exposing its DOM to Moodle.
     * The parent can only communicate with this sandbox through postMessage.
     */
    const initAutoResize = function() {
        const doc = window.document;
        if (!doc || window.parent === window) {
            return;
        }

        let queued = false;
        let lastheight = 0;
        const measure = function() {
            queued = false;
            const root = doc.documentElement;
            const body = doc.body;
            if (!root) {
                return;
            }
            // html.scrollHeight cannot be used as a minimum: it includes the iframe viewport
            // itself, so a previously tall iframe would otherwise never become shorter.
            // Only count html.scrollHeight when it exceeds the current viewport.
            const viewportHeight = window.innerHeight || root.clientHeight || 0;
            const htmlOverflowHeight = root.scrollHeight > viewportHeight ?
                root.scrollHeight : 0;
            const height = Math.ceil(Math.max(
                root.offsetHeight, body ? body.scrollHeight : 0,
                body ? body.offsetHeight : 0, htmlOverflowHeight
            ));
            if (!Number.isFinite(height) || height <= 0) {
                return;
            }
            if (height === lastheight) {
                return;
            }
            lastheight = height;
            window.parent.postMessage({channel: "mod_mcp", type: "resize", height: height}, "*");
        };
        const schedule = function(force = false) {
            if (force) {
                // A parent handshake must receive a fresh height even if we sent it earlier.
                lastheight = 0;
            }
            if (queued) {
                return;
            }
            queued = true;
            if (typeof window.requestAnimationFrame === "function") {
                window.requestAnimationFrame(measure);
            } else {
                window.setTimeout(measure, 0);
            }
        };
        requestResize = schedule;

        const observe = function() {
            if (typeof window.ResizeObserver === "function") {
                const observer = new window.ResizeObserver(function() {
                    schedule();
                });
                observer.observe(doc.documentElement);
                if (doc.body) {
                    observer.observe(doc.body);
                }
            }
            if (typeof window.MutationObserver === "function") {
                const observer = new window.MutationObserver(function() {
                    schedule();
                });
                observer.observe(doc.documentElement, {
                    attributes: true, childList: true, characterData: true, subtree: true
                });
            }
            schedule();
        };
        if (doc.readyState === "loading") {
            doc.addEventListener("DOMContentLoaded", observe, {once: true});
        } else {
            observe();
        }
        doc.addEventListener("load", function() {
            schedule();
        }, true);
        window.addEventListener("load", function() {
            schedule();
        });
        window.addEventListener("resize", function() {
            schedule();
        });
        if (doc.fonts && doc.fonts.ready) {
            doc.fonts.ready.then(function() {
                schedule();
            });
        }
    };

    initAutoResize();
    if (window.parent !== window && window.document) {
        window.parent.postMessage({channel: "mod_mcp", type: "ready"}, "*");
    }
})(window);
