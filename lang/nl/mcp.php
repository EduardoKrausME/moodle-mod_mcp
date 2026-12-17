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
 * Dutch strings for MCP activity.
 *
 * @package   mod_mcp
 * @copyright 2026 Eduardo Kraus {@link https://eduardokraus.com}
 * @license   http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die;

$string['activitytype'] = 'Activiteitstype (optioneel)';
$string['addinstance'] = 'Interactieve ervaring toevoegen';
$string['attempt'] = 'Poging';
$string['attemptfinished'] = 'Je poging is ingediend.';
$string['attemptinprogress'] = 'Je poging is bezig.';
$string['beginattempt'] = 'Beoordeling starten';
$string['completioninteractive'] = 'Wanneer het interactieve document de voltooiing aanvraagt';
$string['completionnotallowed'] = 'De huidige voltooiingsregels staan niet toe deze activiteit via het document te voltooien.';
$string['connectionanother'] = 'Wil je nog een ChatGPT- of Claude-app verbinden of je account opnieuw autoriseren? Volg dan deze instructies:';
$string['connectionnew'] = 'AI-verbinding instellen';
$string['connectionrequired'] = 'Je Moodle-account is nog niet verbonden met ChatGPT of Claude. Verbind een van deze diensten met deze Moodle-site, geef toegang via je account en kom terug om de onderstaande instructies te gebruiken.';
$string['content'] = 'HTML-document (inclusief CSS en JavaScript)';
$string['content_help'] = 'Gebruik één volledig HTML-document met ingebedde stijlen en scripts. Scripts worden in een geïsoleerd iframe uitgevoerd.';
$string['copyprompt'] = 'Opdracht kopiëren';
$string['copypromptfailed'] = 'Automatisch kopiëren is niet gelukt. Selecteer de opdracht en kopieer die handmatig.';
$string['copypromptfloat'] = 'Inhoud gekopieerd';
$string['copypromptsucceeded'] = 'Opdracht gekopieerd!';
$string['descriptionchanged'] = 'De beschrijving van de activiteit is gewijzigd. Laad de beschrijving opnieuw voordat je die bijwerkt.';
$string['duplicatequestion'] = 'Elke beoordelingsvraag moet een unieke ID hebben.';
$string['editcontent'] = 'Activiteitsinhoud bewerken';
$string['empty_data'] = 'De HTML-inhoud mag niet leeg zijn.';
$string['finishattempt'] = 'Antwoorden indienen en afronden';
$string['gallerylinkbutton'] = 'Bekijk meer voorbeelden';
$string['gallerypause'] = 'Automatisch wisselen pauzeren';
$string['galleryplay'] = 'Automatisch wisselen hervatten';
$string['grade'] = 'Maximumcijfer';
$string['gradescalenotsupported'] = 'Interactieve ervaringen ondersteunen punten of geen beoordeling, maar geen beoordelingsschalen.';
$string['informationhelp'] = 'Gebruik voor een test selection, count, shuffle en questions met id, text, options, answer en points. Andere types accepteren generieke JSON. Laat dit leeg als je het niet gebruikt.';
$string['informationjson'] = 'JSON-informatie (optioneel)';
$string['informationtitle'] = 'Activiteitstype en informatie';
$string['invalidinitialcompletion'] = 'De initiële voltooiing kan alleen uitgeschakeld, handmatig of automatisch door weergave zijn, als cursusvoltooiing is ingeschakeld.';
$string['invalidquestionconfiguration'] = 'De instellingen voor de JSON-vraagselectie zijn ongeldig.';
$string['invalidquestioncount'] = 'Stel een geldig aantal vragen in dat niet groter is dan het beschikbare aantal verschillende vragen.';
$string['manageactivity'] = 'Interactieve ervaring beheren';
$string['manageactivitybutton'] = 'Beheer openen voor gebruik met ChatGPT';
$string['manageactivityhelp'] = 'Gebruik deze optie om de ervaring in ChatGPT te maken of te bewerken zonder ChatGPT met Moodle te verbinden. Kopieer de gegenereerde instructies in het beheer en plak ze in je ChatGPT-gesprek.';
$string['materialtemplatescourse'] = 'Cursussjablonen';
$string['materialtemplatescreate'] = 'Sjabloon maken';
$string['materialtemplatescreatehelp'] = 'Kopieer de opdracht voor het gewenste bereik naar ChatGPT of Claude. Laad na het opslaan van het sjabloon dit venster en de activiteitspagina opnieuw om de bijgewerkte stijl te zien.';
$string['materialtemplatesempty'] = 'Er is geen sjabloon geregistreerd voor dit bereik.';
$string['materialtemplateshelp'] = 'Sjablonen zijn optioneel. Het cursussjabloon heeft voorrang op het systeemsjabloon. De huidige configuratie ondersteunt één sjabloon per bereik.';
$string['materialtemplatesinvalid'] = 'De configuratie van dit sjabloon is ongeldig en kan door een bevoegde gebruiker worden vervangen.';
$string['materialtemplatesmanage'] = 'Sjablonen beheren';
$string['materialtemplatesmanual'] = 'Bewerken of handmatig invoeren';
$string['materialtemplatesnewwindow'] = 'opent in een nieuw venster';
$string['materialtemplatesreadonly'] = 'Alleen een systeembeheerder kan dit sjabloon wijzigen.';
$string['materialtemplatesreplace'] = 'Er bestaat al een sjabloon voor dit bereik. Een nieuw sjabloon vervangt het pas na je uitdrukkelijke goedkeuring.';
$string['materialtemplatessite'] = 'Systeemsjablonen';
$string['materialthemehelp'] = 'Kies een herbruikbaar visueel ontwerp voor interactieve ervaringen. Dit staat los van het Moodle-interfacethema. Een cursusontwerp heeft voorrang op het Moodle-brede standaardontwerp. De merkkleuren blijven afkomstig uit de CSS-variabelen van het actieve Moodle-thema.';
$string['materialthemeinvalid'] = 'Het opgeslagen visuele materiaalontwerp is ongeldig. Configureer het cursusontwerp of het Moodle-brede standaardontwerp opnieuw voordat je inhoud maakt.';
$string['materialthemename'] = 'Naam van het visuele ontwerp';
$string['materialthemerequired'] = 'Er is voor deze cursus geen herbruikbaar visueel materiaalontwerp geconfigureerd. Registreer vóór het maken of opslaan van nieuw materiaal een cursusontwerp of een Moodle-breed standaardontwerp via mcp_configure_material_theme (ChatGPT/Claude) of de configuratiepagina in Moodle. Verzin geen standaardontwerp.';
$string['materialthemesaved'] = 'Visueel materiaalontwerp opgeslagen.';
$string['materialthemescope_site_link'] = 'Moodle-breed standaardontwerp configureren';
$string['materialthemescopecourse'] = 'Dit ontwerp wordt gebruikt voor al het nieuwe materiaal in deze cursus. Als er geen cursusontwerp is geconfigureerd, geldt het Moodle-brede standaardontwerp.';
$string['materialthemescopesite'] = 'Dit is het standaard visuele ontwerp voor alle nieuwe interactieve ervaringen in Moodle, tenzij een cursus een eigen ontwerp heeft.';
$string['materialthemestyle'] = 'Richtlijnen voor visuele stijl (lay-out, typografie, kaarten, witruimte en afbeeldingen)';
$string['materialthemetitle'] = 'Visueel ontwerp voor leermateriaal';
$string['mcp:addinstance'] = 'Interactieve ervaringen toevoegen';
$string['mcp:manage'] = 'Interactieve ervaringen bewerken';
$string['mcp:submit'] = 'Antwoorden voor beoordeling van een interactieve ervaring indienen';
$string['mcp:view'] = 'Interactieve ervaringen bekijken';
$string['missingcontent'] = 'Activiteit maken';
$string['missingcontenthelp'] = 'Maak de inhoud van deze activiteit met ChatGPT of Claude. Na het opslaan geldt de standaardzichtbaarheid van Moodle.';
$string['modulename'] = 'Interactieve ervaring';
$string['modulename_help'] = 'Maak interactieve ervaringen met HTML, CSS en JavaScript met behulp van ChatGPT of Claude.';
$string['modulenameplural'] = 'Interactieve ervaringen';
$string['pluginadministration'] = 'Beheer van interactieve ervaringen';
$string['pluginname'] = 'Interactieve ervaring';
$string['preview'] = 'Voorbeeld van de inhoud';
$string['privacy:metadata:mcp_attempts'] = 'Slaat de gebruiker en de status van elke beoordelingspoging en het gebruik van Moodle-vragen op.';
$string['privacy:metadata:mcp_attempts:userid'] = 'Gebruiker die de poging heeft ingediend.';
$string['privacy:metadata:mcp_revisions'] = 'Slaat de auteur van elke HTML-versie op.';
$string['privacy:metadata:mcp_revisions:createdby'] = 'Gebruiker die deze versie heeft gemaakt.';
$string['privacy:metadata:mcp_state'] = 'Slaat hervattingsgegevens per gebruiker en de aangepaste voltooiingsstatus op.';
$string['privacy:metadata:mcp_state:statejson'] = 'Voortgangsgegevens die door de student in het interactieve document zijn ingevoerd.';
$string['privacy:metadata:mcp_state:userdatajson'] = 'Antwoorden van studenten en andere gebruikersgegevens van de activiteit.';
$string['privacy:metadata:mcp_state:userid'] = 'Gebruiker bij wie de opgeslagen voortgang hoort.';
$string['privacy:metadata:mcp_tracking'] = 'Slaat een beperkt aantal interactiegebeurtenissen vanuit het document op.';
$string['privacy:metadata:mcp_tracking:datajson'] = 'Resultaatgegevens van gebeurtenissen tijdens interacties van de student.';
$string['privacy:metadata:mcp_tracking:userid'] = 'Gebruiker die met de activiteit heeft gewerkt.';
$string['progressconflict'] = 'De voortgang is in een ander venster bijgewerkt. Laad opnieuw voordat je opslaat.';
$string['promptcolours'] = 'VERPLICHTE REGEL VOOR MERKKLEUREN voor het thema {$a->theme}: alleen de variabelen {$a->variables} mogen de merkkleuren leveren. Verzin geen ander kleurenpalet en gebruik geen vaste hex-, rgb()/rgba()-, hsl()/hsla()- of benoemde merkkleuren in hero-secties, verlopen en alle stops, knoppen, links, randen, pictogrammen, kaarten, hover-/focusstatussen of pseudo-elementen. Alle merkkleuren MOETEN gebruikmaken van var({$a->primary}, #0d6efd) en var({$a->complementary}, var({$a->primary}, #0d6efd)), of lokale tokens die van deze variabelen zijn afgeleid. Geldig voorbeeld: .hero { background: linear-gradient(123deg, var({$a->primary}, #0d6efd), var({$a->complementary}, var({$a->primary}, #0d6efd))); }. Gebruik color-mix() met deze variabelen voor tussentinten en transparantie. Gebruik voor doorschijnende merkkleuren de hierboven vermelde bijbehorende -rgb-kanaalvariabelen, bijvoorbeeld rgba(var(--bs-primary-rgb), .12); leg geen RGB-kanaalwaarden vast en verzin geen ander kleurenpalet. Letterlijke kleurwaarden zijn alleen toegestaan als fallback binnen var() of voor neutrale kleuren en semantische toegankelijkheidsstatussen, nooit ter vervanging van merkkleuren. Controleer vóór oplevering alle CSS, inclusief mediaqueries en pseudo-elementen, en vervang verzonnen merkkleuren. mod_mcp geeft de actuele themavariabelen door aan het geïsoleerde iframe in Moodle; fallbacks blijven nodig voor zelfstandige voorbeelden en de app.';
$string['promptdarkmode'] = 'De CSS MOET zowel de lichte als de donkere modus ondersteunen: gebruik lichte stijlen als standaard, voeg @media (prefers-color-scheme: dark) toe en ondersteun [data-bs-theme="dark"] en [data-bs-theme="light"] waar beschikbaar. HTML draait in een geïsoleerd iframe en moet daarom eigen stijlen hebben, zonder afhankelijkheid van de bovenliggende Moodle-pagina. Zorg voor voldoende contrast tussen achtergronden, tekst, randen en bedieningselementen.';
$string['promptdescriptioncase'] = 'Maak een casestudy waarin studenten beslissingen nemen, de gevolgen daarvan verkennen en feedback op hun keuzes krijgen. ChatGPT of Claude vraagt: \'Welk scenario en welke feitelijke context?\', \'Wie is de doelgroep en wat is het leerdoel?\', \'Hoeveel beslissingen zijn er?\', \'Kunnen studenten teruggaan en hun keuzes herzien?\' en \'Zijn er documenten of voorbeelden als bron?\'. De verschillende routes moeten logisch samenhangen en duidelijke feedback bieden over positieve en negatieve gevolgen.';
$string['promptdescriptioncustom'] = 'Maak de leeractiviteit die je voor ogen hebt, zonder beperkt te zijn tot de andere tabbladen. ChatGPT of Claude vraagt eerst: \'Wat voor activiteit wil je maken?\'. Daarna volgen, afhankelijk van je antwoord: \'Hoe moet ze werken?\', \'Wat zijn de inhoud, doelgroep en het leerdoel?\', \'Welke interacties wil je toevoegen?\' en \'Heb je documenten, afbeeldingen of andere bronnen?\'. Pas na je antwoorden en bronmateriaal wordt de inhoud gemaakt en kun je extra ideeën toevoegen.';
$string['promptdescriptioninteractive'] = 'Maak een interactieve quiz met vragen in vaste of willekeurige volgorde, beoordeeld door Moodle. ChatGPT of Claude vraagt vooraf: \'Wat zijn het onderwerp, de doelgroep en het leerdoel?\', \'Hoeveel vragen wil je?\', \'Moeten vragen worden geschud?\', \'Hoeveel worden per poging willekeurig gekozen?\' en \'Heb je bestanden of ander referentiemateriaal?\'. De goede antwoorden blijven in JSON op de server en worden nooit zichtbaar in de HTML van de student.';
$string['promptdescriptionpage'] = 'Maak een lespagina met uitleg, voorbeelden en afbeeldingen, zonder cijfers of beoordelingsvragen. ChatGPT of Claude vraagt: \'Wil je een verklarende les, een stapsgewijze handleiding, een samenvatting, een casestudy of iets anders?\', \'Wat zijn het onderwerp, de doelgroep en het leerdoel?\', \'Heb je specifieke instructies?\' en \'Zijn er pdf\'s, afbeeldingen of andere bronnen?\'. De pagina wordt gebouwd op basis van je antwoorden en verzint geen ontbrekende bronnen.';
$string['promptdescriptionsimulation'] = 'Maak een interactieve simulatie waarbij studenten parameters aanpassen en de resultaten, grafieken of diagrammen bekijken. ChatGPT of Claude vraagt: \'Welk verschijnsel of proces moet worden gesimuleerd?\', \'Voor welke doelgroep?\', \'Welke waarden mogen studenten wijzigen?\', \'Welke eenheden, formules en veilige grenzen gelden?\' en \'Welke resultaten moeten verschijnen?\'. Als betrouwbare regels ontbreken, worden eerst bronnen en aannames gevraagd, zodat het model geen ongefundeerde resultaten toont.';
$string['promptdescriptionsurvey'] = 'Maak een tevredenheidsenquête die steeds één vraag toont en antwoorden zonder cijfers opslaat. ChatGPT of Claude vraagt: \'Wat is het doel van de enquête?\', \'Wie gaat antwoorden?\', \'Hoeveel vragen zijn nodig?\', \'Welke schalen of antwoordvormen?\', \'Welke antwoorden zijn verplicht?\' en \'Heb je rapporten of anonimiteit nodig?\'. Gecombineerde rapporten en anonimiteit zijn zonder extra serverondersteuning niet gegarandeerd; de beperkingen moeten vooraf duidelijk zijn.';
$string['promptdescriptiontimeline'] = 'Maak een interactieve tijdlijn met gebeurtenissen op datum en details die studenten kunnen openen. ChatGPT of Claude vraagt: \'Welk onderwerp en welke periode?\', \'Welke belangrijke gebeurtenissen moeten erin?\', \'Wie is de doelgroep?\', \'Wil je gebeurteniskaarten, uitklapbare details of filters?\' en \'Heb je bronnen of referentiemateriaal?\'. Datums en andere feiten moeten controleerbaar zijn; ontbrekende gebeurtenissen en bronnen mogen niet worden verzonnen.';
$string['promptfreedom'] = '<strong>Dit zijn slechts suggesties:</strong> je hoeft je er niet toe te beperken. Vraag de kunstmatige intelligentie om extra functies, interacties of andere ideeën toe te voegen. Je verbeelding is de enige grens.';
$string['promptimagealt'] = 'Visueel voorbeeld van {$a}.';
$string['promptselectcase'] = 'Casestudy met beslissingen';
$string['promptselectcustom'] = 'Ik kies';
$string['promptselectinteractive'] = 'Interactief (quiz, oefeningen...)';
$string['promptselectpage'] = 'Inhoud (pagina)';
$string['promptselectsimulation'] = 'Interactieve simulatie';
$string['promptselectsurvey'] = 'Tevredenheidsenquête';
$string['promptselecttimeline'] = 'Tijdlijn';
$string['promptselecttitle'] = 'Wat wil je maken?';
$string['questionconfig'] = 'JSON-vraagselectie';
$string['questionnotconfigured'] = 'Er zijn geen beoordeelde vragen aan deze activiteit gekoppeld.';
$string['questions'] = 'Beoordeling';
$string['questionselection'] = 'Vraagselectie';
$string['questionsperattempt'] = 'Vragen per poging (willekeurige modus)';
$string['response'] = 'Antwoord';
$string['revisionconflict'] = 'Een andere auteur heeft deze activiteit gewijzigd. Laad opnieuw voordat je opslaat.';
$string['saveanswers'] = 'Antwoorden opslaan';
$string['saveinformation'] = 'Informatie opslaan';
$string['securecontent'] = 'Aangepaste code wordt uitgevoerd zonder toegang tot de Moodle-sessie.';
$string['selectionall'] = 'Alle JSON-vragen gebruiken';
$string['selectionrandom'] = 'Een deelverzameling zonder teruglegging trekken';
$string['shufflequestions'] = 'Volgorde van de getoonde vragen willekeurig maken';
$string['studentview'] = 'Studentweergave';
$string['submissionsclosed'] = 'Deze poging is al afgerond.';
$string['trackinglimit'] = 'Het maximumaantal interactiegebeurtenissen voor deze activiteit is bereikt.';
$string['yourgrade'] = 'Je cijfer: {$a}';
