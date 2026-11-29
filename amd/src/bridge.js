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
 * Trusted host of the sandbox-to-Moodle bridge. No credentials enter the iframe.
 *
 * @module mod_mcp/bridge
 * @copyright 2026 Eduardo Kraus {@link https://eduardokraus.com}
 * @license   http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
define(["core/ajax"], function(Ajax) {
    "use strict";

    const allowed = new Set([
        "activity.getContext", "course.getActivities", "course.getNavigation",
        "completion.get", "completion.complete", "progress.load", "progress.save",
        "progress.getStatus", "progress.saveStatus",
        "tracking.record", "tracking.summary", "attempt.get", "attempt.start",
        "attempt.finish", "questions.get", "questions.submit"
    ]);

    /**
     * Initialise only for the iframe rendered by this activity.
     *
     * @param {Object} config The trusted PHP-side page configuration.
     */
    const init = (config) => {
        const frame = document.querySelector(".mod-mcp-document[data-cmid=\"" +
            String(config.cmid) + "\"]");
        if (!frame) {
            return;
        }
        console.log("[mod_mcp/bridge] Inicializando para cmid:", config.cmid);

        /**
         * The iframe has an opaque origin and cannot inherit CSS variables. Copy the
         * computed custom properties of the iframe element, which already includes
         * the actual theme cascade (including variables on enclosing containers).
         */
        const sendTheme = () => {
            if (!frame.isConnected || !frame.contentWindow ||
                    typeof window.getComputedStyle !== "function") {
                return;
            }
            const computed = window.getComputedStyle(frame);
            if (!computed) {
                return;
            }
            const variables = {};
            let count = 0;
            let total = 0;
            const addVariable = (name) => {
                if (count >= 256 || typeof name !== "string" ||
                        !/^--[a-zA-Z][a-zA-Z0-9_-]{0,127}$/.test(name) ||
                        Object.prototype.hasOwnProperty.call(variables, name)) {
                    return;
                }
                const value = computed.getPropertyValue(name).trim();
                if (!value || value.length > 4096 || total + name.length + value.length > 65536) {
                    return;
                }
                variables[name] = value;
                total += name.length + value.length;
                count++;
            };

            // These brand tokens must not be dropped when a theme exposes more
            // than 256 custom properties (for example, Moodle Design System tokens).
            // Read them directly rather than relying on CSSStyleDeclaration enumeration.
            ["--bs-primary", "--bs-accent", "--bs-primary-rgb", "--bs-accent-rgb"]
                .forEach(addVariable);
            for (let i = 0; i < computed.length && count < 256; i++) {
                addVariable(computed.item(i));
            }

            // Support explicit Boost-compatible dark/light selections on the parent page.
            let mode = null;
            let ancestor = frame;
            while (ancestor) {
                if (typeof ancestor.getAttribute === "function") {
                    const attribute = ancestor.getAttribute("data-bs-theme");
                    if (attribute === "light" || attribute === "dark") {
                        mode = attribute;
                        break;
                    }
                }
                ancestor = ancestor.parentElement;
            }
            frame.contentWindow.postMessage({
                channel: "mod_mcp", type: "theme", variables: variables, mode: mode
            }, "*");
        };

        // Observe only the iframe and its ancestors; changes inside the host page
        // that cannot influence its inherited variables must not trigger resync.
        if (typeof window.MutationObserver === "function") {
            const observer = new window.MutationObserver(sendTheme);
            let ancestor = frame;
            while (ancestor) {
                observer.observe(ancestor, {
                    attributes: true,
                    attributeFilter: ["class", "style", "data-bs-theme", "data-theme"]
                });
                ancestor = ancestor.parentElement;
            }
        }
        if (typeof window.matchMedia === "function") {
            const preference = window.matchMedia("(prefers-color-scheme: dark)");
            if (typeof preference.addEventListener === "function") {
                preference.addEventListener("change", sendTheme);
            } else if (typeof preference.addListener === "function") {
                preference.addListener(sendTheme);
            }
        }
        window.addEventListener("load", sendTheme);

        // Request a fresh measurement after the isolated content document finishes loading.
        // A direct contentDocument read would violate the allow-scripts sandbox.
        const requestMeasurement = () => {
            if (frame.isConnected && frame.contentWindow) {
                console.log("[mod_mcp/bridge] Solicitando medição de altura ao iframe.");
                frame.contentWindow.postMessage({channel: "mod_mcp", type: "measure"}, "*");
            }
        };
        // Register the listener before requesting measurements to avoid startup races.
        window.addEventListener("message", (event) => {
            // The sandboxed document has an opaque origin. Verify the WindowProxy,
            // not event.origin, which is "null" for this iframe.
            if (event.source !== frame.contentWindow) {
                return;
            }
            const msg = event.data;

            if (!msg || msg.channel !== "mod_mcp") {
                return;
            }
            if (msg.type === "ready") {
                console.log("[mod_mcp/bridge] SDK sinalizou ready; solicitando altura.");
                requestMeasurement();
                sendTheme();
                return;
            }
            if (msg.type === "resize") {
                // An authored script can also post messages, so bound the layout impact.
                if (typeof msg.height !== "number" || !Number.isFinite(msg.height) ||
                        msg.height <= 0 || msg.height > 100000) {
                    return;
                }
                const height = Math.ceil(msg.height) + "px";
                console.log("[mod_mcp/bridge] Altura recebida do iframe:", height);
                if (frame.style.height !== height) {
                    frame.style.height = height;
                    console.log("[mod_mcp/bridge] Altura aplicada ao iframe:", height);
                }
                return;
            }
            if (msg.type !== "request" ||
                    typeof msg.id !== "string" || !/^mcp-[a-zA-Z0-9-]{1,48}$/.test(msg.id) ||
                    !allowed.has(msg.action) || !msg.payload ||
                    typeof msg.payload !== "object" || Array.isArray(msg.payload)) {
                return;
            }
            let payload;
            try {
                payload = JSON.stringify(msg.payload);
                if (payload.length > 262144) {
                    return;
                }
            } catch (e) {
                return;
            }
            // postMessage's targetOrigin is * only because the child is opaque;
            // source is strictly bound to this one iframe at both ends.
            const send = (message) => {
                if (frame.isConnected && event.source === frame.contentWindow) {
                    frame.contentWindow.postMessage(Object.assign({
                        channel: "mod_mcp", type: "response", id: msg.id
                    }, message), "*");
                }
            };
            Ajax.call([{
                methodname: "mod_mcp_dispatch",
                args: {
                    cmid: Number(config.cmid),
                    action: msg.action,
                    payload: payload,
                    preview: Boolean(config.preview)
                }
            }])[0].then((result) => {
                send({ok: true, result: JSON.parse(result.json)});
                return result;
            }).catch((error) => {
                send({
                    ok: false,
                    error: error.errorcode || "requestfailed"
                });
            });
        });
        frame.addEventListener("load", () => {
            console.log("[mod_mcp/bridge] Evento iframe.load; solicitando altura.");
            requestMeasurement();
            sendTheme();
        });
        // The sandbox must not execute authored scripts before the parent registers
        // its message handler. A fast iframe can otherwise lose progress.load().
        if (frame.dataset && frame.dataset.src) {
            frame.src = frame.dataset.src;
            delete frame.dataset.src;
        }
        requestMeasurement();
        sendTheme();
    };

    return {init: init};
});
