# Timeline visual review and asset maintenance

The 171 original WebPs remain in pt_br/timeline/images. Run python pt_br/timeline/shared/build-assets.py (requires Pillow) and then --check to generate and validate 400px and 800px variants and synchronize inline shared source. The script activates responsive variants only after they exist and does not modify originals. Runtime, CSS, export and bilingual alt descriptions have canonical sources here. Run node --test pt_br/timeline/shared/timeline.test.mjs; for real browsers install the dev dependencies, npx playwright install chromium, then npm run test:browser.

The 63 distinct originals recovered from four ZIPs were matched to Git hash prefixes and inspected as contact sheets (World History, Flower to Fruit, History of Astrology and 12 Zodiac Signs). Apollo 11 in Space Race was inspected directly from the Git blob. The remaining 107 require individual visual/scientific verification; their descriptions identify intended subjects rather than verified details. Specific historical and scientific cautions were added in both locales: UN emblem/flag chronology (UN official source), artistic lunar scale, ancient architecture and clothing, symbolic zodiac imagery (IAU), conceptual cellular imagery and species-specific fruit anatomy. All illustrations are generated, not documentary photographs, calibrated data, validated anatomical models or engineering specifications.

References: https://www.un.org/en/about-us/un-emblem-and-flag ; https://www.nasa.gov/history/apollo-11-mission-overview/ ; https://www.iau.org/IAU/IAU/Astronomy-FAQs/Constellations.aspx .

The portable export embeds image data. Real Moodle activity content-size limits and data-URL policies still require validation on the deployed Moodle installation.
