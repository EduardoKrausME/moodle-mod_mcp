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
 * Tests for gallery rotation, viewport scaling and remote preview isolation.
 *
 * @copyright 2026 Eduardo Kraus {@link https://eduardokraus.com}
 * @license   http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const test = require("node:test");

const template = fs.readFileSync(path.join(__dirname, "../../templates/prompt_selector.mustache"), "utf8");
const script = template.match(/\{\{#js\}\}([\s\S]*?)\{\{\/js\}\}/)[1].replace(/\{\{cmid\}\}/g, "27");
const base = "https://eduardokrausme.github.io/moodle-mod_mcp/pt_br/";

function fixture(options = {}) {
    const calls = [];
    const timers = new Map();
    const events = (attributes = {}) => ({
        attributes,
        handlers: {},
        hidden: false,
        style: {},
        classes: new Set(),
        setAttribute(name, value) { this.attributes[name] = value; },
        getAttribute(name) { return this.attributes[name]; },
        addEventListener(name, callback) { this.handlers[name] = callback; },
        removeEventListener(name) { delete this.handlers[name]; },
        classList: {toggle() {}, add(name) { this.owner.classes.add(name); }},
        focus() {}
    });
    const makePanel = (category, type) => {
        const stage = Object.assign(events(), {
            clientWidth: 512,
            children: [],
            appendChild(frame) {
                this.children.push(frame);
                frame.remove = () => { this.children = this.children.filter((child) => child !== frame); };
            }
        });
        const link = events();
        link.hidden = true;
        const controls = events();
        controls.hidden = true;
        const pause = events({"data-pause": "Pause", "data-play": "Resume"});
        const prev = events();
        const next = events();
        const title = events();
        const banner = events({"data-prompt-gallery": base + "?category=" + category});
        banner.querySelector = (selector) => ({
            "[data-gallery-stage]": stage,
            "[data-gallery-link]": link,
            "[data-gallery-title]": title,
            "[data-gallery-controls]": controls,
            "[data-gallery-prev]": prev,
            "[data-gallery-next]": next,
            "[data-gallery-pause]": pause
        })[selector];
        const panel = events({"data-prompt-panel": type});
        panel.querySelector = (selector) => selector === "[data-prompt-gallery]" ? banner : null;
        return {panel, banner, stage, link, controls, pause, prev, next, title};
    };
    const page = makePanel("page", "page");
    const quiz = makePanel("quiz", "interactive");
    const choices = [events({"data-prompt-choice": "page"}), events({"data-prompt-choice": "interactive"})];
    const root = {
        isConnected: true,
        querySelectorAll(selector) {
            return ({
                "[data-prompt-choice]": choices,
                "[data-prompt-panel]": [page.panel, quiz.panel]
            })[selector] || [];
        }
    };
    const document = Object.assign(events(), {
        hidden: false,
        getElementById() { return root; },
        createElement(tag) {
            assert.equal(tag, "iframe");
            const frame = events();
            frame.classList.owner = frame;
            return frame;
        }
    });
    const fetch = async(url, config) => {
        calls.push({url, config});
        if (config.method === "HEAD") {
            return {ok: !options.headFailure};
        }
        const category = url.includes("/quiz/") ? "quiz" : "page";
        return {
            ok: !options.manifestFailure,
            json: async() => ({
                examples: options.unsafe ? [
                    {title: "Bad", path: "https://example.org/remote.html"},
                    {title: "Traversal", path: category + "/../bad.html"},
                    {title: "Other category", path: "timeline/bad.html"}
                ] : [
                    {title: "Sample", path: category + "/example.html"},
                    ...(options.multiple ? [{title: "Another", path: category + "/another.html"}] : [])
                ]
            })
        };
    };
    let counter = 0;
    const window = Object.assign(events(), {
        fetch,
        AbortController,
        matchMedia() { return {matches: Boolean(options.reducedMotion)}; },
        setTimeout(callback, delay) {
            timers.set(++counter, {callback, delay});
            return counter;
        },
        clearTimeout(id) { timers.delete(id); }
    });
    const runTimer = async(delay) => {
        const entry = [...timers].find(([, timer]) => timer.delay === delay);
        assert.ok(entry, "timer " + delay + " must be scheduled");
        timers.delete(entry[0]);
        entry[1].callback();
        await new Promise((resolve) => setImmediate(resolve));
    };
    const hasTimer = (delay) => [...timers.values()].some((timer) => timer.delay === delay);
    vm.runInNewContext(script, {require: (dependencies, callback) => callback(), document, window, fetch, URL, AbortController});
    return {calls, timers, page, quiz, choices, runTimer, hasTimer, window, document};
}

test("the local illustration is the opening and recurring slide, and the iframe is scaled and sandboxed", async() => {
    const f = fixture();
    assert.equal(f.page.stage.children.length, 0);
    assert.equal(f.calls.length, 0);
    await f.runTimer(450);
    assert.equal(f.calls.length, 1);
    assert.equal(f.page.stage.children.length, 0);
    assert.equal(f.page.controls.hidden, false);
    assert.equal(f.page.link.hidden, true);
    assert.equal(f.calls[0].url, base + "page/examples.json");
    assert.equal(f.calls[0].config.credentials, "omit");
    assert.equal(f.calls[0].config.referrerPolicy, "no-referrer");
    assert.equal(f.calls[0].config.redirect, "error");
    await f.runTimer(5000);
    assert.equal(f.calls[1].config.method, "HEAD");
    const frame = f.page.stage.children[0];
    assert.equal(frame.src, base + "page/example.html");
    assert.equal(frame.attributes.sandbox, "allow-scripts");
    assert.equal(frame.attributes.referrerpolicy, "no-referrer");
    assert.equal(frame.attributes.tabindex, "-1");
    assert.equal(frame.style.transform, "scale(0.5)");
    assert.equal(frame.classes.has("is-loaded"), false);
    assert.equal(f.page.link.hidden, true);
    frame.handlers.load();
    assert.equal(frame.classes.has("is-loaded"), true);
    assert.equal(f.page.link.hidden, false);
    assert.equal(new URL(f.page.link.href).searchParams.get("preview"), "page/example.html");
    f.page.stage.clientWidth = 256;
    f.window.handlers.resize();
    assert.equal(frame.style.transform, "scale(0.25)");
    await f.runTimer(5000);
    assert.equal(f.page.stage.children.length, 0);
    assert.equal(f.page.link.hidden, true);
    assert.ok(f.hasTimer(5000));
});

test("switching tabs unloads the old frame and starts again with the illustration and correct category", async() => {
    const f = fixture();
    await f.runTimer(450);
    await f.runTimer(5000);
    const previous = f.page.stage.children[0];
    f.choices[1].handlers.click();
    assert.equal(f.page.stage.children.length, 0);
    assert.equal(f.page.controls.hidden, true);
    assert.equal(f.page.panel.hidden, true);
    previous.handlers.load();
    assert.equal(f.page.link.hidden, true);
    await f.runTimer(450);
    assert.equal(f.calls.at(-1).url, base + "quiz/examples.json");
    assert.equal(f.quiz.stage.children.length, 0);
    await f.runTimer(5000);
    assert.equal(f.quiz.stage.children[0].src, base + "quiz/example.html");
});

test("invalid manifest paths, network errors and timed-out frames leave the illustration available", async() => {
    for (const config of [{unsafe: true}, {manifestFailure: true}, {headFailure: true}]) {
        const f = fixture(config);
        await f.runTimer(450);
        if (config.headFailure) {
            await f.runTimer(5000);
            assert.equal(f.page.pause.textContent, "▶");
        }
        assert.equal(f.page.stage.children.length, 0);
        assert.equal(f.page.link.hidden, true);
        assert.equal(f.hasTimer(5000), false);
    }
    const f = fixture();
    await f.runTimer(450);
    await f.runTimer(5000);
    const late = f.page.stage.children[0];
    await f.runTimer(10000);
    late.handlers.load();
    assert.equal(f.page.stage.children.length, 0);
    assert.equal(f.page.link.hidden, true);
    assert.equal(f.hasTimer(5000), false);
});

test("hover, keyboard focus, page visibility and reduced motion prevent automatic rotation", async() => {
    const f = fixture();
    f.page.banner.onmouseenter();
    await f.runTimer(450);
    assert.equal(f.hasTimer(5000), false);
    f.page.banner.onmouseleave();
    assert.ok(f.hasTimer(5000));
    f.page.banner.onfocusin();
    assert.equal(f.hasTimer(5000), false);
    f.page.banner.contains = () => false;
    f.page.banner.onfocusout({relatedTarget: null});
    assert.ok(f.hasTimer(5000));
    f.document.hidden = true;
    f.document.handlers.visibilitychange();
    assert.equal(f.hasTimer(5000), false);
    f.document.hidden = false;
    f.document.handlers.visibilitychange();
    assert.ok(f.hasTimer(5000));
    f.page.pause.onclick();
    assert.equal(f.hasTimer(5000), false);

    const reduced = fixture({reducedMotion: true});
    await reduced.runTimer(450);
    assert.equal(reduced.hasTimer(5000), false);
    reduced.page.next.onclick();
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(reduced.page.stage.children.length, 1);
    reduced.page.stage.children[0].handlers.load();
    assert.equal(reduced.hasTimer(5000), false);
});


test("the next example replaces the previous one only when its iframe has loaded", async() => {
    const f = fixture({multiple: true});
    await f.runTimer(450);
    await f.runTimer(5000);
    const first = f.page.stage.children[0];
    first.handlers.load();
    await f.runTimer(5000);
    assert.equal(f.page.stage.children.length, 2);
    const second = f.page.stage.children[1];
    assert.notEqual(first.src, second.src);
    assert.equal(first.classes.has("is-loaded"), true);
    assert.equal(second.classes.has("is-loaded"), false);
    second.handlers.load();
    assert.deepEqual(f.page.stage.children, [second]);
    await f.runTimer(5000);
    assert.equal(f.page.stage.children.length, 0);
});
