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
 * Tests for the supported language directories.
 *
 * @package   mod_mcp
 * @copyright 2026 Eduardo Kraus {@link https://eduardokraus.com}
 * @license   http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

namespace mod_mcp;

use advanced_testcase;

/**
 * Keeps supported locale directories aligned with the local_mcp plugin.
 *
 * @coversNothing
 */
final class locales_test extends advanced_testcase {
    /**
     * All supported languages and regional variations have a valid PHP language file.
     */
    public function test_language_directories_match_local_mcp(): void {
        $expected = [
            "ar", "de", "de_ch", "de_comm", "de_du", "en", "en_ca", "en_us",
            "es", "es_ar", "es_co", "es_mx", "es_ve", "fr", "fr_ca", "fr_incl",
            "it", "nl", "nl_ho", "pt_br", "ru", "zh_cn",
        ];
        $langdir = dirname(__DIR__) . "/lang";
        $actual = array_values(array_filter(scandir($langdir), static function(string $entry) use ($langdir): bool {
            return $entry !== "." && $entry !== ".." && is_dir($langdir . "/" . $entry);
        }));
        sort($actual);
        $this->assertSame($expected, $actual);

        foreach ($expected as $locale) {
            $path = $langdir . "/" . $locale . "/mcp.php";
            $this->assertFileExists($path);
            $content = file_get_contents($path);
            $this->assertStringContainsString("defined('MOODLE_INTERNAL') || die;", $content);
        }
    }

    /**
     * The activity has a consistent display name in each primary language.
     */
    public function test_interactive_experience_display_name(): void {
        $expected = [
            "ar" => "تجربة تفاعلية",
            "de" => "Interaktives Lernerlebnis",
            "en" => "Interactive Experience",
            "es" => "Experiencia interactiva",
            "fr" => "Expérience interactive",
            "it" => "Esperienza interattiva",
            "nl" => "Interactieve ervaring",
            "pt_br" => "Experiência Interativa",
            "ru" => "Интерактивный учебный опыт",
            "zh_cn" => "互动体验",
        ];
        foreach ($expected as $locale => $name) {
            $content = file_get_contents(dirname(__DIR__) . "/lang/" . $locale . "/mcp.php");
            foreach (["modulename", "pluginname"] as $key) {
                $definition = "$" . "string['" . $key . "'] = '" . $name . "';";
                $this->assertStringContainsString($definition, $content);
            }
        }
    }

    /**
     * Public-facing connection guidance uses approachable wording in every locale.
     */
    public function test_public_interface_avoids_legacy_mcp_branding(): void {
        $keys = [
            "pluginname", "modulename", "modulenameplural", "pluginadministration",
            "modulename_help", "connectionnew", "connectionrequired", "connectionanother",
            "missingcontenthelp", "manageactivity", "manageactivityhelp",
        ];
        foreach (glob(dirname(__DIR__) . "/lang/*/mcp.php") as $path) {
            $string = [];
            include($path);
            foreach ($keys as $key) {
                if (isset($string[$key])) {
                    $this->assertDoesNotMatchRegularExpression('/\\bMCP\\b/i', $string[$key], "$path: $key");
                }
            }
            if (isset($string["pluginname"], $string["modulename"])) {
                $this->assertSame($string["pluginname"], $string["modulename"], $path);
            }
        }
    }

    /**
     * Main translations expose the component name and common prompt instructions.
     */
    public function test_primary_language_files_contain_translated_interface(): void {
        $primary = ["ar", "de", "en", "es", "fr", "it", "nl", "pt_br", "ru", "zh_cn"];
        foreach ($primary as $locale) {
            $content = file_get_contents(dirname(__DIR__) . "/lang/" . $locale . "/mcp.php");
            foreach (["modulename", "pluginname", "promptcolours", "promptdarkmode"] as $key) {
                $this->assertStringContainsString("$" . "string['" . $key . "']", $content);
            }
        }
    }

    /**
     * Load a component language file without applying Moodle's fallback.
     *
     * @param string $locale Language directory.
     * @return array Local strings.
     */
    private function load_locale(string $locale): array {
        $string = [];
        include(dirname(__DIR__) . "/lang/" . $locale . "/mcp.php");
        return $string;
    }

    /**
     * Require complete interface translations and allow only documented authoring fallbacks.
     */
    public function test_primary_locale_coverage(): void {
        $english = $this->load_locale("en");
        $fallbacks = [
            "materialtemplatesprompt", "promptapireference", "promptblum", "promptcase",
            "promptcopyinterface", "promptcustom", "promptinstructions", "promptpage",
            "promptquiz", "promptsimulation", "promptsurvey", "prompttimeline",
        ];
        foreach (["ar", "de", "es", "fr", "it", "nl", "pt_br", "ru", "zh_cn"] as $locale) {
            $strings = $this->load_locale($locale);
            $this->assertSame([], array_keys(array_diff_key($strings, $english)), $locale . ": unknown keys");
            $missing = array_keys(array_diff_key($english, $strings));
            sort($missing);
            $this->assertSame($locale === "pt_br" ? [] : $fallbacks, $missing, $locale . ": missing keys");
            $this->assertStringContainsString("rgba(var(--bs-primary-rgb), .12)", $strings["promptcolours"]);
        }
    }

    /**
     * Regional variants only override strings which differ from their parent.
     */
    public function test_regional_locale_overrides(): void {
        $parents = [
            "de_ch" => "de", "de_comm" => "de", "de_du" => "de",
            "en_ca" => "en", "en_us" => "en", "es_ar" => "es", "es_co" => "es",
            "es_mx" => "es", "es_ve" => "es", "fr_ca" => "fr", "fr_incl" => "fr", "nl_ho" => "nl",
        ];
        foreach ($parents as $locale => $parent) {
            $strings = $this->load_locale($locale);
            $inherited = $this->load_locale($parent);
            foreach ($strings as $key => $value) {
                $this->assertArrayHasKey($key, $inherited, $locale . ": " . $key);
                $this->assertNotSame($inherited[$key], $value, $locale . ": redundant " . $key);
            }
        }
    }

    /**
     * All translations preserve the English Moodle interpolation placeholders.
     */
    public function test_localized_placeholders_and_nonempty_values(): void {
        $english = $this->load_locale("en");
        foreach (glob(dirname(__DIR__) . "/lang/*/mcp.php") as $path) {
            $locale = basename(dirname($path));
            $strings = $this->load_locale($locale);
            foreach ($strings as $key => $value) {
                $this->assertArrayHasKey($key, $english, $locale . ": " . $key);
                $this->assertNotSame("", trim($value), $locale . ": " . $key);
                preg_match_all('/\{\$a(?:->[a-zA-Z0-9_]+)?\}/', $english[$key], $expected);
                preg_match_all('/\{\$a(?:->[a-zA-Z0-9_]+)?\}/', $value, $actual);
                sort($expected[0]);
                sort($actual[0]);
                $this->assertSame($expected[0], $actual[0], $locale . ": " . $key);
            }
        }
    }
}
