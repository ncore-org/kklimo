#!/usr/bin/env node
/**
 * KK LIMO — Rudolf Nemec (Ivana Stodolu 2346/48, 060 01 Kežmarok | +421 905 171 830)
 * Static Bilingual (SK Default + EN) Ashade Luxury Site & Programmatic SEO Generator
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = '/home/antigravity/kklimo';
const SITE_URL = 'https://ncore-org.github.io/kklimo';
const TODAY = '2026-12-28';

const BRAND = {
  name: 'KK LIMO',
  legalOwner: 'Rudolf Nemec',
  fullTitleSK: 'KK LIMO — Rudolf Nemec | Prenájom luxusnej limuzíny Kežmarok, Poprad, Vysoké Tatry a celé Slovensko',
  fullTitleEN: 'KK LIMO — Rudolf Nemec | Luxury Limousine Rental Kežmarok, Poprad, High Tatras & Slovakia',
  phoneDisplay: '+421 905 171 830',
  phoneCompact: '0905 171 830',
  phoneHref: 'tel:+421905171830',
  whatsappHref: 'https://wa.me/421905171830',
  address: 'Ivana Stodolu 2346/48, 060 01 Kežmarok',
  countrySK: 'Slovenská republika',
  countryEN: 'Slovakia',
  lat: 49.1358,
  lng: 20.4312,
  priceSK: 'Cena dohodou',
  priceEN: 'Price by agreement'
};

const PHOTOS = [
  {
    slug: 'ford-excursion-limuzina-kezmarok',
    width: 1024,
    height: 768,
    captionSK: 'Ford Excursion XXL Stretch Limo — svadobná kvetinová výzdoba v centre Kežmarku',
    captionEN: 'Ford Excursion XXL Stretch Limo — wedding floral decoration in central Kežmarok',
    portraitCenter: 'right'
  },
  {
    slug: 'lincoln-limuzina-interier-led-bar',
    width: 879,
    height: 1024,
    captionSK: 'Luxusný interiér limuzíny — biela koža, podsvietený krištáľový bar a LED strop',
    captionEN: 'Luxury limousine interior — white leather J-seating, illuminated crystal bar & LED ceiling',
    portraitCenter: 'center'
  },
  {
    slug: 'ford-excursion-limuzina-kastiel-strazky',
    width: 1024,
    height: 768,
    captionSK: 'Ford Excursion XXL Stretch Limo — slávnostné pristavenie pred Kaštieľom Strážky',
    captionEN: 'Ford Excursion XXL Stretch Limo — grand arrival at Strážky Manor House',
    portraitCenter: 'right'
  },
  {
    slug: 'lincoln-town-car-stretch-limuzina-kezmarok',
    width: 768,
    height: 1024,
    captionSK: 'Lincoln Town Car Stretch Limo — biela svadobná limuzína s čiernou strechou a girlandou',
    captionEN: 'Lincoln Town Car Stretch Limo — classic white stretch limousine with black vinyl roof & floral garland',
    portraitCenter: 'center'
  },
  {
    slug: 'flotila-limuzin-ford-excursion-lincoln-kezmarok',
    width: 1024,
    height: 768,
    captionSK: 'Flotila KK LIMO v Kežmarku — Ford Excursion XXL Stretch & Lincoln Town Car Stretch',
    captionEN: 'KK LIMO fleet in Kežmarok — Ford Excursion XXL Stretch & Lincoln Town Car Stretch side by side',
    portraitCenter: 'right'
  },
  {
    slug: 'lexus-ls-svadobna-vip-limuzina',
    width: 761,
    height: 1024,
    captionSK: 'Lexus LS VIP & Svadobný Sedan — čierna reprezentatívna limuzína so svadobnou výzdobou',
    captionEN: 'Lexus LS VIP & Wedding Sedan — black executive limousine with custom floral hood wreath',
    portraitCenter: 'center'
  }
];

const FLEET = [
  {
    id: 'ford-excursion',
    nameSK: 'Ford Excursion XXL Stretch Limo (Biela SUV Limuzína)',
    nameEN: 'Ford Excursion XXL Stretch Limo (White SUV Stretch)',
    photo: 'ford-excursion-limuzina-kezmarok',
    altPhoto: 'ford-excursion-limuzina-kastiel-strazky',
    perksSK: ['Monumentálna americká XXL SUV limuzína', 'Osobný šofér v obleku', 'Svadobná výzdoba na želanie', 'Klimatizovaný VIP salón a bar'],
    perksEN: ['Monumental American XXL SUV stretch limo', 'Professional uniformed chauffeur', 'Optional wedding floral decor', 'Air-conditioned VIP lounge & bar']
  },
  {
    id: 'lincoln-town-car',
    nameSK: 'Lincoln Town Car Stretch Limo (Biela Klasická Limuzína)',
    nameEN: 'Lincoln Town Car Stretch Limo (Classic White Limousine)',
    photo: 'lincoln-town-car-stretch-limuzina-kezmarok',
    altPhoto: 'lincoln-limuzina-interier-led-bar',
    perksSK: ['Biela kožená sedacia súprava do J (až 8 hostí)', 'Podsvietený bar s pohármi a LED strop', 'Ikonická čierno-biela svadobná elegancia', 'Profesionálny šofér 24/7'],
    perksEN: ['White leather J-seating lounge (up to 8 guests)', 'Illuminated crystal bar & RGB LED ceiling', 'Iconic black-and-white wedding elegance', '24/7 dedicated chauffeur']
  },
  {
    id: 'lexus-ls',
    nameSK: 'Lexus LS VIP & Svadobný Sedan (Čierna Reprezentatívna Limuzína)',
    nameEN: 'Lexus LS VIP & Wedding Sedan (Black Executive Sedan)',
    photo: 'lexus-ls-svadobna-vip-limuzina',
    altPhoto: 'flotila-limuzin-ford-excursion-lincoln-kezmarok',
    perksSK: ['Tichý hybridný V8 komfort pre ženícha alebo VIP hostí', 'Ideálny pár k bielej stretch limuzíne', 'Letiskové a biznis transfery', 'Individuálna svadobná výzdoba'],
    perksEN: ['Whisper-quiet executive comfort for groom or VIPs', 'Perfect companion to white stretch limousines', 'Airport & executive business transfers', 'Custom wedding floral arrangement']
  }
];

const SERVICES = [
  {
    slugSK: 'svadby',
    slugEN: 'en/weddings',
    titleSK: 'Svadby',
    titleEN: 'Weddings',
    eyebrowSK: 'SVADOBNÝ BALÍČEK',
    eyebrowEN: 'WEDDING PACKAGE',
    thumb: 'ford-excursion-limuzina-kezmarok',
    heroPhoto: 'ford-excursion-limuzina-kastiel-strazky',
    shortSK: 'Nezabudnuteľný príchod nevesty a ženícha v bielej stretch limuzíne Ford Excursion XXL, Lincoln Town Car alebo čiernom sedane Lexus LS. Sme vám k dispozícii 24/7 vrátane kvetinovej výzdoby a vychladeného prípitku.',
    shortEN: 'Unforgettable bridal and groom arrivals in our white Ford Excursion XXL stretch limo, Lincoln Town Car stretch, or black Lexus LS executive sedan. Available 24/7 with floral decor and chilled toast.',
    bulletsSK: [
      'Pristavenie vyčistenej a vyzdobenej limuzíny presne na čas v Kežmarku, Poprade, Tatrách aj po celom Slovensku',
      'Reprezentatívny osobný šofér v obleku počas celého svadobného obradu a fotenia (napr. Kaštieľ Strážky, Štrbské Pleso, Spišská Sobota)',
      'Možnosť kombinácie dvoch vozidiel — biela stretch limuzína pre nevestu a čierny Lexus LS pre ženícha',
      'Podsvietený bar s pohármi na šampanské, nealko nápoje a individuálna Cena dohodou'
    ],
    bulletsEN: [
      'Punctual arrival of an immaculate, decorated limousine across Kežmarok, Poprad, High Tatras & all of Slovakia',
      'Uniformed personal chauffeur throughout the ceremony and photo session (Strážky Manor, Štrbské Pleso, Spiš castles)',
      'Dual-car wedding option — white stretch limousine for the bride and black Lexus LS sedan for the groom',
      'Illuminated crystal bar with champagne flutes, refreshments, and tailored Price by agreement'
    ]
  },
  {
    slugSK: 'narodeniny',
    slugEN: 'en/birthdays',
    titleSK: 'Narodeniny a jubileá',
    titleEN: 'Birthdays & Anniversaries',
    eyebrowSK: 'OSLAVY V LIMUZÍNE',
    eyebrowEN: 'CELEBRATION RIDES',
    thumb: 'lincoln-limuzina-interier-led-bar',
    heroPhoto: 'lincoln-limuzina-interier-led-bar',
    shortSK: 'Prekvapte oslávenca štýlovou jazdou v luxusnej limuzíne s LED podsvieteným stropom, barom, hudbou na želanie a osobným šoférom. Ideálny darček na okrúhle narodeniny, výročie či promócie.',
    shortEN: 'Surprise the guest of honor with an unforgettable ride featuring an RGB LED mirrored ceiling, illuminated bar, custom music playlist, and private chauffeur.',
    bulletsSK: [
      'Prekvapenie priamo pred domom, hotelom alebo reštauráciou v Kežmarku, Poprade a Vysokých Tatrách',
      'Luxusný kožený salón s podsvieteným barom, krištáľovými pohármi a ozvučením pre vlastný playlist',
      'Večerná vyhliadková jazda pod Tatrami so zastávkami na spoločné fotenie',
      'Flexibilná dĺžka prenájmu a férová Cena dohodou'
    ],
    bulletsEN: [
      'Doorstep surprise pickup at any home, hotel, or restaurant in Kežmarok, Poprad & High Tatras',
      'White leather lounge with illuminated bar, crystal glasses, and sound system for your playlist',
      'Evening scenic cruise beneath the High Tatras with photo stops',
      'Flexible rental duration with transparent Price by agreement'
    ]
  },
  {
    slugSK: 'rozlucka-so-slobodou',
    slugEN: 'en/bachelor-party',
    titleSK: 'Rozlúčky so slobodou',
    titleEN: 'Bachelor & Bachelorette',
    eyebrowSK: 'ROZLÚČKOVÝ BALÍČEK',
    eyebrowEN: 'PARTY PACKAGE',
    thumb: 'flotila-limuzin-ford-excursion-lincoln-kezmarok',
    heroPhoto: 'lincoln-limuzina-interier-led-bar',
    shortSK: 'Zažite legendárnu dámsku alebo pánsku rozlúčku so slobodou! Párty sa začína už v momente nastúpenia do limuzíny s podsvieteným barom, LED atmosférou a bezpečným odvozom medzi klubmi.',
    shortEN: 'Start your bachelor or bachelorette night the moment you step aboard! Illuminated bar, club-style LED lighting, sound system, and safe chauffeur transfers between venues.',
    bulletsSK: [
      'Bezstarostná večerná a nočná jazda s profesionálnym šoférom — nikto z partie nemusí šoférovať',
      'Podsvietený bar s chladením, pohármi a možnosťou prípravy obľúbených nápojov na želanie',
      'Presuny medzi wellness rezortmi, reštauráciami a klubmi v Tatrách, Poprade, Košiciach či celom Slovensku',
      'Individuálne nacenenie podľa programu — Cena dohodou'
    ],
    bulletsEN: [
      'Carefree evening and late-night chauffeur service so your entire group celebrates together',
      'Chilled illuminated bar with glassware and custom drink setup on request',
      'Seamless transfers between mountain resorts, restaurants & clubs across Tatras, Poprad, or Košice',
      'Tailored quote matched to your itinerary — Price by agreement'
    ]
  },
  {
    slugSK: 'stuzkove-a-plesy',
    slugEN: 'en/proms-and-galas',
    titleSK: 'Stužkové a plesy',
    titleEN: 'Proms & Gala Balls',
    eyebrowSK: 'SLÁVNOSTNÝ PRÍCHOD',
    eyebrowEN: 'RED CARPET ARRIVAL',
    thumb: 'lincoln-town-car-stretch-limuzina-kezmarok',
    heroPhoto: 'flotila-limuzin-ford-excursion-lincoln-kezmarok',
    shortSK: 'Hviezdny príchod na stužkovú slávnosť, maturitný ples alebo galavečer. Rozdeľte sa so spolužiakmi či priateľmi o zážitok v bielej stretch limuzíne Ford Excursion XXL alebo Lincoln Town Car.',
    shortEN: 'Make a red-carpet entrance at your graduation prom, formal ball, or gala evening in our white Ford Excursion XXL or Lincoln Town Car stretch limousine.',
    bulletsSK: [
      'Reprezentatívny príjazd pred kultúrny dom, hotel alebo sálu s časom na spoločné fotografie',
      'Výber medzi obrovskou SUV limuzínou Ford Excursion XXL a klasickou limuzínou Lincoln Town Car',
      'Bezpečný vyzdvih maturantov a hostí z viacerých adries v Kežmarku, Poprade a na Spiši',
      'Výhodná Cena dohodou pre celú skupinu'
    ],
    bulletsEN: [
      'Show-stopping arrival at your hotel or gala venue with dedicated time for group photography',
      'Choice of monumental Ford Excursion XXL SUV stretch or classic Lincoln Town Car stretch',
      'Multi-stop pickup across Kežmarok, Poprad & the Spiš region',
      'Group-friendly Price by agreement'
    ]
  },
  {
    slugSK: 'firemne-akcie',
    slugEN: 'en/corporate-events',
    titleSK: 'Firemné akcie a VIP',
    titleEN: 'Corporate Events & VIP',
    eyebrowSK: 'BIZNIS & REPREZENTÁCIA',
    eyebrowEN: 'EXECUTIVE CHAUFFEUR',
    thumb: 'lexus-ls-svadobna-vip-limuzina',
    heroPhoto: 'lexus-ls-svadobna-vip-limuzina',
    shortSK: 'Doprajte obchodným partnerom, kongresovým hosťom alebo firemnému tímu v Tatrách prvotriednu reprezentáciu. Čierny sedan Lexus LS aj stretch limuzíny pre teambuildingy a VIP eventy.',
    shortEN: 'Impress business partners, conference speakers, and executive teams in the High Tatras with discreet Lexus LS VIP sedan service or stretch limousines for corporate hospitality.',
    bulletsSK: [
      'Diskrétna VIP preprava manažérov a hostí hotelov vo Vysokých Tatrách, Poprade a Kežmarku',
      'Zážitková jazda stretch limuzínou pre firemné večierky, teambuildingy a oceňovanie zamestnancov',
      'Dochvíľny šofér s dokonalou znalosťou tatranského regiónu a celého Slovenska',
      'Individuálna fakturácia a Cena dohodou'
    ],
    bulletsEN: [
      'Discreet executive chauffeur transport for High Tatras resort guests, Poprad & Kežmarok conferences',
      'Stretch limousine hospitality for corporate galas, incentives & team celebrations',
      'Punctual local chauffeur with deep knowledge of Slovakia and neighboring airports',
      'Custom corporate quotes — Price by agreement'
    ]
  },
  {
    slugSK: 'letiskove-transfery',
    slugEN: 'en/airport-transfers',
    titleSK: 'Letiskové transfery',
    titleEN: 'Airport Transfers',
    eyebrowSK: 'LETISKÁ SK • PL • AT • HU',
    eyebrowEN: 'PRIVATE AIRPORT TRANSFERS',
    thumb: 'ford-excursion-limuzina-kastiel-strazky',
    heroPhoto: 'lexus-ls-svadobna-vip-limuzina',
    shortSK: 'Súkromné door-to-door letiskové transfery z Kežmarku, Popradu a Vysokých Tatier na letiská Poprad-Tatry, Košice, Krakov, Katovice, Bratislava, Viedeň Schwechat a Budapešť.',
    shortEN: 'Private door-to-door chauffeur transfers connecting Kežmarok, Poprad & High Tatras hotels with Poprad-Tatry, Košice, Kraków, Katowice, Vienna, Bratislava & Budapest airports.',
    bulletsSK: [
      'Sledovanie príletov v reálnom čase — počkáme vás aj pri meškaní lietadla bez stresu',
      'Priamy odvoz od dverí domu či hotela na letiská Krakov (KRK), Košice (KSC), Poprad (TAT), Viedeň (VIE), Budapešť (BUD), Katovice (KTW) a Bratislava (BTS)',
      'Možnosť VIP transferu limuzínou Lexus LS alebo slávnostného privítania v stretch limuzíne',
      'Vopred dohodnutá fixná Cena dohodou bez skrytých poplatkov'
    ],
    bulletsEN: [
      'Real-time flight tracking — your chauffeur waits even if your flight is delayed',
      'Direct hotel-to-terminal service for Kraków (KRK), Košice (KSC), Poprad-Tatry (TAT), Vienna (VIE), Budapest (BUD), Katowice (KTW) & Bratislava (BTS)',
      'Executive Lexus LS sedan or celebratory stretch limousine airport pickup',
      'Pre-agreed fixed Price by agreement with zero hidden fees'
    ]
  }
];

/* 35 Slovak Regional / City SEO Pages (/lokality/<slug>/) */
const SK_LOCATIONS = [
  ['kezmarok', 'Kežmarok', '0 km (domovské sídlo Ivana Stodolu 2346/48)', 'Kežmarský hrad, Drevený artikulárny kostol, Bazilika sv. Kríža a Kaštieľ Strážky'],
  ['poprad', 'Poprad', '14 km od nášho sídla v Kežmarku', 'Spišská Sobota, AquaCity Poprad, Námestie sv. Egídia a letisko Poprad-Tatry'],
  ['vysoke-tatry', 'Vysoké Tatry', '20 minút z Kežmarku', 'Grandhotel Praha, Grandhotel Starý Smokovec, Kempinski Štrbské Pleso a Lomnický štít'],
  ['stary-smokovec', 'Starý Smokovec', '22 km z Kežmarku', 'Grandhotel Starý Smokovec, Hrebienok a historické tatranské vily'],
  ['tatranska-lomnica', 'Tatranská Lomnica', '19 km z Kežmarku', 'Grandhotel Praha, Hotel Lomnica a stanica lanovky pod Lomnickým štítom'],
  ['strbske-pleso', 'Štrbské Pleso', '38 km z Kežmarku', 'Grand Hotel Kempinski High Tatras, Hotel Patria a panoráma jazera Štrbské pleso'],
  ['spisska-bela', 'Spišská Belá', '7 km z Kežmarku', 'Kaštieľ Strážky, Beliansky rybník a historické centrum Spišskej Belej'],
  ['stara-lubovna', 'Stará Ľubovňa', '35 km z Kežmarku', 'Ľubovniansky hrad, skanzen pod hradom a kúpele Vyšné Ružbachy'],
  ['levoca', 'Levoča', '27 km z Kežmarku', 'Bazilika sv. Jakuba, historická radnica na námestí Majstra Pavla a Mariánska hora'],
  ['spisska-nova-ves', 'Spišská Nová Ves', '36 km z Kežmarku', 'Najdlhšie šošovkovité námestie, Reduta a brána do Slovenského raja'],
  ['svit', 'Svit', '22 km z Kežmarku', 'Podtatranské svadobné sály, Lopušná dolina a Batizovce'],
  ['liptovsky-mikulas', 'Liptovský Mikuláš', '68 km po diaľnici D1', 'Liptovská Mara, Demänovská dolina a svadobné rezorty na Liptove'],
  ['zdiar-a-belianske-tatry', 'Ždiar a Belianske Tatry', '24 km z Kežmarku', 'Bachledka, Chodník korunami stromov a goralské svadby pod Belianskymi Tatrami'],
  ['vrbov', 'Vrbov', '7 km z Kežmarku', 'Thermal Park Vrbov a tradičné spišské svadobné hostiny'],
  ['velka-lomnica', 'Veľká Lomnica', '8 km z Kežmarku', 'Black Stork Golf Resort Veľká Lomnica a tatranské hotelové rezorty'],
  ['podolinec', 'Podolínec', '20 km z Kežmarku', 'Historické piaristické kláštorné námestie a svadby na hornom Spiši'],
  ['spisske-podhradie', 'Spišské Podhradie', '40 km z Kežmarku', 'Spišský hrad (UNESCO), Spišská Kapitula a kaštieľ Bijacovce'],
  ['presov', 'Prešov', '82 km po diaľnici D1', 'Historická Hlavná ulica, Konkatedrála sv. Mikuláša a šarišské kaštiele'],
  ['kosice', 'Košice', '115 km po diaľnici D1', 'Dóm sv. Alžbety, Hlavná ulica, Hotel DoubleTree a medzinárodné letisko Košice'],
  ['sabinov', 'Sabinov', '72 km z Kežmarku', 'Historické filmové námestie a svadobné sály v regióne Šariš'],
  ['bardejov', 'Bardejov', '88 km z Kežmarku', 'Radničné námestie UNESCO a Bardejovské Kúpele'],
  ['lipany', 'Lipany', '56 km z Kežmarku', 'Horný Šariš, Kamenica a svadobné kultúrne sály'],
  ['humenne', 'Humenné', '145 km z Kežmarku', 'Renesančný kaštieľ v Humennom a podujatia na Zemplíne'],
  ['michalovce', 'Michalovce', '165 km z Kežmarku', 'Zemplínska šírava, Vinné jazero a zemplínske svadobné rezorty'],
  ['ruzomberok', 'Ružomberok', '92 km po D1', 'Vlkolínec UNESCO, Malinô Brdo a kaštiele dolného Liptova'],
  ['jasna-nizke-tatry', 'Jasná a Nízke Tatry', '82 km z Kežmarku', 'Demänovská dolina, Wellness Hotel Grand Jasná a horské eventy'],
  ['martin', 'Martin', '132 km z Kežmarku', 'Turčianska záhradka, kaštiele v Turci a spoločenské galavečery'],
  ['zilina', 'Žilina', '158 km po D1', 'Mariánske námestie, Budatínsky hrad a kaštieľ Gbeľany'],
  ['banska-bystrica', 'Banská Bystrica', '142 km cez Čertovicu alebo Donovaly', 'Námestie SNP, kaštieľ Halič a reprezentatívne podujatia na strednom Slovensku'],
  ['zvolen', 'Zvolen', '162 km z Kežmarku', 'Zvolenský zámok, Sliač a luxusný zámocký hotel Vígľaš'],
  ['brezno', 'Brezno', '96 km z Kežmarku', 'Tále, Bystrá a horské svadobné rezorty na Horehroní'],
  ['dolny-kubin-orava', 'Dolný Kubín a Orava', '118 km z Kežmarku', 'Oravský hrad, Kubínska hoľa a tradičné oravské svadby'],
  ['trencin', 'Trenčín', '235 km po D1', 'Trenčiansky hrad, Hotel Elizabeth a celoslovenské VIP akcie'],
  ['trnava', 'Trnava', '315 km po D1', 'Historické centrum Trnavy, Smolenický zámok a vinárske kaštiele'],
  ['bratislava', 'Bratislava', '355 km po D1', 'Bratislavský hrad, nábrežie Dunaja a diaľkové VIP transfery po celom Slovensku']
];

/* 30 Slovak High-Intent Keyword Topic Pages (/preprava/<slug>/) */
const SK_KEYWORDS = [
  ['prenajom-limuziny-kezmarok', 'Prenájom limuzíny Kežmarok', 'Priamy prenájom bielej stretch limuzíny Ford Excursion XXL, Lincoln Town Car a čierneho sedanu Lexus LS priamo zo sídla Ivana Stodolu 2346/48 v Kežmarku.', 'ford-excursion-limuzina-kezmarok'],
  ['svadobna-limuzina-kezmarok', 'Svadobná limuzína Kežmarok', 'Exkluzívna svadobná limuzína v Kežmarku s kvetinovou výzdobou, osobným šoférom v obleku a prípitkom pre mladomanželov.', 'ford-excursion-limuzina-kastiel-strazky'],
  ['svadobne-auto-so-soferom-kezmarok', 'Svadobné auto so šoférom Kežmarok', 'Reprezentatívne svadobné auto so šoférom — od monumentálnej stretch limuzíny až po čierny sedan Lexus LS s kvetinovým srdcom na kapote.', 'lexus-ls-svadobna-vip-limuzina'],
  ['prenajom-limuziny-poprad', 'Prenájom limuzíny Poprad', 'Rýchle pristavenie luxusnej limuzíny do Popradu a Spišskej Soboty do 15 minút z nášho sídla v Kežmarku. Cena dohodou.', 'flotila-limuzin-ford-excursion-lincoln-kezmarok'],
  ['svadobna-limuzina-poprad', 'Svadobná limuzína Poprad', 'Biela svadobná stretch limuzína pre svadby v Poprade, Spišskej Sobote a okolí s kompletným svadobným servisom.', 'lincoln-town-car-stretch-limuzina-kezmarok'],
  ['limuzina-vysoke-tatry', 'Limuzína Vysoké Tatry', 'Luxusná limuzína so šoférom pre hotely a rezorty vo Vysokých Tatrách — Štrbské Pleso, Starý Smokovec a Tatranská Lomnica.', 'ford-excursion-limuzina-kastiel-strazky'],
  ['svadba-vo-vysokych-tatrach-limuzina', 'Svadba vo Vysokých Tatrách — limuzína', 'Dokonalá svadobná limuzína pre horské svadby a fotenie s panorámou štítov Vysokých Tatier.', 'ford-excursion-limuzina-kezmarok'],
  ['prenajom-limuziny-spis', 'Prenájom limuzíny Spiš', 'Pokrývame celý región Spiš — Kežmarok, Spišská Belá, Levoča, Spišská Nová Ves, Spišský hrad aj Stará Ľubovňa.', 'flotila-limuzin-ford-excursion-lincoln-kezmarok'],
  ['limuzina-stara-lubovna', 'Limuzína Stará Ľubovňa', 'Prenájom svadobnej a slávnostnej limuzíny pre Starú Ľubovňu, Ľubovniansky hrad a Vyšné Ružbachy.', 'lincoln-town-car-stretch-limuzina-kezmarok'],
  ['limuzina-levoca-spisska-nova-ves', 'Limuzína Levoča a Spišská Nová Ves', 'Luxusná stretch limuzína so šoférom pre svadby, stužkové a oslavy v Levoči a Spišskej Novej Vsi.', 'ford-excursion-limuzina-kezmarok'],
  ['ford-excursion-stretch-limuzina', 'Ford Excursion Stretch Limuzína prenájom', 'Monumentálna biela americká XXL SUV limuzína Ford Excursion Stretch — neprehliadnuteľná dominanta každej svadby a párty.', 'ford-excursion-limuzina-kezmarok'],
  ['lincoln-town-car-limuzina-prenajom', 'Lincoln Town Car Limuzína prenájom', 'Nestarnúca klasika Lincoln Town Car Stretch s bielou kožou, podsvieteným barom a čierno-bielou eleganciou.', 'lincoln-town-car-stretch-limuzina-kezmarok'],
  ['lexus-ls-svadobne-auto-so-soferom', 'Lexus LS svadobné auto so šoférom', 'Čierny luxusný sedan Lexus LS so svadobnou výzdobou — ideálny pre ženícha, svedkov alebo VIP biznis klientelu.', 'lexus-ls-svadobna-vip-limuzina'],
  ['biela-svadobna-limuzina-s-vyzdobou', 'Biela svadobná limuzína s výzdobou', 'Autentická kvetinová výzdoba kapoty, stuhy a dokonale vyleštená biela karoséria pre váš veľký deň.', 'ford-excursion-limuzina-kastiel-strazky'],
  ['xxl-suv-limuzina-na-prenajom', 'XXL SUV limuzína na prenájom', 'Obrovský priestor, masívna chrómová maska a skutočný americký SUV charakter limuzíny Ford Excursion XXL.', 'flotila-limuzin-ford-excursion-lincoln-kezmarok'],
  ['limuzina-na-stuzkovu-kezmarok-poprad', 'Limuzína na stužkovú Kežmarok a Poprad', 'Hviezdny príchod maturantov na stužkovú slávnosť s hudbou, LED osvetlením a fotením pred sálou.', 'flotila-limuzin-ford-excursion-lincoln-kezmarok'],
  ['limuzina-na-rozlucku-so-slobodou-tatry', 'Limuzína na rozlúčku so slobodou Tatry', 'Večerná párty jazda s podsvieteným barom a bezpečným odvozom pre dámsku aj pánsku rozlúčku so slobodou.', 'lincoln-limuzina-interier-led-bar'],
  ['party-limuzina-s-barom-a-led', 'Párty limuzína s barom a LED stropom', 'Nahladnite do interiéru s bielou kožou, zrkadlovým LED stropom, krištáľovými pohármi a kvalitným ozvučením.', 'lincoln-limuzina-interier-led-bar'],
  ['limuzina-na-narodeniny-a-jubileum', 'Limuzína na narodeniny a jubileum', 'Originálne darčekové prekvapenie na 18., 30., 40., 50. narodeniny alebo výročie svadby.', 'lincoln-limuzina-interier-led-bar'],
  ['vip-preprava-osob-vysoke-tatry', 'VIP preprava osôb Vysoké Tatry', 'Diskrétny osobný šofér pre hotelových hostí, kongresy a súkromné podujatia v celých Tatrách.', 'lexus-ls-svadobna-vip-limuzina'],
  ['limuzina-na-ples-a-galavecer', 'Limuzína na ples a galavečer', 'Príďte na ples v štýle červeného koberca — šofér vám otvorí dvere priamo pred vstupom a bezpečne vás odvezie domov.', 'lincoln-town-car-stretch-limuzina-kezmarok'],
  ['prenajom-limuziny-so-soferom-slovensko', 'Prenájom limuzíny so šoférom po celom Slovensku', 'Zo základne pod Tatrami vyrážame na objednávku kamkoľvek na východné, stredné aj západné Slovensko.', 'ford-excursion-limuzina-kezmarok'],
  ['transfer-letisko-poprad-tatry', 'VIP transfer Letisko Poprad-Tatry (TAT)', 'Okamžité pristavenie limuzíny pri prílete súkromného alebo pravidelného letu na letisku Poprad-Tatry.', 'lexus-ls-svadobna-vip-limuzina'],
  ['transfer-letisko-krakov-kezmarok-tatry', 'Letiskový transfer Krakov (KRK) — Kežmarok a Tatry', 'Pohodlná súkromná preprava medzi letiskom Jana Pavla II. v Krakove, Kežmarkom a hotelmi vo Vysokých Tatrách.', 'lexus-ls-svadobna-vip-limuzina'],
  ['transfer-letisko-kosice-poprad-tatry', 'Letiskový transfer Košice (KSC) — Poprad a Tatry', 'Priamy diaľničný transfer so sledovaním letu z letiska Košice priamo pred váš hotel pod Tatrami.', 'lexus-ls-svadobna-vip-limuzina'],
  ['transfer-letisko-vieden-bratislava-tatry', 'VIP transfer Letisko Viedeň (VIE) a Bratislava — Tatry', 'Diaľkový komfortný transfer v limuzíne Lexus LS z Viedne Schwechat alebo Bratislavy do Vysokých Tatier.', 'lexus-ls-svadobna-vip-limuzina'],
  ['limuzina-pre-nevestu-a-zenicha', 'Dvojica limuzín pre nevestu a ženícha', 'Jedinečná možnosť objednať naraz bielu stretch limuzínu pre nevestu a čierny Lexus LS alebo druhú limuzínu pre ženícha.', 'flotila-limuzin-ford-excursion-lincoln-kezmarok'],
  ['darcekovy-prenajom-limuziny-prekvapenie', 'Darčekový prenájom limuzíny ako prekvapenie', 'Zavolajte na +421 905 171 830 a naplánujeme presný čas a miesto prekvapenia pre vašich blízkych.', 'lincoln-limuzina-interier-led-bar'],
  ['fotenie-s-limuzinou-kastiel-strazky-tatry', 'Svadobné fotenie s limuzínou — Kaštieľ Strážky a Tatry', 'Ikonické kulisy Kaštieľa Strážky, Kežmarského hradu a Vysokých Tatier s našimi bielymi limuzínami.', 'ford-excursion-limuzina-kastiel-strazky'],
  ['luxusna-limuzina-cena-dohodou', 'Luxusná limuzína — Cena dohodou', 'Férové individuálne nacenenie každej jazdy podľa trasy, počtu hodín a zvoleného vozidla priamo s Rudolfom Nemcom.', 'ford-excursion-limuzina-kezmarok']
];

/* 25 English International & Destination SEO Pages (/en/locations/<slug>/) */
const EN_SEO_PAGES = [
  ['kezmarok-limousine-rental', 'Limousine Rental Kežmarok', 'Direct luxury stretch limousine & VIP sedan service from our Kežmarok headquarters at Ivana Stodolu 2346/48.', 'ford-excursion-limuzina-kezmarok'],
  ['poprad-limousine-service', 'Limousine Service Poprad', '15-minute limousine positioning to Poprad, Spišská Sobota, AquaCity Poprad & Poprad-Tatry Airport.', 'flotila-limuzin-ford-excursion-lincoln-kezmarok'],
  ['high-tatras-limousine-rental', 'High Tatras Limousine Rental', 'Chauffeured stretch limousines & executive Lexus LS transport across all High Tatras mountain resorts.', 'ford-excursion-limuzina-kastiel-strazky'],
  ['strbske-pleso-vip-chauffeur', 'Štrbské Pleso VIP Limousine & Chauffeur', 'Bespoke limousine arrivals for Grand Hotel Kempinski High Tatras, lakefront weddings & VIP alpine guests.', 'lexus-ls-svadobna-vip-limuzina'],
  ['tatranska-lomnica-limousine', 'Tatranská Lomnica Limousine Service', 'Wedding and luxury evening limousine rides for Grandhotel Praha, Hotel Lomnica & alpine celebrations.', 'ford-excursion-limuzina-kezmarok'],
  ['stary-smokovec-wedding-car', 'Starý Smokovec Wedding Limousine', 'White stretch limousine & floral wedding decor for mountain weddings in Starý Smokovec & Hrebienok.', 'lincoln-town-car-stretch-limuzina-kezmarok'],
  ['spis-castle-wedding-limousine', 'Spiš Region & Castle Wedding Limousine', 'Grand bridal entrances at Strážky Manor, Kežmarok Castle, Levoča & Spiš Castle UNESCO landmarks.', 'ford-excursion-limuzina-kastiel-strazky'],
  ['kosice-limousine-chauffeur', 'Košice Limousine & VIP Chauffeur', 'Stretch limousine bookings and private D1 motorway transfers serving Košice city & Košice International Airport.', 'lexus-ls-svadobna-vip-limuzina'],
  ['presov-wedding-limousine', 'Prešov Wedding & Event Limousine', 'Chauffeured Ford Excursion XXL & Lincoln Town Car stretch limousines delivered directly to Prešov.', 'ford-excursion-limuzina-kezmarok'],
  ['liptov-jasna-limousine-service', 'Liptov & Jasná Luxury Limousine', 'Private limousine & VIP chauffeur service for Jasná Low Tatras resorts and Liptovský Mikuláš venues.', 'flotila-limuzin-ford-excursion-lincoln-kezmarok'],
  ['krakow-airport-to-high-tatras-transfer', 'Kraków Airport (KRK) to High Tatras VIP Transfer', 'Door-to-door private chauffeur transfer between Kraków Airport, Kežmarok & High Tatras hotels.', 'lexus-ls-svadobna-vip-limuzina'],
  ['kosice-airport-to-high-tatras-transfer', 'Košice Airport (KSC) to High Tatras Limousine Transfer', 'Flight-tracked private executive transfer from Košice Airport directly to your High Tatras resort.', 'lexus-ls-svadobna-vip-limuzina'],
  ['poprad-tatry-airport-vip-pickup', 'Poprad-Tatry Airport (TAT) Limousine Pickup', 'Immediate tarmac-to-hotel VIP sedan or stretch limousine pickup at Poprad-Tatry Airport.', 'lexus-ls-svadobna-vip-limuzina'],
  ['vienna-airport-to-high-tatras-chauffeur', 'Vienna Airport (VIE) to High Tatras Private Chauffeur', 'Long-distance executive Lexus LS chauffeur transfer connecting Vienna International Airport and Slovakia.', 'lexus-ls-svadobna-vip-limuzina'],
  ['budapest-airport-to-high-tatras-transfer', 'Budapest Airport (BUD) to High Tatras VIP Transfer', 'Comfortable cross-border private chauffeur service from Budapest Liszt Ferenc Airport to the High Tatras.', 'lexus-ls-svadobna-vip-limuzina'],
  ['slovakia-destination-wedding-limousine', 'Destination Wedding Limousine in Slovakia', 'English-friendly wedding limousine coordination in the High Tatras & Spiš castles with Rudolf Nemec.', 'ford-excursion-limuzina-kastiel-strazky'],
  ['ford-excursion-stretch-limo-slovakia', 'Ford Excursion XXL Stretch Limo Rental Slovakia', 'Book our signature white Ford Excursion XXL SUV stretch limousine anywhere in Slovakia.', 'ford-excursion-limuzina-kezmarok'],
  ['lincoln-town-car-limo-high-tatras', 'Lincoln Town Car Stretch Limo High Tatras', 'Classic white Lincoln Town Car stretch limousine featuring white leather lounge & illuminated crystal bar.', 'lincoln-town-car-stretch-limuzina-kezmarok'],
  ['lexus-ls-executive-sedan-slovakia', 'Lexus LS Executive Chauffeur Sedan Slovakia', 'Black Lexus LS luxury hybrid V8 sedan for VIP guests, grooms & executive transfers.', 'lexus-ls-svadobna-vip-limuzina'],
  ['bachelor-party-limousine-high-tatras', 'Bachelor & Bachelorette Limousine High Tatras', 'LED mirrored ceiling, chilled crystal bar, music & private chauffeur for unforgettable Tatras party nights.', 'lincoln-limuzina-interier-led-bar'],
  ['corporate-roadshow-chauffeur-tatras', 'Corporate Event & Congress Chauffeur High Tatras', 'Reliable VIP transport for hotel congresses, executive retreats & delegations in Poprad and High Tatras.', 'lexus-ls-svadobna-vip-limuzina'],
  ['birthday-surprise-limousine-slovakia', 'Birthday & Anniversary Surprise Limousine', 'Surprise loved ones at their hotel or restaurant in the High Tatras with a private chauffeured limousine cruise.', 'lincoln-limuzina-interier-led-bar'],
  ['dual-wedding-cars-bride-and-groom', 'Dual Wedding Limousines for Bride & Groom', 'Pair our white Ford Excursion XXL & Lincoln Town Car stretch limos or black Lexus LS for the bridal party.', 'flotila-limuzin-ford-excursion-lincoln-kezmarok'],
  ['zdiar-bachledka-wedding-limousine', 'Ždiar & Belianske Tatry Wedding Limousine', 'Luxury limousine service for scenic alpine weddings in Ždiar, Bachledka & Belianske Tatry.', 'ford-excursion-limuzina-kastiel-strazky'],
  ['luxury-limousine-slovakia-price-by-agreement', 'Luxury Limousine Slovakia — Tailored Quote', 'Call +421 905 171 830 directly for a custom Price by agreement tailored to your route and hours.', 'ford-excursion-limuzina-kezmarok']
];

/* Helper: compute relative prefix ("./", "../", "../../") from routePath like "" or "sluzby" or "en/services" */
function relRoot(routePath) {
  if (!routePath) return './';
  const depth = routePath.split('/').filter(Boolean).length;
  return '../'.repeat(depth);
}

function fullUrl(routePath) {
  return routePath ? `${SITE_URL}/${routePath}/` : `${SITE_URL}/`;
}

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const PHONE_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
const PHONE_SOLID_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z"/></svg>`;
const FLAG_SK_SVG = `<svg class="kk-flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><rect y="6.67" width="30" height="6.67" fill="#0b4ea2"/><rect y="13.33" width="30" height="6.67" fill="#ee1c25"/><path d="M6 4.5h6v5.2c0 3-3 4.8-3 4.8s-3-1.8-3-4.8V4.5z" fill="#ee1c25" stroke="#fff" stroke-width="0.8"/><path d="M9 6v5M7.3 7.5h3.4M7 9.2h4" stroke="#fff" stroke-width="0.85"/></svg>`;
const FLAG_EN_SVG = `<svg class="kk-flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#012169"/><path d="M0 0l30 20M30 0L0 20" stroke="#fff" stroke-width="3.6"/><path d="M0 0l30 20M30 0L0 20" stroke="#C8102E" stroke-width="2"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6"/><path d="M15 0v20M0 10h30" stroke="#C8102E" stroke-width="3.6"/></svg>`;

function renderPicture(root, slug, alt, opts = {}) {
  const folder = opts.thumb ? 'thumbs' : 'fleet';
  const photoMeta = PHOTOS.find((p) => p.slug === slug) || PHOTOS[0];
  const w = opts.thumb ? 240 : photoMeta.width;
  const h = opts.thumb ? 240 : photoMeta.height;
  const attrs = [];
  if (opts.fetchPriority) attrs.push(`fetchpriority="${opts.fetchPriority}"`);
  if (opts.lazy) attrs.push('loading="lazy"');
  attrs.push('decoding="async"');
  return `<picture>
    <source srcset="${root}assets/img/${folder}/${slug}.webp" type="image/webp">
    <img src="${root}assets/img/${folder}/${slug}.jpg" alt="${esc(alt)}" width="${w}" height="${h}" ${attrs.join(' ')}>
  </picture>`;
}

function getNavItems(lang, root) {
  if (lang === 'en') {
    return [
      { key: 'services', label: 'Services', href: `${root}en/services/` },
      { key: 'about', label: 'About Us', href: `${root}en/about/` },
      { key: 'gallery', label: 'Gallery', href: `${root}en/gallery/` },
      { key: 'pricing', label: 'Pricing', href: `${root}en/pricing/` },
      { key: 'contact', label: 'Contact', href: `${root}en/contact/` },
      { key: 'booking', label: 'Booking', href: `${root}en/booking/` }
    ];
  }
  return [
    { key: 'services', label: 'Služby', href: `${root}sluzby/` },
    { key: 'about', label: 'O nás', href: `${root}o-nas/` },
    { key: 'gallery', label: 'Galéria', href: `${root}galeria/` },
    { key: 'pricing', label: 'Cenník', href: `${root}rezervacia/#cennik` },
    { key: 'contact', label: 'Kontakt', href: `${root}kontakt/` },
    { key: 'booking', label: 'Rezervácia', href: `${root}rezervacia/` }
  ];
}

function buildJsonLd(page) {
  const isEN = page.lang === 'en';
  const homeUrl = isEN ? `${SITE_URL}/en/` : `${SITE_URL}/`;
  const graph = [
    {
      '@type': ['AutoRental', 'LocalBusiness', 'TransportationService'],
      '@id': `${SITE_URL}/#organization`,
      name: 'KK LIMO — Rudolf Nemec',
      alternateName: ['KK LIMO Kežmarok', 'Limuzína Kežmarok Rudolf Nemec'],
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/assets/img/og-kklimo.jpg`,
      logo: `${SITE_URL}/assets/img/kklimo-logo-gold.svg`,
      telephone: '+421905171830',
      priceRange: isEN ? BRAND.priceEN : BRAND.priceSK,
      founder: {
        '@type': 'Person',
        name: 'Rudolf Nemec'
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Ivana Stodolu 2346/48',
        addressLocality: 'Kežmarok',
        postalCode: '060 01',
        addressRegion: 'Prešovský kraj',
        addressCountry: 'SK'
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: BRAND.lat,
        longitude: BRAND.lng
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59'
        }
      ],
      areaServed: [
        'Kežmarok', 'Poprad', 'Vysoké Tatry', 'Štrbské Pleso', 'Tatranská Lomnica',
        'Starý Smokovec', 'Spišská Belá', 'Stará Ľubovňa', 'Levoča', 'Spišská Nová Ves',
        'Prešov', 'Košice', 'Liptovský Mikuláš', 'Slovensko'
      ].map((city) => ({ '@type': 'City', name: city })),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: isEN ? 'Luxury Limousine Fleet — Price by Agreement' : 'Prenájom luxusných limuzín — Cena dohodou',
        itemListElement: FLEET.map((v) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isEN ? v.nameEN : v.nameSK
          },
          priceSpecification: {
            '@type': 'PriceSpecification',
            description: isEN ? BRAND.priceEN : BRAND.priceSK
          }
        }))
      }
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'KK LIMO — Rudolf Nemec',
      inLanguage: ['sk-SK', 'en']
    }
  ];

  if (page.routePath !== '' && page.routePath !== 'en') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: isEN ? 'KK LIMO Home' : 'KK LIMO Domov',
          item: homeUrl
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: page.heading || page.title,
          item: fullUrl(page.routePath)
        }
      ]
    });
  }

  if (page.faqs && page.faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a
        }
      }))
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

function renderPricingFleetSection(lang, root) {
  const isEN = lang === 'en';
  const priceText = isEN ? BRAND.priceEN : BRAND.priceSK;
  const bookBase = isEN ? `${root}en/booking/` : `${root}rezervacia/`;

  return `<div id="cennik" class="limo-pricing-list">
    ${FLEET.map((v) => {
      const vName = isEN ? v.nameEN : v.nameSK;
      const perks = isEN ? v.perksEN : v.perksSK;
      return `<article class="limo-pricing-card ashade-reveal">
        <div class="limo-pricing-card__header">
          <h3>${esc(vName)}</h3>
          <span class="kk-price-tag">${esc(priceText)}</span>
        </div>
        <div class="limo-pricing-card__photo">
          ${renderPicture(root, v.photo, vName, { lazy: true })}
        </div>
        <div class="limuziny-table-wrap">
          <table class="limuziny">
            <thead>
              <tr>
                <th>${isEN ? '1 Hour' : '1 hod'}</th>
                <th>${isEN ? '2 Hours' : '2 hod'}</th>
                <th>${isEN ? '3+ Hours' : '3+ hod'}</th>
                <th>${isEN ? 'Delivery / Route' : 'Pristavné'}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>${esc(priceText)}</td>
                <td>${esc(priceText)}</td>
                <td>${esc(priceText)}</td>
                <td>${esc(priceText)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul class="limo-pricing-card__perks">
          ${perks.map((p) => `<li>${esc(p)}</li>`).join('')}
        </ul>
        <div class="limo-pricing-card__actions">
          <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold">${PHONE_SVG}<span>${isEN ? 'Call Now' : 'Zavolať'}: ${BRAND.phoneDisplay}</span></a>
          <a href="${bookBase}?limo=${encodeURIComponent(v.id)}#booking-form" class="ashade-btn">${isEN ? 'Book Limousine' : 'Rezervovať'}</a>
        </div>
      </article>`;
    }).join('\n')}
  </div>`;
}

function renderReservationForm(lang, root) {
  const isEN = lang === 'en';
  const privacyHref = isEN ? `${root}en/privacy-policy/` : `${root}ochrana-sukromia/`;

  return `<section id="booking-form" class="ashade-form-section ashade-reveal">
    <span class="ashade-eyebrow ashade-eyebrow--gold">${isEN ? 'NON-BINDING INQUIRY • PRICE BY AGREEMENT' : 'NEZÁVÄZNÝ DOPYT • CENA DOHODOU'}</span>
    <h2>${isEN ? 'Booking Form.' : 'Objednávkový formulár.'}</h2>
    <p style="margin-bottom:28px;">${
      isEN
        ? `Prefer immediate confirmation? Call <strong>Rudolf Nemec</strong> directly at <a href="${BRAND.phoneHref}" style="color:var(--gold-light);text-decoration:underline;">${BRAND.phoneDisplay}</a> or submit the form below.`
        : `Chcete si overiť termín okamžite? Zavolajte priamo <strong>Rudolfovi Nemcovi</strong> na <a href="${BRAND.phoneHref}" style="color:var(--gold-light);text-decoration:underline;">${BRAND.phoneDisplay}</a> alebo vyplňte objednávkový formulár nižšie.`
    }</p>
    <form data-kk-form="reservation">
      <div class="ashade-form-grid">
        <div class="ashade-field">
          <label class="ashade-label" for="rf-company">${isEN ? 'Company' : 'Firma'}</label>
          <input class="ashade-input" id="rf-company" name="company" type="text" placeholder="${isEN ? 'Optional company name' : 'Voliteľné (pri firemnej akcii)'}">
        </div>
        <div class="ashade-field">
          <label class="ashade-label" for="rf-name">${isEN ? 'Contact Person' : 'Kontaktná osoba'}<span class="req">*</span></label>
          <input class="ashade-input" id="rf-name" name="name" type="text" required autocomplete="name" placeholder="${isEN ? 'Your full name' : 'Vaše meno a priezvisko'}">
        </div>
        <div class="ashade-field">
          <label class="ashade-label" for="rf-location">${isEN ? 'Event Location / Pickup' : 'Miesto konania akcie'}<span class="req">*</span></label>
          <input class="ashade-input" id="rf-location" name="location" type="text" required placeholder="${isEN ? 'e.g. Kežmarok, Poprad, High Tatras...' : 'napr. Kežmarok, Poprad, Vysoké Tatry...'}">
        </div>
        <div class="ashade-field">
          <label class="ashade-label" for="rf-email">${isEN ? 'Email' : 'Email'}</label>
          <input class="ashade-input" id="rf-email" name="email" type="email" autocomplete="email" placeholder="${isEN ? 'your@email.com (optional)' : 'vas@email.sk (voliteľné)'}">
        </div>
        <div class="ashade-field">
          <label class="ashade-label" for="rf-phone">${isEN ? 'Phone Number' : 'Telefón'}<span class="req">*</span></label>
          <input class="ashade-input" id="rf-phone" name="phone" type="tel" required autocomplete="tel" placeholder="+421 9XX XXX XXX">
        </div>
        <div class="ashade-field">
          <label class="ashade-label" for="rf-guests">${isEN ? 'Number of Guests' : 'Počet osôb'}</label>
          <input class="ashade-input" id="rf-guests" name="guests" type="text" placeholder="${isEN ? 'e.g. 6 guests' : 'napr. 8 osôb'}">
        </div>
        <div class="ashade-field">
          <label class="ashade-label" for="rf-vehicle">${isEN ? 'Limousine' : 'Limuzína'}</label>
          <div class="ashade-select-wrap">
            <select class="ashade-select-native" id="rf-vehicle" name="vehicle">
              <option value="Ford Excursion XXL Stretch Limo">Ford Excursion XXL Stretch Limo</option>
              <option value="Lincoln Town Car Stretch Limo">Lincoln Town Car Stretch Limo</option>
              <option value="Lexus LS VIP Sedan">Lexus LS VIP &amp; Svadobný Sedan</option>
              <option value="Kombinácia vozidiel (2 limuzíny)">${isEN ? 'Dual Limousine Package (2 vehicles)' : 'Kombinácia 2 vozidiel (nevesta + ženích)'}</option>
            </select>
            <button type="button" class="ashade-select-trigger" aria-expanded="false">
              <span>Ford Excursion XXL Stretch Limo</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <ul class="ashade-select-list" role="listbox"></ul>
          </div>
        </div>
        <div class="ashade-field">
          <label class="ashade-label" for="rf-purpose">${isEN ? 'Occasion' : 'Účel'}</label>
          <div class="ashade-select-wrap">
            <select class="ashade-select-native" id="rf-purpose" name="purpose">
              <option value="${isEN ? 'Wedding' : 'Svadba'}">${isEN ? 'Wedding' : 'Svadba'}</option>
              <option value="${isEN ? 'Bachelor / Bachelorette Party' : 'Rozlúčka so slobodou'}">${isEN ? 'Bachelor / Bachelorette Party' : 'Rozlúčka so slobodou'}</option>
              <option value="${isEN ? 'Birthday Party' : 'Narodeninová párty'}">${isEN ? 'Birthday Party' : 'Narodeninová párty'}</option>
              <option value="${isEN ? 'Prom / Gala Ball' : 'Stužková / Ples'}">${isEN ? 'Prom / Gala Ball' : 'Stužková / Ples'}</option>
              <option value="${isEN ? 'Corporate / VIP Event' : 'Firemná akcia'}">${isEN ? 'Corporate / VIP Event' : 'Firemná akcia'}</option>
              <option value="${isEN ? 'Airport Transfer' : 'Letiskový transfer'}">${isEN ? 'Airport Transfer' : 'Letiskový transfer'}</option>
              <option value="${isEN ? 'Scenic Joyride' : 'Len tak'}">${isEN ? 'Scenic Joyride' : 'Len tak'}</option>
            </select>
            <button type="button" class="ashade-select-trigger" aria-expanded="false">
              <span>${isEN ? 'Wedding' : 'Svadba'}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <ul class="ashade-select-list" role="listbox"></ul>
          </div>
        </div>
        <div class="ashade-field">
          <label class="ashade-label" for="rf-datetime">${isEN ? 'Date & Time' : 'Dátum a čas'}<span class="req">*</span></label>
          <div class="kk-dtp-wrap">
            <input class="ashade-input" id="rf-datetime" name="datetime" type="text" required readonly placeholder="${isEN ? 'Select date and time' : 'Vyberte dátum a čas'}">
            <div class="kk-dtp-popover" role="dialog" aria-label="${isEN ? 'Date and time picker' : 'Výber dátumu a času'}"></div>
          </div>
        </div>
        <div class="ashade-field">
          <label class="ashade-label" for="rf-hours">${isEN ? 'Estimated Hours / Route' : 'Počet hodín'}<span class="req">*</span></label>
          <input class="ashade-input" id="rf-hours" name="hours" type="text" required placeholder="${isEN ? 'e.g. 3 hours (Price by agreement)' : 'napr. 3 hodiny (Cena dohodou)'}">
        </div>
        <div class="ashade-field ashade-field--full">
          <label class="ashade-label" for="rf-message">${isEN ? 'Special Requests' : 'Špeciálne požiadavky'}</label>
          <textarea class="ashade-textarea" id="rf-message" name="message" placeholder="${isEN ? 'Wedding floral color, route stops, drinks in the bar...' : 'Špeciálne požiadavky (výzdoba, trasa, nápoje v bare...)'}"></textarea>
        </div>
        <div class="ashade-field ashade-field--full">
          <label class="ashade-checkbox-label">
            <input class="ashade-checkbox" type="checkbox" name="gdpr" required>
            <span>${
              isEN
                ? `I agree to the <a href="${privacyHref}">processing of personal data</a> for booking quotation.`
                : `Súhlas so <a href="${privacyHref}">spracovaním osobných údajov</a> za účelom cenovej ponuky.`
            }</span>
          </label>
        </div>
      </div>
      <div class="ashade-btn-group" style="margin-top:26px;">
        <button type="submit" class="ashade-btn">${isEN ? 'Send Booking via WhatsApp' : 'Rezervovať (WhatsApp)'}</button>
        <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold">${PHONE_SVG}<span>${isEN ? 'Call Rudolf Nemec' : 'Zavolať ihneď'}: ${BRAND.phoneDisplay}</span></a>
      </div>
      <div class="ashade-form-feedback" role="status" aria-live="polite"></div>
    </form>
  </section>`;
}

function renderSeoKeywordHubFooterBlock(lang, root) {
  const isEN = lang === 'en';
  const homeHref = isEN ? `${root}en/` : `${root}`;
  const sitemapPageHref = isEN ? `${root}en/sitemap/` : `${root}mapa-stranky/`;

  if (isEN) {
    const sample = EN_SEO_PAGES.slice(0, 14);
    return `<section class="kk-seo-hub ashade-reveal" aria-label="Service areas and keywords">
      <span class="ashade-eyebrow ashade-eyebrow--gold">SERVICE AREAS • HIGH TATRAS &amp; SLOVAKIA</span>
      <h3>Luxury Limousine Chauffeur Coverage</h3>
      <p>All regional and airport limousine routes are operated directly from our headquarters in Kežmarok (<a href="${homeHref}" style="color:var(--gold-light);text-decoration:underline;">KK LIMO — Main Luxury Limousine Page</a>) by <strong>Rudolf Nemec</strong> at <strong>${BRAND.priceEN}</strong>.</p>
      <div class="kk-seo-pills">
        <a class="kk-seo-pill" href="${homeHref}">KK LIMO Slovakia — Main Page</a>
        ${sample.map(([slug, label]) => `<a class="kk-seo-pill" href="${root}en/locations/${slug}/">${esc(label)}</a>`).join('\n')}
        <a class="kk-seo-pill" href="${sitemapPageHref}" style="border-color:var(--gold);color:var(--gold-light);">View Full Service Directory →</a>
      </div>
    </section>`;
  }

  const topCities = SK_LOCATIONS.slice(0, 12);
  const topKeywords = SK_KEYWORDS.slice(0, 10);
  return `<section class="kk-seo-hub ashade-reveal" aria-label="Pôsobnosť a kľúčové lokality">
    <span class="ashade-eyebrow ashade-eyebrow--gold">PÔSOBNOSŤ KK LIMO • KEŽMAROK • TATRY • CELÉ SLOVENSKO</span>
    <h3>Prenájom luxusnej limuzíny vo vašom meste</h3>
    <p>Všetky jazdy zabezpečuje priamo <strong>Rudolf Nemec</strong> zo sídla <strong>${BRAND.address}</strong> (<a href="${homeHref}" style="color:var(--gold-light);text-decoration:underline;">KK LIMO — Hlavná stránka prenájmu limuzín</a>) s individuálnym nacenením <strong>Cena dohodou</strong>.</p>
    <div class="kk-seo-pills">
      <a class="kk-seo-pill" href="${homeHref}">Prenájom limuzíny KK LIMO — Domov</a>
      ${topCities.map(([slug, city]) => `<a class="kk-seo-pill" href="${root}lokality/${slug}/">Limuzína ${esc(city)}</a>`).join('\n')}
      ${topKeywords.map(([slug, kw]) => `<a class="kk-seo-pill" href="${root}preprava/${slug}/">${esc(kw)}</a>`).join('\n')}
      <a class="kk-seo-pill" href="${sitemapPageHref}" style="border-color:var(--gold);color:var(--gold-light);">Celá mapa stránok a lokalít (120+) →</a>
    </div>
  </section>`;
}

function renderShell(page) {
  const isEN = page.lang === 'en';
  const root = relRoot(page.routePath);
  const navItems = getNavItems(page.lang, root);
  const homeHref = isEN ? `${root}en/` : `${root}`;
  const skUrl = fullUrl(page.altSK ?? '');
  const enUrl = fullUrl(page.altEN ?? 'en');
  const skRelHref = `${root}${page.altSK ? page.altSK + '/' : ''}`;
  const enRelHref = `${root}${page.altEN ? page.altEN + '/' : 'en/'}`;
  const sitemapHref = isEN ? `${root}en/sitemap/` : `${root}mapa-stranky/`;
  const privacyHref = isEN ? `${root}en/privacy-policy/` : `${root}ochrana-sukromia/`;
  const bookingHref = isEN ? `${root}en/booking/` : `${root}rezervacia/`;

  const bodyClass = page.isHome ? 'is-home' : 'has-spotlight';

  return `<!DOCTYPE html>
<html lang="${isEN ? 'en' : 'sk'}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}">
  <meta name="keywords" content="${esc(page.keywords)}">
  <meta name="author" content="Rudolf Nemec — KK LIMO Kežmarok">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="geo.region" content="SK-PV">
  <meta name="geo.placename" content="Kežmarok">
  <meta name="geo.position" content="${BRAND.lat};${BRAND.lng}">
  <meta name="ICBM" content="${BRAND.lat}, ${BRAND.lng}">
  <meta name="theme-color" content="#000000">
  <link rel="icon" type="image/svg+xml" href="${root}favicon.svg">
  <link rel="canonical" href="${fullUrl(page.routePath)}">
  <link rel="alternate" hreflang="sk" href="${skUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${skUrl}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="KK LIMO — Rudolf Nemec">
  <meta property="og:locale" content="${isEN ? 'en_US' : 'sk_SK'}">
  <meta property="og:title" content="${esc(page.title)}">
  <meta property="og:description" content="${esc(page.description)}">
  <meta property="og:url" content="${fullUrl(page.routePath)}">
  <meta property="og:image" content="${SITE_URL}/assets/img/og-kklimo.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(page.title)}">
  <meta name="twitter:description" content="${esc(page.description)}">
  <meta name="twitter:image" content="${SITE_URL}/assets/img/og-kklimo.jpg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;700&family=Roboto+Condensed:wght@400;700&family=Roboto:wght@700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${root}assets/css/styles.css">
  <script type="application/ld+json">${buildJsonLd(page)}</script>
</head>
<body class="${bodyClass}">
  <div class="ashade-page-transition" aria-hidden="true"></div>

  <!-- Top Transparent Header (1:1 luxlimo.sk) -->
  <header class="ashade-header">
    <div class="ashade-header__inner">
      <a href="${homeHref}" class="ashade-logo" aria-label="KK LIMO — Rudolf Nemec">
        <img src="${root}assets/img/kklimo-logo-gold.svg" alt="KK LIMO — Rudolf Nemec Kežmarok" width="132" height="58">
      </a>
      <nav class="ashade-nav" aria-label="${isEN ? 'Main navigation' : 'Hlavná navigácia'}">
        <ul class="ashade-nav__list">
          ${navItems.map((item) => `<li class="ashade-nav__item"><a href="${item.href}" class="ashade-nav__link${page.activeNav === item.key ? ' is-active' : ''}">${esc(item.label)}</a></li>`).join('\n          ')}
        </ul>
        <a href="${BRAND.phoneHref}" class="ashade-header-call" id="header-call-btn">
          ${PHONE_SVG}
          <span>${BRAND.phoneDisplay}</span>
        </a>
        <button type="button" class="ashade-mobile-menu-button" id="ashade-mobile-open" aria-label="${isEN ? 'Open menu' : 'Otvoriť menu'}" aria-expanded="false" aria-controls="ashade-mobile-menu">
          <span></span><span></span><span></span>
        </button>
      </nav>
    </div>
  </header>

  <!-- Fullscreen Mobile Menu Overlay (<dialog>, 1:1 luxlimo.sk .ashade-mobile-menu) -->
  <dialog class="ashade-mobile-menu" id="ashade-mobile-menu" aria-label="${isEN ? 'Mobile navigation' : 'Mobilná navigácia'}">
    <div class="ashade-mobile-menu__inner">
      <div class="ashade-mobile-menu__top">
        <a href="${homeHref}">
          <img src="${root}assets/img/kklimo-logo-gold.svg" alt="KK LIMO" width="125" height="56">
        </a>
        <button type="button" class="ashade-mobile-menu__close" id="ashade-mobile-close" aria-label="${isEN ? 'Close menu' : 'Zavrieť menu'}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <ul class="ashade-mobile-menu__list">
        ${navItems.map((item) => `<li><a href="${item.href}" class="ashade-mobile-menu__link${page.activeNav === item.key ? ' is-active' : ''}">${esc(item.label)}</a></li>`).join('\n        ')}
      </ul>
      <div class="ashade-mobile-menu__cta">
        <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold" style="width:100%;">${PHONE_SVG}<span>${isEN ? 'Call' : 'Zavolať'}: ${BRAND.phoneDisplay}</span></a>
      </div>
    </div>
  </dialog>

  ${page.isHome ? page.bodyHtml : `
  ${page.bgPhoto ? `<div class="ashade-page-background" style="background-image:url('${root}assets/img/fleet/${page.bgPhoto}.webp')" aria-hidden="true"></div>` : ''}

  <!-- Desktop Left Rotated Vertical Title Rail (1:1 luxlimo.sk) -->
  <div class="ashade-page-title-wrap" aria-hidden="true">
    <div class="ashade-page-title">
      <span>${esc(page.railEyebrow)}</span>
      ${esc(page.railTitle)}
    </div>
  </div>

  <!-- Desktop Right Rotated Vertical Back to Top Rail -->
  <div class="ashade-back-wrap">
    <button type="button" class="ashade-back" id="ashade-back-to-top" aria-label="${isEN ? 'Back to top' : 'Späť nahor'}">
      <span class="ashade-back__small">${isEN ? 'Scroll' : 'Posunúť'}</span>
      <span class="ashade-back__main">${isEN ? 'Back to Top' : 'Back to Top'}</span>
    </button>
  </div>

  <main class="ashade-content-wrap">
    <!-- Mobile Centered Horizontal Title above Hairline (1:1 mobile luxlimo.sk) -->
    <div class="ashade-mobile-title-wrap">
      <span class="ashade-mobile-title-eyebrow">${esc(page.railEyebrow)}</span>
      <span class="ashade-mobile-title-heading">${esc(page.railTitle)}</span>
    </div>
    ${page.bodyHtml}
  </main>

  <footer class="ashade-footer">
    <div class="ashade-socials">
      <a href="${BRAND.phoneHref}">${BRAND.phoneDisplay}</a>
      <a href="${BRAND.whatsappHref}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <a href="${sitemapHref}">${isEN ? 'Sitemap & Locations' : 'Mapa stránky'}</a>
      <a href="${privacyHref}">${isEN ? 'Privacy' : 'GDPR'}</a>
    </div>
    <div>COPYRIGHT © 2026 KK LIMO — RUDOLF NEMEC (${BRAND.address}). ${isEN ? 'ALL RIGHTS RESERVED.' : 'VŠETKY PRÁVA VYHRADENÉ.'}</div>
  </footer>

  <!-- Sticky Bottom-Right White Contact & Call Bar (.contactBox.sticky2 — 1:1 luxlimo.sk) -->
  <div class="contactBox sticky2" role="region" aria-label="${isEN ? 'Quick booking and phone call' : 'Rýchla rezervácia a telefón'}">
    <a href="${bookingHref}" class="contactBox__reserve">${isEN ? 'BOOKING' : 'REZERVÁCIA'}</a>
    <a href="${BRAND.phoneHref}" class="contactBox__phone">
      <span>${BRAND.phoneCompact}</span>
      ${PHONE_SOLID_SVG}
    </a>
  </div>
  `}

  <!-- Floating SK / EN Language Switcher (Default SK, Additional EN) -->
  <div class="kk-lang-switcher">
    <button type="button" class="kk-lang-switcher__btn" aria-expanded="false" aria-label="${isEN ? 'Switch language' : 'Zmeniť jazyk'}">
      ${isEN ? FLAG_EN_SVG : FLAG_SK_SVG}
      <span>${isEN ? 'EN' : 'SK'}</span>
      <span class="kk-lang-switcher__chevron">▲</span>
    </button>
    <ul class="kk-lang-switcher__menu">
      <li><a href="${skRelHref}" class="${!isEN ? 'is-current' : ''}" hreflang="sk">${FLAG_SK_SVG}<span>Slovenčina</span></a></li>
      <li><a href="${enRelHref}" class="${isEN ? 'is-current' : ''}" hreflang="en">${FLAG_EN_SVG}<span>English</span></a></li>
    </ul>
  </div>

  <!-- Desktop Magnetic Circular Cursor -->
  <div class="ashade-cursor" id="ashade-cursor" aria-hidden="true"></div>

  <script src="${root}assets/js/main.js" defer></script>
</body>
</html>`;
}

const pages = [];

/* ==========================================================================
   1. HOMEPAGES: SLOVAK (DEFAULT /) & ENGLISH (/en/)
   ========================================================================== */
function buildHomePage(lang) {
  const isEN = lang === 'en';
  const routePath = isEN ? 'en' : '';
  const root = relRoot(routePath);
  const servicesHref = isEN ? `${root}en/services/` : `${root}sluzby/`;
  const contactHref = isEN ? `${root}en/contact/` : `${root}kontakt/`;
  const sitemapHref = isEN ? `${root}en/sitemap/` : `${root}mapa-stranky/`;

  const slidesHtml = PHOTOS.map((p, idx) => {
    const alt = isEN ? p.captionEN : p.captionSK;
    return `<div class="ashade-kenburns__slide${idx === 0 ? ' is-active' : ''}" data-portrait-center="${p.portraitCenter}">
      ${renderPicture(root, p.slug, alt, {
        fetchPriority: idx === 0 ? 'high' : 'low',
        lazy: idx > 1
      })}
    </div>`;
  }).join('\n');

  const bodyHtml = `
  <div class="ashade-home-background">
    <div class="ashade-kenburns" id="ashade-kenburns">
      ${slidesHtml}
    </div>
  </div>

  <main class="ashade-home-stage">
    <h1 class="ashade-home-h1">${
      isEN
        ? `KK LIMO — Luxury Limousine Rental Kežmarok, High Tatras &amp; Slovakia • Rudolf Nemec • ${BRAND.priceEN}`
        : `KK LIMO — Prenájom luxusnej limuzíny Kežmarok, Poprad, Vysoké Tatry a celé Slovensko • Rudolf Nemec • Cena dohodou`
    }</h1>

    <!-- Left Vertical Hairline & Rotated 90° CCW Link (1:1 luxlimo.sk) -->
    <div class="ashade-home-rail ashade-home-rail--left">
      <div class="ashade-home-link-wrap">
        <a href="${servicesHref}" class="ashade-home-link" id="home-services-link">
          <span class="ashade-home-link__eyebrow">${
            isEN ? 'LUXURY LIMOUSINE RENTAL ACROSS SLOVAKIA' : 'PRENÁJOM LUXUSNEJ LIMUZÍNY PO CELOM SLOVENSKU'
          }</span>
          <span class="ashade-home-link__title">${isEN ? 'SERVICES' : 'SLUŽBY'}</span>
        </a>
      </div>
    </div>

    <!-- Right Vertical Hairline & Rotated 90° CCW Link (1:1 luxlimo.sk) -->
    <div class="ashade-home-rail ashade-home-rail--right">
      <div class="ashade-home-link-wrap">
        <a href="${contactHref}" class="ashade-home-link" id="home-contact-link">
          <span class="ashade-home-link__eyebrow">${
            isEN ? 'RUDOLF NEMEC • PRICE BY AGREEMENT' : 'RUDOLF NEMEC • CENA DOHODOU'
          }</span>
          <span class="ashade-home-link__title">${isEN ? 'CONTACT' : 'KONTAKT'}</span>
        </a>
      </div>
    </div>

    <div class="ashade-home-cta-bar">
      <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold" id="home-call-cta">
        ${PHONE_SVG}
        <span>${isEN ? 'Call' : 'Zavolať'}: ${BRAND.phoneCompact}</span>
      </a>
      <button type="button" class="ashade-slider-toggle" id="ashade-slider-toggle" aria-label="${isEN ? 'Pause background slideshow' : 'Pozastaviť prezentáciu pozadia'}"></button>
    </div>
  </main>

  <footer class="ashade-footer">
    <div class="ashade-socials">
      <a href="${BRAND.phoneHref}" title="${BRAND.phoneDisplay}">Tel</a>
      <a href="${BRAND.whatsappHref}" target="_blank" rel="noopener noreferrer">WA</a>
      <a href="${sitemapHref}">${isEN ? 'Locations' : 'Lokality'}</a>
    </div>
    <div>COPYRIGHT © 2026 KK LIMO — RUDOLF NEMEC. ${isEN ? 'ALL RIGHTS RESERVED.' : 'VŠETKY PRÁVA VYHRADENÉ.'}</div>
  </footer>`;

  pages.push({
    routePath,
    lang,
    isHome: true,
    altSK: '',
    altEN: 'en',
    priority: isEN ? '0.95' : '1.0',
    changefreq: 'weekly',
    title: isEN ? BRAND.fullTitleEN : BRAND.fullTitleSK,
    description: isEN
      ? 'KK LIMO (Rudolf Nemec, Ivana Stodolu 2346/48, Kežmarok) — chauffeured Ford Excursion XXL stretch limo, Lincoln Town Car stretch & Lexus LS VIP wedding sedan across High Tatras, Poprad & Slovakia. Call +421 905 171 830. Price by agreement.'
      : 'KK LIMO (Rudolf Nemec, Ivana Stodolu 2346/48, 060 01 Kežmarok) — prenájom luxusnej limuzíny Ford Excursion XXL Stretch, Lincoln Town Car Stretch a Lexus LS po celom Slovensku, v Kežmarku, Poprade a Vysokých Tatrách. Tel. +421 905 171 830. Cena dohodou.',
    keywords: isEN
      ? 'limousine Slovakia, limousine High Tatras, limousine rental Poprad, wedding limousine Kezmarok, Ford Excursion stretch limo, Lincoln Town Car limo, Lexus LS wedding car, Rudolf Nemec limousine'
      : 'prenájom limuzíny, limuzína Kežmarok, limuzína Poprad, limuzína Vysoké Tatry, svadobná limuzína, Ford Excursion limuzína, Lincoln Town Car limuzína, Lexus LS svadobné auto, Rudolf Nemec, KK LIMO, cena dohodou',
    bodyHtml
  });
}

buildHomePage('sk');
buildHomePage('en');

/* ==========================================================================
   2. SLUŽBY (/sluzby/ & /en/services/)
   ========================================================================== */
function buildServicesPage(lang) {
  const isEN = lang === 'en';
  const routePath = isEN ? 'en/services' : 'sluzby';
  const root = relRoot(routePath);

  const cardsHtml = SERVICES.map((s) => {
    const title = isEN ? s.titleEN : s.titleSK;
    const desc = isEN ? s.shortEN : s.shortSK;
    const detailHref = `${root}${isEN ? s.slugEN : s.slugSK}/`;
    const price = isEN ? BRAND.priceEN : BRAND.priceSK;
    return `<article class="shadowcore-service-card ashade-reveal">
      <div class="shadowcore-service-card__head">
        <a href="${detailHref}" class="shadowcore-service-card__image">
          ${renderPicture(root, s.thumb, title, { thumb: true, lazy: true })}
        </a>
        <div class="shadowcore-service-card__title-wrap">
          <h3><a href="${detailHref}">${esc(title)}</a></h3>
          <span class="kk-price-tag">${esc(price)}</span>
        </div>
      </div>
      <div class="shadowcore-service-card__content">
        <p>${esc(desc)}</p>
        <div class="shadowcore-service-card__footer">
          <a href="${BRAND.phoneHref}" class="shadowcore-service-card__call">${PHONE_SVG}<span>${isEN ? 'Call' : 'Zavolať'}: ${BRAND.phoneCompact}</span></a>
          <a href="${detailHref}" class="ashade-learn-more">${isEN ? 'Learn More' : 'Dozvedieť sa viac'}</a>
        </div>
      </div>
    </article>`;
  }).join('\n');

  const bodyHtml = `
    <div class="ashade-intro ashade-reveal">
      <h1>${isEN ? 'Luxury Limousine Services for Every Occasion' : 'Limuzína na každú príležitosť'}</h1>
      <p>${
        isEN
          ? `Whether you are planning a mountain wedding, milestone birthday, bachelor party, prom, or VIP airport transfer, <strong>KK LIMO — Rudolf Nemec</strong> delivers immaculate stretch limousines and executive sedans anywhere in Slovakia. Every ride is tailored with <strong>${BRAND.priceEN}</strong>.`
          : `Či už chystáte svadbu, okrúhle narodeniny, rozlúčku so slobodou, stužkovú alebo reprezentatívny firemný a letiskový transfer, <strong>KK LIMO — Rudolf Nemec</strong> pristaví luxusnú limuzínu s profesionálnym šoférom kamkoľvek na Slovensku. Každá jazda má férovú <strong>Cenu dohodou</strong>.`
      }</p>
      <div class="ashade-btn-group" style="justify-content:center;margin-top:22px;">
        <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold">${PHONE_SVG}<span>${isEN ? 'Call Now' : 'Zavolať ihneď'}: ${BRAND.phoneDisplay}</span></a>
        <a href="${isEN ? `${root}en/booking/` : `${root}rezervacia/`}" class="ashade-btn">${isEN ? 'Online Booking' : 'Rezervácia'}</a>
      </div>
    </div>

    <div class="shadowcore-service-grid">
      ${cardsHtml}
    </div>

    ${renderSeoKeywordHubFooterBlock(lang, root)}
  `;

  pages.push({
    routePath,
    lang,
    activeNav: 'services',
    altSK: 'sluzby',
    altEN: 'en/services',
    railEyebrow: isEN ? 'OUR' : 'NAŠE',
    railTitle: isEN ? 'SERVICES' : 'SLUŽBY',
    heading: isEN ? 'Services' : 'Služby',
    bgPhoto: 'ford-excursion-limuzina-kezmarok',
    priority: '0.9',
    changefreq: 'weekly',
    title: isEN
      ? 'Services — Weddings, Parties, Proms & VIP Transfers | KK LIMO Rudolf Nemec'
      : 'Služby — Svadby, Narodeniny, Rozlúčky, Stužkové a VIP Transfery | KK LIMO',
    description: isEN
      ? 'Explore KK LIMO chauffeur services: weddings, birthdays, bachelor parties, proms, corporate VIP hospitality & airport transfers. Price by agreement. Call +421 905 171 830.'
      : 'Prehľad služieb KK LIMO (Rudolf Nemec, Kežmarok): svadobná limuzína, narodeniny, rozlúčky so slobodou, stužkové, firemné akcie a letiskové transfery. Cena dohodou. Tel. +421 905 171 830.',
    keywords: 'služby limuzína, svadobná limuzína, limuzína na narodeniny, rozlúčka so slobodou limuzína, limuzína na stužkovú, firemná limuzína, letiskový transfer Kežmarok Tatry',
    bodyHtml
  });
}

buildServicesPage('sk');
buildServicesPage('en');

/* ==========================================================================
   3. SERVICE DETAIL PAGES (6 SK + 6 EN)
   ========================================================================== */
SERVICES.forEach((s) => {
  ['sk', 'en'].forEach((lang) => {
    const isEN = lang === 'en';
    const routePath = isEN ? s.slugEN : s.slugSK;
    const root = relRoot(routePath);
    const title = isEN ? s.titleEN : s.titleSK;
    const eyebrow = isEN ? s.eyebrowEN : s.eyebrowSK;
    const bullets = isEN ? s.bulletsEN : s.bulletsSK;
    const homeHref = isEN ? `${root}en/` : `${root}`;

    const bodyHtml = `
      <nav class="kk-breadcrumbs" aria-label="Breadcrumb">
        <a href="${homeHref}">${isEN ? 'KK LIMO Home' : 'KK LIMO Domov'}</a>
        <span>/</span>
        <a href="${isEN ? `${root}en/services/` : `${root}sluzby/`}">${isEN ? 'Services' : 'Služby'}</a>
        <span>/</span>
        <span>${esc(title)}</span>
      </nav>

      <section class="ashade-reveal" style="margin-bottom:48px;">
        <span class="ashade-eyebrow ashade-eyebrow--gold">${esc(eyebrow)} • ${isEN ? BRAND.priceEN.toUpperCase() : 'CENA DOHODOU'}</span>
        <h1>${esc(title)} — KK LIMO</h1>
        <p style="font-size:1.05rem;max-width:820px;">${esc(isEN ? s.shortEN : s.shortSK)}</p>
        <ul class="limo-pricing-card__perks" style="flex-direction:column;gap:12px;margin:24px 0 28px;">
          ${bullets.map((b) => `<li>${esc(b)}</li>`).join('\n')}
        </ul>
        <div class="ashade-btn-group">
          <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold">${PHONE_SVG}<span>${isEN ? 'Call Rudolf Nemec' : 'Zavolať a dohodnúť'}: ${BRAND.phoneDisplay}</span></a>
          <a href="${isEN ? `${root}en/booking/` : `${root}rezervacia/`}#booking-form" class="ashade-btn">${isEN ? 'Open Booking Form' : 'Rezervovať termín'}</a>
        </div>
      </section>

      <h2 class="ashade-reveal">${isEN ? 'Available Fleet & Pricing' : 'Vozový park a cenník pre túto službu'}</h2>
      ${renderPricingFleetSection(lang, root)}

      <div class="kk-home-funnel-banner ashade-reveal">
        <div>
          <span class="ashade-eyebrow ashade-eyebrow--gold">${isEN ? 'OFFICIAL HOMEPAGE' : 'HLAVNÁ STRÁNKA KK LIMO'}</span>
          <h3 style="margin:0;">${isEN ? 'Discover All KK LIMO Chauffeur Experiences' : 'Objavte kompletný prenájom limuzín KK LIMO Kežmarok'}</h3>
        </div>
        <div class="ashade-btn-group">
          <a href="${homeHref}" class="ashade-btn">${isEN ? 'Back to Homepage' : 'Prejsť na hlavnú stránku'}</a>
          <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold">${PHONE_SVG}<span>${BRAND.phoneDisplay}</span></a>
        </div>
      </div>

      ${renderSeoKeywordHubFooterBlock(lang, root)}
    `;

    pages.push({
      routePath,
      lang,
      activeNav: 'services',
      altSK: s.slugSK,
      altEN: s.slugEN,
      railEyebrow: eyebrow,
      railTitle: title.toUpperCase(),
      heading: title,
      bgPhoto: s.heroPhoto,
      priority: '0.88',
      changefreq: 'monthly',
      title: isEN
        ? `${title} Limousine Service — Price by Agreement | KK LIMO Rudolf Nemec`
        : `${title} — Prenájom luxusnej limuzíny (Cena dohodou) | KK LIMO Kežmarok`,
      description: isEN ? `${s.shortEN} Call Rudolf Nemec at +421 905 171 830. Price by agreement.` : `${s.shortSK} Rudolf Nemec, Kežmarok, tel. +421 905 171 830. Cena dohodou.`,
      keywords: `${title}, limuzína ${title.toLowerCase()}, KK LIMO, Rudolf Nemec, Kežmarok, Poprad, Vysoké Tatry, cena dohodou`,
      bodyHtml
    });
  });
});

/* ==========================================================================
   4. O NÁS (/o-nas/ & /en/about/)
   ========================================================================== */
function buildAboutPage(lang) {
  const isEN = lang === 'en';
  const routePath = isEN ? 'en/about' : 'o-nas';
  const root = relRoot(routePath);

  const bodyHtml = `
    <section class="ashade-reveal" style="max-width:860px;margin-bottom:56px;">
      <span class="ashade-eyebrow ashade-eyebrow--gold">${isEN ? 'A FEW WORDS ABOUT US' : 'PÁR SLOV O NÁS'}</span>
      <h1>${isEN ? 'Who Are We?' : 'Kto sme?'}</h1>
      <p>${
        isEN
          ? `<strong>KK LIMO</strong>, operated by <strong>Rudolf Nemec</strong> from our headquarters at <strong>${BRAND.address}</strong>, specializes in unforgettable luxury limousine experiences, wedding transport, and VIP chauffeur services across Kežmarok, Poprad, the High Tatras, Spiš, and all of Slovakia.`
          : `Spoločnosť <strong>KK LIMO</strong> pod vedením <strong>Rudolfa Nemca</strong> so sídlom na adrese <strong>${BRAND.address}</strong> prináša zážitkovú prepravu luxusnými americkými stretch limuzínami a reprezentatívnym svadobným sedanom pod Vysokými Tatrami aj po celom Slovensku.`
      }</p>
      <p>${
        isEN
          ? `Our fleet combines three distinctive vehicles: the monumental white <strong>Ford Excursion XXL Stretch Limo</strong>, the timeless white <strong>Lincoln Town Car Stretch Limo</strong> featuring a white leather lounge, RGB LED ceiling, and illuminated crystal bar, and the whisper-quiet black <strong>Lexus LS VIP &amp; Wedding Sedan</strong>.`
          : `Náš vozový park tvoria tri výnimočné vozidlá: neprehliadnuteľná biela SUV limuzína <strong>Ford Excursion XXL Stretch</strong>, elegantná klasická biela limuzína <strong>Lincoln Town Car Stretch</strong> s koženým J-salónom, podsvieteným barom a LED zrkadlovým stropom, a čierny reprezentatívny sedan <strong>Lexus LS</strong>.`
      }</p>
      <p>${
        isEN
          ? `Safety, spotless cleanliness, punctual arrival, and personal hospitality come first on every journey. Every booking is priced fairly and individually — <strong>${BRAND.priceEN}</strong> — directly over the phone with Rudolf Nemec.`
          : `Naším prvoradým cieľom je maximálna spokojnosť, bezpečnosť, dokonalá čistota vozidiel a osobný prístup skúseného šoféra. Každú jazdu naceníme férovo a individuálne v režime <strong>Cena dohodou</strong> podľa vašej trasy, počtu hodín a požiadaviek na výzdobu.`
      }</p>
      <div class="ashade-btn-group" style="margin-top:28px;">
        <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold">${PHONE_SVG}<span>${isEN ? 'Call Rudolf Nemec' : 'Zavolať Rudolfovi Nemcovi'}: ${BRAND.phoneDisplay}</span></a>
        <a href="${isEN ? `${root}en/gallery/` : `${root}galeria/`}" class="ashade-btn">${isEN ? 'View Photo Gallery' : 'Pozrieť fotogalériu'}</a>
      </div>
    </section>

    <h2 class="ashade-reveal">${isEN ? 'Our Fleet in Kežmarok' : 'Náš vozový park v Kežmarku'}</h2>
    ${renderPricingFleetSection(lang, root)}
    ${renderSeoKeywordHubFooterBlock(lang, root)}
  `;

  pages.push({
    routePath,
    lang,
    activeNav: 'about',
    altSK: 'o-nas',
    altEN: 'en/about',
    railEyebrow: isEN ? 'WHO ARE WE?' : 'KTO SME?',
    railTitle: isEN ? 'ABOUT US' : 'O NÁS',
    heading: isEN ? 'About Us' : 'O nás',
    bgPhoto: 'flotila-limuzin-ford-excursion-lincoln-kezmarok',
    priority: '0.85',
    changefreq: 'monthly',
    title: isEN
      ? 'About Us — Rudolf Nemec, Kežmarok Luxury Limousine Fleet | KK LIMO'
      : 'O nás — Rudolf Nemec, Prenájom limuzín Kežmarok a Vysoké Tatry | KK LIMO',
    description: isEN
      ? 'Meet KK LIMO — Rudolf Nemec, Ivana Stodolu 2346/48, 060 01 Kežmarok. Chauffeured Ford Excursion XXL stretch, Lincoln Town Car stretch & Lexus LS sedan. Call +421 905 171 830.'
      : 'Spoznajte KK LIMO — Rudolf Nemec, Ivana Stodolu 2346/48, 060 01 Kežmarok. Biela stretch limuzína Ford Excursion XXL, Lincoln Town Car a čierny Lexus LS. Tel. +421 905 171 830.',
    keywords: 'Rudolf Nemec Kežmarok, KK LIMO o nás, limuzíny Kežmarok Ivana Stodolu, vozový park limuzín',
    bodyHtml
  });
}

buildAboutPage('sk');
buildAboutPage('en');

/* ==========================================================================
   5. GALÉRIA (/galeria/ & /en/gallery/) WITH ZOOM LIGHTBOX
   ========================================================================== */
function buildGalleryPage(lang) {
  const isEN = lang === 'en';
  const routePath = isEN ? 'en/gallery' : 'galeria';
  const root = relRoot(routePath);

  const itemsHtml = PHOTOS.map((p, idx) => {
    const caption = isEN ? p.captionEN : p.captionSK;
    return `<button type="button" class="shadowcore-gallery-item ashade-reveal" data-lightbox-src="${root}assets/img/fleet/${p.slug}.jpg" data-lightbox-caption="${esc(caption)}" aria-label="${esc(caption)}">
      <div class="shadowcore-gallery-item__media">
        ${renderPicture(root, p.slug, caption, { lazy: idx > 2 })}
      </div>
      <div class="shadowcore-gallery-item__caption">
        <span>${esc(caption)}</span>
      </div>
    </button>`;
  }).join('\n');

  const bodyHtml = `
    <div class="ashade-intro ashade-reveal">
      <h1>${isEN ? 'Authentic Fleet Gallery' : 'Galéria našich limuzín'}</h1>
      <p>${
        isEN
          ? 'Real photographs of our white Ford Excursion XXL stretch limousine, Lincoln Town Car stretch limousine, illuminated crystal bar interior, and black Lexus LS wedding sedan in Kežmarok and Strážky Manor.'
          : 'Autentické zábery našich limuzín Ford Excursion XXL Stretch, Lincoln Town Car Stretch, podsvieteného interiéru s barom a čierneho svadobného sedanu Lexus LS priamo z Kežmarku a Kaštieľa Strážky.'
      }</p>
      <div class="ashade-btn-group" style="justify-content:center;margin-top:20px;">
        <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold">${PHONE_SVG}<span>${isEN ? 'Call to Book' : 'Zavolať'}: ${BRAND.phoneDisplay}</span></a>
        <a href="${isEN ? `${root}en/booking/` : `${root}rezervacia/`}" class="ashade-btn">${isEN ? 'Book Your Date' : 'Rezervácia'}</a>
      </div>
    </div>

    <div class="shadowcore-gallery-grid">
      ${itemsHtml}
    </div>

    <!-- PhotoSwipe-Style Fullscreen Zoom Lightbox -->
    <dialog class="kk-lightbox" id="kk-lightbox" aria-label="${isEN ? 'Image zoom viewer' : 'Zväčšený náhľad fotografie'}">
      <div class="kk-lightbox__shell">
        <div class="kk-lightbox__topbar">
          <span class="kk-lightbox__counter" id="kk-lightbox-counter">1 / ${PHOTOS.length}</span>
          <div class="kk-lightbox__controls">
            <button type="button" class="kk-lightbox__icon-btn" id="kk-lightbox-zoom" aria-label="Zoom">⊕</button>
            <button type="button" class="kk-lightbox__icon-btn" id="kk-lightbox-close" aria-label="${isEN ? 'Close' : 'Zavrieť'}">✕</button>
          </div>
        </div>
        <div class="kk-lightbox__stage">
          <button type="button" class="kk-lightbox__nav kk-lightbox__nav--prev" id="kk-lightbox-prev" aria-label="${isEN ? 'Previous photo' : 'Predchádzajúca fotka'}">‹</button>
          <img class="kk-lightbox__img" id="kk-lightbox-img" src="" alt="">
          <button type="button" class="kk-lightbox__nav kk-lightbox__nav--next" id="kk-lightbox-next" aria-label="${isEN ? 'Next photo' : 'Nasledujúca fotka'}">›</button>
        </div>
        <div class="kk-lightbox__bottom">
          <div class="kk-lightbox__caption" id="kk-lightbox-caption"></div>
          <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold" style="min-height:42px;padding:8px 20px;font-size:12px;">${PHONE_SVG}<span>${BRAND.phoneDisplay}</span></a>
        </div>
      </div>
    </dialog>

    ${renderSeoKeywordHubFooterBlock(lang, root)}
  `;

  pages.push({
    routePath,
    lang,
    activeNav: 'gallery',
    altSK: 'galeria',
    altEN: 'en/gallery',
    railEyebrow: isEN ? 'FLEET PHOTOS' : 'NAŠE VOZIDLÁ',
    railTitle: isEN ? 'GALLERY' : 'GALÉRIA',
    heading: isEN ? 'Gallery' : 'Galéria',
    bgPhoto: 'lincoln-limuzina-interier-led-bar',
    priority: '0.85',
    changefreq: 'weekly',
    title: isEN
      ? 'Photo Gallery — Ford Excursion XXL, Lincoln Town Car & Lexus LS | KK LIMO'
      : 'Galéria — Ford Excursion XXL, Lincoln Town Car a Lexus LS | KK LIMO Kežmarok',
    description: isEN
      ? 'View authentic interior and exterior photos of KK LIMO stretch limousines and wedding cars in Kežmarok & High Tatras. Call +421 905 171 830.'
      : 'Pozrite si autentické fotografie exteriéru a podsvieteného interiéru limuzín KK LIMO (Rudolf Nemec, Kežmarok). Tel. +421 905 171 830. Cena dohodou.',
    keywords: 'galéria limuzína, fotky limuzíny interiér bar, svadobná výzdoba limuzíny Kežmarok, Ford Excursion limuzína foto',
    bodyHtml
  });
}

buildGalleryPage('sk');
buildGalleryPage('en');

/* ==========================================================================
   6. CENNÍK (/cennik/ & /en/pricing/) + REZERVÁCIA (/rezervacia/ & /en/booking/)
   ========================================================================== */
function buildPricingPage(lang) {
  const isEN = lang === 'en';
  const routePath = isEN ? 'en/pricing' : 'cennik';
  const root = relRoot(routePath);
  const faqs = isEN
    ? [
        { q: 'How is the limousine rental price calculated?', a: 'Every ride is quoted individually as Price by agreement based on the selected vehicle (Ford Excursion XXL, Lincoln Town Car, or Lexus LS), rental duration, pickup town, and optional wedding floral decoration.' },
        { q: 'Is the professional chauffeur included?', a: 'Yes, every KK LIMO booking includes an experienced uniformed chauffeur, fuel for the agreed itinerary, and spotless preparation of the limousine.' },
        { q: 'How fast can I get a price quote?', a: 'Call Rudolf Nemec directly at +421 905 171 830 for an immediate quote and availability check.' }
      ]
    : [
        { q: 'Ako sa určuje cena prenájmu limuzíny?', a: 'Všetky jazdy naceníme férovo a individuálne (Cena dohodou) podľa vybraného vozidla (Ford Excursion XXL, Lincoln Town Car alebo Lexus LS), počtu hodín, miesta pristavenia a prípadnej svadobnej výzdoby.' },
        { q: 'Je v cene zahrnutý aj profesionálny šofér?', a: 'Áno, súčasťou každého prenájmu KK LIMO je osobný šofér v reprezentatívnom oblečení, dokonale vyčistené vozidlo a pristavenie na dohodnutú adresu.' },
        { q: 'Ako najrýchlejšie zistím voľný termín a cenu?', a: 'Stačí zavolať priamo Rudolfovi Nemcovi na +421 905 171 830 — voľný termín aj presnú sumu si dohodnete okamžite.' }
      ];

  const bodyHtml = `
    <div class="ashade-intro ashade-reveal">
      <span class="ashade-eyebrow ashade-eyebrow--gold">${isEN ? 'INDIVIDUAL QUOTES • ALL VEHICLES' : 'INDIVIDUÁLNE NACENENIE • VŠETKY VOZIDLÁ'}</span>
      <h1>${isEN ? 'Pricing — Price by Agreement' : 'Cenník — Cena dohodou'}</h1>
      <p>${
        isEN
          ? `Every wedding, celebration, and VIP transfer is unique. Call <strong>Rudolf Nemec</strong> at <a href="${BRAND.phoneHref}" style="color:var(--gold-light);text-decoration:underline;">${BRAND.phoneDisplay}</a> and receive a tailored quote within minutes.`
          : `Každá svadba, oslava aj transfer má vlastnú trasu a program. Zavolajte priamo <strong>Rudolfovi Nemcovi</strong> na číslo <a href="${BRAND.phoneHref}" style="color:var(--gold-light);text-decoration:underline;">${BRAND.phoneDisplay}</a> a dohodnite si presnú cenu na mieru.`
      }</p>
      <div class="ashade-btn-group" style="justify-content:center;margin-top:20px;">
        <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold">${PHONE_SVG}<span>${isEN ? 'Call for Quote' : 'Zavolať pre cenu'}: ${BRAND.phoneDisplay}</span></a>
        <a href="${isEN ? `${root}en/booking/` : `${root}rezervacia/`}#booking-form" class="ashade-btn">${isEN ? 'Booking Form' : 'Objednávkový formulár'}</a>
      </div>
    </div>

    ${renderPricingFleetSection(lang, root)}

    <section class="ashade-reveal">
      <h2>${isEN ? 'Frequently Asked Questions' : 'Časté otázky k cenníku'}</h2>
      <div class="kk-faq-list">
        ${faqs.map((f) => `<details class="kk-faq-item" open><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n')}
      </div>
    </section>

    ${renderSeoKeywordHubFooterBlock(lang, root)}
  `;

  pages.push({
    routePath,
    lang,
    activeNav: 'pricing',
    altSK: 'cennik',
    altEN: 'en/pricing',
    railEyebrow: isEN ? 'PRICE BY AGREEMENT' : 'CENA DOHODOU',
    railTitle: isEN ? 'PRICING' : 'CENNÍK',
    heading: isEN ? 'Pricing' : 'Cenník',
    bgPhoto: 'ford-excursion-limuzina-kastiel-strazky',
    priority: '0.88',
    changefreq: 'monthly',
    faqs,
    title: isEN
      ? 'Pricing — Price by Agreement | KK LIMO Rudolf Nemec (+421 905 171 830)'
      : 'Cenník prenájmu limuzíny — Cena dohodou | KK LIMO Rudolf Nemec',
    description: isEN
      ? 'Tailored limousine rental pricing (Price by agreement) for Ford Excursion XXL stretch, Lincoln Town Car stretch & Lexus LS VIP sedan. Call +421 905 171 830.'
      : 'Cenník prenájmu limuzín KK LIMO Kežmarok — všetky jazdy a svadby v režime Cena dohodou. Ford Excursion XXL, Lincoln Town Car a Lexus LS. Zavolajte +421 905 171 830.',
    keywords: 'cenník prenájmu limuzíny, cena limuzíny na svadbu, cena dohodou limuzína Kežmarok Poprad Tatry',
    bodyHtml
  });
}

buildPricingPage('sk');
buildPricingPage('en');

function buildBookingPage(lang) {
  const isEN = lang === 'en';
  const routePath = isEN ? 'en/booking' : 'rezervacia';
  const root = relRoot(routePath);

  const bodyHtml = `
    <div class="ashade-intro ashade-reveal">
      <h1>${isEN ? 'Limousine Fleet & Online Booking' : 'Cenník a rezervácia limuzíny'}</h1>
      <p>${
        isEN
          ? `Choose your limousine below (all packages at <strong>${BRAND.priceEN}</strong>), call <strong>${BRAND.phoneDisplay}</strong> with one tap, or complete the booking form.`
          : `Vyberte si limuzínu z nášho vozového parku (všetky jazdy v režime <strong>Cena dohodou</strong>), zavolajte jedným kliknutím na <strong>${BRAND.phoneDisplay}</strong> alebo odošlite objednávkový formulár nižšie.`
      }</p>
    </div>

    ${renderPricingFleetSection(lang, root)}
    ${renderReservationForm(lang, root)}
    ${renderSeoKeywordHubFooterBlock(lang, root)}
  `;

  pages.push({
    routePath,
    lang,
    activeNav: 'booking',
    altSK: 'rezervacia',
    altEN: 'en/booking',
    railEyebrow: isEN ? 'BOOK YOUR DATE' : 'OBJEDNÁVKA',
    railTitle: isEN ? 'BOOKING' : 'REZERVÁCIA',
    heading: isEN ? 'Booking' : 'Rezervácia',
    bgPhoto: 'ford-excursion-limuzina-kezmarok',
    priority: '0.92',
    changefreq: 'weekly',
    title: isEN
      ? 'Book a Limousine — Price by Agreement | KK LIMO (+421 905 171 830)'
      : 'Rezervácia a Cenník limuzíny — Cena dohodou | KK LIMO (+421 905 171 830)',
    description: isEN
      ? 'Book your stretch limousine or VIP wedding sedan with Rudolf Nemec (KK LIMO Kežmarok). Instant phone booking +421 905 171 830 or online WhatsApp reservation.'
      : 'Rezervujte si luxusnú limuzínu Ford Excursion XXL, Lincoln Town Car alebo Lexus LS u Rudolfa Nemca (Kežmarok). Cena dohodou. Tel. +421 905 171 830.',
    keywords: 'rezervácia limuzíny, objednávka limuzíny Kežmarok Poprad Tatry, cenník limuzíny cena dohodou',
    bodyHtml
  });
}

buildBookingPage('sk');
buildBookingPage('en');

/* ==========================================================================
   7. KONTAKT (/kontakt/ & /en/contact/) — 1:1 Ashade 33%/66% Split
   ========================================================================== */
function buildContactPage(lang) {
  const isEN = lang === 'en';
  const routePath = isEN ? 'en/contact' : 'kontakt';
  const root = relRoot(routePath);
  const privacyHref = isEN ? `${root}en/privacy-policy/` : `${root}ochrana-sukromia/`;

  const bodyHtml = `
    <div class="ashade-intro ashade-reveal">
      <h1>${isEN ? 'Contact — KK LIMO Rudolf Nemec' : 'Kontakt — KK LIMO Rudolf Nemec'}</h1>
      <p>${
        isEN
          ? 'Have questions about availability, wedding decorations, or custom routes? Do not hesitate to call or message us — we are ready to fulfill your wishes quickly with Price by agreement.'
          : 'Ak máte nejaké otázky, prípadne si chcete overiť voľný termín, neváhajte nás kontaktovať. Sme pripravení splniť všetky vaše požiadavky v čo najkratšom čase — Cena dohodou.'
      }</p>
    </div>

    <div class="ashade-contact-split">
      <div class="ashade-reveal">
        <span class="ashade-eyebrow">${isEN ? 'CONTACT DETAILS' : 'KONTAKTNÉ ÚDAJE'}</span>
        <h2>${isEN ? 'Where to Find Us' : 'Kde nás nájdete'}</h2>

        <ul class="ashade-contact-list">
          <li class="ashade-contact-item">
            <span class="ashade-contact-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </span>
            <div class="ashade-contact-text">
              <strong>${isEN ? 'Operator / Contact' : 'Kontaktná osoba'}</strong>
              Rudolf Nemec — KK LIMO
            </div>
          </li>
          <li class="ashade-contact-item">
            <span class="ashade-contact-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            </span>
            <div class="ashade-contact-text">
              <strong>${isEN ? 'Company Address' : 'Sídlo firmy'}</strong>
              ${BRAND.address}
            </div>
          </li>
          <li class="ashade-contact-item">
            <span class="ashade-contact-icon" aria-hidden="true">
              ${PHONE_SVG}
            </span>
            <div class="ashade-contact-text">
              <strong>${isEN ? 'Direct Phone (24/7)' : 'Telefónne číslo'}</strong>
              <a href="${BRAND.phoneHref}">${BRAND.phoneDisplay}</a>
            </div>
          </li>
          <li class="ashade-contact-item">
            <span class="ashade-contact-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>
            </span>
            <div class="ashade-contact-text">
              <strong>${isEN ? 'Pricing' : 'Cenník'}</strong>
              ${isEN ? BRAND.priceEN : BRAND.priceSK}
            </div>
          </li>
        </ul>

        <div class="ashade-btn-group">
          <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold" style="width:100%;">${PHONE_SVG}<span>${isEN ? 'Call Now' : 'Zavolať'}: ${BRAND.phoneDisplay}</span></a>
          <a href="${BRAND.whatsappHref}" target="_blank" rel="noopener noreferrer" class="ashade-btn" style="width:100%;">WhatsApp: ${BRAND.phoneDisplay}</a>
        </div>
      </div>

      <div class="ashade-reveal">
        <span class="ashade-eyebrow ashade-eyebrow--gold">${isEN ? 'QUICK MESSAGE' : 'RÝCHLA SPRÁVA'}</span>
        <h2>${isEN ? 'Write to Us' : 'Napíšte nám'}</h2>
        <form data-kk-form="contact">
          <div class="ashade-form-grid ashade-form-grid--3">
            <div class="ashade-field">
              <label class="ashade-label" for="cf-name">${isEN ? 'Your Name' : 'Vaše meno'}<span class="req">*</span></label>
              <input class="ashade-input" id="cf-name" name="name" type="text" required placeholder="${isEN ? 'Your name' : 'Vaše meno'}">
            </div>
            <div class="ashade-field">
              <label class="ashade-label" for="cf-email">Email</label>
              <input class="ashade-input" id="cf-email" name="email" type="email" placeholder="${isEN ? 'Email (optional)' : 'Email (voliteľné)'}">
            </div>
            <div class="ashade-field">
              <label class="ashade-label" for="cf-phone">${isEN ? 'Phone' : 'Telefón'}<span class="req">*</span></label>
              <input class="ashade-input" id="cf-phone" name="phone" type="tel" required placeholder="+421 9XX XXX XXX">
            </div>
            <div class="ashade-field ashade-field--full">
              <label class="ashade-label" for="cf-message">${isEN ? 'Your Message' : 'Vaša správa'}<span class="req">*</span></label>
              <textarea class="ashade-textarea" id="cf-message" name="message" required placeholder="${isEN ? 'Date, route, number of guests...' : 'Vaša správa (termín, trasa, vybraná limuzína...)'}"></textarea>
            </div>
            <div class="ashade-field ashade-field--full">
              <label class="ashade-checkbox-label">
                <input class="ashade-checkbox" type="checkbox" name="gdpr" required>
                <span>${
                  isEN
                    ? `I agree to the <a href="${privacyHref}">processing of personal data</a>.`
                    : `Súhlas so <a href="${privacyHref}">spracovaním osobných údajov</a>.`
                }</span>
              </label>
            </div>
          </div>
          <div class="ashade-btn-group" style="margin-top:24px;">
            <button type="submit" class="ashade-btn">${isEN ? 'Send Message' : 'Odoslať správu'}</button>
            <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold">${PHONE_SVG}<span>${isEN ? 'Call Directly' : 'Zavolať ihneď'}</span></a>
          </div>
          <div class="ashade-form-feedback" role="status" aria-live="polite"></div>
        </form>
      </div>
    </div>

    ${renderSeoKeywordHubFooterBlock(lang, root)}
  `;

  pages.push({
    routePath,
    lang,
    activeNav: 'contact',
    altSK: 'kontakt',
    altEN: 'en/contact',
    railEyebrow: isEN ? 'HAVE QUESTIONS?' : 'MÁTE OTÁZKY?',
    railTitle: isEN ? 'CONTACT' : 'KONTAKT',
    heading: isEN ? 'Contact' : 'Kontakt',
    bgPhoto: 'lincoln-town-car-stretch-limuzina-kezmarok',
    priority: '0.92',
    changefreq: 'monthly',
    title: isEN
      ? 'Contact — Rudolf Nemec, Ivana Stodolu 2346/48, Kežmarok | +421 905 171 830'
      : 'Kontakt — Rudolf Nemec, Ivana Stodolu 2346/48, 060 01 Kežmarok | +421 905 171 830',
    description: isEN
      ? 'Contact KK LIMO — Rudolf Nemec, Ivana Stodolu 2346/48, 060 01 Kežmarok, Slovakia. Phone +421 905 171 830. Luxury limousine rental — Price by agreement.'
      : 'Kontaktujte KK LIMO — Rudolf Nemec, Ivana Stodolu 2346/48, 060 01 Kežmarok. Telefón +421 905 171 830. Prenájom luxusných limuzín — Cena dohodou.',
    keywords: 'Rudolf Nemec kontakt, KK LIMO kontakt, Ivana Stodolu 2346/48 Kežmarok, +421 905 171 830, limuzína Kežmarok telefón',
    bodyHtml
  });
}

buildContactPage('sk');
buildContactPage('en');

/* ==========================================================================
   8. PRIVACY POLICY (/ochrana-sukromia/ & /en/privacy-policy/)
   ========================================================================== */
function buildPrivacyPage(lang) {
  const isEN = lang === 'en';
  const routePath = isEN ? 'en/privacy-policy' : 'ochrana-sukromia';
  const root = relRoot(routePath);
  const homeHref = isEN ? `${root}en/` : `${root}`;

  const bodyHtml = isEN
    ? `<section class="ashade-reveal" style="max-width:820px;">
        <h1>Privacy Policy (GDPR)</h1>
        <p><strong>Controller:</strong> Rudolf Nemec — KK LIMO, ${BRAND.address}, Slovakia. Phone: <a href="${BRAND.phoneHref}">${BRAND.phoneDisplay}</a>.</p>
        <p>Information entered into our booking or contact forms is formatted solely inside your browser so you can initiate a direct WhatsApp message or telephone inquiry with Rudolf Nemec. This static website stores zero tracking cookies and maintains no external marketing database.</p>
        <div class="ashade-btn-group" style="margin-top:28px;">
          <a href="${homeHref}" class="ashade-btn">Back to Main Page</a>
          <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold">${PHONE_SVG}<span>${BRAND.phoneDisplay}</span></a>
        </div>
      </section>`
    : `<section class="ashade-reveal" style="max-width:820px;">
        <h1>Ochrana osobných údajov (GDPR)</h1>
        <p><strong>Prevádzkovateľ:</strong> Rudolf Nemec — KK LIMO, so sídlom ${BRAND.address}, Slovenská republika. Telefón: <a href="${BRAND.phoneHref}">${BRAND.phoneDisplay}</a>.</p>
        <p>Údaje vyplnené v objednávkovom alebo kontaktnom formulári sa spracúvajú priamo vo vašom prehliadači výlučne na predvyplnenie správy pre WhatsApp komunikáciu alebo telefonický dopyt za účelom vypracovania individuálnej cenovej ponuky (Cena dohodou). Webová stránka neukladá reklamné cookies ani osobné údaje do treťostranových databáz.</p>
        <div class="ashade-btn-group" style="margin-top:28px;">
          <a href="${homeHref}" class="ashade-btn">Späť na hlavnú stránku</a>
          <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold">${PHONE_SVG}<span>${BRAND.phoneDisplay}</span></a>
        </div>
      </section>`;

  pages.push({
    routePath,
    lang,
    altSK: 'ochrana-sukromia',
    altEN: 'en/privacy-policy',
    railEyebrow: 'GDPR',
    railTitle: isEN ? 'PRIVACY' : 'SÚKROMIE',
    heading: isEN ? 'Privacy Policy' : 'Ochrana súkromia',
    priority: '0.4',
    changefreq: 'yearly',
    title: isEN ? 'Privacy Policy | KK LIMO Rudolf Nemec' : 'Ochrana osobných údajov | KK LIMO Rudolf Nemec',
    description: isEN ? 'Privacy information for KK LIMO — Rudolf Nemec, Kežmarok.' : 'Informácie o ochrane osobných údajov pre KK LIMO — Rudolf Nemec, Kežmarok.',
    keywords: 'GDPR KK LIMO, ochrana osobných údajov Rudolf Nemec Kežmarok',
    bodyHtml
  });
}

buildPrivacyPage('sk');
buildPrivacyPage('en');

/* ==========================================================================
   9. PROGRAMMATIC SEO PAGES: 35 SK LOCATIONS + 30 SK KEYWORDS + 25 EN PAGES
      Every single page strongly links & funnels users/crawlers to Main Homepage!
   ========================================================================== */
SK_LOCATIONS.forEach(([slug, city, distText, landmarks], idx) => {
  const routePath = `lokality/${slug}`;
  const root = relRoot(routePath);
  const photo = PHOTOS[idx % PHOTOS.length].slug;
  const faqs = [
    {
      q: `Koľko stojí prenájom limuzíny v lokalite ${city}?`,
      a: `Prenájom limuzíny pre ${city} a okolie poskytujeme v režime Cena dohodou podľa počtu hodín, zvoleného vozidla (Ford Excursion XXL, Lincoln Town Car alebo Lexus LS) a programu. Zavolajte Rudolfovi Nemcovi na +421 905 171 830.`
    },
    {
      q: `Odkiaľ limuzína vyráža do mesta ${city}?`,
      a: `Vyrážame priamo z nášho sídla Ivana Stodolu 2346/48, 060 01 Kežmarok (${distText}) s profesionálnym šoférom v obleku a možnosťou svadobnej výzdoby.`
    }
  ];

  const bodyHtml = `
    <nav class="kk-breadcrumbs" aria-label="Breadcrumb">
      <a href="${root}">KK LIMO — Hlavná stránka</a>
      <span>/</span>
      <a href="${root}mapa-stranky/">Lokality</a>
      <span>/</span>
      <span>Limuzína ${esc(city)}</span>
    </nav>

    <section class="ashade-reveal" style="margin-bottom:44px;">
      <span class="ashade-eyebrow ashade-eyebrow--gold">PRENÁJOM LIMUZÍNY ${esc(city.toUpperCase())} • CENA DOHODOU</span>
      <h1>Prenájom luxusnej limuzíny ${esc(city)} — KK LIMO</h1>
      <p style="font-size:1.05rem;max-width:860px;">Hľadáte neprehliadnuteľnú svadobnú alebo párty limuzínu so šoférom v lokalite <strong>${esc(city)}</strong>? Hlavná flotila <a href="${root}" style="color:var(--gold-light);text-decoration:underline;font-weight:700;">KK LIMO — Prenájom luxusnej limuzíny po celom Slovensku</a> pod vedením <strong>Rudolfa Nemca</strong> pristavuje biele stretch limuzíny <strong>Ford Excursion XXL</strong>, <strong>Lincoln Town Car</strong> aj čierny VIP sedan <strong>Lexus LS</strong> priamo do lokality ${esc(city)} (${esc(distText)}).</p>
      <p>Obľúbené miesta pre svadobný príjazd, oslavy a fotenie v regióne: <strong>${esc(landmarks)}</strong>. Každá jazda má individuálnu <strong>Cenu dohodou</strong> vrátane šoféra v obleku.</p>
      <div class="ashade-btn-group" style="margin-top:24px;">
        <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold">${PHONE_SVG}<span>Zavolať pre ${esc(city)}: ${BRAND.phoneDisplay}</span></a>
        <a href="${root}" class="ashade-btn">Hlavná stránka KK LIMO</a>
        <a href="${root}rezervacia/#booking-form" class="ashade-btn">Online rezervácia</a>
      </div>
    </section>

    ${renderPricingFleetSection('sk', root)}

    <section class="ashade-reveal">
      <h2>Časté otázky — Limuzína ${esc(city)}</h2>
      <div class="kk-faq-list">
        ${faqs.map((f) => `<details class="kk-faq-item" open><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n')}
      </div>
    </section>

    <div class="kk-home-funnel-banner ashade-reveal">
      <div>
        <span class="ashade-eyebrow ashade-eyebrow--gold">OFICIÁLNY DOMOVSKÝ WEB KK LIMO</span>
        <h3 style="margin:0;">Prejdite na hlavnú stránku KK LIMO — Rudolf Nemec</h3>
        <p style="margin:6px 0 0;">Kompletná ponuka limuzín, fullscreen prezentácia a okamžitý kontakt pre celé Slovensko.</p>
      </div>
      <div class="ashade-btn-group">
        <a href="${root}" class="ashade-btn">Hlavná stránka KK LIMO →</a>
        <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold">${PHONE_SVG}<span>${BRAND.phoneDisplay}</span></a>
      </div>
    </div>

    ${renderSeoKeywordHubFooterBlock('sk', root)}
  `;

  pages.push({
    routePath,
    lang: 'sk',
    activeNav: 'services',
    altSK: routePath,
    altEN: 'en',
    railEyebrow: 'LOKALITA',
    railTitle: city.toUpperCase(),
    heading: `Limuzína ${city}`,
    bgPhoto: photo,
    priority: '0.80',
    changefreq: 'monthly',
    faqs,
    title: `Prenájom limuzíny ${city} — Svadobná a párty limuzína (Cena dohodou) | KK LIMO`,
    description: `Prenájom luxusnej limuzíny ${city} so šoférom: Ford Excursion XXL Stretch, Lincoln Town Car Stretch a Lexus LS. Rudolf Nemec (${BRAND.address}), tel. ${BRAND.phoneDisplay}. Cena dohodou.`,
    keywords: `limuzína ${city}, prenájom limuzíny ${city}, svadobná limuzína ${city}, svadobné auto ${city}, limuzína so šoférom ${city}, KK LIMO Rudolf Nemec`,
    bodyHtml
  });
});

SK_KEYWORDS.forEach(([slug, kwTitle, kwLead, photo]) => {
  const routePath = `preprava/${slug}`;
  const root = relRoot(routePath);
  const faqs = [
    {
      q: `Ako si objednám službu „${kwTitle}“?`,
      a: `Najrýchlejšie telefonicky priamo u Rudolfa Nemca na čísle +421 905 171 830 alebo cez online rezervačný formulár KK LIMO. Všetky jazdy fungujú v režime Cena dohodou.`
    },
    {
      q: 'Ktoré vozidlá sú v ponuke KK LIMO?',
      a: 'K dispozícii máte bielu americkú SUV stretch limuzínu Ford Excursion XXL, klasickú bielu stretch limuzínu Lincoln Town Car s LED barom a čierny VIP svadobný sedan Lexus LS.'
    }
  ];

  const bodyHtml = `
    <nav class="kk-breadcrumbs" aria-label="Breadcrumb">
      <a href="${root}">KK LIMO — Hlavná stránka</a>
      <span>/</span>
      <a href="${root}sluzby/">Služby</a>
      <span>/</span>
      <span>${esc(kwTitle)}</span>
    </nav>

    <section class="ashade-reveal" style="margin-bottom:44px;">
      <span class="ashade-eyebrow ashade-eyebrow--gold">KK LIMO KEŽMAROK • RUDOLF NEMEC • CENA DOHODOU</span>
      <h1>${esc(kwTitle)}</h1>
      <p style="font-size:1.05rem;max-width:860px;">${esc(kwLead)} Zistite viac na našej domovskej stránke <a href="${root}" style="color:var(--gold-light);text-decoration:underline;font-weight:700;">KK LIMO — Prenájom luxusnej limuzíny Kežmarok, Tatry a Slovensko</a> alebo nám rovno zavolajte.</p>
      <div class="ashade-btn-group" style="margin-top:24px;">
        <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold">${PHONE_SVG}<span>Zavolať ihneď: ${BRAND.phoneDisplay}</span></a>
        <a href="${root}" class="ashade-btn">Hlavná stránka KK LIMO</a>
        <a href="${root}rezervacia/#booking-form" class="ashade-btn">Rezervovať termín</a>
      </div>
    </section>

    ${renderPricingFleetSection('sk', root)}

    <section class="ashade-reveal">
      <h2>Otázky a odpovede — ${esc(kwTitle)}</h2>
      <div class="kk-faq-list">
        ${faqs.map((f) => `<details class="kk-faq-item" open><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n')}
      </div>
    </section>

    <div class="kk-home-funnel-banner ashade-reveal">
      <div>
        <span class="ashade-eyebrow ashade-eyebrow--gold">HLAVNÁ DOMOVSKÁ STRÁNKA</span>
        <h3 style="margin:0;">Vrátiť sa na hlavnú stránku KK LIMO</h3>
        <p style="margin:6px 0 0;">Rudolf Nemec • ${BRAND.address} • ${BRAND.phoneDisplay} • Cena dohodou.</p>
      </div>
      <div class="ashade-btn-group">
        <a href="${root}" class="ashade-btn">Domov — KK LIMO →</a>
        <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold">${PHONE_SVG}<span>${BRAND.phoneDisplay}</span></a>
      </div>
    </div>

    ${renderSeoKeywordHubFooterBlock('sk', root)}
  `;

  pages.push({
    routePath,
    lang: 'sk',
    activeNav: 'services',
    altSK: routePath,
    altEN: 'en',
    railEyebrow: 'KK LIMO',
    railTitle: 'SLUŽBY',
    heading: kwTitle,
    bgPhoto: photo,
    priority: '0.78',
    changefreq: 'monthly',
    faqs,
    title: `${kwTitle} — Cena dohodou | KK LIMO Rudolf Nemec (+421 905 171 830)`,
    description: `${kwLead} Rudolf Nemec, ${BRAND.address}, tel. ${BRAND.phoneDisplay}. Cena dohodou.`,
    keywords: `${kwTitle}, prenájom limuzíny Kežmarok, limuzína Poprad, limuzína Vysoké Tatry, KK LIMO, Rudolf Nemec`,
    bodyHtml
  });
});

EN_SEO_PAGES.forEach(([slug, enTitle, enLead, photo]) => {
  const routePath = `en/locations/${slug}`;
  const root = relRoot(routePath);
  const faqs = [
    {
      q: `How do I book ${enTitle}?`,
      a: `Call Rudolf Nemec directly at +421 905 171 830 or send a WhatsApp booking request through KK LIMO. Every itinerary is offered at a fair Price by agreement.`
    },
    {
      q: 'Which luxury vehicles are available?',
      a: 'We operate a white Ford Excursion XXL SUV stretch limousine, a white Lincoln Town Car stretch limousine with illuminated crystal bar, and a black Lexus LS executive wedding sedan.'
    }
  ];

  const bodyHtml = `
    <nav class="kk-breadcrumbs" aria-label="Breadcrumb">
      <a href="${root}en/">KK LIMO — Main Page</a>
      <span>/</span>
      <a href="${root}en/sitemap/">Locations</a>
      <span>/</span>
      <span>${esc(enTitle)}</span>
    </nav>

    <section class="ashade-reveal" style="margin-bottom:44px;">
      <span class="ashade-eyebrow ashade-eyebrow--gold">KK LIMO SLOVAKIA • RUDOLF NEMEC • PRICE BY AGREEMENT</span>
      <h1>${esc(enTitle)}</h1>
      <p style="font-size:1.05rem;max-width:860px;">${esc(enLead)} Explore our full luxury fleet on the <a href="${root}en/" style="color:var(--gold-light);text-decoration:underline;font-weight:700;">KK LIMO Main Luxury Limousine Homepage</a> (or <a href="${root}" style="color:var(--gold-light);text-decoration:underline;">Slovak Main Homepage</a>) and call us anytime.</p>
      <div class="ashade-btn-group" style="margin-top:24px;">
        <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold">${PHONE_SVG}<span>Call Now: ${BRAND.phoneDisplay}</span></a>
        <a href="${root}en/" class="ashade-btn">Main Homepage</a>
        <a href="${root}en/booking/#booking-form" class="ashade-btn">Book Online</a>
      </div>
    </section>

    ${renderPricingFleetSection('en', root)}

    <section class="ashade-reveal">
      <h2>Frequently Asked Questions — ${esc(enTitle)}</h2>
      <div class="kk-faq-list">
        ${faqs.map((f) => `<details class="kk-faq-item" open><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n')}
      </div>
    </section>

    <div class="kk-home-funnel-banner ashade-reveal">
      <div>
        <span class="ashade-eyebrow ashade-eyebrow--gold">OFFICIAL KK LIMO HOMEPAGE</span>
        <h3 style="margin:0;">Return to KK LIMO Main Homepage</h3>
        <p style="margin:6px 0 0;">Rudolf Nemec • ${BRAND.address}, Slovakia • ${BRAND.phoneDisplay} • Price by agreement.</p>
      </div>
      <div class="ashade-btn-group">
        <a href="${root}en/" class="ashade-btn">KK LIMO Homepage →</a>
        <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold">${PHONE_SVG}<span>${BRAND.phoneDisplay}</span></a>
      </div>
    </div>

    ${renderSeoKeywordHubFooterBlock('en', root)}
  `;

  pages.push({
    routePath,
    lang: 'en',
    activeNav: 'services',
    altSK: '',
    altEN: routePath,
    railEyebrow: 'CHAUFFEUR',
    railTitle: 'SLOVAKIA',
    heading: enTitle,
    bgPhoto: photo,
    priority: '0.76',
    changefreq: 'monthly',
    faqs,
    title: `${enTitle} — Price by Agreement | KK LIMO Rudolf Nemec (+421 905 171 830)`,
    description: `${enLead} Rudolf Nemec, ${BRAND.address}, Slovakia. Phone ${BRAND.phoneDisplay}. Price by agreement.`,
    keywords: `${enTitle}, limousine High Tatras, limousine Slovakia, Poprad Kezmarok limousine, Rudolf Nemec KK LIMO`,
    bodyHtml
  });
});

/* ==========================================================================
   10. HTML SITEMAP & KEYWORD HUB (/mapa-stranky/ & /en/sitemap/)
   ========================================================================== */
function buildHtmlSitemapPage(lang) {
  const isEN = lang === 'en';
  const routePath = isEN ? 'en/sitemap' : 'mapa-stranky';
  const root = relRoot(routePath);

  const bodyHtml = `
    <section class="ashade-reveal">
      <span class="ashade-eyebrow ashade-eyebrow--gold">${isEN ? 'COMPLETE SITE & KEYWORD DIRECTORY' : 'KOMPLETNÝ KATALÓG STRÁNOK A KĽÚČOVÝCH SLOV'}</span>
      <h1>${isEN ? 'Sitemap & Service Areas — KK LIMO' : 'Mapa stránky a prehľad lokalít — KK LIMO'}</h1>
      <p>${
        isEN
          ? `Complete index of all KK LIMO pages, regional chauffeur routes, and wedding limousine guides leading to our <a href="${root}" style="color:var(--gold-light);text-decoration:underline;font-weight:700;">Main Slovak Homepage</a> and <a href="${root}en/" style="color:var(--gold-light);text-decoration:underline;font-weight:700;">English Homepage</a>.`
          : `Kompletný prehľad všetkých sekcií, miest a špecializovaných tém pre <a href="${root}" style="color:var(--gold-light);text-decoration:underline;font-weight:700;">KK LIMO — Hlavná stránka prenájmu limuzín (Rudolf Nemec, Kežmarok)</a>.`
      }</p>
      <div class="ashade-btn-group" style="margin:22px 0 40px;">
        <a href="${root}" class="ashade-btn">Hlavná stránka (SK)</a>
        <a href="${root}en/" class="ashade-btn">English Homepage (EN)</a>
        <a href="${BRAND.phoneHref}" class="ashade-btn ashade-btn--gold">${PHONE_SVG}<span>${BRAND.phoneDisplay}</span></a>
      </div>

      <h2>Hlavné sekcie (Slovenčina — Predvolený jazyk)</h2>
      <div class="kk-seo-pills" style="margin-bottom:38px;">
        <a class="kk-seo-pill" href="${root}">Domov — KK LIMO</a>
        <a class="kk-seo-pill" href="${root}sluzby/">Služby</a>
        <a class="kk-seo-pill" href="${root}o-nas/">O nás</a>
        <a class="kk-seo-pill" href="${root}galeria/">Galéria</a>
        <a class="kk-seo-pill" href="${root}cennik/">Cenník (Cena dohodou)</a>
        <a class="kk-seo-pill" href="${root}kontakt/">Kontakt</a>
        <a class="kk-seo-pill" href="${root}rezervacia/">Rezervácia</a>
        ${SERVICES.map((s) => `<a class="kk-seo-pill" href="${root}${s.slugSK}/">${esc(s.titleSK)}</a>`).join('\n')}
      </div>

      <h2>Mestá a regióny Slovenska (35 lokalít)</h2>
      <div class="kk-seo-pills" style="margin-bottom:38px;">
        ${SK_LOCATIONS.map(([slug, city]) => `<a class="kk-seo-pill" href="${root}lokality/${slug}/">Prenájom limuzíny ${esc(city)}</a>`).join('\n')}
      </div>

      <h2>Špecializované témy a kľúčové slová (30 tém)</h2>
      <div class="kk-seo-pills" style="margin-bottom:38px;">
        ${SK_KEYWORDS.map(([slug, kw]) => `<a class="kk-seo-pill" href="${root}preprava/${slug}/">${esc(kw)}</a>`).join('\n')}
      </div>

      <h2>English Pages &amp; International Chauffeur Routes (40 pages)</h2>
      <div class="kk-seo-pills">
        <a class="kk-seo-pill" href="${root}en/">KK LIMO English Home</a>
        <a class="kk-seo-pill" href="${root}en/services/">Services</a>
        <a class="kk-seo-pill" href="${root}en/about/">About Us</a>
        <a class="kk-seo-pill" href="${root}en/gallery/">Gallery</a>
        <a class="kk-seo-pill" href="${root}en/pricing/">Pricing</a>
        <a class="kk-seo-pill" href="${root}en/contact/">Contact</a>
        <a class="kk-seo-pill" href="${root}en/booking/">Booking</a>
        ${SERVICES.map((s) => `<a class="kk-seo-pill" href="${root}${s.slugEN}/">${esc(s.titleEN)}</a>`).join('\n')}
        ${EN_SEO_PAGES.map(([slug, label]) => `<a class="kk-seo-pill" href="${root}en/locations/${slug}/">${esc(label)}</a>`).join('\n')}
      </div>
    </section>
  `;

  pages.push({
    routePath,
    lang,
    altSK: 'mapa-stranky',
    altEN: 'en/sitemap',
    railEyebrow: 'SEO INDEX',
    railTitle: isEN ? 'SITEMAP' : 'MAPA WEBU',
    heading: isEN ? 'Sitemap' : 'Mapa stránky',
    priority: '0.82',
    changefreq: 'weekly',
    title: isEN
      ? 'Complete Sitemap & Locations Directory | KK LIMO Rudolf Nemec'
      : 'Mapa stránky — Všetky mestá, služby a kľúčové slová | KK LIMO Kežmarok',
    description: isEN
      ? 'Browse all 120+ KK LIMO luxury limousine service pages across Kežmarok, Poprad, High Tatras & Slovakia.'
      : 'Kompletná mapa stránky KK LIMO (120+ podstránok): mestá, svadobné limuzíny, letiskové transfery a kľúčové slová pre celé Slovensko.',
    keywords: 'mapa stránky KK LIMO, lokality prenájom limuzíny Slovensko, limuzína Kežmarok Poprad Tatry',
    bodyHtml
  });
}

buildHtmlSitemapPage('sk');
buildHtmlSitemapPage('en');

/* ==========================================================================
   WRITE ALL HTML PAGES + SITEMAP.XML + ROBOTS.TXT + LLMS.TXT + .NOJEKYLL
   ========================================================================== */
for (const page of pages) {
  const outDir = page.routePath ? path.join(ROOT_DIR, page.routePath) : ROOT_DIR;
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), renderShell(page), 'utf8');
}

/* XML Sitemap with xhtml:link hreflang annotations */
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.map((p) => {
  const loc = fullUrl(p.routePath);
  const skHref = fullUrl(p.altSK ?? '');
  const enHref = fullUrl(p.altEN ?? 'en');
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${p.changefreq || 'monthly'}</changefreq>
    <priority>${p.priority || '0.75'}</priority>
    <xhtml:link rel="alternate" hreflang="sk" href="${skHref}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${enHref}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${skHref}"/>
  </url>`;
}).join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(ROOT_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

/* robots.txt */
const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
fs.writeFileSync(path.join(ROOT_DIR, 'robots.txt'), robotsTxt, 'utf8');

/* llms.txt & llms-full.txt for AI Search Discovery */
const llmsTxt = `# KK LIMO — Rudolf Nemec (Prenájom luxusnej limuzíny Kežmarok, Poprad, Vysoké Tatry a Slovensko)

> Oficiálna webová prezentácia služby **KK LIMO** (prevádzkovateľ **Rudolf Nemec**, sídlo **${BRAND.address}**, telefón **${BRAND.phoneDisplay}**). Zabezpečujeme prenájom svadobných a párty stretch limuzín so šoférom a VIP prepravu po celom Slovensku. Cenník všetkých vozidiel: **Cena dohodou** / **Price by agreement**.

## Základné kontaktné údaje
- **Značka:** KK LIMO
- **Kontaktná osoba / Prevádzkovateľ:** Rudolf Nemec
- **Sídlo firmy:** ${BRAND.address}, Slovenská republika
- **Telefón & WhatsApp (24/7):** ${BRAND.phoneDisplay}
- **Cena:** Cena dohodou (individuálna ponuka podľa trasy, hodín a výzdoby)
- **Jazyky webu:** Slovenčina (predvolený: ${SITE_URL}/) a Angličtina (${SITE_URL}/en/)

## Vozový park
1. **Ford Excursion XXL Stretch Limo** — biela americká SUV stretch limuzína so svadobnou výzdobou.
2. **Lincoln Town Car Stretch Limo** — biela klasická stretch limuzína s čiernou strechou, bielou koženou J-sedačkou, podsvieteným krištáľovým barom a LED stropom.
3. **Lexus LS VIP & Svadobný Sedan** — čierny reprezentatívny sedan pre ženícha, VIP hostí a letiskové transfery.

## Hlavné odkazy
- Hlavná stránka (SK): ${SITE_URL}/
- Služby: ${SITE_URL}/sluzby/
- O nás: ${SITE_URL}/o-nas/
- Fotogaléria: ${SITE_URL}/galeria/
- Cenník (Cena dohodou): ${SITE_URL}/cennik/
- Rezervácia: ${SITE_URL}/rezervacia/
- Kontakt: ${SITE_URL}/kontakt/
- Mapa stránky (${pages.length} URL): ${SITE_URL}/mapa-stranky/
- English Homepage: ${SITE_URL}/en/
`;
fs.writeFileSync(path.join(ROOT_DIR, 'llms.txt'), llmsTxt, 'utf8');

const llmsFullTxt = `${llmsTxt}
## Kompletný zoznam URL v Sitemap (${pages.length} stránok)
${pages.map((p) => `- [${p.title}](${fullUrl(p.routePath)})`).join('\n')}
`;
fs.writeFileSync(path.join(ROOT_DIR, 'llms-full.txt'), llmsFullTxt, 'utf8');

/* .nojekyll + README.md */
fs.writeFileSync(path.join(ROOT_DIR, '.nojekyll'), '', 'utf8');

const readmeMd = `# KK LIMO — Rudolf Nemec

Luxusná dvojjazyčná (**SK predvolená + EN**) webová prezentácia pre **KK LIMO — Rudolf Nemec** v štýle čierno-zlatého dizajnového systému \`luxlimo.sk\` (Ashade fullscreen Ken Burns hero, zvislé rotované lišty, PhotoSwipe-štýl galérie s priblížením, zlaté objednávkové rozhranie a pokročilý SEO hub so **${pages.length} statickými URL** v \`sitemap.xml\`).

## Kontaktné údaje
- **Kontaktná osoba:** Rudolf Nemec
- **Telefón:** \`${BRAND.phoneDisplay}\`
- **Sídlo firmy:** \`${BRAND.address}\`
- **Cenník:** **Cena dohodou** (všetky vozidlá a služby)

## Vozový park
- **Ford Excursion XXL Stretch Limo** (biela americká SUV stretch limuzína)
- **Lincoln Town Car Stretch Limo** (biela klasická stretch limuzína s podsvieteným barom a LED stropom)
- **Lexus LS VIP & Svadobný Sedan** (čierna reprezentatívna limuzína)

## Prehľadovanie a generovanie
\`\`\`bash
node scripts/build-site.mjs
\`\`\`
`;
fs.writeFileSync(path.join(ROOT_DIR, 'README.md'), readmeMd, 'utf8');

console.log(`Generated ${pages.length} static HTML pages + sitemap.xml + robots.txt + llms.txt!`);
