<?php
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
 * Tests for the construction screen connection indicators.
 *
 * @package   mod_mcp
 * @copyright 2026 Eduardo Kraus {@link https://eduardokraus.com}
 * @license   http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

namespace mod_mcp;

use advanced_testcase;
use context_module;
use mod_mcp\content\service;
use mod_mcp\output\activity;
use moodle_url;

/**
 * Only the current user's active OAuth connections count for the activity guide.
 *
 * @covers \mod_mcp\output\activity
 */
final class output_activity_test extends advanced_testcase {
    /**
     * The activity manager link explains the direct ChatGPT copy-and-paste workflow.
     */
    public function test_manager_link_explains_manual_chatgpt_workflow(): void {
        global $OUTPUT;
        $this->resetAfterTest();
        $user = $this->getDataGenerator()->create_user();
        $this->setUser($user);
        $course = $this->getDataGenerator()->create_course();
        $module = $this->getDataGenerator()->create_module("mcp", ["course" => $course->id]);
        $cm = get_coursemodule_from_instance("mcp", $module->id);
        $data = activity::page($module, $cm, true, false);
        $html = $OUTPUT->render_from_template("mod_mcp/activity", $data);

        $this->assertStringContainsString(get_string("manageactivitybutton", "mcp"), $html);
        $this->assertStringContainsString(get_string("manageactivityhelp", "mcp"), $html);
        $this->assertStringContainsString("/mod/mcp/manage.php", $html);
    }

    /**
     * SDK loads by URL before authored JavaScript without inlining its source.
     */
    public function test_sdk_is_loaded_by_url_before_authored_scripts(): void {
        $html = '<!doctype html><html><head><script>window.authored = true;</script></head><body>Hi</body></html>';
        $result = activity::inject_sdk($html);

        $sdkurl = (new moodle_url("/mod/mcp/sdk.js"))->out(false);
        $script = '<script src="' . s($sdkurl) . '"></script>';
        $sdkposition = strpos($result, $script);
        $authoredposition = strpos($result, "window.authored = true;");
        $this->assertNotFalse($sdkposition);
        $this->assertNotFalse($authoredposition);
        $this->assertLessThan($authoredposition, $sdkposition);
        $this->assertSame(0, strpos($result, "<!doctype html>"));
        $this->assertSame(1, substr_count($result, $script));
        $this->assertSame(1, substr_count($result, '<style id="mod-mcp-theme-vars">:root{}</style>'));
        $this->assertLessThan($sdkposition, strpos($result, 'id="mod-mcp-theme-vars"'));
        $this->assertStringNotContainsString('Object.defineProperty(window, "MoodleMCP"', $result);
        $this->assertStringContainsString('<script>window.authored = true;</script>', $result);
    }

    /**
     * Missing-head documents keep their doctype and load the SDK before the body.
     */
    public function test_sdk_url_injection_without_head_preserves_doctype(): void {
        $html = '<!doctype html><html lang="pt-BR"><body><p>Test</p></body></html>';
        $result = activity::inject_sdk($html);
        $this->assertSame(0, strpos($result, "<!doctype html>"));
        $this->assertLessThan(strpos($result, "<body>"), strpos($result, "<script src="));
        $this->assertSame(1, substr_count($result, (new moodle_url("/mod/mcp/sdk.js"))->out(false)));
    }

    /**
     * The iframe URL points to the immutable revision without embedding its HTML in the page.
     */
    public function test_page_provides_revision_pluginfile_url(): void {
        global $DB;
        $this->resetAfterTest();
        set_config("materialtheme_default", json_encode([
            "name" => "Test theme",
            "style" => "Use spacious cards and readable typography.",
        ]), "mod_mcp");
        $course = $this->getDataGenerator()->create_course();
        $module = $this->getDataGenerator()->create_module("mcp", ["course" => $course->id]);
        $cm = get_coursemodule_from_instance("mcp", $module->id);
        $html = "<!doctype html><html><body>Isolated content</body></html>";
        $revisionid = service::save((int)$module->id, $html, 2);
        $module = $DB->get_record("mcp", ["id" => $module->id], "*", MUST_EXIST);

        $preview = activity::page($module, $cm, true, true);
        $expectedurl = moodle_url::make_pluginfile_url(
            context_module::instance((int)$cm->id)->id, "mod_mcp", "content",
            $revisionid, "/", "index.html"
        )->out(false);
        $this->assertTrue($preview["hascontent"]);
        $this->assertSame($expectedurl, $preview["url_content"]);
        $this->assertArrayNotHasKey("content", $preview);
        $this->assertSame($html, service::get((int)$module->id, $revisionid)->content);

        $DB->set_field("mcp", "publishedrevision", $revisionid, ["id" => $module->id]);
        $module->publishedrevision = $revisionid;
        $published = activity::page($module, $cm, false, false);
        $this->assertTrue($published["hascontent"]);
        $this->assertSame($expectedurl, $published["url_content"]);
    }

    /**
     * The empty activity has no connection for the current user.
     */
    public function test_empty_activity_without_connection(): void {
        $this->resetAfterTest();
        $user = $this->getDataGenerator()->create_user();
        $this->setUser($user);
        $course = $this->getDataGenerator()->create_course();
        $module = $this->getDataGenerator()->create_module("mcp", ["course" => $course->id]);
        $cm = get_coursemodule_from_instance("mcp", $module->id);

        $data = activity::page($module, $cm, true, false);
        $this->assertFalse($data["hascontent"]);
        $this->assertFalse($data["hasconnection"]);
        $this->assertSame((int)$cm->id, $data["cmid"]);
        $this->assertSame(activity::prompt($module, $cm), $data["prompt"]);
        $this->assertSame(activity::prompt($module, $cm, "page"), $data["promptpage"]);
        $this->assertNotSame($data["prompt"], $data["promptpage"]);
        $blum = get_string("promptblum", "mcp");
        foreach ($data["promptoptions"] as $option) {
            $this->assertSame(1, substr_count($option["prompt"], $blum));
            $this->assertStringNotContainsString('{$a->blum}', $option["prompt"]);
        }
        $instructions = get_string("promptinstructions", "mcp");
        $copyinstructions = get_string("promptcopyinterface", "mcp");
        foreach (["prompt", "promptpage"] as $key) {
            $this->assertSame(1, substr_count($data[$key], $copyinstructions));
        }
        $gallerycategories = [
            "page" => "page",
            "interactive" => "quiz",
            "survey" => "survey",
            "timeline" => "timeline",
            "case" => "case",
            "simulation" => "simulation",
            "custom" => "custom",
        ];
        $this->assertCount(count($gallerycategories), $data["promptoptions"]);
        foreach ($data["promptoptions"] as $option) {
            $this->assertSame(1, substr_count($option["prompt"], $copyinstructions));
            $expectedgalleryurl = (new moodle_url(
                "https://eduardokrausme.github.io/moodle-mod_mcp/" .
                    (strpos(current_language(), "pt") === 0 ? "pt_br/" : "en/"),
                ["category" => $gallerycategories[$option["type"]]]
            ))->out(false);
            $this->assertSame($expectedgalleryurl, $option["galleryurl"]);
        }
        foreach ([
            "Documento HTML (incluindo CSS e JavaScript)",
            "Tipo da atividade (opcional)",
            "Informações em JSON (opcional)",
        ] as $field) {
            $this->assertStringContainsString($field, $copyinstructions);
        }
        $mcpauthoring = \mod_mcp\mcp\authoring_guidance::course_context((int)$course->id);
        $this->assertStringNotContainsString($copyinstructions, $mcpauthoring["instructions"]);
        $this->assertStringContainsString("<footer>", $instructions);
        $this->assertSame(1, preg_match("/(NENHUM RODAPÉ|ANY FOOTER)/", $instructions));
        $this->assertSame(1, preg_match("/(NÃO devem ser transformadas|DO NOT turn them)/", $instructions));
        foreach (["prompt", "promptpage"] as $key) {
            $this->assertSame(0, strpos($data[$key], $instructions));
            $this->assertSame(1, substr_count($data[$key], $instructions));
            $this->assertStringContainsString("PDF", $data[$key]);
        }
        foreach (["prompt", "promptpage"] as $key) {
            $this->assertSame(1, preg_match("/(Approve|Aprovar)/", $data[$key]));
            $this->assertSame(1, preg_match("/(Reject|Rejeitar)/", $data[$key]));
        }
        // A page prompt must request both structured options and a freely typed description.
        $this->assertSame(1, preg_match("/(opções selecionáveis|selectable choices)/i", $data["promptpage"]));
        $this->assertSame(1, preg_match("/(texto livre|free-text)/i", $data["promptpage"]));
        $this->assertSame(1, preg_match("/(opções numeradas|numbered options)/i", $data["promptpage"]));
        $this->assertSame(1, preg_match("/(Aguarde as respostas|Wait for the teacher)/i", $data["promptpage"]));
        $this->assertStringContainsString("prefers-color-scheme", $data["prompt"]);
        $this->assertStringContainsString("prefers-color-scheme", $data["promptpage"]);
        $this->assertStringContainsString((string)$cm->id, $data["prompt"]);
        $this->assertStringContainsString((string)$cm->id, $data["promptpage"]);
        $this->assertArrayNotHasKey("haslocalmcp", $data);
        $this->assertSame(
            (new moodle_url("/local/mcp/new_connection.php"))->out(false),
            $data["connectionurl"]
        );
        $this->assertFalse(activity::has_active_connection(0));
    }

    /**
     * Colour variables follow the active theme, while dark mode is always required.
     */
    public function test_css_guidance_uses_theme_variables_and_dark_mode(): void {
        foreach (["degrade", "eadflix", "eadtraining", "boost_magnific",
                  "theme_degrade", "theme_eadflix", "theme_eadtraining", "theme_boost_magnific"] as $theme) {
            $guidance = activity::css_instructions($theme);
            $this->assertStringContainsString(
                preg_replace("/^theme_/", "", $theme), $guidance);
            $this->assertStringContainsString("--bs-primary", $guidance);
            $this->assertStringContainsString("--bs-secondary", $guidance);
            $this->assertStringNotContainsString("--bs-accent", $guidance);
            $this->assertStringContainsString("prefers-color-scheme", $guidance);
        }

        foreach (["learnlingo", "theme_learnlingo", "custom_learnlingo_dark"] as $theme) {
            $guidance = activity::css_instructions($theme);
            $this->assertStringContainsString(
                preg_replace("/^theme_/", "", $theme), $guidance);
            $this->assertStringContainsString("--bs-primary", $guidance);
            $this->assertStringContainsString("--bs-accent", $guidance);
            $this->assertStringNotContainsString("--bs-secondary", $guidance);
            $this->assertStringContainsString("prefers-color-scheme", $guidance);
        }

        $guidance = activity::css_instructions("boost");
        $this->assertStringNotContainsString("--bs-primary", $guidance);
        $this->assertStringNotContainsString("--bs-secondary", $guidance);
        $this->assertStringNotContainsString("--bs-accent", $guidance);
        $this->assertStringContainsString("prefers-color-scheme", $guidance);
    }

    /**
     * Theme brand colours must also control gradients and hover states, not just plain backgrounds.
     */
    public function test_css_guidance_forbids_invented_brand_gradients(): void {
        $this->resetAfterTest();
        set_config("brandcolor", "#f0f", "theme_learnlingo");
        set_config("accentcolor", "#123456", "theme_learnlingo");
        set_config("brandcolor", "#123abc", "theme_boost");
        foreach (["learnlingo" => "--bs-accent", "eadflix" => "--bs-secondary"] as $theme => $accent) {
            $guidance = activity::css_instructions($theme);
            $primary = $theme === "learnlingo" ? "#f0f" : "#123abc";
            $secondary = $theme === "learnlingo" ? "#123456" : "#ced4da";
            $expected = "background: linear-gradient(123deg, var(--bs-primary, {$primary}), " .
                "var({$accent}, {$secondary}));";
            $this->assertStringContainsString($expected, $guidance);
            $this->assertStringContainsString("color-mix()", $guidance);
            $this->assertSame(1, preg_match("/(NÃO invente|Do not invent)/i", $guidance));
            $this->assertSame(1, preg_match("/(revise TODO o CSS|audit the entire CSS)/i", $guidance));
        }
    }

    /**
     * MCP and copied prompts use the configured colours and matching RGB channels.
     */
    public function test_configured_css_fallbacks(): void {
        $this->resetAfterTest();
        set_config("brandcolor", "#f0f", "theme_learnlingo");
        set_config("accentcolor", "#123456", "theme_learnlingo");
        $guidance = \mod_mcp\mcp\authoring_guidance::theme_rules("learnlingo");
        foreach (["--bs-primary" => "#f0f", "--bs-accent" => "#123456",
                "--bs-primary-rgb" => "255, 0, 255", "--bs-accent-rgb" => "18, 52, 86"] as $name => $value) {
            $this->assertStringContainsString("var({$name}, {$value})", $guidance);
            $this->assertStringContainsString("var({$name}, {$value})", activity::css_instructions("learnlingo"));
        }

        set_config("brandcolor", "#112233", "theme_boost");
        set_config("secondary", "#abcdef", "theme_boost");
        set_config("override_course_primarycolor_42", "#abc", "theme_degrade");
        set_config("override_course_secondarycolor_42", "#456", "theme_degrade");
        $fallbacks = \mod_mcp\mcp\authoring_guidance::css_fallbacks("degrade", 42);
        $this->assertSame("#abc", $fallbacks["--bs-primary"]);
        $this->assertSame("#456", $fallbacks["--bs-secondary"]);
        $this->assertSame("170, 187, 204", $fallbacks["--bs-primary-rgb"]);
        $this->assertSame("68, 85, 102", $fallbacks["--bs-secondary-rgb"]);
        $this->assertSame("#112233", \mod_mcp\mcp\authoring_guidance::css_fallbacks("degrade")["--bs-primary"]);
        set_config("override_course_primarycolor_42", "invalid", "theme_degrade");
        $this->assertSame("#112233", \mod_mcp\mcp\authoring_guidance::css_fallbacks("degrade", 42)["--bs-primary"]);
    }

    /**
     * Connections must belong to this user and have active grant and client states.
     */
    public function test_only_enabled_nonrevoked_own_connections_count(): void {
        global $DB;

        $this->resetAfterTest();
        $user = $this->getDataGenerator()->create_user();
        $other = $this->getDataGenerator()->create_user();
        $now = time();

        $clientid = $DB->insert_record("local_mcp_oauth_client", (object)[
            "clientid" => "mod_mcp_output_test",
            "name" => "Test client",
            "redirecturis" => '["https://example.test/callback"]',
            "enabled" => 1,
            "clienttype" => "public",
            "dynamic" => 0,
            "timecreated" => $now,
            "timemodified" => $now,
        ]);
        $connectionid = $DB->insert_record("local_mcp_connection", (object)[
            "userid" => $user->id,
            "clientid" => $clientid,
            "scopes" => "mcp:read mcp:write",
            "enabled" => 1,
            "timecreated" => $now,
        ]);

        $this->assertTrue(activity::has_active_connection((int)$user->id));
        $this->assertFalse(activity::has_active_connection((int)$other->id));

        $DB->set_field("local_mcp_connection", "enabled", 0, ["id" => $connectionid]);
        $this->assertFalse(activity::has_active_connection((int)$user->id));

        $DB->set_field("local_mcp_connection", "enabled", 1, ["id" => $connectionid]);
        $DB->set_field("local_mcp_connection", "revokedat", $now, ["id" => $connectionid]);
        $this->assertFalse(activity::has_active_connection((int)$user->id));

        $DB->set_field("local_mcp_connection", "revokedat", null, ["id" => $connectionid]);
        $DB->set_field("local_mcp_oauth_client", "enabled", 0, ["id" => $clientid]);
        $this->assertFalse(activity::has_active_connection((int)$user->id));
    }
}
