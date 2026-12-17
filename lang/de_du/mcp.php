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
 * Language overrides for de_du.
 *
 * @package   mod_mcp
 * @copyright 2026 Eduardo Kraus {@link https://eduardokraus.com}
 * @license   http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die;

// Only strings differing from the parent language are defined here.

$string['attemptfinished'] = 'Dein Versuch wurde abgegeben.';
$string['attemptinprogress'] = 'Dein Versuch läuft.';
$string['connectionanother'] = 'Möchtest du eine weitere ChatGPT- oder Claude-Anwendung verbinden oder dein Konto erneut autorisieren? Folge diesen Schritten:';
$string['connectionrequired'] = 'Dein Moodle-Konto ist noch nicht mit ChatGPT oder Claude verbunden. Verbinde einen dieser Dienste mit dieser Moodle-Website, autorisiere den Zugriff mit deinem Konto und kehre danach hierher zurück.';
$string['content_help'] = 'Verwende ein vollständiges HTML-Dokument mit eingebetteten Stilen und Skripten. Skripte werden in einem isolierten iframe ausgeführt.';
$string['copypromptfailed'] = 'Automatisches Kopieren war nicht möglich. Wähle die Anweisung aus und kopiere sie manuell.';
$string['descriptionchanged'] = 'Die Aktivitätsbeschreibung wurde geändert. Lade sie vor der Aktualisierung neu.';
$string['informationhelp'] = 'Verwende für ein Quiz selection, count, shuffle und questions mit id, text, options, answer und points. Andere Typen akzeptieren allgemeines JSON. Lass das Feld leer, wenn es nicht benötigt wird.';
$string['invalidquestioncount'] = 'Gib eine gültige Fragenanzahl an, die die Zahl der verfügbaren unterschiedlichen Fragen nicht überschreitet.';
$string['manageactivityhelp'] = 'Mit dieser Option kannst du das Lernerlebnis in ChatGPT erstellen oder bearbeiten, ohne ChatGPT mit Moodle zu verbinden. Kopiere in der Verwaltung die erzeugten Anweisungen und füge sie in deine ChatGPT-Unterhaltung ein.';
$string['materialtemplatescreatehelp'] = 'Kopiere die Anweisung für den gewünschten Geltungsbereich in ChatGPT oder Claude. Lade nach dem Speichern der Vorlage dieses Fenster und die Aktivitätsseite neu, um den aktualisierten Stil zu sehen.';
$string['materialthemehelp'] = 'Wähle ein wiederverwendbares visuelles Design für interaktive Lernerlebnisse. Es ist unabhängig vom Moodle-Oberflächentheme. Ein kursspezifisches Design hat Vorrang vor dem Moodle-weiten Standard. Die Markenfarben stammen weiterhin aus den CSS-Variablen des aktiven Moodle-Themes.';
$string['materialthemeinvalid'] = 'Das gespeicherte visuelle Materialdesign ist ungültig. Konfiguriere das Kursdesign oder den Moodle-weiten Standard neu, bevor du Inhalte erstellst.';
$string['materialthemerequired'] = 'Für diesen Kurs ist kein wiederverwendbares visuelles Materialdesign eingerichtet. Hinterlege vor dem Erstellen oder Speichern neuer Materialien ein Kursdesign oder einen Moodle-weiten Standard über mcp_configure_material_theme (ChatGPT/Claude) oder die Konfigurationsseite in Moodle. Erfinde keinen Standard.';
$string['missingcontenthelp'] = 'Erstelle den Inhalt dieser Aktivität mit ChatGPT oder Claude. Nach dem Speichern gilt die native Moodle-Sichtbarkeit.';
$string['modulename_help'] = 'Erstelle interaktive Lernerlebnisse mit HTML, CSS und JavaScript mithilfe von ChatGPT oder Claude.';
$string['progressconflict'] = 'Dein Fortschritt wurde in einem anderen Fenster geändert. Lade ihn vor dem Speichern neu.';
$string['promptdarkmode'] = 'Das CSS MUSS helle und dunkle Darstellung unterstützen: Definiere helle Stile als Standard, berücksichtige @media (prefers-color-scheme: dark) und die expliziten Einstellungen [data-bs-theme="dark"] und [data-bs-theme="light"], sofern vorhanden. Da das HTML in einem isolierten iframe ausgeführt wird, muss es eigene Stile definieren. Achte auf ausreichenden Kontrast für Hintergründe, Texte, Rahmen und Steuerelemente.';
$string['promptselecttitle'] = 'Was möchtest du erstellen?';
$string['revisionconflict'] = 'Ein anderer Autor hat diese Aktivität geändert. Lade sie vor dem Speichern neu.';
$string['yourgrade'] = 'Deine Bewertung: {$a}';
