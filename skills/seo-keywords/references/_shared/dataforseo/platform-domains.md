<!-- Generated from shared/dataforseo/platform-domains.md of the Miracle project. Do not edit this copy. -->

# Domains that are not business competitors

Send these domains in `exclude_domains` when you look for competitors (recipe L3). The field accepts up to 1,000 domains. The option `exclude_top_domains: true` removes only a short fixed list of large sites, so send this list too. These sites rank for many topics, but they are not the business competitors of the user.

## How to make the list

1. Take the global groups: all groups in "Global".
2. Add the groups of the market (country) of the user from "By market".
3. Add the local versions of the global sites for the market. Use the country domain of the market, for example `amazon.de`, `ebay.co.uk`, `yelp.ca`. Add language subdomains too, for example `de.wikipedia.org`. A domain in `exclude_domains` does not remove its `www.` host. Tested on 2026-12-05: with `gov.uk` in the list, L3 returned `www.gov.uk`. Add the `www.` form of each domain too (`gov.uk` and `www.gov.uk`). Other subdomains are not tested: add the ones that you see in the result. The limit of 1,000 domains is enough for both forms of all groups.
4. Add the user's own other sites, for example country shops (`allbirds.co.uk` for `allbirds.com`) and old brand domains. Ask the user for them.
5. Do not add a group that has the user's real competitors:
   - For a `publisher`, do not add "Media and publishers". Other media sites are its competitors. Ask the user which ones to keep.
   - For an `app`, add the group "App stores and app links" to `exclude_domains`, as for other businesses. The store listing of the app is the user's own result, not a competitor. Other apps are competitors.
6. Some domains of the list can be real competitors. Ask the user about them, and keep each domain that the user names (common practice):
   - a platform on which the user sells;
   - a large retailer or department store that sells its own products of the user's type under its own name. Example: own-label hampers for a hamper shop;
   - review platforms and software directories (`trustpilot.com`, `g2.com`) when the user sells review, testimonial or survey software;
   - B2B marketplaces (`faire.com`, `ankorstore.com`) for a business that sells to shops. They are channel rivals. Show them to the user.
   - chains of clinics or services in the list (for example a dental chain or an insurer with clinics) for a business of the same trade;
   - retailers that sell the same products as the user (for example drugstores for a cosmetics brand). Show them as a separate group.
7. If L3 still returns a site that is not a competitor, add it in the run and tell the user. Large local marketplaces, price-comparison sites, classifieds and directories of the market are not competitors.

National franchises (for example `rotorooter.com`) are competitors of a local business only where they have a local office. Ask the user.

## Use in clustering

`cluster.mjs` of `seo-keywords` does not count URLs on these domains as shared URLs (option `--ignore-domains`). A directory page, such as a list of HVAC companies in a city, shows for many different services. So it joins clusters that are different (Miracle SEO rule, round 10). Give the same groups as for `exclude_domains`, plus the directories and review sites that you found in the run. Do not give the domains of real competitors.

## Global

Social networks, video, forums and knowledge sites:

```json
["wikipedia.org", "youtube.com", "reddit.com", "quora.com", "medium.com", "facebook.com", "instagram.com",
 "linkedin.com", "x.com", "twitter.com", "tiktok.com", "pinterest.com", "github.com", "stackoverflow.com",
 "wordpress.com", "blogspot.com", "wikihow.com", "britannica.com", "merriam-webster.com", "dictionary.com",
 "scribd.com", "slashdot.org", "bing.com", "google.com", "stackexchange.com", "superuser.com",
 "cambridge.org", "collinsdictionary.com", "oxfordlearnersdictionaries.com"]
```

Marketplaces and large retailers:

```json
["amazon.com", "ebay.com", "etsy.com", "walmart.com", "aliexpress.com", "temu.com", "apple.com", "microsoft.com"]
```

Reviews, software directories and company data:

```json
["trustpilot.com", "g2.com", "capterra.com", "softwareadvice.com", "getapp.com", "sourceforge.net",
 "crunchbase.com", "pitchbook.com", "statista.com", "tracxn.com", "zoominfo.com", "owler.com", "rocketreach.co",
 "indeed.com", "glassdoor.com", "cbinsights.com"]
```

Software review media and comparison sites (not competitors of a software business; for a `publisher` about software, ask the user):

```json
["pcmag.com", "techradar.com", "zdnet.com", "cnet.com", "tomsguide.com", "thedigitalprojectmanager.com",
 "project-management.com", "technologyadvice.com", "softwaresuggest.com", "saasworthy.com", "selecthub.com",
 "producthunt.com", "alternativeto.net", "saashub.com"]
```

Large software and web platforms. They rank for the guides and templates of many fields. When the business sells the same kind of tool, ask the user:

```json
["canva.com", "adobe.com", "ibm.com", "ionos.com"]
```

Integration and automation platforms (they rank for "<app> + <app>" terms of all software):

```json
["zapier.com", "make.com", "ifttt.com", "n8n.io", "pipedream.com", "albato.com", "integrately.com"]
```

Podcast and app directories (they list the podcast or the app of a business, not its offers):

```json
["podcasts.apple.com", "open.spotify.com", "pocketcasts.com", "player.fm", "podchaser.com", "listennotes.com",
 "snipd.com", "libsyn.com", "iheart.com", "podimo.com", "castbox.fm", "audible.com"]
```

Media and publishers (not for a `publisher`):

```json
["forbes.com", "nytimes.com", "bbc.com", "cnn.com", "businessinsider.com", "healthline.com", "webmd.com",
 "visualcapitalist.com"]
```

Local directories and maps (global brands):

```json
["yelp.com", "tripadvisor.com", "mapquest.com", "foursquare.com", "local.yahoo.com", "vagaro.com", "massagebook.com",
 "birdeye.com", "npiprofile.com"]
```

App stores and app links (not as competitors for an `app`; see step 5):

```json
["apps.apple.com", "play.google.com", "apkpure.com", "app.link", "onelink.me"]
```

## By market

France, directories, booking and fitness platforms, media:

```json
["pagesjaunes.fr", "leboncoin.fr", "mappy.com", "classpass.fr", "gymlib.com", "urbansportsclub.com", "sortiraparis.com",
 "timeout.fr", "lefigaro.fr", "leparisien.fr", "doctolib.fr", "tripadvisor.fr", "yelp.fr"]
```

France, government, hosting and marketing media (not for a `publisher` about marketing):

```json
["francenum.gouv.fr", "ionos.fr", "blogdumoderateur.com", "codeur.com", "lafabriquedunet.fr"]
```

Netherlands, marketplaces, price comparison, classifieds and directories:

```json
["bol.com", "marktplaats.nl", "amazon.nl", "beslist.nl", "kieskeurig.nl", "tweakers.net", "goudengids.nl", "telefoonboek.nl", "nl.wikipedia.org"]
```

Italy, marketplaces, price comparison and directories:

```json
["amazon.it", "ebay.it", "subito.it", "trovaprezzi.it", "idealo.it", "kijiji.it", "paginegialle.it", "manomano.it", "eprice.it"]
```

United States, local services and home services (directories, review and referral sites, and retailers):

```json
["bbb.org", "angi.com", "homeadvisor.com", "yellowpages.com", "nextdoor.com", "thumbtack.com", "houzz.com",
 "porch.com", "networx.com", "expertise.com", "manta.com", "chamberofcommerce.com", "wheree.com",
 "homeguide.com", "consumeraffairs.com", "bestpickreports.com", "teamdavelogan.com", "hvacinformed.com",
 "fixmyhome.com", "guildquality.com", "zillow.com",
 "homedepot.com", "lowes.com", "nordstrom.com", "nordstromrack.com", "zappos.com", "dickssportinggoods.com",
 "poshmark.com", "target.com", "bestbuy.com"]
```

United States, kitchen, home and department-store retailers. They are not competitors of a review publisher or a small brand. For a shop of the same kind, ask the user:

```json
["williams-sonoma.com", "surlatable.com", "crateandbarrel.com", "wayfair.com", "costco.com", "kohls.com",
 "macys.com", "bedbathandbeyond.com", "potterybarn.com", "westelm.com", "overstock.com", "samsclub.com",
 "ikea.com", "livingspaces.com", "ashleyfurniture.com", "allmodern.com", "mattressfirm.com", "slumberland.com"]
```

United States, pets and veterinary: directories, insurers, chains, retailers and associations (for a vet clinic or a pet business):

```json
["petmd.com", "akc.org", "aspca.org", "avma.org", "aaha.org", "vcahospitals.com", "banfield.com",
 "bluepearlvet.com", "thrivepetcare.com", "petsmart.com", "petco.com", "chewy.com", "tractorsupply.com",
 "geniusvets.com", "pawlicy.com", "trupanion.com", "rover.com", "vetstreet.com", "humanesociety.org"]
```

National vet chains (for example `vcahospitals.com`, `banfield.com`) are competitors only where they have a clinic in the service area. Ask the user.

United States, health and dental directories, insurers and associations (for a clinic or practice):

```json
["healthgrades.com", "zocdoc.com", "vitals.com", "opencare.com", "1800dentist.com", "patientconnect365.com",
 "deltadental.com", "cigna.com", "aetna.com", "metlife.com", "carecredit.com", "ada.org", "mouthhealthy.org",
 "aaoinfo.org", "colgate.com", "crest.com", "mayoclinic.org", "clevelandclinic.org", "medlineplus.gov",
 "psychologytoday.com", "sharecare.com"]
```

United Kingdom, media, retailers, directories, health, government and HR advice:

```json
["www.gov.uk", "acas.org.uk", "citizensadvice.org.uk", "cipd.org", "hse.gov.uk", "legislation.gov.uk",
 "bbc.co.uk", "dailymail.co.uk", "thesun.co.uk", "mirror.co.uk", "independent.co.uk", "theguardian.com",
 "express.co.uk", "telegraph.co.uk", "mumsnet.com", "which.co.uk", "moneysavingexpert.com", "gov.uk",
 "tesco.com", "sainsburys.co.uk", "argos.co.uk", "johnlewis.com", "yell.com", "cylex-uk.co.uk", "thomsonlocal.com",
 "nhs.uk", "cqc.org.uk", "csp.org.uk", "doctify.com", "whatclinic.com", "treatwell.co.uk", "fresha.com", "bupa.co.uk",
 "nuffieldhealth.com", "tuc.org.uk", "thesalarycalculator.co.uk", "omnicalculator.com"]
```

`bupa.co.uk` (Bupa Dental Care) and `nuffieldhealth.com` run clinics. For a dental, physio or health clinic in the United Kingdom, remove them from the list. Ask the user if they are competitors (step 6). Tested on 2026-12-17: for a dental group in London, `bupa.co.uk` had the most shared keywords (161).

Ireland, marketplaces, directories, media, government and tourism:

```json
["donedeal.ie", "adverts.ie", "goldenpages.ie", "amazon.ie", "amazon.co.uk", "ebay.ie", "independent.ie",
 "irishtimes.com", "rte.ie", "thejournal.ie", "irishexaminer.com", "tripadvisor.ie", "gov.ie",
 "citizensinformation.ie", "discoverireland.ie", "visitdublin.com", "ireland.com"]
```

For a tourism business in Ireland, ask before you remove the tourism sites.

Germany, Austria and Switzerland, government, law, unions, marketplaces, price comparison, recipe portals and software directories:

```json
["gesetze-im-internet.de", "bundesregierung.de", "bmas.de", "arbeitsagentur.de", "nrw.de", "ihk.de", "dgb.de",
 "verdi.de", "igmetall.de", "haufe.de", "omr.com", "trusted.de", "capterra.com.de", "getapp.de", "softwareabc24.de",
 "otto.de", "idealo.de", "kleinanzeigen.de", "check24.de", "gelbeseiten.de", "dasoertliche.de", "jameda.de",
 "amazon.de", "ebay.de", "kaufland.de", "zalando.de", "galaxus.de", "mediamarkt.de", "billiger.de", "geizhals.de",
 "ladenzeile.de", "chefkoch.de", "vivino.com", "de.wikipedia.org"]
```

Germany, health insurers, legal portals and finance advice (they rank for the rules and benefits of many fields):

```json
["tk.de", "aok.de", "barmer.de", "dak.de", "arbeitsrechte.de", "juraforum.de", "anwalt.de",
 "arbeitsvertrag.org", "finanztip.de"]
```

For an insurer, a law firm or a legal portal, these domains can be competitors. Ask the user.

Supermarket chains (for example `rewe.de`, `edeka.de`, `lidl.de`, `aldi-sued.de`) are not competitors of a specialist shop. They are also not on the list, because they can be competitors of a general food shop. Ask the user. Tested on 2026-12-05: for a German delicatessen, the first rows of L3 were rewe.de, chefkoch.de and kaufland.de.

Ukraine, marketplaces, price comparison and classifieds:

```json
["rozetka.com.ua", "prom.ua", "olx.ua", "epicentrk.ua", "hotline.ua", "allo.ua", "kasta.ua", "price.ua",
 "uk.wikipedia.org", "ru.wikipedia.org"]
```

Poland, marketplaces, price comparison, classifieds and directories:

```json
["allegro.pl", "ceneo.pl", "olx.pl", "empik.com", "amazon.pl", "mediaexpert.pl", "euro.com.pl", "x-kom.pl",
 "morele.net", "skapiec.pl", "erli.pl", "otomoto.pl", "pkt.pl", "panoramafirm.pl", "znanylekarz.pl",
 "pl.wikipedia.org", "pl.pinterest.com"]
```

Poland, drugstore and beauty chains. They sell many brands. For a brand of cosmetics, fragrance or household products, they sell the same products. Show them apart, and ask the user if they are competitors (step 6):

```json
["rossmann.pl", "hebe.pl", "superpharm.pl", "dm.pl", "notino.pl", "douglas.pl", "sephora.pl"]
```

Spain, marketplaces, travel, booking and directories:

```json
["amazon.es", "elcorteingles.es", "pccomponentes.com", "wallapop.com", "milanuncios.com", "idealista.com",
 "fotocasa.es", "paginasamarillas.es", "doctoralia.es", "es.wikipedia.org", "tripadvisor.es", "booking.com",
 "expedia.es", "hoteles.com", "skyscanner.es", "civitatis.com", "getyourguide.com", "viator.com", "thefork.es",
 "spain.info", "rumbo.es", "edreams.es"]
```

Spain, government, public consumer offices, dictionaries and company data:

```json
["boe.es", "rae.es", "dle.rae.es", "wordreference.com", "einforma.com", "comunidad.madrid", "madrid.es",
 "sede.madrid.es", "gencat.cat", "juntadeandalucia.es", "consumoresponde.es", "administracion.gob.es", "europa.eu"]
```

Spanish public bodies use many domain forms. In L12, add `not_like` filters on `domain` for `%gob.es%`, `%.gva.es%`, `%euskadi.eus%`, `%.gal%` and `%.cat%`. First check that no real competitor has these endings. Tested on 2026-12-17: `%gob.es%` alone left 12 public sites in 20 rows.

For a travel `publisher`, the booking and tour sites are often its affiliate partners. They are not competitors. Remove them, and keep them in the list of partner brands.

Australia, directories, marketplaces, health and fitness booking:

```json
["yellowpages.com.au", "truelocal.com.au", "hotfrog.com.au", "localsearch.com.au", "startlocal.com.au",
 "gumtree.com.au", "amazon.com.au", "ebay.com.au", "yelp.com.au", "productreview.com.au", "healthengine.com.au",
 "hotdoc.com.au", "healthdirect.gov.au", "healthshare.com.au", "mindbodyonline.com", "classpass.com",
 "mynextgym.com.au", "localfitness.com.au", "fresha.com", "findmyspa.com.au", "hipages.com.au",
 "oneflare.com.au", "airtasker.com"]
```

New Zealand, directories and marketplaces:

```json
["yellow.co.nz", "finda.co.nz", "localist.co.nz", "neatplaces.co.nz", "healthpoint.co.nz", "trademe.co.nz",
 "nocowboys.co.nz", "builderscrack.co.nz"]
```

Other markets, examples of marketplaces and price-comparison sites:

```json
["bol.com", "kieskeurig.nl", "leboncoin.fr", "cdiscount.com", "fnac.com",
 "mercadolibre.com", "rakuten.co.jp", "kakaku.com", "mercari.com", "flipkart.com", "justdial.com"]
```

For a market that has no group here, add the largest marketplaces, classifieds, directories and booking platforms of the market. Use the domains that you know, or find them with a web search ("largest online marketplaces <country>"). Show the list to the user and ask only to confirm it. Most users cannot name these sites.

Do not add a site that the business sells through, or a brand that the business sells, without a question (step 6). Do not add a site that is a real competitor in the market, for example a sports chain for a sports shop.

## Link prospects made by AI tools

This is a pattern, not a list. Use it in `seo-links` to remove link prospects, not in `exclude_domains`. These domains are not good link prospects:
- Directories of tools or software with generic names (for example `<word>tools`, `top<word>`, `best<word>list`, `<word>hunt`), many new pages, and listings of all software of all fields.
- Recipe and content farms with generic names (`*recipe*`, `*eats*`) and thousands of pages on all topics, first seen in the last 2 years.
- Status checkers ("is <site> down"), job boards and site-value calculators.

A domain with this pattern is useful only when its page about the topic is an editorial page with links to real sources. Check one page before you keep it.
