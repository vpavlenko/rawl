// Metadata filled in using 4o on Dec 6, 2024.

import AboutTop100Corpus from "../book/AboutTop100Corpus";
import { TATUM_BODY_AND_SOUL_SLUG } from "../../../handlers/midiSlugAliases";
import simpleMajorSections from "./simpleMajorSections.json";
import { fakebookSettings } from "../horo/fakebookScores";

export type CorpusSection = {
  id: string;
  title: string;
  description?: string;
  color?: string;
  // Starts an ordered range in midis, ending at the next section's first track.
  startsAtMidi: string;
};

export type CorpusEntry = {
  slug: string;
  midis: string[];
  sections?: CorpusSection[];
  showComposerTimeline?: boolean;
  showNoteCents?: boolean;
  scaleLegend?: "maqam";
  // A name overrides the collection slug; null means no single composer.
  composerName?: string | null;
  // Thematic collections remain directly accessible but are not composer groups.
  secondary?: boolean;
  composerBirthYear?: number;
  genre?: string;
  style?: string;
  country?: string;
  posttext?: React.ReactNode;
  similarTo?: string[];
};

export const MUSESCORE_TOP_100_SLUG = "top_100_musescore_composers";

export const usesQanunTimbre = (slug?: string) => corpora.some(
  (corpus) => corpus.scaleLegend === "maqam" && corpus.midis.includes(slug ?? ""),
);

export const corpora: CorpusEntry[] = [
  {
    slug: "arabic_traditional",
    composerName: null,
    showComposerTimeline: false,
    showNoteCents: true,
    scaleLegend: "maqam",
    midis: ["samai-bayati-qadim"],
  },
  {
    slug: "abraham_salman",
    scaleLegend: "maqam",
    composerName: "Abraham Salman",
    showNoteCents: true,
    midis: ["abraham-salman-taksim-bayat-mawzoun"],
  },
  {
    slug: "ibrahim_al_aryan",
    scaleLegend: "maqam",
    composerName: "Ibrahim Al Aryan",
    showNoteCents: true,
    midis: ["rei-korkus-ibrahim-al-aryan-samai-bayati", "ibrahim-al-aryan-samai-bayati-score"],
  },
  {
    slug: "muhammad_abd_al_wahhab",
    scaleLegend: "maqam",
    showNoteCents: true,
    composerName: "Muhammad 'Abd al-Wahhab",
    midis: ["muhammad-abd-al-wahhab-inta-omri", "muhammad-abd-al-wahhab-samai-huzam"],
  },
  {
    slug: "tatyos_efendi",
    scaleLegend: "maqam",
    showNoteCents: true,
    composerName: "Tatyos Efendi",
    midis: ["tatyos-efendi-samai-hijazkar-kurd"],
  },
  {
    slug: "rawhi_al_khammash",
    scaleLegend: "maqam",
    showNoteCents: true,
    composerName: "Rawhi Khammach",
    midis: ["rawhi-al-khammash-samai-nahawand"],
  },
  {
    slug: "riyad_al_sunbati",
    scaleLegend: "maqam",
    showNoteCents: true,
    composerName: "Riyad Al Sunbati",
    midis: [
      "riyad-al-sunbati-taqsim-nahawand",
      "riyad-al-sunbati-taqsim-hijaz",
      "riyad-al-sunbati-taqsim-bayyati",
      "riyad-al-sunbati-taqsim-rast",
      "riyad-al-sunbati-taqsim-kurd",
      "riyad-al-sunbati-taqsim-sekah",
      "mohamed-elabyad-al-atlal",
      "riyad-al-sunbati-awwidt-ayni",
      "riyad-al-sunbati-arouh-limeen",
      "riyad-al-sunbati-al-atlal",
    ],
  },
  {
    "slug": "lost_vikings_the",
    "composerName": null,
    "secondary": false,
    "showComposerTimeline": false,
    "midis": [
      "lost-vikings-the-01-title-theme",
      "lost-vikings-the-02-home",
      "lost-vikings-the-03-space-craft",
      "lost-vikings-the-04-prehistoria",
      "lost-vikings-the-05-egypt",
      "lost-vikings-the-06-the-great-factory",
      "lost-vikings-the-07-wacky-world",
      "lost-vikings-the-08-ending-part-1",
      "lost-vikings-the-09-ending-part-2",
      "lost-vikings-the-10-unused-egypt-alternate"
    ]
  },
  {
    "slug": "pinocchio",
    "composerName": null,
    "secondary": false,
    "showComposerTimeline": false,
    "midis": [
      "pinocchio-01-title-music",
      "pinocchio-02-level-1",
      "pinocchio-03-level-2",
      "pinocchio-04-level-3",
      "pinocchio-05-level-4",
      "pinocchio-06-level-5",
      "pinocchio-07-level-6",
      "pinocchio-08-level-7",
      "pinocchio-09-level-8",
      "pinocchio-10-level-9",
      "pinocchio-11-fairy-appear",
      "pinocchio-12-fanfare-jingle"
    ]
  },
  {
    "slug": "turbo_outrun",
    "composerName": null,
    "secondary": false,
    "showComposerTimeline": false,
    "midis": [
      "turbo-outrun-01-shake-the-street-main-theme",
      "turbo-outrun-02-vivacious-pit-stop",
      "turbo-outrun-03-a-huge-pile-of-parts-norma-s-theme",
      "turbo-outrun-04-easy-going-overture",
      "turbo-outrun-05-shine-county",
      "turbo-outrun-06-night-ride",
      "turbo-outrun-07-keep-your-heart-highway",
      "turbo-outrun-08-checkered-flag-hairspray",
      "turbo-outrun-09-rush-a-difficulty-insanity",
      "turbo-outrun-10-who-are-you-funky-run"
    ]
  },
  {
    "slug": "tecmo_cup_football_game",
    "composerName": null,
    "secondary": false,
    "showComposerTimeline": false,
    "midis": [
      "tecmo-cup-football-game-01-opening-theme",
      "tecmo-cup-football-game-02-main-menu",
      "tecmo-cup-football-game-03-vs-screen",
      "tecmo-cup-football-game-04-meeting-half-time",
      "tecmo-cup-football-game-05-match-start",
      "tecmo-cup-football-game-06-dreams-dragons-theme",
      "tecmo-cup-football-game-07-dreams-dragons-opponents-theme",
      "tecmo-cup-football-game-08-you-score",
      "tecmo-cup-football-game-09-opponent-scores-victory",
      "tecmo-cup-football-game-10-last-few-minutes",
      "tecmo-cup-football-game-11-penalty-shootout",
      "tecmo-cup-football-game-12-get-new-password",
      "tecmo-cup-football-game-13-enter-password",
      "tecmo-cup-football-game-14-ours-theme",
      "tecmo-cup-football-game-15-ours-opponents-theme",
      "tecmo-cup-football-game-16-ending-theme",
      "tecmo-cup-football-game-17-all-stars-team-select"
    ]
  },
  {
    "slug": "jennifer_capriati_tennis",
    "composerName": null,
    "secondary": false,
    "showComposerTimeline": false,
    "midis": [
      "jennifer-capriati-tennis-01-title-screen",
      "jennifer-capriati-tennis-02-menu",
      "jennifer-capriati-tennis-03-match-end",
      "jennifer-capriati-tennis-04-ending-1",
      "jennifer-capriati-tennis-05-ending-2"
    ]
  },
  {
    "slug": "general_chaos",
    "composerName": null,
    "secondary": false,
    "showComposerTimeline": false,
    "midis": [
      "general-chaos-01-general-chaos",
      "general-chaos-02-general-havoc",
      "general-chaos-03-boot-camp"
    ]
  },
  {
    "slug": "garry_kitchens_super_battletank_war_in_the_gulf",
    "composerName": null,
    "secondary": false,
    "showComposerTimeline": false,
    "midis": [
      "garry-kitchens-super-battletank-war-in-the-gulf-01-sega-logo",
      "garry-kitchens-super-battletank-war-in-the-gulf-02-absolute-logo",
      "garry-kitchens-super-battletank-war-in-the-gulf-03-title-screen",
      "garry-kitchens-super-battletank-war-in-the-gulf-04-main-menu",
      "garry-kitchens-super-battletank-war-in-the-gulf-05-mission-briefing",
      "garry-kitchens-super-battletank-war-in-the-gulf-06-enemy-briefing",
      "garry-kitchens-super-battletank-war-in-the-gulf-07-mission-info",
      "garry-kitchens-super-battletank-war-in-the-gulf-08-battletank-repaired",
      "garry-kitchens-super-battletank-war-in-the-gulf-09-destroyed-cluster-of-enemies",
      "garry-kitchens-super-battletank-war-in-the-gulf-10-ending"
    ]
  },
  {
    "slug": "super_monaco_gp",
    "composerName": null,
    "secondary": false,
    "showComposerTimeline": false,
    "midis": [
      "super-monaco-gp-01-extreme-tension",
      "super-monaco-gp-02-the-checker-flag",
      "super-monaco-gp-03-the-heat-waves",
      "super-monaco-gp-04-a-break",
      "super-monaco-gp-05-qualify",
      "super-monaco-gp-06-f1-grand-prix",
      "super-monaco-gp-07-at-a-loss",
      "super-monaco-gp-08-super-license",
      "super-monaco-gp-09-exhaust-fumes",
      "super-monaco-gp-10-concentration",
      "super-monaco-gp-11-the-bitterness",
      "super-monaco-gp-12-impatience",
      "super-monaco-gp-13-contentment",
      "super-monaco-gp-14-hold-in-check",
      "super-monaco-gp-15-theme-of-monaco"
    ]
  },
  {
    "slug": "robocop_3",
    "composerName": null,
    "secondary": false,
    "showComposerTimeline": false,
    "midis": [
      "robocop-3-01-title-theme",
      "robocop-3-02-bonus-screen",
      "robocop-3-03-in-game-1",
      "robocop-3-04-in-game-2",
      "robocop-3-05-end-of-level",
      "robocop-3-06-game-over"
    ]
  },
  {
    "slug": "fazil_say",
    "composerName": "Fazıl Say",
    "composerBirthYear": 1970,
    "midis": [
      "fazil-say-istanbul-symphony-01-nostalgia",
      "fazil-say-istanbul-symphony-02-religious-order",
      "fazil-say-istanbul-symphony-03-blue-mosque",
      "fazil-say-istanbul-symphony-04-merrily-clad-ladies",
      "fazil-say-istanbul-symphony-05-travellers-to-anatolia",
      "fazil-say-istanbul-symphony-06-oriental-night",
      "fazil-say-istanbul-symphony-07-finale"
    ]
  },
  {
    "slug": "minnesota_fats_pool_legend",
    "composerName": null,
    "secondary": true,
    "showComposerTimeline": false,
    "midis": [
      "minnesota-fats-pool-legend-01-the-lucky-one",
      "minnesota-fats-pool-legend-02-movin-on-up",
      "minnesota-fats-pool-legend-03-tough-leave",
      "minnesota-fats-pool-legend-04-solitude",
      "minnesota-fats-pool-legend-05-tightrope",
      "minnesota-fats-pool-legend-06-open-table",
      "minnesota-fats-pool-legend-07-rack-em-up",
      "minnesota-fats-pool-legend-08-muchas-gracias",
      "minnesota-fats-pool-legend-09-until-tomorrow",
      "minnesota-fats-pool-legend-10-chillin",
      "minnesota-fats-pool-legend-11-set-me-free",
      "minnesota-fats-pool-legend-12-the-fine-draw",
      "minnesota-fats-pool-legend-13-half-full",
      "minnesota-fats-pool-legend-14-the-eight-ball",
      "minnesota-fats-pool-legend-15-goin-for-broke",
      "minnesota-fats-pool-legend-16-lucky-shot",
      "minnesota-fats-pool-legend-17-slow-n-easy",
      "minnesota-fats-pool-legend-18-coin-toss",
      "minnesota-fats-pool-legend-19-quick-thinker",
      "minnesota-fats-pool-legend-20-tango-city",
      "minnesota-fats-pool-legend-21-don-t-give-in",
      "minnesota-fats-pool-legend-22-back-door-man",
      "minnesota-fats-pool-legend-23-head-over-heels",
      "minnesota-fats-pool-legend-24-the-crooked-cue",
      "minnesota-fats-pool-legend-25-shot-in-the-dark",
      "minnesota-fats-pool-legend-26-last-chance",
      "minnesota-fats-pool-legend-27-choose-or-lose",
      "minnesota-fats-pool-legend-28-give-it-time",
      "minnesota-fats-pool-legend-29-step-on-it",
      "minnesota-fats-pool-legend-30-take-me-away",
      "minnesota-fats-pool-legend-31-merry-go-round",
      "minnesota-fats-pool-legend-32-sky-high"
    ]
  },
  {
    slug: "yiruma_misc",
    composerName: "Yiruma",
    midis: [
      "yiruma_27_may",
      "yiruma_chaconne",
      "yiruma_do_you",
      "yiruma_fairy_tale",
      "yiruma_if_i_could_see_you_again",
      "yiruma_its_your_day",
      "yiruma_kiss_the_rain_easy",
      "yiruma_love_me",
      "yiruma_love_me_easy",
      "yiruma_maybe",
      "yiruma_prelude_in_g_minor",
      "yiruma_reason",
      "yiruma_reminiscent",
      "yiruma_river_flows_in_you_easy",
      "River_Flows_In_You",
      "yiruma-river-flows-in-you-youtube-bytedance-transcription",
      "yiruma_river_flows_in_you_from_first_love_bytedance_transcription",
      "yiruma_room_with_a_view",
      "yiruma_spring_time",
      "yiruma_wait_there",
      "yiruma_when_the_love_falls",
      "Kiss_The_Rain_-_Yiruma_-_10th_Anniversary_Version_Piano_Updated_2019",
      "river_flows_in_you_minus1",
      "river_flows_in_you_yiruma_10th_anniversary_version_piano",
      "river_flows_in_you_0",
      "river_flows_in_you_plus1",
      "river_flows_in_you_plus2",
      "river_flows_in_you_plus3",
      "river_flows_in_you_plus4",
      "river_flows_in_you_plus5",
    ],
    composerBirthYear: 1978, // Yiruma
    style: "21st Century Piano",
    country: "South Korea",
    similarTo: ["yiruma_first_love"],
  },

  {
    slug: "yiruma_first_love",
    composerName: "Yiruma",
    midis: [
      "river-flows-in-you",
      "it-s-your-day---yiruma",
      "may-be---yiruma",
      "yiruma---love-me",
      "farewell---yiruma",
      "time-forgets---yiruma",
      "if-i-could-see-you-again---yiruma",
      "i---yiruma",
      "on-the-way---yiruma",
      "till-i-find-you---yiruma",
      "passing-by---yiruma",
      "left-my-hearts---yiruma",
      "dream-a-little-dream-of-me---yiruma", // cover
      "when-the-love-falls---yiruma", // cover
    ],
    composerBirthYear: 1978, // Same as above.
    style: "21st Century Piano",
    country: "South Korea",
  },
  {
    slug: "milan_dvorak",
    country: "Czech Republic",
    midis: [
      "jazz-piano-etudes-book-2-no.-12---milan-dvorak",
      "etude-1",
      "jazz-piano-etudes-book-2-no.-2---milan-dvorak",
      "jazz-etude-no.6---milan-dvorak-book-2",
      "jazz-piano-etudes-book-2-no.-12---milan-dvorak-9d3fac",
    ],
    composerBirthYear: 1934,
    genre: "Teacher Music",
    similarTo: ["manfred_schmitz"],
  },
  {
    slug: "stephen_heller",
    midis: [
      "prelude-in-c-minor---stephen-heller-prelude-in-c-sharp-minor---stephen-heller",
      "25-etudes-melodiques-op.-45-no.-2-avalanche-by-stephen-heller",
      "prelude-opus-81-no.-2-in-a-minor---heller",
      "prelude-opus-81-no.-3-in-g-major---heller",
    ],
    composerBirthYear: 1813,
    style: "Romantic",
    country: "Hungary",
    similarTo: ["john_field"],
  },
  {
    slug: "greg_joy",
    country: "Canada",
    midis: [
      "greg-joy---wind-dance-of-the-fairies",
      "greg-joy---breton-dance---douce-dame-jolie",
      "greg-joy---lovely-joan---the-spirit-flies-free",
      "greg-joy---sovay",
      "greg-joy---ancient-sojourn",
      "greg-joy---the-trees-they-do-grow",
      "greg-joy---all-things-are-quite-silent",
      "greg-joy---unquiet-grave",
    ],
    style: "Guitar",
    composerBirthYear: 1954,
    similarTo: ["enya"],
  },
  {
    slug: "suzanne_ciani",
    country: "USA",
    midis: [
      "simple-song-~-suzanne-ciani",
      "summer-s-day---suzanne-ciani",
      "anthem---suzanne-ciani",
      "turning",
      "sargasso-sea-by-suzanne-ciani",
    ],
    style: "New Age",
    composerBirthYear: 1946,
    similarTo: ["enya"],
  },
  {
    slug: "aram_khachaturian",
    country: "Armenia",
    midis: [
      "masquerade-waltz---khachaturian",
      "khachaturian---album-for-children-kinderalbum-no.-1-andantino",
    ],
    composerBirthYear: 1903,
    similarTo: ["prokofiev"],
  },
  {
    slug: "darius_milhaud",
    midis: [
      "darius-milhaud---scaramouche-op.-165b-iii.-brazileira",
      "mazurka---darius-milhaud-1914",
    ],
    composerBirthYear: 1892,
    genre: "Classical, Jazz",
    style: "Jazz, Classical",
    country: "France",
    similarTo: ["debussy", "zequinha_de_abreu"],
  },
  {
    slug: "jim_brickman",
    midis: [
      "valentine---jim-brickman-with-martina-mcbride",
      "beautiful",
      "jim-brickman---night-prayer-uoc-gi",
      "angel-eyes---jim-brickman",
      "tsunami---jim-brickman",
      "angel-eyes---jim-brickman-jim-brickman---angel-eyes",
    ],
    composerBirthYear: 1961, // Jim Brickman
    genre: "Adult Contemporary, Pop", // Focuses on contemporary ballads and easy-listening music.
    style: "Pop Piano, Contemporary Classical",
    country: "USA", // Jim Brickman is American.
    similarTo: ["michael_giacchino"],
  },
  {
    slug: "ryan_elder",
    midis: ["rick-and-morty-main-theme---ryan-elder"],
    composerBirthYear: 1978, // Ryan Elder
    genre: "Television Music, Comedy",
    style: "Electronic, Orchestral, Comedy Music",
    country: "USA", // Ryan Elder is American.
    similarTo: ["derek_fiechter"],
  },
  {
    slug: "james_p_johnson",
    country: "USA",
    midis: [
      "james-p.-johnson---caprice-rag-1917",
      "carolina-shout",
      "charleston-james-johnson",
    ],
    composerBirthYear: 1894,
    similarTo: ["eubie_blake", "scott_joplin"],
  },
  {
    slug: "eubie_blake",
    country: "USA",
    midis: [
      "charleston-rag-sounds-of-africa---james-hubert-eubie-blake-1899----copr.-1917",
    ],
    composerBirthYear: 1887,
    genre: "Jazz, Ragtime",
  },
  {
    slug: "matyas_seiber",
    midis: [
      "beast-of-england-animal-farm-1954---matyas-seiber-piano-transcription",
      "dance-suite",
      "jazz-etudiette",
      "tango-ii-habanera---tango-ii-habanera",
    ],
    composerBirthYear: 1905,
    country: "Hungary, UK",
    similarTo: ["milan_dvorak"],
  },
  {
    slug: "garry_schyman",
    midis: [
      "bioshock-cohen-s-masterpiece-cohen-s-scherzo-no.-7---andante-con-passionato",
      "bioshock-infinite---lighter-than-air",
      "bioshock-2-how-she-sees-the-world",
      "fires-of-war---garry-schyman",
    ],
    composerBirthYear: 1955,
    genre: "Video Game Music, Film Score",
    country: "USA",
    similarTo: ["nikolai_medtner"],
  },
  {
    slug: "giovanni_allevi",
    midis: [
      "amor-sacro---giovanni-allevi",
      "la-stanza-dei-giochi---giovanni-allevi",
      "come-sei-veramente-~-giovani-allevi",
      "flowers---giovanni-allevi",
      "aria-~-giovanni-allevi",
      "giovanni-allevi---back-to-life",
      "kiss-me-again---giovanni-allevi",
    ],
    composerBirthYear: 1969, // Giovanni Allevi
    genre: "Classical, Contemporary Classical",
    style: "Minimalism, Piano-driven Classical",
    country: "Italy", // Giovanni Allevi is Italian.
    similarTo: ["yiruma_first_love"],
  },

  {
    slug: "daisuke_kikuta",
    midis: [
      "michishirube---violet-evergarden-ed",
      "theishter-arr.-sincerely---violet-evergarden-op",
    ],
    composerBirthYear: 1982,
    genre: "J-Pop, Anime Song",
    country: "Japan",
    similarTo: ["bts"],
  },
  {
    slug: "yuji_ohno",
    composerBirthYear: 1941,
    country: "Japan",
    midis: [
      "lupin-iii-jazz-version-~-yuji-ohno",
      "theme-from-lupin-the-third-78-2002version",
      "a-rose-tattoo---yuji-ohno---from-stolen-lupin",
    ],
    similarTo: ["jule_styne"],
  },
  {
    slug: "hiroki_kikuta",
    midis: [
      "phantom-and-...-a-rose---hiroki-kikuta-phantom-and-a-rose---hiroki-kikuta",
      "angel-s-fear-secret-of-mana-soundtrack",
    ],
    composerBirthYear: 1962,
    genre: "Video Game Music",
    country: "Japan",
    similarTo: ["taro_umebayashi"],
  },
  {
    slug: "george_winston",
    midis: [
      "thanksgiving",
      "colors-dance---george-winston",
      "february-sea---george-winston-771567dfea6219c668f882216e7f8c356a9b6bc5",
      "longing-love---george-winston",
      "variations-on-the-canon-qia-nong-bian-zou-qu",
    ],
    composerBirthYear: 1949, // George Winston
    genre: "New Age, Instrumental",
    style: "Solo Piano, Minimalism",
    country: "USA", // George Winston is American.
    similarTo: ["yiruma_first_love"],
  },
  {
    slug: "jun_ishikawa",
    midis: [
      "marx-theme-from-kirby-super-star---jun-ishikawa",
      "gourmet-race---kirby-super-star-ultra-solo-piano-arrangement",
      "pitch-black-horror---jun-ishikawa---kirby-and-the-forgotten-land",
      "masked-dedede-kirby-triple-deluxe",
      "sand-canyon-1---kirby-s-dreamland-3",
      "green-greens---jun-ishikawa",
      "elfilin-from-kirby-and-the-forgotten-land---hirokazu-ando-jun-ishikawa",
      "kirbys_dream_land_3_dedede_modified",
    ],
    composerBirthYear: 1964,
    genre: "Video Game Music",
    country: "Japan",
    similarTo: ["grant_kirkhope"],
  },
  {
    slug: "george_l_cobb",
    midis: [
      "russian-rag-by-george-cobb-1918",
      "the-new-russian-rag",
      "hawaiian-sunset-1919",
      "calcutta-1918",

      // a night in india
      "twilight-in-benares-1923",
      "the-fakirs-1923",
      "dance-of-the-flower-girls-1923",
      "by-the-temple-of-siva-1923",
      "march-of-the-brahman-priests-1923",
      "russian-rag---george-l.-cobb-russian-rag-piano-roll",
    ],
    composerBirthYear: 1886,
    country: "USA",
    genre: "Ragtime",
    similarTo: ["debussy", "scott_joplin"],
  },
  {
    slug: "tomohito_nishiura",
    midis: ["professor-layton-s-theme---piano"],
    composerBirthYear: 1982, // Tomohito Nishiura
    genre: "Video Game Music",
    style: "Orchestral, Cinematic",
    country: "Japan", // Tomohito Nishiura is Japanese.
    similarTo: ["koji_kondo"],
  },
  {
    slug: "juergen_moser",
    midis: [
      "the-groover---jurgen-moser",
      "new-orleans-blues-extended-version---jurgen-moser",
      "latin-special---jurgen-moser",
      "the-snow-is-falling---jurgen-moser",
      "manhattan-skyline---jurgen-moser",
    ],
    composerBirthYear: 1949,
    genre: "Teacher Music",
    style: "Classical, Contemporary",
    country: "Germany",
    similarTo: ["martha_mier", "elissa_milne"],
  },
  { slug: "isaac_shepard", composerBirthYear: 1978, country: "USA", midis: ["letting-go-isaac-shepard"] },
  {
    slug: "david_lanz",
    midis: [
      "cristofari-s-dream",
      "moonlight-lake-by-david-lanz",
      "angels-falling-by-david-lanz",
      "wonder-wave-by-david-lanz",
      "variations-on-a-theme-from-pachelbel-s-canon-in-d-major---david-lanz",
      "a-whiter-shade-of-pale-~-david-lanz",
      "what-child-is-this-~-david-lanz",
      "david-lanz---lost_in_paradise",
      "rain-dancer-returns-by-david-lanz",
      "winter-sonata---david-lanz",
      "as-rivers-flow-by-david-lanz",
      "dream-of-the-forgotten-child---david-lanz",
      "dark-horse---david-lanz-dark-horse",

      // Valentine Hill (2024)
      "david-lanz---the-bittersweet",
      "david-lanz---and-again-more",
      "david-lanz---a-valentine-moon",
    ],
    composerBirthYear: 1950, // David Lanz
    genre: "New Age, Instrumental",
    style: "Piano Solo, Contemporary Classical",
    country: "USA", // David Lanz is American.
    similarTo: ["george_winston", "paul_de_senneville"],
  },
  {
    slug: "philip_glass",
    midis: [
      "glassworks-opening-1---philip-glass-opening-1---philip-glass",
      "tales-from-the-loop",
      "walk-to-school-tales-from-the-loop",
      "it-was-always-you-helen-from-the-classic-horror-movie-candyman",
      "philip-glass---prophecies",
      "philip-glass---facades",
      "night-train---philip-glass-arr.-for-solo-piano",
      "philip-glass---spaceship",
      "philip-glass---pruit-igoe",
      "philip-glass---islands",
      "akhnaten-prelude---philip-glass",
      "dead-things",
      "candyman",
      "philip-glass---floe",
      "philip-glass---satyagraha-act-3-ending",
      "etude_no2_glass",
      "glass_etudes_2p",
      "glass_etudes_3p",
      "glass_etudes_5p",
      "glass_etudes_6p",
      "philip-glass---spaceship----piano-tutorial",
    ],
    composerBirthYear: 1937, // Philip Glass
    genre: "Minimalism, Classical",
    style: "Minimalism, Avant-garde",
    country: "USA", // Philip Glass is American.
    similarTo: ["hania_rani"],
  },
  {
    slug: "machaut",
    midis: ["machaut---messe-de-nostre-dame---kyrie"],
    composerBirthYear: 1300, // Guillaume de Machaut (estimated)
    genre: "Medieval, Sacred",
    style: "Polyphonic Choral Music",
    country: "France", // Machaut was French.
  },
  {
    slug: "bela_bartok",
    midis: [
      "six-dances-in-bulgarian-rhythm-no.6-from-mikrokosmos-sz.107-bb-105---bela-bartok",
      "an-evening-at-the-village---bartok-bela",
      "b.-bartok-for-children-vol-1-nr-1-children-at-play",
      "b.-bartok-for-children-vol.-1-nr-38-winter-solstice-song-sz42",
      "b.-bartok-for-children-vol.-1-nr.3--quasi-adagio",
      "b.-bartok-for-children-vol.-1-nr.29-pentatonic-tune-sz42",
    ],
    composerBirthYear: 1881,
    genre: "Folk, Traditional",
    country: "Hungary",
    similarTo: ["manfred_schmitz"],
  },
  {
    slug: "habanera",
    midis: [
      "la-cubana-danza-habanera-1850-de-florencio-lahoz",
      "habanera---pascual-roch-1864---1921",
      "la-paloma-habanera",
      "habanera---bartolome-calatayud",
      "soledad-.-habanera-par-ignazio-cervantes",
      "emilia-habanera-pour-guitare-a.alba",

      "piece-en-forme-de-habanera",
    ],
    genre: "Latin, Traditional",
    style: "Habanera, Dance",
    country: "Spain", // The Habanera is a Spanish genre.
    similarTo: ["sebastian_yradier", "ernesto_nazareth"],
  },
  {
    slug: "ernesto_nazareth",
    midis: [
      "brejeiro---ernesto-nazareth",
      "tango-habanera-vers-1925-by-ernesto-nazareth",
      "apanhei-te-cavanquinho---ernesto-nazareth",
      "dengoso-maxixe-1907-ernesto-nazareth",
    ],
    composerBirthYear: 1863, // Ernesto Nazareth
    genre: "Brazilian, Choro",
    style: "Choro, Tango",
    country: "Brazil", // Ernesto Nazareth is Brazilian.
  },
  {
    slug: "georgian",
    midis: [
      "moxevis-k-alo-t-inao",
      "c-angala-da-gogona",
      "t-u-ase-turp-a-iqavi",
      "nu-giqors-k-alav",
      "mival-guriashi",
      "kintouri",
    ],
    composerBirthYear: undefined, // Traditional Georgian folk music
    genre: "Folk, Traditional",
    style: "Georgian Polyphonic Singing",
    country: "Georgia", // The music is from Georgia (Caucasus region).
  },
  {
    slug: "elissa_milne",
    midis: [
      "mozzie---elissa-milne",
      "cockatoo---elissa-milne",
      "indigo-moon---elissa-milne",
      "deadline---elissa-milne",
    ],
    genre: "Teacher Music",
    country: "Australia",
    composerBirthYear: 1967,
  },
  {
    slug: "chris_zabriskie",
    country: "USA",
    midis: ["preludes-by-chris-zabriskie-full-album"],
    composerBirthYear: 1982,
    similarTo: ["brian_crain"],
  },
  {
    slug: "pam_wedgwood",
    midis: [
      "hungarian-stomp---pam-wedgwood-hungarian-stomp",
      "the-detective---pam-wedgwood",
      "ragamuffin-by-pamela-wedgwood-for-brass-quintet",
    ],
    composerBirthYear: 1947,
    genre: "Teacher Music",
    country: "UK",
    similarTo: ["catherine_rollin"],
  },
  {
    slug: "big_maceo_merriweather",
    midis: ["chicago-breakup"],
    composerBirthYear: 1905,
    genre: "Chicago Blues",
    country: "USA",
    similarTo: ["boogie_woogie"],
  },
  {
    // also https://musescore.com/sheetmusic?text=%D1%82%D0%B0%D0%BD%D0%B3%D0%BE&type=non-official
    // also https://musescore.com/sheetmusic?text=%E3%82%BF%E3%83%B3%E3%82%B4&type=non-official
    // also https://musescore.com/sheetmusic?text=%E6%8E%A2%E6%88%88&type=non-official
    slug: "tango",
    midis: [
      "la-cumparsita",
      "sankarin-tango-finnish-tango---petri-alanko-and-martti-suosalo",
      "tango---traditionnel-paraguayen",
      "catherine-s-tango---dustin-o-halloran",
      "mi-noche-triste-tango---castriota-arr.-domingo-prat",

      "spanish-tango",
      "tango-to-evora",
      "a-la-gran-muneca---tango",
      "tango-ndeg3-op.50---jose-ferrer-y-esteve-1835---1916", // ideal V/bIII
      "happy-birthday-tango",
      "to-ostatnia-niedziela-last-sunday---polish-tango",
      "ojos-negros-tango-by-vicente-greco", // V-I compared to parallel V-i
      "shovel-knight-plague-of-shadows---tango-of-the-troupple-king",
      "tango-habanera-vers-1925-by-ernesto-nazareth",
      "ole-guapa-by-a.malando",

      "saladillo-tango-pour-piano-de-vicente-greco-1888-1924",
      "escorregando---tango-brasileiro",
      "tango---isaac-albeniz",
      "tango-flamenco---luis-de-soria-1851---1935", // pure major

      "lagrima---tango---joao-teixeira-guimaraes-1883---1947",
      "moon-tango---r.-clayderman",
      "assassin-s_tango",
      "tango-for-piano",
      "tango-of-the-roses",

      "carioca-1913",
      "tango-el-choclo---angel-gregorio-villoldo",
      "tango-por-una-cabeza",
      "the-masochism-tango---tom-lehrer-the-masochism-tango---tom-lehrer-the-masochism-tango",

      "tango-jealousy---jacob-gade",
      "beleet-moy-parus-a.-mironov---gennadiy-gladkov",
      "chicago---cell-block-tango---misc-soundtrack",

      "tango-de-la-muerte",
      "tango-pour-claude---richard-galliano",
      "tango-from-schnittke-s-concerto-grosso-1",

      "malena---tango", // exercise
      "tango-la-cumparsita---piano-solo-tutorial-parte-a",
      "tango-till-you-drop-abrsm-grade-5-saxophone-b-3", // melody for harmonization
      "Habanera_-_Piano_Solo_-_Georges_Bizet",
      "tango-lyubvi", // el tango de roxanne
      "tango-do-k-f-12-stulev---o.-zacepin",
      "underground_tango_goran_bregovic_string_quartet",

      "satumaa-fairytale-land-volshebnaya-strana",
      "punatukkaiselle-tytolleni",
    ],
    similarTo: ["habanera"],
  },
  {
    slug: "george_bizet",
    composerBirthYear: 1838,
    country: "France",
    midis: [
      "Habanera_-_Piano_Solo_-_Georges_Bizet",
      "Prlude_to_Act_1_of_Carmen_-_Piano_Solo_-_Bizet",
    ],
  },
  {
    slug: "richard_galliano",
    composerBirthYear: 1950,
    country: "France",
    midis: [
      "tango-pour-claude---richard-galliano",
      "la-valse-a-margaux---richard-galliano-7eac27",
      "french-touch",
      "la-valse-a-margaux---richard-galliano",
    ],
    similarTo: ["tango", "musette"],
  },
  {
    slug: "charles_ancliffe",
    midis: [
      "the-valley-of-poppies---charles-ancliffe",
      "nights-of-gladness---charles-ancliffe-1912",
    ],
    composerBirthYear: 1880,
    country: "Ireland",
    similarTo: ["stephen_foster"],
  },
  {
    slug: "astor_piazzolla",
    country: "Argentina",
    midis: [
      "piazzolla_histoire_du_tango_bordel_1900",
      "piazzolla_histoire_du_tango_cafe_1930",
      "piazzolla_histoire_du_tango_nightclub_1960",
      "piazzolla_histoire_du_tango_concert_aujourdhui",
      "astor-piazzolla---prologue-tango-apasionado",
      "astor-piazzolla-adios-nonino-tango",
      "street-tango-for-clarinet-and-piano",
      "triunfal-tango-by-astor-piazzolla-in-edition-for-classical-guitar-from-victor-villadangos",
      "calambre-tango-piazzolla",
      "libertango",
    ],
    composerBirthYear: 1921,
    similarTo: ["carlos_gardel", "tango"],
  },
  {
    slug: "musette",
    midis: [
      "sous-le-ciel-de-paris",
      "la-vie-en-rose-solo-accordion",
      "dolby---valse-marcel-azzola-joss-baselli",
    ],
    composerBirthYear: 1920,
  },
  {
    slug: "klezmer",
    midis: [
      "odessa-bulgar-no.3",
      "der-heyser-bulgar---misc-tunes-der-heyser-bulgar",
      "freylekhe-mekhutonim",
      "shloymke-s_freylekhs",
      "freylekhs-2",
      "freylekh-de-reconciliation",
      "odessa-bulgarish-new-york-psycho-freylekhs",
      "mr-zvonsky-s-freylekhs",
      "freylekh-zain---frohlich-sein",
      "lebedikh-un-freylekh---trad.-klezmer-for-flute-clarinet",
      "varshaver-freylekhs-klezmer-tune",
      "hava-nagila",
    ],
    similarTo: ["boban_markovic", "horo"],
  },
  {
    slug: "fado",
    midis: [
      "fado-da-mouraria---anonimo",
      "lisboa-antiga---fado-marcha---raul-portela",
      "fado---alfredo-mantua",
      "fado-dos-passarinhos---antonio-menano",
      "fado---maria-se-fores-ao-baile",
      "fado-bohemio---reinaldo-varella",
      "fado-menina-e-moca",
      "fado---villa-franca-4-piano",
      "fado-saudade---adelino-d-almeida-couto",
      "fado-nacional---anonimo",
      "amor-eterno---l.-serra-e-moura",
      "fado-de-monchique---alberto-de-vasconcelos-moraes",
      "fado-portugues",
      "fado-freo",
      "fado-monte-estoril---reynaldo-varella",
      "meu-fado-meu---mariza-meu-fado-meu",
      "fado-lisboa---raul-ferrao",
      "fado-de-coimbra---anonimo",
      "fado---helena-rolim-g.-barba",
      "fado---rosinha-dos-limoes-4-piano",
      "fado---cancao-do-mar-solidao---recorder",
    ],
    similarTo: ["ernesto_nazareth"],
  },
  {
    slug: "bach_chorales",
    midis: [
      "ach-bleib-bei-uns-herr-jesu-christ",
      "ach-bleib-bei-uns-herr-jesu-christ---j.-s.-bach---german-phrasing",
      "ach-gott-erhor-mein-seufzen-bwv-254-and-original-setting",
    ],
    composerBirthYear: 1685, // Johann Sebastian Bach
    genre: "Baroque, Sacred",
    style: "Choral, Sacred Music",
    country: "Germany", // Bach was German.
  },
  {
    slug: "heitor_villa-lobos",
    midis: ["heitor-villa-lobos-prelude-no-1", "choros-ndeg1-h.-villa-lobos"],
    composerBirthYear: 1887, // Heitor Villa-Lobos
    genre: "Classical, Brazilian Music",
    style: "Choro, Modern Classical",
    country: "Brazil", // Villa-Lobos was Brazilian.
    similarTo: ["astor_piazzolla"],
  },
  {
    slug: "peter_mcconnell",
    midis: [
      "plants-vs-zombies-2-modern-day-piano-transcription",
      "heartstone-pull-up-a-chair-piano",
      "pvz2-ancient-egypt",
      "pvz2-modern-day---ultimate-battle---peter-mcconnell",
      "wild-west-main-theme",
      "wip-plants-vs-zombies-garden-warfare-2---infinity-time-ost-only-piano---peter-mcconnell",
      "neon-mixtape-tour---choose-your-seeds",
      "swanky-maximo---grim-fandango",
      "plants-vs-zombies-2-ballad-jam",
    ],
    composerBirthYear: 1969, // Peter McConnell
    genre: "Video Game Music, Film Score",
    style: "Orchestral, Cinematic, Jazz",
    country: "USA", // Peter McConnell is American.
    similarTo: ["yoko_shimomura"],
  },
  {
    slug: "ari_pulkkinen",
    midis: [
      "angry-birds-theme---ari-pulkkinen-angry-birds-theme",
      "throne-of-the-lost-king-trine-ost",
      "waltz-of-the-temple-forest-elves-trine-2-soundtrack",
      "trine-4-moonlit-forest",
      "brambelstoke-village---trine---ari-pulkkinen",
      "academy-hallways",
    ],
    composerBirthYear: 1976, // Ari Pulkkinen
    genre: "Video Game Music",
    style: "Cinematic, Orchestral, Electronic",
    country: "Finland", // Ari Pulkkinen is Finnish.
    similarTo: ["pedro_silva", "lena_raine"],
  },
  { slug: "katamari", midis: ["fugue-7777---katamari-damacy"] },
  {
    slug: "masayoshi_soken",
    midis: [
      "each-drop-flow-piano-arrangement-ffxiv-endwalker---masayoshi-soken",
      "finality-ffxiv-endwalker-dungeon-final-boss-theme---masayoshi-soken-ffxiv-endwalker---dungeon-final-boss-theme---masayoshi-soken",
      "the-ewer-brimmeth---masayoshi-soken-old-sharlayan-day-theme-as-performed-by-lilybell",
    ],
    composerBirthYear: 1976, // Masayoshi Soken
    genre: "Video Game Music",
    style: "Orchestral, Rock, Cinematic",
    country: "Japan", // Masayoshi Soken is Japanese.
  },
  {
    slug: "koichi_sugiyama",
    composerBirthYear: 1931,
    country: "Japan",
    midis: [
      "dragon-quest-overture-piano",
      "heaven-s-prayer---dragon-quest-ix",
      "adventure---dragon-quest-iii",
      "dragon-quest-viii-bar-theme",
      "unflinching-courage---dragon-quest-xi-battle-theme-solo-piano-original-arrangement",
    ],
  },
  {
    slug: "masashi_hamauzu",
    midis: [
      "besaid-island-final-fantasy-x-piano-collection---masashi-hamauzu",
      "wish---masashi-hamauzu-final-fantasy-xiii-2-piano",
    ],
    composerBirthYear: 1971, // Masashi Hamauzu
    genre: "Video Game Music",
    style: "Orchestral, Piano, Cinematic",
    country: "Japan", // Masashi Hamauzu is Japanese.
  },
  {
    slug: "nobuo_uematsu",
    midis: [
      "final-fantasy-i-matoya-s-cave---nobuo-uematsu",
      "final-fantasy-prelude---nobuo-uematsu",
      "ffiv-theme-of-love-piano-collections-by-nobuo-uematsu",
      "dragonsong---nobuo-uematsu-advanced-solo-piano",
      "super-smash-bros.-brawl-main-theme-piano-transcription",
      "dou-uzhe-da-fighting-those-who-fight---final-fantasy-vii-ps1---nobuo-uematsu",
      "sunken-shrine-final-fantasy-i---nobuo-uematsu",
    ],
    composerBirthYear: 1959, // Nobuo Uematsu
    genre: "Video Game Music",
    style: "Orchestral, Rock, Cinematic",
    country: "Japan", // Nobuo Uematsu is Japanese.
  },
  {
    slug: "elgar",
    midis: [
      "elgar_cello_concerto_1_adagio_moderato",
      "salut-d-amour-op.12---edward-elgar",
      "salut-d-amour-op.12-in-d-major---edward-elgar",
      "elgar---enigma-variations---xi.-nimrod",
      "elgar-pomp-and-circumstance-march-no.-1-piano-solo-with-choral-finale",
      "cello-concerto-in-e-minor-op.-85---1.-adagio.-moderato",
      "salut-d-amour-op.12-in-d-major---edward-elgar-b1kizk",
      "salut-d-amour-op.12-in-d-major---edward-elgar-jcpv1b",
    ],
    composerBirthYear: 1857, // Edward Elgar
    genre: "Classical",
    style: "Romantic, Orchestral",
    country: "United Kingdom", // Edward Elgar was British.
  },

  {
    slug: "toshio_kai",
    midis: ["pacman",
      "pac-man-s-park---toshio-kai",
    ],
    composerBirthYear: 1943,
    country: "Japan",
    genre: "Video Game Music",
  },
  {
    slug: "masato_nakamura",
    midis: [
      "marble-zone-from-sonic-the-hedgehog",
      "arrangement-special-stage-sonic-the-hedgehog---masato-nakamura",
      "starlight-zone---sonic-the-hedgehog-1---masato-nakamura-sth-6-starlight-zone",
      "sonic-the-hedgehog-2---chemical-plant-zone",
    ],
    composerBirthYear: 1958,
    country: "Japan",
    genre: "Video Game Music",
  },
  {
    slug: "kotaro_nakagawa",
    midis: ["the-master---code-geass"],
    composerBirthYear: 1969, // Kotaro Nakagawa
    genre: "Anime Music, Video Game Music",
    style: "Orchestral, Electronic, Cinematic",
    country: "Japan", // Kotaro Nakagawa is Japanese.
  },
  {
    slug: "mike_morasky",
    midis: [
      "your-precious-moon---mike-morasky-wheatley-boss-fight-ending",
      "thirty-seven-after-six",
      "team-fortress---upgrade-station-piano---mike-morasky",
      "rocket-jump-waltz-piano-solo",
      "cara-mia-addio---full-piano-cover",
      "soldier-of-dance",
      "team-fortress---rise-of-the-living-bread---mike-morasky",
      "team-fortress-2-main-theme---mike-morasky-team-fortress-2-piano-solo", // blues scale
      "saxton-s-dilemma-sax-quartet---mike-morasky",

      "the-parish---mike-morasky",
      "tf2---mannrobics---piano",
      "counter-strike-2---main-menu-theme---mike-morasky-counter-strike-2---main-menu-theme-for-solo-piano",
      "music-of-the-spheres", // augmented vibes
      "half-life-alyx---ending-triumph",
      "you-are-not-part-of-the-control-group",
      "the-calm---valve-for-brass-quintet",
      "medic",
      "misfortune-teller---valve-studio-orchestra-.",
      "soldier-of-dance---mike-morasky-kazotsky-kick",
    ],
    composerBirthYear: 1974, // Mike Morasky
    genre: "Video Game Music",
    style: "Electronic, Cinematic, Experimental",
    country: "USA", // Mike Morasky is American.
  },
  {
    slug: "bach_misc",
    midis: [
      "bach-goldberg-variation-00-aria",
      "bwv0565-toccata-and-fugue-in-dm-c",
      "machiavellian-bach", // bwv 934
      "prelude-in-c-minor---bwv-999---bach",
      "j.s.-bach-invention-no.-14-in-b-flat-major",
      "bach---invention-no-9-in-f-minor-bwv-780",
      "g-minor-bach",
    ],
    composerBirthYear: 1685, // Johann Sebastian Bach
    genre: "Baroque",
    style: "Keyboard, Organ Music",
    country: "Germany", // Bach was German.
  },
  {
    slug: "olafur_arnalds",
    midis: [
      "saman---olafur-arnalds",
      "happiness-does-not-wait---olafur-arnalds",
      "olafur-arnalds---tomorrow-s-song",
      "olafur-arnalds---raein",
      "erla-s-waltz-olafur-arnalds",
    ],
    composerBirthYear: 1986, // Ólafur Arnalds
    genre: "Classical, Electronic",
    style: "Modern Classical, Ambient, Minimalism",
    country: "Iceland", // Ólafur Arnalds is Icelandic.
  },
  {slug: 'david_temperley', composerBirthYear: 1963, country: "USA", midis:["david-temperley---preludes-for-piano-ii-1", "david_temperley_prelude-ii.4.midi", ]},
  {
    slug: "bach_wtc",
    midis: [
      "prelude-i-in-c-major-bwv-846---well-tempered-clavier-first-book",
      "prelude-no.-2-bwv-847-in-c-minor",
      "prelude-no.-3-bwv-848-in-c-major", // very regular
      "prelude-no.-4-bwv-849-in-c-minor",
      "prelude-no.-5-bwv-850-in-d-major",
      "prelude-no.-6-bwv-851-in-d-minor",
      "prelude-no.-7-bwv-852-in-e-major",
      "prelude-no.-8-bwv-853-in-e-minor",
      "prelude-no.-9-bwv-854-in-e-major",
      "prelude-no.-10-bwv-855-in-e-minor",
      "bach-siloti-prelude-b-minor",
      "prelude-no.-11-bwv-856-in-f-major", // decent
      "prelude-no.-12-bwv-857-in-f-minor",
      "prelude-no.-13-bwv-858-in-f-major",
      "prelude-no.-14-bwv-859-in-f-minor",
      "prelude-no.-15-bwv-860-in-g-major",
      "prelude-no.-16-bwv-861-in-g-minor",
      "prelude-no.-17-bwv-862-in-a-major",
      "prelude-no.-18-bwv-863-in-g-minor",
      "prelude-no.-19-bwv-864-in-a-major",
      "prelude-no.-20-bwv-865-in-a-minor",
      "prelude-no.-21-bwv-866-in-b-major",
      "prelude-no.-22-bwv-867-in-b-minor",
      "prelude-no.-23-bwv-868-in-b-major",
      "prelude-no.-24-bwv-869-in-b-minor",
      "prelude-no.-1-bwv-870-in-c-major",
      "prelude-no.-2-bwv-871-in-c-minor",
      "prelude-no.-3-bwv-872-in-c-major",
      "prelude-no.-4-bwv-873-in-c-minor",
      "fugue-no.-3-bwv-848-in-c-major",
    ],
    composerBirthYear: 1685, // Johann Sebastian Bach
    genre: "Baroque",
    style: "Fugue, Prelude, Keyboard Music",
    country: "Germany", // Bach was German.
  },
  {
    slug: "bach_french_suite_no2",
    midis: [
      "j.-s.-bach---sarabande-from-french-suite-no2-bwv-813",
      "bach-allemande-bwv-813-french-suite-ii",
    ],
    composerBirthYear: 1685, // Johann Sebastian Bach
    genre: "Baroque",
    style: "Keyboard Suite",
    country: "Germany", // Bach was German.
  },
  {
    slug: "joaquin_turina",
    composerBirthYear: 1882,
    country: "Spain",
    midis: ["joaquin-turina---garrotin-homenaje-a-tarrega"],
    style: "Flamenco",
  },
  {
    slug: "lucrecia_roces_kasilag",
    midis: [
      "fantasia---lucrecia-roces-kasilag",
      "prelude-etnika---piano-transcription",
      "luwalhati---lucrecia-r.-kasilag",
      "scherzino---lucrecia-kasilag",
    ],
    composerBirthYear: 1918, // Lucrecia R. Kasilag
    genre: "Filipino Music, Classical",
    style: "Folk, Ethno-Classical",
    country: "Philippines", // Lucrecia Kasilag was Filipino.
  },
  {
    slug: "sibelius",
    midis: ["sydameni_laulu", "jean-sibelius---etude-op.-76-n.2"],
    composerBirthYear: 1865, // Jean Sibelius
    genre: "Classical",
    style: "Romantic, Orchestral",
    country: "Finland", // Sibelius was Finnish.
  },
  {
    slug: "ernesto_lecuona",
    midis: [
      "danza-lucumi---e.-lecuona-original",
      "la-comparsa---ernesto-lecuona",
      "siboney---ernesto-lecuona",
      "andalucia---ernesto-lecuona",
      "malaguena---ernesto-lecuona",
      "gitanerias",
    ],
    composerBirthYear: 1895, // Ernesto Lecuona
    genre: "Cuban, Classical",
    style: "Cuban Dances, Classical, Latin",
    country: "Cuba", // Ernesto Lecuona was Cuban.
  },
  {
    slug: "shamshi_kaldayakov",
    midis: [
      "my-kazakhstan",
      "arys-zhagasynda---shamshi-kaldayakov-arys-zhag-asynda---sh-mshi-k-aldayak-ov-red.-ask-ar-lmak-tum",
    ],
    composerBirthYear: 1924, // Shamshi Kaldayakov
    genre: "Kazakh, Classical",
    style: "Folk, National Music",
    country: "Kazakhstan", // Shamshi Kaldayakov was Kazakh.
  },
  {
    slug: "malaguena",
    midis: [
      "malaguena---ernesto-lecuona",
      "rumores-de-la-caleta-malaguena-albeniz",
      "ndeg-3---malaguena",
      "nuevo-metodo-pag.-20-malaguena---francisco-cimadevilla",
      "malaguena-nocturna---l-elegiaque-malaguena-nocturna",
      "malaguena-by-azpiazu",
      "malaguena-sarasate",
      "malaguena-salerosa",
      "malaguena-facil",
      "rumores-de-la-caleta-malaguena",
    ],
    composerBirthYear: 1895, // Ernesto Lecuona (primarily) for "Malagueña"
    genre: "Classical, Latin",
    style: "Cuban, Spanish",
    country: "Cuba", // Lecuona's version is most well-known.
  },
  {
    slug: "pablo_de_sarasate",
    midis: [
      "malaguena-sarasate",
      "a-wanderer-s-song-zigeunerweisen-gypsy-airs-op.20",
    ],
    composerBirthYear: 1844,
    country: "Spain",
  },
  {
    slug: "vaqif_mustafazadeh",
    midis: ["vaqif_mustafazade_-_dushunce_piano_tutorial"],
    composerBirthYear: 1940, // Vaqif Mustafazadeh
    genre: "Jazz, Azerbaijani Music",
    style: "Jazz, Mugham Fusion",
    country: "Azerbaijan", // Vaqif Mustafazadeh was Azerbaijani.
  },
  {
    slug: "ferdinand_hiller",
    midis: [
      "reverie---ferdinand-hiller",
      "tagebuch-no.-2---ferdinand-hiller",
      "etude-op.-15-no.-4---ferdinand-hiller",
    ],
    composerBirthYear: 1811, // Ferdinand Hiller
    genre: "Classical, Romantic",
    style: "Piano, Orchestral",
    country: "Germany", // Ferdinand Hiller was German.
  },
  {
    slug: "ennio_morricone",
    midis: [
      "ennio-morricone-chi-mai-from-le-professionnel-easy-piano-arr.-by-free-musickey",
      "playing-love---ennio-morricone",
      "deborah-s-theme-~-ennio-morricone",
      "la-califfa-ennio-morricone",
      "gabriel-s-oboe---ennio-morricone",
      "cinema-paradiso-morricone",
    ],
    composerBirthYear: 1928, // Ennio Morricone
    genre: "Film Music",
    style: "Cinematic, Orchestral, Soundtrack",
    country: "Italy", // Ennio Morricone was Italian.
  }, // 1883
  {
    slug: "charlie_astin",
    composerBirthYear: 1850, // Estimated birth year for timeline placement; unverified.
    country: "USA", // Best guess; country not independently confirmed.
    midis: ["in-the-gloaming-1883", "clide-polka-1883"],
  },
  // 1897, first three annotated, then just preserved
  {
    slug: "theo_a_metz",
    midis: [
      "a-hot-time-in-the-old-town-1897",
      "fiddling-silas-1899",
      "the-klondike-1897",
      "the-song-they-sang-at-santiago-1898",
      "indian-smoke-dance-1919",
      "walk-baby-walk-1897",
      "omene-1893",
      "give-cinda-the-cake-1898",
    ],
    composerBirthYear: 1856, // Theo A. Metz
    genre: "American, Ragtime",
    style: "Ragtime, March",
    country: "USA", // Theo A. Metz was American.
  },
  {
    slug: "ron_saltmarsh",
    midis: [
      "noctropolis_01",
      "noctropolis_001",
      "noctropolis_002",
      "noctropolis_003",
      "noctropolis_004",
      "noctropolis_045",
    ],
    composerBirthYear: 1962,
    country: "USA",
  },
  {
    slug: "king_kollins",
    midis: ["the-whizzer-1907", "the-twirler-1907"],
    composerBirthYear: 1880, // King Kollins
    genre: "American, Ragtime",
    style: "Ragtime, Novelty",
    country: "USA", // King Kollins was American.
  },
  {slug: "masashi_sada", composerBirthYear: 1952, country: "Japan", midis: ["yamaguchi-momoe-kosumosu", ]},
  { slug: "los_kjarkas",
    composerBirthYear: 1950, // Timeline reference: Gonzalo Hermosa's birth year.
    country: "Bolivia", midis: ["llorando-se-fue---los-kjarkas"] },
  {
    slug: "frank_h_grey",
    midis: ["love-in-venice-1924", "valse-des-fleurs-1925"],
    composerBirthYear: 1877, // Frank H. Grey
    genre: "American, Classical",
    style: "Ragtime, Orchestral",
    country: "USA", // Frank H. Grey was American.
  },
  {
    slug: "yamato_kasai",
    midis: [
      "ender-lilies-quietus-of-the-knights---holy-land-save-ver.",
      "ender-lilies-quietus-of-the-knights---grudge-save-ver.",
      "ender-lilies-quietus-of-the-knights---the-white-witch",
      "the-witch-s-breath---ender-lilies",
      "a-nocturne-for-all---ender-lilies-ost",
      "ephemeral---yamato-kasai---klavier---mili-mag-mell-deemo",
    ],
    composerBirthYear: 1989, // Yamato Kasai
    genre: "Video Game Music",
    style: "Symphonic, Piano",
    country: "Japan", // Yamato Kasai is Japanese.
  },
  {
    slug: "aj_weidt",
    midis: [
      "aj_weidt_the_colored_guards", // two banjos
      "aj_weidt_kaloola",
      "memelicanmanrag",
    ],
    composerBirthYear: 1865, // A.J. Weidt
    genre: "American, Ragtime",
    style: "Ragtime, Novelty",
    country: "USA", // A.J. Weidt was American.
  },
  {
    slug: "scriabin",
    midis: [
      "24-preludes-op.11-no.1---a.-scriabin",
      "scriabin-vers-la-flamme-op.-72",
      "scriabin-s-nocturne-for-the-left-hand",
    ],
    composerBirthYear: 1872, // Alexander Scriabin
    genre: "Russian, Classical",
    style: "Romantic, Modern",
    country: "Russia", // Alexander Scriabin was Russian.
  },
  {
    slug: "tadeusz_joteyko",
    midis: [
      "elegie-op.16-no.1---tadeusz-joteyko",
      "xi.-prelude-des-dur-op.-6-no-5---tadeusz-joteyko",
      "prelude-op.5-no6---tadeusz-joteyko",
      "prelude-op.7-no3---tadeusz-joteyko",
    ],
    composerBirthYear: 1889, // Tadeusz Joteyko
    genre: "Polish, Classical",
    style: "Romantic, Piano",
    country: "Poland", // Tadeusz Joteyko was Polish.
  },
  {
    slug: "leo_delibes",
    midis: [
      "valse---coppelia---piano-solo---arr.-leo-delibes",
      "flower-duet-from-lakme-by-leo-delibes-transcription-for-violin-and-piano",
      "messe-breve---leo-delibes-delibes-messe-breve-ssa-kyrie",
    ],
    composerBirthYear: 1836, // Leo Delibes
    genre: "French, Classical",
    style: "Opera, Ballet",
    country: "France", // Leo Delibes was French.
  },
  {
    slug: "gustave_tritant",
    midis: [
      "elevation---gustave-tritant",
      "communion-funebre---gustave-tritant",
      "elevation-funebre---gustave-tritant",
      "l-office-pratique-de-l-organiste---gustave-tritant",
    ],
    composerBirthYear: 1860, // Gustave Tritant
    genre: "French, Classical",
    style: "Organ Music",
    country: "France", // Gustave Tritant was French.
  },
  {
    slug: "arnold_schonberg",
    composerBirthYear: 1874,
    country: "Austria",
    midis: ["schoenberg-opus-25-suite-for-piano---prelude-original"],
  },
  {
    slug: "mike_schoenmehl",
    midis: [
      "melancholy-reflections---mike-schoenmehl",
      "criminal-music---mike-schoenmehl",
      "marion-s-walk---mike-schoenmehl",
      "big-band-tune---mike-schoenmehl",
    ],
    composerBirthYear: 1957,
    country: "Germany",
    genre: "Teacher Music",
  },
  {
    slug: "cesare_pugni",
    midis: [
      "la-esmeralda-ballet-variacao---cesare-pugni",
      "coda---cesare-pugni",
      "peasant-pas-de-deux-interpolated-variation---cesare-pugni",
      "la-schottische",
      "le-carnaval-de-venise-pas-de-deux-di-satanella---cesare-pugni---variazione-maschile",
    ],
    composerBirthYear: 1802, // Cesare Pugni
    genre: "Italian, Classical",
    style: "Ballet Music",
    country: "Italy", // Cesare Pugni was Italian.
  },
  {
    slug: "ahmed_adnan_saygun",
    midis: [
      "inci---ahmed-adnan-saygun",
      "ayse-m",
      "oyun---ahmed-adnan-saygun",
      "ruya---ahmed-adnan-saygun",
      "masal---ahmed-adnan-saygun",
      "ataturk-marsi---ahmed-adnan-saygun",
      "ninni---ahmed-adnan-saygun",
      "kocaman-bebek---ahmed-adnan-saygun",
      "horon-for-bb-clarinet-and-piano---ahmed-adnan-saygun",
      "afacan-kedi---ahmed-adnan-saygun",
      "ten-etudes-on-aksak-rhythms-op.38-no.1---a.-a.-saygun",
    ],
    composerBirthYear: 1929, // Ahmed Adnan Saygun
    genre: "Turkish, Classical",
    style: "Folk Music, Orchestral",
    country: "Turkey", // Ahmed Adnan Saygun was Turkish.
  },
  {
    slug: "paul_mauriat",
    midis: [
      "toccata",
      "el-bimbo",
      "el-bimbo-fc6ed0",
      "minuetto",
      "nocturne---paul-mauriat",
      "alouette---paul-mauriat",
      "love-is-blue---paul-mauriat-love-is-blue-easyish",
      "ballade---paul-mauriat",
      "petite-melodie",
      "love-is-blue---paul-mauriat",
      "toccata---paul-mauriat",
      "toccata---paul-mauriat-toccata",
    ],
    composerBirthYear: 1925, // Paul Mauriat
    genre: "French, Pop, Classical",
    style: "Easy Listening, Orchestral",
    country: "France", // Paul Mauriat was French.
  },
  {
    slug: "happy_birthday",
    composerName: null,
    midis: [
      "happy-birthday",
      "happy-birthday-to-you-c-major",
      "happy-birthday-song-in-jazz-arr.-by-jonny-may",
      "happy-birthday-tango",
      "happy-birthday-tango-variation",
      "happy-birthday-to-you---tango-version",
      "birthday-tango",
      "birthday-tango-2",
      "happy-birthday-waltz",
      "happy-birthday-but-it-s-a-bach-chorale",
      "chopin-ish-happy-birthday-to-you",
      "happy-birthday-3-part-vocals",
      "happy-birthday-variations-in-g-minor",
      "happy_birthday_bass_and_chords",
      "Happy_Birthday_to_You",
      "happy-birthday-insane",
      "happy-birthday-jacob-koller",
      "ala_happy_birthday.midi",
      "happy-birthday-akkordeon",
      "happy-birthday-easy-to-play",
      "happy_birthday_accordion",
      "happy_birthday_easy",
      "happy_birthday_minor_a-al",
      "happy_birthday_to_you",
      "happybirthday_simlpe_chords-al",
      "hbd-2-ll112",
      "hbd-3-ll112",
      "hbd-negative-harm-ll112",
      "milca-s-birthday-tango.....",
    ],
    genre: "Traditional, Folk",
    style: "Birthday Song",
    country: "International",
  },
  {
    slug: "scott_joplin",
    midis: [
      "Maple_Leaf_Rag_Scott_Joplin",
      "gladiolus-rag---scott-joplin---1907",
      "the-cascades---scott-joplin---1904",
      "sugar-cane---scott-joplin---1908",
      "leola-two-step---scott-joplin---1905",
      "the-sycamore---scott-joplin---1904",
      "silver-swan-rag---scott-joplin---1914---transcribed-by-richard-zimmerman",
      "elite-syncopations---scott-joplin---1902",
      "weeping-willow---scott-joplin---1903",
      "country_club_ragtime_two_step_scott_joplin_1909",
      "the_ragtime_dance_scott_joplin_1906_arrangement",
      "Pine_Apple_Rag_-_Scott_Joplin_-_1908.mscz",
      "the_entertainer_scott_joplin",
      "sunflower-slow-drag---joplin-and-hayden---1901",
      "reflection-rag---scott-joplin---1917",
      "rose-leaf-rag---scott-joplin---1907",
      "palm-leaf-rag---scott-joplin---1903",
      "search-light-rag---scott-joplin---c1907",
      "the-strenuous-life---scott-joplin---1902",
      "wall-street-rag---scott-joplin---1909",
      "peacherine-rag---scott-joplin---1901",
      "fig-leaf-rag---scott-joplin---1908",
      "magnetic-rag---scott-joplin---1914",
      "original-rags---scott-joplin---1899",
      "paragon-rag---scott-joplin---1909",
      "the-nonpareil---scott-joplin---1907",
      "the-chrysanthemum---scott-joplin---1904",
      "euphonic-sounds---scott-joplin---1909",
      "scott-joplin-s-new-rag---original-edition---1912",
      "scott-joplin-s-new-rag---revised-edition---c1914",
      "kismet-rag---joplin-and-hayden---1913",
      "felicity-rag---joplin-and-hayden---1911",
      "swipesy-cakewalk-1900",
      "the-easy-winners---scott-joplin---1901",
      "cleopha---scott-joplin---1902",
      "a-breeze-from-alabama---scott-joplin---1902",
      "something-doing---joplin-and-hayden---1903",
      "the-favorite---scott-joplin---1904",
      "pleasant-moments---scott-joplin---1909",
      "heliotrope-bouquet---joplin-and-chauvin---1907",
      "lily-queen---joplin-marshall---1907",
      "eugenia---scott-joplin---1905-6",
      "stoptime-rag---scott-joplin---1910",
      "the-rose-bud-march---scott-joplin---1905",
      "antoinette---scott-joplin---1906",
      "a-real-slow-drag---scott-joplin---1913",
      "march-majestic---scott-joplin---1902",
      "school-of-ragtime---scott-joplin---1908",
      "maple_starts",
      "scott-joplin-s-new-rag---revised-edition---c1914----piano-tutorial",
      "the-chrysanthemum---scott-joplin---1904----piano-tutorial",
      "The_Cascades__Scott_Joplin__1904",
      "felicity-rag---joplin-and-hayden---1911----piano-tutorial",
    ],
    composerBirthYear: 1868, // Scott Joplin
    genre: "American, Ragtime",
    style: "Ragtime",
    country: "USA", // Scott Joplin was American.
  },
  {
    slug: "leo_weiner",
    midis: [
      "fox-dance---leo-weiner",
      "weiner-leo---esik-az-eso",
      "magyar-nepdal---ungarischer-volkslieder---repulj-madar---weiner-leo",
    ],
    composerBirthYear: 1885, // Leo Weiner
    genre: "Hungarian, Classical",
    style: "Folk Music, Orchestral",
    country: "Hungary", // Leo Weiner was Hungarian.
  },
  {
    slug: "gershwin_songbook",
    midis: [
      "gershwin_swanee",
      "swanee_gershwin",
      "oh-lady-be-good---george-gershwin-1924-public-domain-piano-voice-sheet-music-arrangement",
      "oh-_lady_be_good_gershwin",
      "piano-i-ll-build-a-stairway-to-paradise",
      "stairway-to-paradise-lead-sheet-with-verse-and-lyrics",
      "i-ll_build_a_stairway_to_paradise_roll",
      "i-ll_build_a_stairway_to_paradise_gershwin",
      "fascinating-rhythm---george-gershwin-ira-gershwin-1924-piano-vocal-arrangement",
      "fascinating_rhythm_gershwin",
      "do-it-again---george-gershwin-buddy-desylva",
      "do_it_again_gershwin",
      "the-man-i-love---george-gershwin-ira-gershwin-1924-piano-vocal-arrangement",
      "the_man_i_love_gershwin",
      "s_wonderful_gershwin",
      "clap_yo-_hands",
      "do-do-do_gershwin",
      "i_got_rhythm_gershwin",
      "liza_gershwin",
      "my_one_and_only_roll",
      "nobody_but_you_sustain",
      "somebody_loves_me_gershwin",
      "strike_up_the_band_gershwin",
      "sweet_and_low_down_gershwin",
      "that-certain-feeling---george-gershwin",
      "that_certain_feeling_gershwin",
      "who_cares_as_long_as_you_care_for_me_gershwin",
    ],
    composerBirthYear: 1898, // George Gershwin
    genre: "American, Jazz, Classical",
    style: "Jazz, Musical Theatre",
    country: "USA", // George Gershwin was American.
  },
  {
    slug: "hector_ayala",
    midis: [
      "el-coyuyo---hector-ayala",
      "luna-y-sol---hector-ayala-luna-y-sol",
      "celeste-y-blanco---hector-ayala",
    ],
    composerBirthYear: 1913,
    genre: "Guitar",
    country: "Argentina",
  },
  {
    slug: "leo_brouwer",
    midis: [
      "un-dia-de-noviembre---leo-brouwer",
      "berceuse---leo-brouwer",
      "brouwer-etude-simple-vi",
      "brouwer-leo-etudes-simples-no-02-coral",
    ],
    composerBirthYear: 1939,
    genre: "Guitar, Classical, Folk, Aleatoric, Atonal",
    country: "Cuba, USA",
  },
  {
    slug: "jack_wall",
    midis: [
      "ends-justify-the-means---jack-wall-transcribed-by-christian-smith",
      "mass-effect-2-suicide-mission-end-run",
      "savimbi-s-pride",
      "adrenaline-call-of-duty-black-ops-ii-organ-cover",
    ],
    composerBirthYear: 1963,
    genre: "Video Game Music",
    style: "Orchestral",
    country: "USA",
  },
  {
    slug: "fats_waller",
    midis: [
      "asbestos---fats-waller---c1930",
      "alligator-crawl---fats-waller---1934",
      "handful-of-keys---fats-waller---1933",
      "dallas-blues---fats-waller",
      "aint-misbehavin-fats-waller-harry-brooks",
    ],
    composerBirthYear: 1904, // Fats Waller
    genre: "American, Jazz",
    style: "Stride Piano",
    country: "USA", // Fats Waller was American.
  },
  {
    slug: "gershwin",
    composerBirthYear: 1898,
    midis: [
      "gershwin_prelude_1",
      "gershwin_prelude_2",
      "gershwin_prelude_3",
      "Gershwin_Rhapsody_in_Blue_Piano_solo",
      "piano-i-ll-build-a-stairway-to-paradise-2d8bd3",
      "clap_yo_hands_gershwin",
      "fascinating_rhythm",
      "gershwin_liza_roll_smart_sustain",
      "i_got_rhythm_roll",
      "improv_on_gershwin_prelude_no2",
      "liza_-_all_the_clouds-ll_roll_away_roll",
      "s_wonderful",
      "dg__but-not-for-me---chet-baker-but-not-for-me",
      "do_it_again",
      "do-do-do",
    ],
    genre: "American, Classical",
    style: "Jazz, Classical",
    country: "USA",
  },
  {
    slug: "toru_minegishi",
    midis: [
      "kakariko-is-saved---the-legend-of-zelda-twilight-princess---toru-minegishi",
      "results-low-ranking---wii-fit---toru-minegishi-manaka-tominaga-shiho-fujii",
      "k.k.-bossa---animal-crossing-ost",
      "k.k.-dirge---toru-minegishi",
      "k.k.-salsa---toru-minegishi",
      "k.k.-condor---toru-minegishi",
    ],
    composerBirthYear: 1975,
    country: "Japan",
    genre: "Video Game Music",
  },
  {
    slug: "minecraft_c418",
    composerName: "C418",
    midis: [
      "minecraft---dead-voxel",
      "beginning-minecraft",
      "aria-math---c418-from-minecraft",
      "minecraft-calm",
      "c418---cat-from-minecraft---volume-alpha",
      "clark-minecraft",
      "moog-city-minecraft",
      "danny-minecraft",
      "living-mice-minecraft",
      "alpha-full---minecraft-credits-end-poem",
      "dry-hands-minecraft",
      "haggstrom-minecraft",
      "minecraft-title",
      "mice-on-venus-minecraft",
      "subwoofer-lullaby-minecraft",
      "Sweden_Minecraft",
      "Wet_Hands_Minecraft",
    ],
    composerBirthYear: 1981, // Daniel Rosenfeld (C418)
    genre: "Video game music",
    style: "Ambient, Electronic",
    country: "Germany",
  },
  {
    slug: "tom_lehrer",
    midis: [
      "the-elements---tom-lehrer",
      "the-masochism-tango---tom-lehrer-the-masochism-tango---tom-lehrer-the-masochism-tango",
      "tom_lehrer_i_got_it_from_agnes",
      "poisoning-pigeons-in-the-park---tom-lehrer",
      "wernher-von-braun---tom-lehrer---tom-lehrer",
      "the-wild-west-is-where-i-want-to-be---tom-lehrer",
      "be-prepared---tom-lehrer",
      "tom-lehrer---new-math-music",
      "fight-fiercely-harvard---tom-lehrer",
      "the-old-dope-peddler---tom-lehrer",
      "i-hold-your-hand-in-mine---tom-lehrer-i-hold-your-hand-in-mine",
      "vatican-rag",
      "i-wanna-go-back-to-dixie---tom-lehrer",
      "a-christmas-carol---tom-lehrer-a-christmas-carol",
      "national-brotherhood-week",
      "my-home-town---tom-lehrer",
      "te-amo---tom-lehrer",
      "whos-next---tom-lehrer",
      "there-s-a-delta-for-every-epsilon---tom-lehrer",
      "hanukah-in-santa-monica---tom-lehrer",
      "so-long-mom----tom-lehrer",
      "we-will-all-go-together-when-we-go---tom-lehrer", //corrupt?
      "the-subway-song---tom-lehrer", // 1915, Theodore Morse!
    ],
    composerBirthYear: 1928, // Tom Lehrer
    genre: "Comedy, Musical",
    style: "Satirical, Parody",
    country: "USA",
  },
  {
    // todo: link "ragtime treasures" together
    slug: "joseph_lamb",
    midis: [
      "the-alaskan-rag---joseph-f-lamb",
      "paramount-rag",
      "thoroughbred-rag-c-1960",
      "toad-stool-rag-c-1959",
      "chimes-of-dixie-c-1960",
      "cinders",
    ],
    composerBirthYear: 1887, // Joseph Lamb
    genre: "Ragtime",
    style: "Classical",
    country: "USA",
  },
  {
    slug: "ted_snyder",
    midis: ["the-sheik-of-araby-arr.-zez-confrey"],
    composerBirthYear: 1881, // Ted Snyder
    genre: "Jazz, Popular music",
    style: "Ragtime, Early Jazz",
    country: "USA",
  },
  {
    slug: "nicholas_britell",
    midis: [
      "succession-main-theme",
      "i-m-cruella---nicholas-britell",
      "succession-scherzo-in-f-minor---nicholas-britell",
      "don-t-look-up---main-title-theme---nicholas-britell",
      "the-baroque-ball---nicholas-britell",
    ],
    composerBirthYear: 1980, // Nicholas Britell
    genre: "Film score",
    style: "Orchestral, Cinematic",
    country: "USA",
  },
  { slug: "claude_bolling", composerBirthYear: 1930, country: "France", midis: [] },
  {
    slug: "julius_schulhoff",
    composerBirthYear: 1825,
    country: "Czech Republic",
    midis: [
      "piano-sonata-in-f-minor-opus-37-1st-movement---julius-schulhoff",
      "piano-sonata-in-f-minor-opus-37-3rd-movement---julius-schulhoff",
      "polka-original-op.-4-no.-1-toplitz-polka---julius-schulhoff",
      "3-nocturnes-op.-2-no.-1-romanza---julius-schulhoff",
      "nocturne-op.28---julius-schulhoff",
    ],
  },
  {
    slug: "alex_thorn",
    midis: [
      "piano-serenade-in-a-flat",
      "as-bold-as-brass-a-very-british-march-for-piano",
      "baroque-harpsichord",
      "cryin-in-the-rain-piano-solo",
    ],
    composerBirthYear: 1984, // Alex Thorn
    genre: "Classical, Film score",
    style: "Classical, Baroque",
    country: "USA",
  },
  {
    slug: "bts",
    midis: [
      "bts-bangtansonyeondan---i-need-u-suga-piano-full-solo",
      "bts-jungkook-bangtansonyeondan-jeonggug---still-with-you",
      "bts-bangtansonyeondan---fake-love",
      "spring-day---bts",
      "the-truth-untold---bts",
      "bts-bangtansonyeondan---dynamite-piano-version",
    ],
    composerBirthYear: 1993, // BTS Members (group)
    genre: "Pop, K-pop",
    style: "Pop, Dance, R&B",
    country: "South Korea",
    similarTo: ["dj_okawari"],
  },
  {
    slug: "paul_romero",
    midis: [
      "heroes-of-might-and-magic-2--sorceress-town---paul-anthony-romero",
      "heroes-of-might-and-magic-iii---main-menu-theme",
      "heroes-of-might-and-magic-iii----waiting-theme",
      "heroes-of-might-and-magic-3---necropolis-town-theme",
      "heroes-of-might-magic-iii---tower-town-theme",
      "inferno-theme-by-paul-romero-from-heroes-of-might-and-magic-3",
      "heroes-of-might-magic-iii---fortress-town-theme",
      "heroes-of-might-and-magic-iii---castle-town-theme",
      "dirt-theme-hope---heroes-of-might-and-magic-iv---celtic-harp",
      "academy-order-theme---heroes-and-might-and-magic-iv",
      "order-theme-academy---heroes-of-might-and-magic-iv---celtic-harp",
      "haven-theme-piano-form-heroes-of-might-and-magic-v",
      "heroes-of-might-and-magic-vi-unknown-title",
      "heroes-of-might-and-magic-v---academy-town-theme",
      "heroes-of-might-magic-iii---castle-town-theme",
    ],
    composerBirthYear: 1965, // Paul Anthony Romero
    genre: "Video game music",
    style: "Symphonic, Orchestral",
    country: "USA",
  },
  {
    slug: "he_is_a_pirate_arrangements",
    midis: [
      "he_s_a_pirate_ost_kalimba_cover",
      "he_s_a_pirate_easy_piano",
      "pirates_of_the_caribbean_hans_zimmer_virtuosic_piano_solo_movement_3",
      "Pirates_of_the_Caribbean_-_Hes_a_Pirate", // Klaus Badelt
      "he-s-a-pirate---hans-zimmer-he-s-a-pirate",
      "he-s-a-pirate-david-garrett-x-jarrod-radnich",

      "he_s_a_pirate_from_pirates_of_the_caribbean",
      "he_s_a_pirate_hans_zimmer_klaus_badelt",
      "he_s_a_pirate_hard_version",
      "pirates_of_the_carribean_beginner",
      "pirates_of_the_caribbean_easy_piano_capa",
      "pirates_of_the_caribbean_he_s_a_pirate_hard_version",
      "pirates-of-the-caribbean---he-s-a-pirate-orchestra-cover",
      "he-s-a-pirate---pirates-of-the-caribbean-orchestral",
      "the-pirates-of-the-caribbean-end-credit-he-s-a-pirate",

      "he-s-a-pirate",

      "pirates_of_the_caribbean_easy_piano",
      "pirates_of_the_caribbean_for_alto_saxophone",
      "pirates_of_the_caribbean_main_theme",
      "pirati_dei_caraibi_per_trio_di_flauti_pirates_of_the_carribean_for_flute_trio",
      "he_s_a_pirate_klaus_badelt_pirates_of_the_caribbean_ost_rock_version",
      "pirate_melody_16measures",
      "pirate_melody_16measures_chromatic",
      "pirate_melody_16measures_major",
      "pirate_melody_16measures_scales",
      "pirate_melody_16measures_transposed_down",
      "pirate_melody_16measures_transpositions",
      "pirate_melody_16measures_tritone_transposed",
      "pirate_melody_16measures_whole_tone",
      "pirates-of-the-caribbean---easy-piano",
      "pirates-of-the-caribbean---string-quartet",
      "pirates_of_the_caribbean_orchestra_arranged_by_ted_ricketts",
      "pirates_of_the_caribbean_the_curse_of_the_black_pearl_he_s_a_pirate_piano_solo",
      "pirates_5ch",
    ],
  },
  {
    slug: "kenji_ito",
    midis: [
      "si-dou-noguo-teni-struggle-to-the-death---saga-2-mi-bao-chuan-shuo-final-fantasy-legend-ii-gb---kenji-ito",
      "opuningutaitoru-title-screen-romansingu-saga2-romancing-saga2-snes---kenji-ito",
      "podorui-podorui---romansingu-saga3-romancing-saga-3-sfc-snes---kenji-ito",
      "batoru2-battle-2---romansingu-saga-romancing-saga-sfc-snes---kenji-ito",
      "never-give-up---saga-2-mi-bao-chuan-shuo-final-fantasy-legend-ii-gb---kenji-ito",
      "battle-1---saga-frontier-ps1---kenji-ito",
    ],
    composerBirthYear: 1968,
    country: "Japan",
    genre: "Video game music",
  },
  { slug: "ken_arai", composerBirthYear: 1980, country: "Japan", midis: ["next-to-you-parasite-ost-by-ken-arai"] },
  {
    slug: "kenji_kawai",
    midis: [
      "yun-ming-noye--piano-ver.----kenji-kawai",
      "go-go-reigen-gogoling-huan---kenji-kawai-mp100",
      "life-before-war---kenji-kawai---sad-song---apocalypse-the-second-world-war-soundtrack",
    ],
    composerBirthYear: 1957,
    genre: "Anime, TV, Film score, Video game music",
    country: "Japan",
  },
  {
    slug: "alan_menken_beauty_and_the_beast",
    midis: [
      "beauty-and-the-beast-prologue",
      "evermore---alan-menken-evermore-from-beauty-and-the-beast---alan-menken-piano-voice",
      "something-there",
      "if-i-can-t-love-her",
      "belle",
      "gaston",
      "tale-as-old-as-time---beauty-and-the-beast---alan-menken---piano-solo",
    ],
    composerBirthYear: 1949, // Alan Menken
    genre: "Film Score, Musical",
    style: "Orchestral, Broadway",
    country: "USA",
  },
  {
    slug: "alan_menken",
    midis: ["i-see-the-light-from-disney-s-tangled"],
    composerBirthYear: 1949, // Alan Menken
    genre: "Film score, Musical",
    style: "Orchestral, Broadway",
    country: "USA",
  },
  {
    slug: "ravel",
    midis: [
      "pavane_pour_une_infante_defunte_ravel_recorder",
      "ravel---miroirs-iii.-une-barque-sur-l-ocean",

      "ma-mere-l-oye-m.-60-i.-pavane-de-la-belle-au-bois-dormant---maurice-ravel",
      "ravel---bolero-main-themes-transpositions",
      "little-pieces-no.-1---menuet-antique-oguri",
    ],
    composerBirthYear: 1875, // Maurice Ravel
    genre: "Classical",
    style: "Impressionist",
    country: "France",
  },
  {
    slug: "masakazu_sugimori",
    midis: [
      "reminiscence-~-dl-6-incident---masakazu-sugimori-phoenix-wright-ace-attorney",
      "ace-attorney-turnabout-sisters-ballad---masakazu-sugimori",
    ],
    composerBirthYear: 1968, // Masakazu Sugimori
    genre: "Video game music",
    style: "Orchestral, Piano",
    country: "Japan",
  },
  {
    slug: "tokyo_ghoul",
    midis: [
      "unravel-acoustic-ver-tokyo-ghoul-theishter-sheet-music-full-sheets",
      "tokyo-ghoul---glassy-sky-theishter-edit",
      "tokyo-ghoul-a-kisetsu-wa-tsugitsugi-shindeiku",
      "tokyo-ghoul---licht-und-schatten-akmigone-transcription",
      "tokyo-ghoul-a-ost---wanderers",
      "schmetterling---tokyo-ghoul-re-ep-7-bgm",
      "tokyo-ghoul-re-op--katharsis",
      "asphyxia---tokyo-ghoul-re-op",
    ],
    composerBirthYear: 1989, // Yutaka Yamada
    genre: "Anime, Video game music",
    style: "Orchestral, Contemporary",
    country: "Japan",
  },
  {
    slug: "alan_silvestri",
    midis: [
      "the-avengers-theme---piano",
      "forest-gump---main-title-feather-theme",
      "back-to-the-future-theme-song",
    ],
    composerBirthYear: 1950,
    genre: "Film score, TV music",
    style: "Orchestral, Cinematic",
    country: "USA",
  },
  {
    slug: "karol_kurpinski",
    country: "Poland",
    midis: [
      "polonaise-in-f-minor---karol-kurpinski",
      "kurpinski-polonaise-in-a-major-polonez-a-dur",
    ],
    composerBirthYear: 1785,
  },
  {
    slug: "wojciech_kilar",
    midis: [
      "wojciech-kilar-walc-z-filmu-tredowata-waltz-from-the-film-the-leper",
      "polonaise-from-movie-master-thaddeus---wojciech-kilar",
    ],
    composerBirthYear: 1932,
    genre: "Film score",
    country: "Poland",
  },
  {
    slug: "ian_taylor",
    composerBirthYear: 1968, // Estimated birth year for timeline placement; unverified.
    country: "UK",
    midis: [
      "harmony-piano-arrangement-runescape-3",
      "runescape---medieval",
      "autumn-voyage---runescape",
      "sea-shanty-2---ian-taylor",
      "runescape---yesteryear",
      "garden-osrs---ian-taylor",
    ],
  },
  {
    slug: "nathan_hanover",
    composerBirthYear: 1995, // Estimated birth year for timeline placement; unverified.
    country: "UK",
    midis: [
      "generation-loss-ost---ranboo-generation-loss-medley",
      "spirit-of-the-slime---nathan-hanover-synthonic-orchestra",
      "dialtown-theme---nathan-hanover-synthonic-orchestra-dialtown-theme",
      "remnants-of-joy-tjoc-sm-bedroom---nathan-hanover-synthonic-orchestra",
      "the-hero---nathan-hanover-synthonic-orchestra",
    ],
  },
  {
    slug: "james_hannigan",
    composerBirthYear: 1965,
    country: "UK",
    midis: [
      "command-conquer-red-alert-3---soviet-march-advanced-piano-solo",
      "village-dance-runescape",
      "to-catch-an-owl---james-hannigan-harry-potter-5-videogame-ost-piano",
      "exploring-hogwarts---james-hannigan-piano",
      "memories-of-guthix-runescape",
    ],
  },

  {
    slug: "deltarune",
    midis: [
      "deltarune-chapter-2-ost-toby-fox---my-castle-town-piano-solo",
      "attack-of-the-killer-queen---deltarune-chapter-2",
    ],
    composerBirthYear: 1991, // Toby Fox
    genre: "Video game music",
    style: "Chiptune, Orchestral",
    country: "USA",
  },
  {
    slug: "mieczyslaw_weinberg",
    midis: ["vstuplenie-iz-m-f-vinni-puh-m.-vaynberg"],
    composerBirthYear: 1919, // Mieczysław Weinberg
    genre: "Classical",
    style: "Romantic, Soviet",
    country: "Poland",
  },
  {
    slug: "rachel_portman",
    midis: [
      "we-had-today",
      "the-letterbox",
      "chocolat---main-titles",
      "we-had-today---rachel-portman",
    ],
    composerBirthYear: 1960, // Rachel Portman
    genre: "Film score",
    style: "Orchestral, Light Classical",
    country: "UK",
  },
  {
    slug: "the_cinematic_orchestra",
    composerBirthYear: 1970, // Timeline reference: Jason Swinscoe's birth year.
    country: "UK",
    midis: [
      "arrival-of-the-birds---the-cinematic-orchestra",
      "to-build-a-home-by-the-cinematic-orchestra",
    ],
  },
  {
    slug: "john_barry",
    midis: [
      "places-out-of-africa---john-barry",
      "somewhere-in-time---john-barry",
    ],
    composerBirthYear: 1933, // John Barry
    genre: "Film score",
    style: "Orchestral, Cinematic",
    country: "UK",
  },
  {
    slug: "françois_couperin",
    midis: [
      "francois-couperin---les-barricades-mysterieuses",
      "le-rossignol-en-amour---francois-couperin",
      "les-coucous-benevoles---francois-couperin",
    ],
    composerBirthYear: 1668, // François Couperin
    genre: "Baroque",
    style: "Baroque, French Classical",
    country: "France",
  },
  {
    slug: "austin_wintory",
    midis: [
      "apotheosis-journey-ost---austin-wintory-thepandatooth-s-arrangement",
      "nascence-journey-main-theme",
      "monaco---what-s-yours-is-mine",
      "pdf-volibear-the-relentless-storm",
      "jokes-jokes-jokes",
      "journey-i-was-born-for-this---austin-wintory",
      "the-old-south-distillery",
    ],
    composerBirthYear: 1984, // Austin Wintory
    genre: "Video game music",
    style: "Orchestral, Contemporary",
    country: "USA",
  },
  {
    slug: "cyril_scott",
    midis: ["lotus-land", "cyril-scott-summerland-playtime-op.-54-no.1"],
    composerBirthYear: 1879, // Cyril Scott
    genre: "Classical",
    style: "Impressionistic, British Classical",
    country: "UK",
  },
  // World pianists
  {
    slug: "darren_korb_hades",
    midis: ["on-the-coast---darren-korb-austin-wintory"],
    composerBirthYear: 1985, // Darren Korb
    genre: "Video game music",
    style: "Ambient, Indie",
    country: "USA",
  },
  {
    slug: "percy_grainger",
    midis: [
      "molly-on-the-shore",
      "spoon-river---percy-grainger",
      "country-gardens-for-brass-quintet",
    ],
    composerBirthYear: 1882, // Percy Grainger
    genre: "Classical, Folk",
    style: "Folk music, Modern Classical",
    country: "Australia",
  },
  {
    slug: "benvenuto_terzi",
    midis: [
      "carillon---benvenuto-terzi-carillon-benvenuto-terzi---guitar-etude",
    ],
    composerBirthYear: 1892,
    country: "Italy",
  },
  {
    slug: "abdullah_ibrahim",
    midis: [
      "blue-bolero",
      "homecoming-song---abdullah-ibrahim",
      "mandela---abdullah-ibrahim--y8-african-music",
      "water-from-an-ancient-well---abdullah-ibrahim",
      "the-wedding---abdullah-ibrahim",
      "thaba-bosigo",
      "maraba-blue---abdullah-ibrahim",
      "maraba-blue---abdullah-ibrahim-653467",

    ],
    composerBirthYear: 1934, // Abdullah Ibrahim
    genre: "Jazz, World music",
    style: "Jazz, South African music",
    country: "South Africa",
  },
  {
    slug: "elza_ibrahimova",
    midis: [
      "elza-ibrahimova---daha-m-nd-dozum-yox",
      "ot-n-gunl-rimi-qaytaraydilar-azerbaijani-song-piano",
      "s-n-yadima-dus-nd", // iv-V7-i, three chord minor
    ],
    composerBirthYear: 1949, // Elza Ibrahimova
    genre: "World music, Folk",
    style: "Azerbaijani music, Folk",
    country: "Azerbaijan",
  },
  {
    slug: "bahram_dehghanyar",
    midis: ["zireh-gonbadeh-kabood", "grand-mother", "aghaye-hekayati"],
    composerBirthYear: 1940, // Bahram Dehghanyar
    genre: "World music",
    style: "Persian music, Folk",
    country: "Iran",
  },
  {
    slug: "jerry_goldsmith",
    midis: [
      "star-trek-voyager-theme-piano-arrangement",
      "the-russia-house---jerry-goldsmith",
      "the-gremlin-rag-accordion",
      "king-solomon-s-mines---main-theme",
      "theme-from-hoosiers",
      "it-s-a-long-road-from-first-blood---jerry-goldsmith",
    ],
    composerBirthYear: 1929, // Jerry Goldsmith
    genre: "Film score, TV music",
    style: "Orchestral, Cinematic",
    country: "USA",
  },
  {
    slug: "eduard_artemyev",
    midis: [
      "sibirskiy-ciryulnik---eduard-artemev",
      "svoy-sredi-chuzhih-chuzhoy-sredi-svoih---eduard-artemev",
      "raba-lyubvi---eduard-artemev",
    ],
    composerBirthYear: 1937, // Eduard Artemyev
    genre: "Film score",
    style: "Orchestral, Soviet",
    country: "Russia",
  },
  {
    slug: "vladimir_shainsky",
    midis: [
      "belye-korabliki-v.-shainskiy",
      "chemu-uchat-v-shkole----vladimir-shainskiy",
      "pesenka-krokodila-geny-iz-m-f-cheburashka---vladimir-shainskiy-perelozhenie-dlya-fortepiano-i-golosa",
      "kukla---v.-shainskiy",
      "pesenka_mamontenka",
    ],
    composerBirthYear: 1935, // Vladimir Shainsky
    genre: "Film score, Children's music",
    style: "Soviet, Light Classical",
    country: "Russia",
  },
  {
    slug: "kapustin",
    midis: ["concert-etudes-op.-40-no.-1---prelude"],
    composerBirthYear: 1937, // Nikolai Kapustin
    genre: "Classical, Jazz",
    style: "Jazz Classical",
    country: "Russia",
  },
  {
    slug: "russian_garmon",
    midis: ["cyganochka---misc-traditional-cyganochka"],
  },
  { slug: "isaak_dunaevsky", composerBirthYear: 1900, country: "Russia", midis: ["kakim-ty-byl"] },
  {
    slug: "maksim_dunaevsky",
    midis: [
      "misyachniy-vals---i.-dunaievskiy",
      "polka---i.-dunaievskiy",
      "oy-cvite-kalina---i.-dunaievskiy",
      "uvertyura-do-k-f-diti-kapitana-granta---i.-dunaievskiy",
      "chastushki-babok-yozhek",
      "pozvoni-mne-pozvoni-2",
      "cvetnye-sny-2",
      "kolorovi-sni-cvetnye-sny---m.-dunaievskiy",
    ],
    composerBirthYear: 1942, // Maksim Dunaevsky
    genre: "Film score, Musical",
    style: "Soviet, Musical",
    country: "Russia",
  },
  {
    slug: "prokofiev",
    midis: ["dance-of-the-knights", "prokofiev-piano-concerto-2-mov1-cadenza"],
    composerBirthYear: 1891, // Sergei Prokofiev
    genre: "Classical",
    style: "Classical, Modern",
    country: "Russia",
  },
  {
    slug: "ernesto_cortazar",
    country: "Mexico",
    midis: ["beethovens-silence---ernesto-cortazar"],
    composerBirthYear: 1940,
  },
  {
    slug: "gennady_gladkov",
    midis: [
      "pesnya-genialnogo-syshchika---gennadiy-gladkov",
      "duet-princessy-i-korolya---gennadiy-gladkov-duet-princessy-i-korolya",
      "pesnya-atamanshi-i-razboynikov-govoryat-my-byaki-buki---gennadiy-gladkov-pesnya-atamanshi-i-razboynikov-govoryat-my-byaki-buki-g.-gladkov",
      "po-sledam-bremenskih-muzykantov-karaoke",
      "pritvornaya-pesnya-trubadura---gladkov",
      "solnce-vzoidet_luch_solnca_zolotogo",
      "serenada-trubadura---gennadiy-gladkov",
      "prosnis-i-poy---gennadiy-gladkov",
      "tviy-poyizd---g.-gladkov",
      "proshchalna-pisnya---g.-gladkov",
      "farewell-song----g.-gladkov----easy-violin-and-piano",
      "pisnya-ostapa---g.-gladkov", // reharm diatonic -> V/
      "golovna-tema---g.-gladkov",
      "rio---g.-gladkov",
      "shestvie-cortege",
      "tango-lyubvi",
      "a-mozhet-byt-vorona---g.-gladkov",
      "dzhentlmeny-udachi---g.-gladkov",
      "beleet-moy-parus-a.-mironov---gennadiy-gladkov",
      "padal-proshlogodniy-sneg---grigoriy-gladkov", // cool stuff
      "dzhentelmeny_udachi",
    ],
    composerBirthYear: 1935, // Gennady Gladkov
    genre: "Film score, Musical",
    style: "Soviet, Musical",
    country: "Russia",
  },
  {
    slug: "yuki_hayashi",
    midis: ["my-hero-academia---you-say-run---piano-solo"],
    composerBirthYear: 1980, // Yuki Hayashi
    genre: "Anime music",
    style: "Orchestral, Contemporary",
    country: "Japan",
  },
  {
    slug: "alexey_bychkov",
    composerBirthYear: 1985, // Estimated birth year for timeline placement; unverified.
    country: "Russia",
    midis: ["alexey_bychkov_goby_waltz", "alexey_bychkov_s_trio_goby_waltz"],
  },
  {
    slug: "brandon_hesslau",
    midis: [
      "our-happy-ending---brandon-hesslau---buddy-simulator-1984",
      "a-lovely-little-town---brandon-hesslau---buddy-simulator-1984",
      "a-house-with-a-heart---brandon-hesslau---buddy-simulator-1984",
      "the-cauldron---brandon-hesslau---buddy-simulator-1984",
      "left-or-right---brandon-hesslau---buddy-simulator-1984",
      "palchumville---brandon-hesslau---buddy-simulator-1984",
      "the-snoodlewonker---brandon-hesslau---buddy-simulator-1984",
      "you-and-i---buddy-simulator-1984",
      "family---brandon-hesslau---buddy-simulator-1984",
      "heartless---brandon-hesslau---buddy-simulator-1984",
      "welcome-home---brandon-hesslau---buddy-simulator-1984",
    ],
    composerBirthYear: 1964,
    genre: "Video game music",
    style: "Indie, Electronic",
    country: "USA",
  },

  {
    slug: "studio_thumpy_puppy",
    midis: [
      "game-over---in-stars-and-time-ost---studio-thumpy-puppy",
      "be-careful-everyone-boss-theme---in-stars-and-time",
      "do-you-remember-king-s-theme---in-stars-and-time",
      "thinking-time---in-stars-and-time-ost---studio-thumpy-puppy",
      "frozen-in-time---studio-thumpy-puppy---in-stars-and-time-ost",
      "friend-quest-solo---studio-thumpy-puppy-friend-quest-solo",
      "how-can-i-help-you-stardust-loop-s-theme---studio-thumpy-puppy",
    ],
    composerBirthYear: 1994, // Studio Thumpy Puppy (likely pseudonym or studio project)
    genre: "Video game music",
    style: "Ambient, Orchestral",
    country: "USA",
  },
  {
    slug: "bill_haley_and_the_comets",
    composerBirthYear: 1925, // Timeline reference: Bill Haley's birth year.
    country: "USA",
    midis: ["s3005_09---rock-around-the-clock", "shake-rattle-and-roll.1"],
  },
  {
    slug: "little_richard",
    composerBirthYear: 1932,
    country: "USA",
    midis: [
      "good-golly-miss-molly",
      "long-tall-sally",
      "lucille",
      "tutti-frutti",
    ],
  },

  {
    slug: "mikael_tariverdiev",
    midis: [
      "malenkiy-princ",
      "malenkiy-princ-m.-tariverdiev",
      "vals-iz-ironii-sudby-ili-s-legkim-parom-the-waltz-from-the-irony-of-fate",
      "dvoe-v-kafe",
      "mne-nravitsya-chto-vy-bolny-ne-mnoy---mikael-tariverdie",
      "mne-nravitsya-karaoke",
      "mgnoveniya---m.-tariverdiiev",
      "tihaya-muzyka-regtaym-no-9---m.-tariverdiev",
      "tariverdiev-sudba-rezidenta-prelyudiya",
      "po-ulice-moey---m.-tariverdiev",
      "snow-above-leningrad-sneg-nad-leningradom---mikael-tariverdiev",
      "somewhere-far-away----m.-tariverdiev",
      "tvoy-golos---mikael-tariverdiev",
      "ne-zhaleyu-ne-zovu-ne-plachu",
      "pesnya-tartali",
      "na-tihoreckuyu-sostav-otpravitsya",
      "v-sobore---m.-tariverdiev",
      "ubil-ya-poemu---m.-tariverdiev",
      "mikael-tariverdiev-michael-tariverdiyev---nikogo-ne-budet-v-dome-no-one-will-be-at-home",
      "tariverdiev---net-eti-slyozy-ne-moi",
      "ya-sprosil-u-yasenya---tariverdiev-tariverdiev",
      "i_have_asked_ashtree_-nikiforov_vladimir",
      "nikogo-ne-budet-v-dome---misc-soundtrack-nikogo-ne-budet-v-dome",
      "pesnya-o-dalyokoy-rodine",
    ],
    composerBirthYear: 1931, // Mikael Tariverdiev
    genre: "Film score, Classical",
    style: "Soviet Classical, Cinematic",
    country: "Russia",
  },
  {
    slug: "carla_bley",
    composerName: "Carla Bley",
    genre: "Jazz",
    midis: ["carla-bley-vashkar-trios-2013"],
  },
  {
    slug: "bill_evans",
    midis: [
      "bill-evans-on-autunm-leaves-from-the-album-portrait-in-jazz",
      "remembering-the-rain---bill-evans",
      "danny-boy-bill-evans-ver.",
      "bill-evans---waltz-for-debby-medium",
    ],
    composerBirthYear: 1929, // Bill Evans
    genre: "Jazz",
    style: "Post-bop, Cool Jazz",
    country: "USA",
  },
  {
    slug: "karsten_obarski",
    midis: [
      "oil-imperium-ingame-music-action-1---karsten-obarski",
      "oil-imperium-title-music---karsten-obarski",
    ],
    composerBirthYear: 1971, // Karsten Obarski
    genre: "Video game music",
    style: "Electronic, Ambient",
    country: "Germany",
  },
  {
    slug: "jules_massenet",
    midis: [
      "thais-meditation-by-jules-massenet",
      "aragonesa---jules-massenet",
      "avril-est-amoureux---jules-massenet---arr.-for-flute-and-harp",
      "musique-pour-bercer-les-petits-enfants-lullaby-jules-massenet---for-melodica-and-harmonium",
      "elegie---jules-massenet---version-for-voice-cello-and-piano",
    ],
    composerBirthYear: 1842, // Jules Massenet
    genre: "Classical",
    style: "Romantic, French Classical",
    country: "France",
  },
  {
    slug: "cardiacs",
    midis: [
      "cardiacs---tarred-and-feathered-for-solo-piano",
      "cardiacs---in-a-city-lining-for-solo-piano",
    ],
    composerBirthYear: 1960, // Cardiacs (Tim Smith)
    genre: "Progressive rock, Experimental rock",
    style: "Avant-garde, Math rock",
    country: "UK",
  },
  {
    slug: "cecile_chaminade",
    midis: ["arabesque-op.-61-cecile-chaminade"],
    composerBirthYear: 1857, // Cecile Chaminade
    genre: "Classical",
    style: "Romantic, French Classical",
    country: "France",
  },
  {
    slug: "taylor_swift",
    midis: [
      "cardigan---taylor-swift",
      "champagne-problems---taylor-swift",
      "evermore---taylor-swift-feat.-bon-iver",
      "love-story---taylor-swift-taylor-s-version",
      "tolerate-it---taylor-swift-intro-from-the-eras-tour",
      "no-body-no-crime---taylor-swift",
      "shake-it-off---taylor-swift",
      "fearless---taylor-swift-2",
      "enchanted-taylor-s-version---taylor-swift",
      "forever-and-always---taylor-swift",
      "lover---shawn-mendes-taylor-swift",
      "blank-space---taylor-swift-easy-piano",
      "wildest-dreams---taylor-swift",
      "run-feat.-ed-sheeran-taylor-s-version-from-the-vault---taylor-swift-run-feat.-ed-sheeran-taylor-s-version-from-the-vault---flute-and-clarinet-duet",
      "dg__cardigan---taylor-swift",
      "fearless---taylor-swift",
      "willow---taylor-swift",
    ],
    composerBirthYear: 1989, // Taylor Swift
    genre: "Pop, Country",
    style: "Pop, Singer-Songwriter",
    country: "USA",
  },
  {
    slug: "c_pop",
    midis: ["meng---tntshi-dai-shao-nian-tuan"],
    composerBirthYear: 1990, // C-Pop (likely multiple artists)
    genre: "Pop",
    style: "C-pop, Mandarin pop",
    country: "China",
  },
  {
    slug: "ttng",
    midis: [
      "ttng_26_is_dancier_than_4_tablature",
      "ttng---empty-palms-tablature",
    ],
    composerBirthYear: 1980,
    genre: "Math rock, Indie rock",
    style: "Progressive rock, Post-rock",
    country: "UK",
  },
  {
    slug: "takahiro_unisuga",
    midis: ["trails-of-cold-steel-iii----things-entrusted"],
    composerBirthYear: 1976, // Takahiro Unisuga
    genre: "Video game music",
    style: "Orchestral, Contemporary",
    country: "Japan",
  },
  {
    slug: "gustavo_santaolalla",
    midis: [
      "the-last-of-us---gustavo-santaolalla---hbo-opening-theme",
      "de-ushuaia-a-la-quiaca",
      "all-gone-no-escape---gustavo-santaolalla-all-gone-no-escape",
      "the-choice-last-of-us",
    ],
    composerBirthYear: 1951, // Gustavo Santaolalla
    genre: "Film score, Folk",
    style: "Folk, Ambient",
    country: "Argentina",
  },
  {
    slug: "tonci_huljic",
    midis: [
      "croatian-rhapsody-hard-piano",
      "hana-s-eyes-by-maksim-mrvica",
      "claudine---tonci-huljic",
      "cubana",
      "still-waters---tonci-huljic",
      "wonderland---tonci-huljic",
      "kolibre---maksim-mrvica",
    ],
    composerBirthYear: 1957, // Tonči Huljić
    genre: "Pop, Film score",
    style: "Pop, Cinematic",
    country: "Croatia",
  },
  {
    slug: "hayato_sonoda",
    midis: [
      "ys-viii---dana-arcanashift",
      "ys-viii---the-sibylline-road",
      "the-legend-of-heroes--trails-in-the-sky---the-whereabouts-of-light",
      "the-guidance-of-a-white-tower---hayato-sonoda-ys-origin",
      "heated-mind---falcom-sound-team-jdk",
      "ys-viii---a-modest-banquet-at-lombardia",
      "ys-viii-ost---being-slow-on-the-waves",
      "ys-viii---alone-on-the-deserted-island",
      "a-cat-relaxing-in-the-sun-trails-in-the-sky-ost",
      "~madrigal-of-the-white-magnolia~-duel---hayato-sonoda---trails-in-the-sky-fc",
      "the-caged-crossbell---hayato-sonoda",
      "confession---hayato-sonoda",
    ],
    composerBirthYear: 1976, // Hayato Sonoda
    genre: "Video game music",
    style: "Orchestral, Symphonic",
    country: "Japan",
  },
  {
    slug: "ken_nakagawa",
    midis: [
      "nefertiti---k.-nakagawa-d.-achiwa-mana-khemia",
      "atelier-totori---her-future-1",
    ],
    composerBirthYear: 1970, // Ken Nakagawa
    genre: "Video game music",
    style: "Orchestral, Electronic",
    country: "Japan",
  },
  {
    slug: "nihoshika",
    midis: [
      "bu-wu-nizhao-rasaretaguang---nihosika-heyani-terasareta-hikari---nihoshika",
      "reinotubuyaki---nihosika",
    ],
    composerBirthYear: 1992, // Nihoshika
    genre: "Video game music",
    style: "Electronic, Ambient",
    country: "Japan",
  },
  {
    slug: "joel_peters",
    midis: ["trading-eights", "frostfang-s-theme", "waterfall---ec1ipze"],
    composerBirthYear: 1989, // Joel Peters
    genre: "Electronic, Video game music",
    style: "Ambient, Cinematic",
    country: "USA",
  },
  {
    slug: "inon_zur",
    midis: [
      "dragon-age-origins-theme-song",
      "hymn-of-vaghen---inon-zur",
      "theme-from-fallout-76---inon-zur",
      "fallout-4-main-theme",
      "fallout-new-vegas---main-theme",
      "in-uthenera",
    ],
    composerBirthYear: 1965, // Inon Zur
    genre: "Video game music, Film score",
    style: "Orchestral, Cinematic",
    country: "Israel",
  },
  {
    slug: "lena_raine_minecraft",
    midis: [
      "lena-raine---rubedo",
      "pigstep",
      "otherside---lena-raine-piano-solo",
      "Lena_Raine_Pigstep",
    ],
    composerBirthYear: 1983, // Lena Raine
    genre: "Video game music, Experimental",
    style: "Ambient, Electronic",
    country: "USA",
  },
  {
    slug: "lena_raine_celeste",
    midis: [
      "little-goth---celeste",
      "scattered-and-lost---celeste",
      "quiet-and-falling---celeste",
      "awake-celeste-ost",
      "resurrections---lena-raine",
    ],
    composerBirthYear: 1983, // Lena Raine
    genre: "Video game music, Indie",
    style: "Ambient, Electronic",
    country: "USA",
  },
  {slug: 'friedrich_kuhlau', midis: ["piano-sonatina-in-c-major-op-20-no-1-by-friedrich-kuhlau", ]},
  {
    slug: "mamomo",
    midis: [
      "xiu-ti---mamomo",
      "xxd44nature",
      "summer-echoes---mamomo",
      "silver----bai-yin",
      "huan-chuang-noidea---prayer",
      "sengokuhara_02",
    ],
    composerBirthYear: 1990, // Mamomo
    genre: "Electronic, Experimental",
    style: "Chillwave, IDM",
    country: "China",
  },
  {
    slug: "national_anthems",
    composerName: null,
    midis: [
      "zimbabwe-national-anthem",
      "togo-national-anthem",
      "nigeria-national-anthem",
      "lesotho-national-anthem",
      "burundi-national-anthem",
      "chad-national-anthem",
      "ghana-national-anthem",
      "algeria-national-anthem",
    ],
    genre: "Patriotic, Folk",
    style: "Classical, National",
  },
  { slug: "w_c_handy", composerBirthYear: 1873, country: "USA", midis: ["the-memphis-blues-w.c-handy-1912"] },
  {
    slug: "debussy",
    midis: [
      "Clair_de_Lune__Debussy",
      "arabesque-l.-66-no.-1-in-e-major",
      "estampes-i-pagodes----debussy",
      "valse-romantique-claude-debussy",
      "petite-suite-for-piano-four-hands---claude-debussy",
      "debussy-claude---la-plus-que-lente",
      "the-little-nigar-le-petit-negre---debussy",
      "la-cathedrale-engloutie---debussy",
      "debussy---suite-bergamasque-4-passepied",
      "debussy---images-reflets-dans-leau",
      "claude-debussy---la-fille-aux-cheveux-de-lin",
      "prelude-l.-117-no.-6-in-d-minor---debussy",
      "golliwog-s-cakewalk",
      "reverie_galimberti",
      "children-s-corner---doctor-gradus-ad-parnassum",
    ],
    composerBirthYear: 1862, // Claude Debussy
    genre: "Classical",
    style: "Impressionist",
    country: "France",
  },
  {
    slug: "autumn_leaves",
    midis: [
      "autumn-leaves",
      "autumn-leaves-les-feuilles-mortes",
      "autumn-leaves---jazz-piano-solo-tutorial",
      "bill-evans-on-autunm-leaves-from-the-album-portrait-in-jazz",
      "autumn-leaves-jazz-piano",
      "autumn-leaves-in-c",
      "autumn_leaves_diatonic",
      "autumn_leaves_-lev_fiterman",
      "autumnleaves_bushgrafts",
    ],
    genre: "Jazz, Standard",
    style: "Jazz, Ballad",
    country: "France, USA",
  },
  // Decade estimate, not a verified birth year: Doug McKenzie was retired from teaching by 2008.
  // https://www.learnjazzpiano.com/post/2008/03/29/doug-mckenzies-instructional-jazz-piano-dvd/
  {slug: 'bushgrafts', composerBirthYear: 1950, midis: ["autumnleaves_bushgrafts",'my_funny_valentine',
    "desafinado_bushgrafts",
  ]},
  {
    slug: "komitas",
    midis: [
      "garown-a-garun-a-spring-clarinet-piano-komitas",
      "garown-a-spring---komitas",
      "chinar-es-komitas",
      "ounabi-ndeg2-des-6-danses-armeniennes-de-komitas",
      "alagyas-alaghiyssh-clarinettepiano-komitas-komitas",
      "hov-arek---komitas",
      "hoy-nazan---komitas",
      "a.04-01-havadarim",
      "saren-kowga-jowxtm-goc",
      "kaqavik",
      "yar-jan-ari---komitas-vardapet",
      "a.03-01-vorti-assdoudzo-komitas",
    ],
    composerBirthYear: 1869, // Komitas Vardapet
    genre: "Classical, Armenian Folk",
    style: "Folk, Choral",
    country: "Armenia",
  },
  {
    slug: "ivan_zajc",
    midis: ["na-gondoli---ivan-pl.-zajc"],
    composerBirthYear: 1832, // Ivan Zajc
    genre: "Classical",
    style: "Opera, Romantic",
    country: "Croatia",
  },
  {
    slug: "stephen_rippy",
    midis: [
      "polyester-jammy-rome-2---age-of-empires",
      "age-of-empires-ii-aoc-main-theme",
      "music-9-operation-monkey-age-of-empires-ii-the-age-of-kings-for-piano----stephen-rippy",
    ],
    composerBirthYear: 1974, // Stephen Rippy
    genre: "Video game music",
    style: "Orchestral, Cinematic",
    country: "USA",
  },
  {
    slug: "grant_kirkhope",
    midis: [
      "mid-boss-mayhem",
      "the-phantom-of-the-bwahpera-act-1---mario-rabbids-kingdom-battle",
      "viva-pinata---night-3---grant-kirkhope-viva-pinata-night-3---grant-kirkhope",
      "grant-kirkhope---chilli-willi-chilli-billi-battle",
      "angry-aztec---donkey-kong-64---grant-kirkhope-dk64",
      "cranky-s-lab---donkey-kong-64---grant-kirkhope-dk64",

      // banjo-kazooie:
      "spiral-mountain",
      "opening-banjo-kazooie",
      "gruntilda-s-challenge-piano-arrangement",
      "mad-monster-mansion---banjo-kazooie-piano",
      "freezeezy-peak---banjo-kazooie-piano",
      "rusty-bucket-bay",
    ],
    composerBirthYear: 1962, // Grant Kirkhope
    genre: "Video game music",
    style: "Orchestral, Funky",
    country: "UK",
  },
  {
    slug: "waterflame",
    country: "Norway",
    midis: [
      "waterflame---glorious-morning",
      "field-of-memories---waterflame-stick-war-misterpiano92",
      "blast-processing-a5ff67",
      "clutterfunk",
      "geometrical-dominator-geometry-dash-ost-by-waterflame",
      "electroman-adventures-full",
      "hexagon-force---geometry-dash-piano-solo",
      "time-machine",
      "jumper-piano-solo",
      "blast-processing",
    ],
    composerBirthYear: 1989,
  },
  {
    slug: "sage_guyton_jeremy_wakefield_nick_carr",
    composerBirthYear: 1959, // Timeline reference: Sage Guyton's birth year.
    midis: [
      "grass-skirt-chase-piano-arrangement",
      "spm---spongebob-production-music-hawaiian-adventures-spongebob-theme",
      "hello-blues---sage-guyton-jeremy-wakefield",
      "rip-tide-ripped-hide",
    ],
    genre: "Television, Film score",
    style: "Cartoon, Funk",
    country: "USA",
  },
  {
    slug: "lionel_rusquet",
    midis: ["le-monde-des-graves-piano", "reflet"],
    composerBirthYear: 1990, // Lionel Rusquet
    genre: "Classical, Contemporary",
    style: "Piano, Romantic",
    country: "France",
  },
  {
    slug: "maclaine_diemer",
    midis: ["path-of-fire-main-theme-menu---piano-arrangement"],
    composerBirthYear: 1947, // Maclaine Diemer
    genre: "Video game music",
    style: "Orchestral, Cinematic",
    country: "USA",
  },
  {
    slug: "yuja_wang",
    midis: [
      "turkish-march-by-yuja-wang",
      "rhapsody-on-a-theme-of-paganini-op.43---sergei-rachmaninoff-18th-variation-yuja-wang",
      "yuja-wang-encore-transcription-of-orfeo-ed-euridice-wq.30---christoph-willibald-gluck",
    ],
    composerBirthYear: 1987, // Yuja Wang
    genre: "Classical",
    style: "Virtuoso, Piano",
    country: "China",
  },
  {
    slug: "scott_lloyd_shelly",
    midis: [
      "overworld-day---scott-lloyd-shelly-terraria-ost",
      "boss-1---scott-lloyd-shelly-terraria-ost",
      "windy-day---scott-lloyd-shelly-terraria-ost",
      "alternate-day---scott-lloyd-shelly-terraria-ost",
      "thunderstorm-storm---scott-lloyd-shelly-terraria-ost",
      "journey-s-beginning-title-screen---scott-lloyd-shelly-terraria-ost",
    ],
    composerBirthYear: 1987, // Scott Lloyd Shelly
    genre: "Video game music",
    style: "Ambient, Orchestral",
    country: "USA",
  },
  {
    slug: "bud_powell",
    midis: ["oblivion-bud-powell", "dusk-in-sandi---bud-powell"],
    composerBirthYear: 1924,
    genre: "Jazz",
    style: "Bebop, Piano",
    country: "USA",
  },
  {
    slug: "michiru_yamane",
    midis: [
      "michiru-yamane---wood-carving-partita",
      "dance-of-gold---castlevania-symphony-of-the-night",
      "michiru-yamane---dance-of-the-pales",
    ],
    composerBirthYear: 1963, // Michiru Yamane
    genre: "Video game music, Classical",
    style: "Baroque, Orchestral",
    country: "Japan",
  },
  {
    slug: "mendelssohn",
    midis: [
      "wedding-march-mendelssohn-piano",
      "mendelssohn-opus-67-no.-2-aka-lost-illusions",
      "mendelssohn-songs-without-words-no.-1-piano-solo",

      "six-christmas-pieces-no.-1",
      "six-christmas-pieces-no.-2",
      "six-christmas-pieces-no.-3",
      "six-christmas-pieces-no.-4",
      "six-christmas-pieces-no.-5",
      "six-christmas-pieces-no.-6",

      "piano-concerto-no-1-mvt.-1--felix-mendelssohn---solo-piano-arrangement-8d67cc",
      "piano-concerto-no-1-mvt.-1--felix-mendelssohn---solo-piano-arrangement",
    ],
    composerBirthYear: 1809, // Felix Mendelssohn
    genre: "Classical",
    style: "Romantic",
    country: "Germany",
  },
  {
    slug: "kartsy_hatakka_and_kimmo_kajasto",
    composerBirthYear: 1967, // Timeline reference: Kartsy Hatakka's birth year.
    country: "Finland",
    midis: [
      "max_payne_theme",
      "max-payne-3---main-menu-theme-4.",
      "max-payne-3---menu-theme-3---kartsy-hatakka-kimmo-kajasto",
    ],
    similarTo: ["shinichi_osawa"],
  },
  {
    slug: "romantic_single_pieces",
    midis: [
      "caprice-brillant-sur-romeo-et-juliette-op.-303---georges-lamothe",
      "huit-septembre-mazurka-op.-7---eugeniusz-zaluski",
      "kimigayo_national_anthem_of_japan",
    ],
    composerBirthYear: 1809, // Georges Lamothe
    genre: "Classical",
    style: "Romantic",
    country: "France",
  },
  {
    slug: "alfred_lefebure-wely",
    composerBirthYear: 1817,
    country: "France",
    midis: [
      "alfred-lefebure-wely---les-cloches-du-monastere-op.-54a",
      "prelude-in-a-minor---louis-james-alfred-lefebure-wely",
    ],
  },
  {
    slug: "michael_price_and_david_arnold",
    composerBirthYear: 1962, // Timeline reference: David Arnold's birth year.
    country: "UK",
    midis: [
      "the-game-is-on-from-bbc-s-sherlock-for-piano",
      "who-you-really-are-from-sherlock-bbc-series-4",
    ],
  },
  { slug: "folk", midis: ["jeux-interdits"] },
  {
    slug: "common_practice_single_pieces",
    composerName: null,
    midis: ["valsy-griboedova---griboedov-s-waltzes", "chopsticks"],
    composerBirthYear: 1795, // Alexander Griboedov
    genre: "Classical",
    style: "Common-practice",
    country: "Russia",
  },
  {
    slug: "shuki_levy_haim_saban",
    midis: [
      "inspecteur-gadget---shuki-levy-haim-saban-inspecteur-gadget",
      "heathcliff-theme-song",
      "bulk-skull-s-theme-mighty-morphin-power-rangers---shuki-levy-haim-saban-et-al",
      "le-vol-du-condor---les-mysterieuses-cites-d-or---shuki-levy-haim-saban---4-mains",
      "piano-duet-he-man-and-the-masters-of-the-universe-1980s---shuki-levi-haim-saban",
    ],
    composerBirthYear: 1946, // Shuki Levy & Haim Saban
    genre: "Television, Pop",
    style: "Theme songs, Children's",
    country: "Israel/USA",
  },
  {
    slug: "m2u",
    composerBirthYear: 1985,
    midis: ["m2u---masquerade",
      "deemo-magnolia",],
    genre: "Electronic",
    style: "Eurobeat, Trance",
    country: "Japan",
  },
  {
    slug: "def_leppard",
    composerBirthYear: 1959, // Timeline reference: Joe Elliott's birth year.
    country: "UK",
    midis: ["pour-some-sugar-on-me---def-leppard-lucky-chops-version"],
  },
  { slug: "the_beatles",
    composerBirthYear: 1942, // Timeline reference: Paul McCartney's birth year.
    country: "UK", midis: ["penny-lane.2",
      "beatles-eleanor-rigby",
      "if-i-fell.1",
      "if-i-fell.3",
      "penny-lane.3",
    ] },
  {
    slug: "sarah_mclachlan",
    composerBirthYear: 1968,
    country: "Canada",
    midis: ["building-a-mystery---sarah-mclachlan-piano-vocal-guitar"],
  },
  {
    slug: "haywyre",
    midis: ["prologue---haywyre"],
    composerBirthYear: 1992, // Haywyre
    genre: "Electronic",
    style: "Chillstep, IDM",
    country: "USA",
  },
  {
    slug: "gari_biasillo",
    midis: [
      "target-renegade-main-theme---gari-biasillo",
      "target-renegade-level-3-music---gari-biasillo",
      "target-renegade-end-theme---gari-biasillo",
    ],
    composerBirthYear: 1980, // Gari Biasillo
    genre: "Video game music",
    style: "Chiptune, Synthwave",
    country: "Spain",
  },
  {
    slug: "zun_touhou",
    midis: [
      "touhou-8---maiden-s-capriccio-~-dream-battle",
      "touhou---native-faith",

      "touhou-6-eosd-complete-ost",
      "touhou-8-in-complete-ost",
    ],
    composerBirthYear: 1977, // ZUN
    genre: "Video game music",
    style: "Electronic, Rock",
    country: "Japan",
  },
  {
    slug: "edmund_fu",
    midis: [
      "dpsp-starting-wind---edmund-fu",
      "yi-zhan-next-station---edmund-fu",
      "deemo-walking-by-the-sea---edmund-fu",
    ],
    composerBirthYear: 1989, // Edmund Fu
    genre: "Video game music",
    style: "Ambient, Piano",
    country: "Hong Kong",
  },
  {
    slug: "farhan_sarasin",
    midis: [
      "original-reflect---gawr-gura---farhan-sarasin",
      "id-entity-voices---hololive-idol-project",
      "scent-from-voez",
    ],
    composerBirthYear: 1995, // Farhan Sarasin
    genre: "Video game music",
    style: "Ambient, Electronic",
    country: "Indonesia",
  },
  {
    slug: "yoko_shimomura",
    midis: [
      "guile-s-theme-street-fighter-ii",
      "vega-s-theme-street-fighter-ssbu-remix-score-compacted-for-violin-and-piano",
      "sutoritohuaitaii-taitorudemo~-v.s.hua-mian-street-fighter-ii-ac-title---v.s.---yoko-shimomura",
      "e.ben-tian-e.honda-japan---sutoritohuaitaii-street-fighter-ii-ac---yoko-shimomura",
      "chun-li-chun-li-china---sutoritohuaitaii-street-fighter-ii-ac---yoko-shimomura",
      "buranka-blanka-brazil---sutoritohuaitaii-street-fighter-ii-ac---yoko-shimomura",
      "ryu-s-theme-8beatsvgm---yoko-shimomura-street-fighter-2-ost-ryus-theme-reboot-arcade-cps1-stereo-by-8beatsvgm_320kbps",
      "ken-ken-america---sutoritohuaitaii-street-fighter-ii-ac---yoko-shimomura",
      "beware-the-forest-s-mushrooms-forest-maze---super-mario-rpg---yoko-shimomura-piano",
      "dearly-beloved-piano-collections-kingdom-hearts",
    ],
    composerBirthYear: 1967,
    genre: "Video game music",
    style: "Orchestral, Electronic",
    country: "Japan",
  },
  {
    slug: "muzio_clementi",
    country: "Italy",
    midis: ["clementi-sonatina-no.-1-op-36"],
    composerBirthYear: 1752,
  },
  {
    slug: "yasunori_mitsuda",
    midis: [
      "where-we-used-to-be---xenoblade-chronicles-2",
      "xenoblade-chronicles-2---mor-ardain-~-roaming-the-wastes",
      "xenoblade-2-one-last-you-piano-arrange---yasunori-mitsuda",
      "chrono-trigger---wind-scene---yasunori-mitsuda-wind-scene---chrono-trigger",
      "chrono-trigger---02-crono-s-theme-main-theme",
    ],
    composerBirthYear: 1972, // Yasunori Mitsuda
    genre: "Video game music",
    style: "Orchestral, Celtic",
    country: "Japan",
  },
  {
    slug: "dm_dokuro",
    midis: [
      "terraria-calamity-mod-ost-dm-dokuro---stained-brutal-calamity-piano-solo",
      "terraria-calamity-mod-ost-dm-dokuro---guardian-of-the-former-seas-piano-solo",
    ],
    composerBirthYear: 1990, // DM Dokuro
    genre: "Video game music",
    style: "Orchestral, Metal",
    country: "USA",
  },
  {
    slug: "geza_horvath",
    midis: ["petite-saltarelle---geza-horvath"],
    composerBirthYear: 1985, // Geza Horvath
    genre: "Classical",
    style: "Piano, Classical",
    country: "Hungary",
  },
  { slug: "lynyrd_skynyrd",
    composerBirthYear: 1948, // Timeline reference: Ronnie Van Zant's birth year.
    country: "USA", midis: ["sweet-home-alabama.1"] },
  {
    slug: "nikolay_myaskovsky",
    midis: [
      "nikolai-myaskovsky---the-yellowed-leaves-op.-31-no-2",
      "an-ancient-tale---drevnyaya-povest---nikolay-myaskovsky",
    ],
    composerBirthYear: 1881, // Nikolay Myaskovsky
    genre: "Classical",
    style: "Symphonic, Romantic",
    country: "Russia",
  },
  {
    slug: "yoshito_sekigawa",
    midis: [
      "cafe-scene---paper-mario-the-origami-king",
      "super-paper-mario---naoko-mitome-and-chika-sekigawa-staff-roll-",
      "it-s-showtime-from-super-paper-mario---naoko-mitome-chika-sekigawa",
      "the-museum---paper-mario-the-origami-king",
    ],
    composerBirthYear: 1977, // Yoshito Sekigawa
    genre: "Video game music",
    style: "Jazz, Orchestral",
    country: "Japan",
  },
  {
    slug: "guns_n_roses",
    midis: ["welcome-to-the-jungle", "november-rain---guns-n-roses"],
    composerBirthYear: 1985, // Guns N' Roses (band)
    genre: "Rock",
    style: "Hard rock, Glam metal",
    country: "USA",
  },
  {
    slug: "dominic_james_la_rocca",
    midis: ["barnyard-blues---dominic-james-la-rocca-1917"],
    composerBirthYear: 1889, // Dominic James La Rocca
    genre: "Jazz",
    style: "Blues",
    country: "USA",
  },
  {
    slug: "oesterreichisch-magyar_dance_music",
    midis: [
      "dunapalota---rozsnyai-sandor-1919",
      "the-star---rene-r.-schmal-1919",
    ],
    genre: "Folk, Dance",
    style: "March, Polka",
    country: "Austria, Hungary",
  },
  {
    slug: "theo_northrup",
    midis: [
      "the-two-happy-coons---theodore-h.-northrup-1891",
      "plantation-echoes---theodore-h.-northrup-1897",
      "louisiana-la-pas-ma-la---theodore-h.-northrup-1897",
      "the-possum-patrol---theodore-h.-northrup-1892",
    ],
    composerBirthYear: 1866, // Theodore H. Northrup
    genre: "Jazz, Ragtime",
    style: "Ragtime",
    country: "USA",
  },
  {
    slug: "early_xx_century_single_pieces",
    midis: [
      "feuillet-d-album-no.1-in-f-minor---ludovic-lamothe-feuillet-d-album-no.1-in-f-minor",
    ],
  },
  {
    slug: "scott_bradlee",
    midis: [
      "i-wanna-be-like-you-ragtime---scott-bradlee",
      "super-mario-bros.-ragtime-piano-medley---scott-bradlee",
    ],
    composerBirthYear: 1980, // Scott Bradlee
    genre: "Jazz, Ragtime",
    style: "Jazz, Ragtime",
    country: "USA",
  },
  {
    slug: "randy_newman",
    midis: [
      "you-ve-got-a-friend-in-me---randy-newman",
      "dexter-s-tune---randy-newman",
      "monsters-inc.-if-i-didn-t-have-you---randy-newman",
      "boo-s-going-home-by-monsters-inc.-randy-newman-ofimaticagio2-v-2.0",
      "its-a-jungle-out-there---randy-newman",
    ],
    composerBirthYear: 1943, // Randy Newman
    genre: "Film score, Pop",
    style: "Film music, Singer-songwriter",
    country: "USA",
  },
  {
    slug: "jung_jae-il",
    composerBirthYear: 1982,
    country: "South Korea",
    midis: ["zappaguri", "opening-sijag-parasite-gisaengcung-ost"],
  },
  {
    slug: "oleksii_omelchuk",
    midis: [
      "metro-2033-main-menu-theme",
      "metro-exodus---race-against-fate",
      "metro-last-light-ending-bad-ending",
    ],
    composerBirthYear: 1982, // Oleksii Omelchuk
    genre: "Video game music",
    style: "Orchestral, Cinematic",
    country: "Ukraine",
  },
  {
    slug: "alexander_goedicke",
    midis: ["alexander-goedicke---dance"],
    composerBirthYear: 1877, // Alexander Goedicke
    genre: "Classical",
    style: "Romantic",
    country: "Russia",
  },
  {
    slug: "waldemar_kazanecki",
    midis: [
      "noce-i-dnie---walc-barbary---misc-soundtrack-walc-barbary",
      "czarne-chmury-black-clouds-soundtrack-theme---waldemar-kazanecki",
    ],
    composerBirthYear: 1947, // Waldemar Kazanecki
    genre: "Film score, Classical",
    style: "Film music",
    country: "Poland",
  },
  {
    slug: "yoasobi",
    midis: ["anomeng-wonazotute-ano-yume-wo-nazotte-marasiiver."],
    composerBirthYear: 1998, // Yoasobi (Ayu and Ikura)
    genre: "J-Pop",
    style: "Electropop, Synthpop",
    country: "Japan",
  },
  {
    slug: "yakov_feldman",
    country: "Russia",
    midis: ["yamshchik-ne-goni-loshadey"],
    composerBirthYear: 1884,
  },
  {
    slug: "modern_composers_of_single_pieces",
    midis: [
      "ke-zai-wo-xin-di-de-ming-zi-your-name-engraved-herein-dian-ying-ke-zai-ni-xin-di-de-ming-zi-zhu-ti-qu-piano-cover",
      "clubbed-to-death",
      "mr-sandman-the-chordettes",
      "after-school---weeekly",
      "gray",
      "changing-times---heather-hammond",
      "ma-lu-mitai-baka-mitai---mitsuharu-fukuyama-piano-arrangement",
      "devotion",
      "tom-and-jerry-theme-piano-solo",
      "pilot-for-hire--microsoft-flight-simulator-x",
      "thundercats-theme",

      "digimon-main-theme-organ-cover",
      "vizisi",
      "lost-patrol-main-theme---chris-glaister-jonathan-dunn",
      "none-of-them-knew-they-were-robots---mr.-bungle-mostly",
      "joker-folie-a-deux---trailer-theme---hildur-gudnadottir",
      "warsaw-concerto-dangerous-moonlight-theme-1941",
      "machinarium",
      "vostochnye-skazki---blestyashchie",
      "bomnal-beojggoc-geurigo-neo-spring-day-cherry-blossoms-you---epitone-project",
      "starry-dome---no.-15-from-piano-meditation---george-nevada",
      "seven-nation-army-arr.-nikodem-lorenz",
      "sing-hallelujah",
      "amish-paradise---weird-al-yankovic-kaleidoscope",
      "na-zare---alyans-na-zare",
      "aphrodites_child_rain_and_tears",
      "want-you-gone-portal-2",
    ],
    composerBirthYear: 1950, // Various modern composers
    genre: "Pop, Video game, Film",
    style: "Eclectic, Contemporary",
    country: "Various",
  },
  {
    slug: "jon_leifs",
    country: "Iceland",
    midis: ["icelandic-dance-op.-11-no.-1---jon-leifs"],
    composerBirthYear: 1899,
  },
  { slug: "beyonce", composerBirthYear: 1981, country: "USA", midis: ["texas-hold-em---beyonce"] },
  {
    slug: "stephen_foster",
    midis: [
      "stephen-foster---hard-times-come-again-no-more",
      "jeanie-with-the-light-brown-hair---stephen-foster",
      "old-black-joe-by-stephen-foster",
      "beautiful-dreamer---stephen-foster",
      "soiree-polka---stephen-c.-foster---1850",
      "ah-may-the-red-rose-live-alway---stephen-foster-1850", // Indian Guest
      "some-folks-like-to-sigh---s-foster-arr.-p.r.-brass-quintet",
      "gentle-annie",
      "beyond-the-mystic-river---stephen-c.-foster",
      "445-friendship-with-jesus",
      "old-dog-tray",
      "weep-no-more---stephen-c.-foster",
      "old-folks-at-home---theme-and-variations-by-stephen-foster",
      "oh-susanna",
      "gone-from-my-heart---stephen-c.-foster",
      "angelina-baker-by-stephen-c.-foster-not-quite-angeline-the-baker",
      "my-old-kentucky-home---stephen-collins-foster",
      "slumber-my-darling-by-stephen-foster",
    ],
    composerBirthYear: 1826, // Stephen Foster
    genre: "Folk, Popular",
    style: "American, Minstrelsy",
    country: "USA",
  },
  {
    slug: "jean_schwartz",
    midis: ["chinatown-my-chinatown", "the-popcorn-man-1910"],
    genre: "Ragtime",
    country: "USA",
    composerBirthYear: 1878,
  },
  {
    slug: "chet_baker",
    country: "USA",
    midis: [
      "autumn-leaves---joseph-kosma-autumn-leaves-chet-baker-paul-desmond",
    ],
    genre: "Jazz Solo",
    composerBirthYear: 1929,
  },
  {
    slug: "possibly_tango",
    midis: ["veinte-anos", "rio---g.-gladkov"],
    genre: "Tango",
    style: "Argentinian, Latin",
    country: "Argentina",
  },
  {
    slug: "dj_okawari",
    midis: [
      "represent",
      "peacock---dj-okawari",
      "over-the-rain---dj-okawari-x-emily-styler",
      "lightning-moment---yuan-zuo", // some chromaticism inside
      "luv-letter-by-dj-okawari", // picardy, otherwise easy
      "perfect-blue---dj-okawari-piano-solo-hard",
      "engage-ring---dj-okawari-x-emily-styler", // V
      "flower-dance-dj-okawari", // V, melodic minor, period
      "ming-ri-fang-zhou-arknights---speed-of-light-piano-transcription", // pentatonic
      "bluebird-story---dj-okawari-bluebird-story-for-2-pianos", // picardy
      "the-bonds---dj-okawari", // seventh chords
    ],
    composerBirthYear: 1986, // DJ Okawari
    genre: "Jazz, Hip Hop, Electronic",
    style: "Lofi, Chillhop",
    country: "Japan",
  },
  {
    slug: "nujabes",
    midis: [
      "aruarian-dance---nujabes",
      "feather---nujabes",
      "shiki-no-uta---nujabes",
      "horizon---nujabes",
      "nujabes---counting-stars---loop-piano-cover",
      "another-reflection---nujabes",
      "mystline",
      "eclipse---nujabes",
      "think-different---nujabes",
      "letter-from-yokosuka---nujabes-uyama-hiroto-piano-soprano-saxophone-vibraphone",
      "flowers---nujabes",
      "reflection_eternal",
      "kumomi---nujabes",
      "nujabes--blessing-it-remix",
      "think-different---nujabes-beat-only",
    ],
    composerBirthYear: 1974, // Nujabes
    genre: "Hip Hop, Jazz",
    style: "Lofi, Chillhop",
    country: "Japan",
  },
  {
    slug: "soushi_sakiyama",
    composerBirthYear: 2002,
    country: "Japan",
    midis: [
      "my-hero-academia-ed-9---uso-janai-soushi-sakiyama-piano-sheet-music",
      "akari---soushi-sakiyama---jujutsu-kaisen-season-2-ed",
    ],
  },
  {
    slug: "eri_sasaki",
    midis: [
      "ring-of-fortune---eri-sasaki-plastic-memories-op-reiva-piano-cover",
    ],
    composerBirthYear: 1989,
    country: "Japan",
  },
  { slug: "danny_and_the_juniors",
    composerBirthYear: 1940, // Timeline reference: Dave White's birth year.
    country: "USA", midis: ["at-the-hop.2"] },
  {
    slug: "joao_mateus_junior_8_fados",
    composerBirthYear: 1870, // Estimated birth year for timeline placement; unverified.
    midis: ["beijos-de-mae---joao-mateus-junior"],
    genre: "Fado, Folk",
    style: "Traditional, Portuguese",
    country: "Portugal",
  },
  {
    slug: "angelo_frondoni",
    midis: [
      "marcha-as-tres-rocas-de-crystal---angelo-frondoni",
      "diz-tudo-amor---romance---angelo-frondoni",
    ],
    composerBirthYear: 1874, // Angelo Frondoni
    genre: "Classical",
    style: "Romantic, Opera",
    country: "Italy",
  },
  {
    slug: "derek_fiechter",
    midis: [
      "cats-of-whisker-hollow-spooky-autumn---derek-fiechter",
      "osiris---derek-fiechter",
      "spooky-autumn-ii---halloween-carnival---derek-fiechter-brandon-fiechter",
      "the-tale-of-the-firebird---derek-brandon-fiechter",
      "gloomy-village-of-cottondale---spooky-autumn-ii---derek-brandon-fiechter",
    ],
    composerBirthYear: 1990, // Derek Fiechter & Brandon Fiechter (Ambient composers)
    genre: "Ambient, Cinematic",
    style: "Fantasy, Spooky",
    country: "USA",
  },
  {
    slug: "ryuichi_sakamoto",
    midis: [
      "merry-christmas-mr.-lawrence-forbidden-colours---ryuichi-sakamoto",
      "aqua---ryuichi-sakamoto-ryuichi-sakamoto", // ideal for beginners
      "energy-flow---ryuichi-sakamoto",
    ],
    composerBirthYear: 1952, // Ryuichi Sakamoto
    genre: "Classical, Electronic",
    style: "Ambient, Experimental",
    country: "Japan",
  },
  { slug: "neil_young", composerBirthYear: 1945, country: "Canada", midis: ["neil-young---harvest-moon-piano-solo"] },
  {
    slug: "gesualdo",
    midis: [
      "moro-lasso-al-mio-duolo---gesualdo",
      "belta-poi-che-t-assenti---carlo-gesualdo",
    ],
    composerBirthYear: 1566, // Carlo Gesualdo
    genre: "Renaissance",
    style: "Choral, Madrigal",
    country: "Italy",
  },
  {
    slug: "rimsky-korsakoff",
    midis: ["rimsky-korsakov-sadko-01", "song-of-the-indian-guest", "flight-of-the-bumblebee",
      "nikolai-rimsky-korsakov---capriccio-espagnol-op.-34-iv.-scena-e-canto-gitano",
      "zolotoy-petushok",
    ],
    composerBirthYear: 1844, // Nikolai Rimsky-Korsakov
    genre: "Classical",
    style: "Orchestral, Symphonic",
    country: "Russia",
  },
  {
    // https://musescore.com/user/68853055
    // also see https://musescore.com/sheetmusic?text=%CE%BC%CE%BF%CF%85%CF%83%CE%B9%CE%BA%CE%AE&type=non-official
    // https://musescore.com/sheetmusic?text=%CE%97&type=non-official
    slug: "greek_music",
    composerName: null,
    midis: [
      "m.-theodorakis---ena-to-helidoni---greek-music-001",
      "g.-katsaros---kathe-limani-kai-kaimos---greek-music-002",
      "m.-loizos---o-dromos---greek-music-003",

      "m.-theodorakis---omorfi-poli---greek-music-036",
      "a.-kaldaras---nyhtose-horis-feggari---greek-music-037",
      "m.-hatzidakis---efta-tragoydia-tha-soy-po---greek-music-038",
      "g.-katsaros---pame-gia-upno-katerina---greek-music-039",
      "g.-spanos---aspra-karavia---greek-music-040",
      "g.-mitsakis---palamakia---greek-music-041",
      "v.-tsitsanis---eimaste-alania---greek-music-042",
      "pyx-lax---de-tha-dakryso-pia-gia-sena---greek-music-043",
      "n.-portokalogloy---to-kalokairaki---greek-music-044",
      "p.-sidiropoylos---o-mpampis-o-floy---greek-music-045",
      "orf.-peridis---fotovolida---greek-music-046",
      "th.-mikroytsikos---enas-negros-thermastis-apo-to-tzimpoyti---greek-music-047",
      "m.-loizos---koytsi-kithara---greek-music-048", // a capella thirds
      "g.-spanos---mia-agapi-gia-to-kalokairi---greek-music-049",
      "h.-nikolopoylos---hronia-helidonia---greek-music-050",
      "m.-hiotis---thessaloniki-moy---greek-music-051",
      "m.-theodorakis---vrehei-sti-ftohogeitonia---greek-music-052",
      "v.-tsitsanis---horisame-ena-deilino---greek-music-053",
      "g.-zampetas---agonia---greek-music-054",
      "s.-xarhakos---stoy-thoma---greek-music-055",
      "g.-papaioannoy---vadizo-kai-paramilo---greek-music-056",
      "g.-mpithikotsis---toy-votanikoy-o-magkas---greek-music-057",
      "v.-tsitsanis---to-vapori-ap-tin-persia---greek-music-058",
      "a.-kaldaras---min-perimeneis-pia---greek-music-059",
      "m.-hiotis---perasmenes-moy-agapes---greek-music-060",
      "g.-zampetas---stalia-stalia---greek-music-061",
      "h.-nikolopoylos---ston-aggelon-ta-mpoyzoykia---greek-music-062",
      "m.-plessas---ti-soy-kana-kai-pineis---greek-music-063",
      "s.-koygioymtzis---to-kokkino-foystani---greek-music-064",
      "t.-moysafiris---o-taxitzis---greek-music-065",
      "g.-hatzinasios---me-lene-giorgo---greek-music-066",
      "g.-spanos---tha-me-thymitheis---greek-music-067",
      "m.-tokas---exartatai---greek-music-068", // demo minor chord
      "h.-nikolopoylos---yparho---greek-music-069", // phrygian
      "m.-loizos---ah-helidoni-moy---greek-music-070",
      "g.-katsaros---ta-kythira-pote-de-tha-ta-vroyme---greek-music-071", // typo in m.8
      "p.-katsimihas---an-yparhei-logos---greek-music-072", // hijaz bvi-I7 feel of iv-V7-i
      "t.-morakis---se-magika-nisia---greek-music-073",
      "s.-xarhakos---to-dihty---greek-music-074",
      "g.-zampetas---ti-na-ftaiei---greek-music-075",
      "h.-nikolopoylos---to-agrioloyloydo---greek-music-076",
      "m.-hatzidakis---to-vals-ton-hamenon-oneiron---greek-music-077",
      "d.-savvopoylos---dimosthenoys-lexis---greek-music-078",
      "s.-xarhakos---mpoyrnovalia---greek-music-079",
      "t.-moysafiris---kane-kati-na-haso-to-treno---greek-music-080",

      "hr.-nikolopoylos---kai-geia-soy-ellada---greek-music-190",

      "th.-mikroytsikos---armida---greek-music-199",
    ],
    composerBirthYear: 1925,
    genre: "Pop",
    style: "Folk, Traditional, Pop, Traditional Fusion",
    country: "Greece",
  },
  {
    slug: "louis_couperin",
    country: "France",
    midis: [
      "1626---1661-louis-couperin---fugue-ol-11",
      "l.-couperin-la-piemontoise",
    ],
    composerBirthYear: 1626,
  },
  {
    slug: "jesse_novak",
    midis: [
      "bojack-horseman-don-t-stop-dancing-piano-solo",
      "concerto-in-f-major",
      "i-will-always-think-of-you-bojack-horseman---piano-arrangement",
    ],
    composerBirthYear: 1979,
    country: "USA",
    genre: "Film Score",
  },
  {
    slug: "j_p_ahmad",
    composerBirthYear: 1970, // Estimated birth year for timeline placement; unverified.
    country: "USA", // Best guess; country not independently confirmed.
    midis: ["castlemania", "ninja-runner", "super-bounce"],
  },
  {
    slug: "akira_yamaoka",
    midis: [
      "akira-yamaoka---silent-hill-2---promise-reprise",
      "magdalene---akira-yamaoka",
      "never-forgive-me-never-forget-me---akira-yamaoka",
      "silent-hill-not-tomorrow-lisa-s-death",
      "akira-yamaoka---true",
      "promise-by-akira-yamaoka-from-silent-hill-2",
    ],
    composerBirthYear: 1968,
    genre: "Video game music",
    style: "Ambient, Industrial",
    country: "Japan",
  },
  {
    slug: "shostakovich",
    midis: [
      "Waltz_No._2_The_Second_Waltz_by_Dmitri_Shostakovich_for_Piano",
      "shostakovich_symphony_no5_2nd_movement_for_piano_solo",
      "symphony-no.-10-by-dmitri-shostakovich---piano-reduction",
      "waltz-from-suite-no.-1-for-jazz-orchestra-by-shostakovich",
    ],
    composerBirthYear: 1906,
    genre: "Classical",
    style: "Symphonic, Modernist",
    country: "Russia",
  },
  {
    slug: "amedeo_tommasi",
    midis: [
      "magic-waltz",
      "madame-lulu---amedeo-tommasi-sampled-in-amend-by-j-p-n",
      "1900-s-madness-2",
    ],
    composerBirthYear: 1935,
    country: "Italy",
  },
  { slug: "jeremy_zuckerman", composerBirthYear: 1975, country: "USA", midis: ["avatar-the-last-airbender-medley",
      "avatar_the_last_airbender_medley",] },
  {
    slug: "shinkonet",
    composerBirthYear: 1995, // Estimated birth year for timeline placement; unverified.
    country: "Australia",
    midis: [
      "dungeon-drama-hypixel-skyblock-dungeons---solo-piano-arrangement",
      "hypixel-skyblock-ost-the-wither-king-boss-theme-4---shinkonet",
      "blastin-banter-battle-battle-of-jerry-mountain---shinkonet-blastin-banter-battle",
    ],
  },
  {
    slug: "vince_guaraldi",
    midis: [
      "linus-and-lucy-peanuts---vince-guaraldi",
      "christmas-time-is-here-for-jazz-piano---vince-guaraldi---arr.-elijah-hemingway",
      "what-child-is-this---vince-guaraldi-trio",
      "the-great-pumpkin-waltz-peanuts---vince-guaraldi",
      "skating",
      "o-christmas-tree-vince-guaraldi",
    ],
    composerBirthYear: 1928,
    genre: "Jazz",
    country: "USA",
  },
  {slug: "bheki_mseleku", composerBirthYear: 1955, country: "South Africa", midis: ["bheki_mseleku_angola", "one-for-all-all-for-one---bheki-mseleku",
      "one-for-all-all-for-one---bheki-mseleku-1e41a1",
    ]},
    {slug: 'joe_henderson', midis:["recorda-me-no-me-esqueca",
      "adam_birnbaum_recorda_me","inner-urge---joe-henderson", ]},
  {
    slug: "jazz_standards",
    midis: [

      "all-the-things-you-are",
      "all-the-things-you-are-2",
      "all-the-things-you-are-lead-sheet---jerome-kern-oscar-hammerstein-ii",
      "all-the-things-you-are---reharmonized---jerome-kern",
      "solo-transcription-all-the-things-you-are---paul-desmond",
      "all-the-things-you-are-guitar-chord-melody",
      "my-funny-valentine-lead-sheet-with-lyrics",
      "rjs-1005j---jazz-vocal-standards---volume-2-1991---s1005_03---body-and-soul",
      "tea-for-two---vincent-youmans-and-irving-caesar-1924-piano-voice-sheet-music-arrangement",
      "tea-for-two-er-ren-deocha-wo---vincent-youmans",

      "satin-doll",
      "satindol",
      "lady_bird_piano_solo",
      "a-night-in-tunisia---dizzy-gillespie-sarah-vaughan-a-night-in-tunisia",
      "Bags_Groove__Lead_sheet_",

      "armstrong-go-down-moses",
      "all-of-me---new-york-jazz-lounge",
      "Misty_piano_solo",
      "bheki_mseleku_angola",
      "donna-lee---charlie-parker---lead-sheet-bass-clef-up-8va-from-real-book-ver.",
      "indiana-back-home-again-in-indiana-lead-sheet-with-lyrics-alternate",
      "o-barquinho-little-boat---roberto-menescal",
      "o-barquinho-little-boat---roberto-menescal-20ac8f",
      "strangers-in-the-night-bert-kaempfert",

      "stella-by-starlight---victor-young",
      "stella-by-starlight---victor-young-515402",
      "autumn-leaves---piano-bar-arr.-by-johnny-mercer-joseph-kosma-jacques-andre-marie-prevert",
      "bobby-darin-_-mack-the-knife",
      "four-brothers-jimmy-giuffre",
      "my-funny-valentine-doug-mckenzie",
      "stella-by-starlight",
      "les-yeux-noirs",
    ],
    genre: "Jazz",
    // This is a collection of jazz standards, no specific composer can be assigned.
    style: "Jazz Standards",
    country: "USA",
  },

  {
    slug: "josef_huber_midis",
    // Decade estimate, not a verified birth year: experienced jazz MIDI arranger active by 2001.
    // https://www.midishow.com/midi/beautiful-friendship-info-josefhuber-com-midi-download-115519
    composerBirthYear: 1960,
    midis: [
      "solar",
      "soulman",
      "sowhat",
      "stella",
      "stompsav",
      "riofunk",
      "penstiva",
      "how_insensitive_insensatez",
      "corcovado",
      "a_felicidade",
      "meditation",
      "once_i_loved",
      "afro_blue",
    ],
  },
  { slug: "jazz_midi", midis: ["carchase"] },
  {
    // https://musescore.com/user/24069/sets/4869434
    slug: "rachmaninoff",
    midis: [
      "rachmaninoff-piano-concerto-no.-2-1st-mvmt.-arr.-for-2-pianos",
      "rach3_1_op30",
      "piano_concerto_no_4_op_40_sergei_rachmaninoff_i_allegro_vivace_alla_breve",
      "rachmaninoff_piano_concerto_4_1",
      "serguei-rachmaninov---piano-concerto-ndeg4-in-g-minor---1st-mouvement-intro",

      "prelude_in_c_sharp_minor_opus_3_no_2_sergei_rachmaninoff",
      "prelude-in-c-sharp-minor-opus-3-no.-2---sergei-rachmaninoff",
      "morceaux-de-fantaisie-op.-3---no.-3.-melodie-in-e",

      "Prelude_in_G_Minor_Opus_23_No._5",
      "rachmaninoff-10-preludes-op.-23---no.-5-in-g-minor-m.-a.-deocariza",

      "prelude-in-b-minor-opus-32-no.-10---sergei-rachmaninoff",

      "rachmaninoff_symphony_1_mov_1",
      "symphony-no.-2-in-e-minor-op.-27-for-piano-duet---i.-largo-allegro-moderato",
      "symphony-no.-2-in-e-minor-op.-27-for-piano-duet---ii.-allegro-molto",

      "daisies-op.-38-no.-3-for-solo-piano",

      "vocalise",
      "gospodi-spasi-blagochestivuii-opus-31-no.-6---sergei-rachmaninoff",
      "piano_concerto_no_4_op_40_sergei_rachmaninoff_ii_largo",
      "piano_concerto_no_4_op_40_sergei_rachmaninoff_iii_allegro_vivace",
      "Prelude_in_C-sharp_Minor_Opus_3_No._2__Sergei_Rachmaninoff",
      "rach4-1",
      "rachmaninoff_symphony_1_mov_1_piano_duet",
    ],
    composerBirthYear: 1873,
    genre: "Classical",
    style: "Romantic",
    country: "Russia",
  },
  { slug: "sergio_mendes", composerBirthYear: 1941, country: "Brazil", midis: ["never-gonna-let-you-go"] },
  { slug: "soundgarden",
    composerBirthYear: 1964, // Timeline reference: Chris Cornell's birth year.
    country: "USA", midis: ["black-hole-sun.1"] },
  {
    slug: "valentin_silvestrov",
    midis: [
      "five-pieces-op.-306-no.-4-waltz",
      "abschiedsserenade-ii-farewell-serenade---valentin-silvestrov",
      "english-serenades-op.-46-no.-1---valentin-silvestrov",
      "english-serenades-op.-46-no.-4---valentin-silvestrov",
    ],
    composerBirthYear: 1937,
    genre: "Classical",
    style: "Postmodern, Minimalism",
    country: "Ukraine",
  },
  {
    slug: "george_pelecis",
    midis: [
      "all-in-the-past---georgs-pelecis",
      "plaukstosais-jasmins---georgs-pelecis",
      "all-in-the-past---georgs-pelecis-b14808",
    ],
    composerBirthYear: 1947,
    genre: "Classical",
    style: "Contemporary",
    country: "Latvia",
  },
  {
    slug: "jaco_pastorius",
    composerBirthYear: 1951,
    country: "USA",
    midis: ["donna-lee---jaco-pastorius", "the-chicken"],
  },
  {slug: 'brian_wilshere', composerBirthYear: 1960, country: "UK",
    midis: ["brian-wilshere--vibraphone-sonata-mov-1", ]
  },
  {
    slug: "frank_wildhorn",
    composerBirthYear: 1958,
    country: "USA",
    midis: [
      "master-of-the-strings-die-faden-in-der-hand-rudolf---affaire-mayerling-for-violin-and-piano",
      "the-confrontation---frank-wildhorn",
    ],
  },
  {
    slug: "klaus_doldinger",
    composerBirthYear: 1936,
    country: "Germany",
    midis: ["erinnerung-from-das-boot---klaus-doldinger"],
  },
  { slug: "falco", composerBirthYear: 1957, country: "Austria", midis: ["jeanny-falco"] },
  {
    slug: "system_of_a_down",
    composerBirthYear: 1975, // Timeline reference: Daron Malakian's birth year.
    country: "USA",
    midis: [
      "system_of_a_down_-_chop_suey_piano",
      "atwa",
      "toxicity",
      "lonely_day",
      "3_byob",
      "hypnotize",
      "soad_pachelbel",
    ],
  },
  {
    slug: "marco_beltrami",
    midis: [
      "rosemary-s-theme-the-giver",
      "rosemary-s-waltz",
      "st.-estes-reform-school-extended---marco-beltrami-venom-let-there-be-carnage",
      "le-mans-66",
      "theme-from-world-war-z---marco-beltrami-theme-from-world-war-z--isolated-system",
    ],
    composerBirthYear: 1966,
    genre: "Film Score",
    style: "Orchestral, Cinematic",
    country: "USA",
  },
  {
    slug: "catherine_rollin",
    midis: [
      // major desc bass
      "sunlight-waltz---catherine-rollin",
      "sweet-elegy---catherine-rollin",
      "tenderly---catherine-rollin",
      // minor desc bass
      "french-movie-waltz---catherine-rollin",
      "moonlight-nocturne---catherine-rollin",

      // minor circle of fifths
      "russian-waltz",
      "lyric-nocturne---catherine-rollin", // bII, rel major

      "winter-waltz---catherine-rollin", // autumn leaves exit

      "summer-s-dream---catherine-rollin", // minor pachelbel, 50s

      "remembrance---catherine-rollin", // reverse V/ii, bVII
      "pure-heart---catherine-rollin",
      "summer-splendor---catherine-rollin",

      "the-swan---catherine-rollin", // line cliche
      "mah_g4.05",
      "ballad-for-our-time",

      "blues-boulevard---catherine-rollin",
      "back-beat-blues---catherine-rollin",
      "miami-blues---catherine-rollin",
      "waltzing-the-blues---catherine-rollin",
      "baroque-bop---catherine-rollin",
      "jazzy-moves---catherine-rollin",

      "sneaky-skeleton---catherine-rollin",
      "witches-brew---catherine-rollin",
      "cool-ghoul---catherine-rollin-cool-ghoul",
      "solar-wind",

      "tap-time---catherine-rollin",

      "blues-train---catherine-rollin-catherine-rollin---blues-train-jazz",
      "motown-rag---catherine-rollin",
      "circus-rag---catherine-rollin",
      "nashville-rag---catherine-rollin-nashville-rag",

      "hoe-down---catherine-rollin",
      "rock-it---catherine-rollin",
      "la-senorita---catherine-rollin",
    ],
    composerBirthYear: 1954,
    style: "Jazz, Blues, Teacher Music",
    country: "USA",
  },
  {
    slug: "jelly_roll_morton",
    midis: ["king-porter-stomp---jelly-roll-morton---melrose-edition"],
    composerBirthYear: 1890,
    genre: "Jazz",
    style: "Jazz, Blues",
    country: "USA",
  },
  {
    slug: "chen_gang",
    midis: [
      "liang-zhu---he-zhan-hao-chen-gang-liang-zhu---chen-gang-he-zhan-hao---butterfly-lovers-violin-concerto",
    ],
    composerBirthYear: 1935,
    genre: "Classical",
    country: "China",
  },
  {
    slug: "kensuke_ushio",
    midis: [
      "to-a-kinder-world---kensuke-ushio",
      "chainsaw-man-ost---sweet-dreams-by-kensuke-ushio-arranged-by-thezewmusic",
      "lit-a-silent-voice",
    ],
    country: "Japan",
    composerBirthYear: 1983,
    genre: "Anime, EBM",
  },
  {
    slug: "oscar_peterson",
    country: "Canada",
    midis: [
      "oscar-peterson---jazz-exercises-for-piano---exercise-1",
      "boogie-blues-etude-1974---oscar-peterson-piano-solo-transcription",
      "oscar-peterson---jazz-exercises-for-piano---exercise-4",
      "oscar-peterson---jazz-exercises-for-piano---exercise-6",
      "boogie-blues-etude-1974---oscar-peterson-piano-solo-transcription-bb1b2f",
    ],
    composerBirthYear: 1925,
  },
  {
    slug: "fitzwilliam_virginal_book",
    midis: [
      "pmlp12479-xlix_praeludium-_oldfield",
      "pmlp12479-xcix_praeludium-_galeazzo",
      "pmlp12479-clxi_why_aske_you_anonymous_1597",
    ],
  },
  {
    slug: "boogie_woogie",
    midis: [
      "easy-boogie-woogie",
      "surfboard-boogie",
      "boogie-woogie",
      "original-boogie-woogie",
      "boogie-woogie---misc-traditional-boogie-woogie-_-basic-piano-solo-for-beginners",
      "pine-top-s-boogie-woogie---transcription-of-take-b",
      "suzan-boogie-woogie-in-c---easy-piano-riff---basic-boogie",
      "boogie-blues-etude-1974---oscar-peterson-piano-solo-transcription",
      "boogie-woogie---monday-struggle---by-albert-ammons",
      "boogie-woogie-stomp",
      "dragon-quest-viii-bar-theme",

      "lewis-boogie-rock-n-roll-piano-arrangement",

      "boogie-woogie-7a11a3",
      "boogie-woogie-piano",
      "some-boogie-woogie-by-albert-ammons-friends",
      "bumble-boogie---adapted-from-the-flight-of-the-bumble-bee",
      "jingle-bells-boogie-woogie-cover",
      "jingle-bells-boogie",
    ],
    genre: "Boogie Woogie",
    style: "Boogie Woogie",
  },
  {
    slug: "fur_elise_covers",
    midis: [
      "fur-elise-super-easy",
      "Fr_Elise",
      "fur-elise-reharmonization-cover",
      "fur-elise-but-elise-is-scary",
      "fur-elise-but-elise-said-no",
    ],
  },
  {
    slug: "rhcp_red_hot_chili_peppers",
    midis: ["road-trippin---red-hot-chili-peppers"],
    composerBirthYear: 1970,
    genre: "Funk Rock, Alternative Rock",
    country: "USA",
  },
  {
    slug: "george_antheil",
    country: "USA",
    midis: [
      "sonatina-death-of-the-machines-1922-i-movement-by-george-antheil",
      "sonatina-death-of-the-machines-1922-ii-movement-by-george-antheil",
      "sonatina-death-of-the-machines-1922-iii-movement-by-george-antheil",
      "sonatina-death-of-the-machines-1922-iv-movement-by-george-antheil",
      "jazz-sonata-no.-4---george-antheil-score",
    ],
    genre: "Post-Tonal",
    composerBirthYear: 1900,
  },
  { slug: "carl_perkins", composerBirthYear: 1932, country: "USA", midis: ["blue-suede-shoes"] },
  {
    slug: "martha_mier",
    midis: [
      "to-catch-a-dream---martha-mier",
      "peppermint-rag---martha-mier",
      "downright-happy-rag",
      "just-struttin-along",
      "surfboard-boogie",
      "enchanted-waterfall---martha-mier",
      "baroque-expression---martha-mier",
      "martha_mier_worrisome_blues",
      "sneaky-business-marta-mier",
      "jazz-finale---martha-mier",
      "river-city-blues---martha-mier",
    ],
    composerBirthYear: 1955,
    genre: "Classical, Ragtime",
    style: "Ragtime, Light Classical",
    country: "USA",
  },
  {
    slug: "scary",
    midis: [
      "fur-elise-but-elise-is-scary",
      "funeral-march---f.-chopin-halloween-scary-version---easy-to-intermediate",
    ],
    genre: "Classical",
    style: "Spooky Variations",
    // No specific country, these are just spooky versions of classical pieces.
  },
  {
    slug: "carlos_chavez",
    midis: ["diez-preludios-para-piano---carlos-chavez", "ponchito-al-hombro"],
    composerBirthYear: 1899,
    genre: "Classical",
    style: "Nationalist",
    country: "Mexico",
  },
  {
    slug: "anoushiravan_rohani", // pure harmonic minor
    midis: [
      "il-coure-mio---anoushiravan-rohani",
      "maadar",
      "gol-e-sang---anoushiravan-rohani",
      "aziz-joon---anoushiravan-rohani",
      "soltaan-e-ghalbhaa---anoushiravan-rohani",
      "potpurri---anoshirvan-rohani",
      "saraab---anoushiravan-rohani",
      "bahaneh",
      "queen-of-hearts",
    ],
    composerBirthYear: 1959,
    genre: "World, Traditional",
    style: "Persian, Classical",
    country: "Iran",
  },
  {
    slug: "alexei_stanchinsky",
    country: "Russia",
    midis: [
      "song-without-words-no.-1-in-c-minor---stanchinsky",
      "song-without-words-no.-2-in-d-minor---stanchinsky",
      "song-without-words-no.-3-in-c-minor---stanchinsky",
    ],
    composerBirthYear: 1888,
  },
  {
    slug: "evgeny_doga",
    midis: [
      "vals---ie.-doga",
      "sonet---ie.-doga",
      "meditation---ie.-doga",
      "i-love-you---ie.-doga",
      "portret---e.-doga",
      "pollyanna---ie.-doga",
    ],
    composerBirthYear: 1937,
    genre: "Classical, Film Score",
    style: "Romantic, Cinematic",
    country: "Moldova",
  },
  {
    slug: "marc_sabatella",
    midis: [
      "reunion",
      "different-worlds",
      "for-dad",
      "coming-back-home",
      "birthday-rag",
      "fugue",
      "autumn-fires",
    ],
    composerBirthYear: 1966,
    genre: "Jazz, Classical",
    style: "Jazz, Ragtime",
    country: "USA",
  },
  {
    slug: "raimonds_pauls",
    midis: [
      "million-alyh-roz---raimonds-pauls",
      "ischezli-solnechnye-dni",
      "raymond-pauls-ptichka-na-vetke",
      "zelyonyy-svet---valeriy-leontev-raymond-pauls",
    ],
    composerBirthYear: 1936,
    genre: "Pop, Jazz, Classical",
    style: "Popular, Light Classical",
    country: "Latvia",
  },
  {
    slug: "alkan",
    midis: ["nocturne-opus-22-in-b-major---alkan"],
    composerBirthYear: 1813,
    genre: "Classical",
    style: "Romantic",
    country: "France",
  },
  {
    slug: "robert_d_vandall",
    midis: [
      "prelude-no.-4-in-f-major---robert-d.-vandall",
      "rockin-at-the-hall",
      "witches-waltz---robert-d.-vandall",
      "slide-easy---robert-d.-vandall", // test 12-bar blues search
      "in-the-groove---robert-d.-vandall-piano-trio",
      "prelude-no.-7-in-b-minor", // minor circle of fifths
    ],
    composerBirthYear: 1945,
    genre: "Classical, Educational",
    style: "Jazz, Classical",
    country: "USA",
  },
  {
    slug: "malcolm_arnold",
    midis: [
      "fanfara-for-horn---malcolm-arnold-fantasy-for-horn",
      "fantasy-for-trumpet-op.-100---malcolm-arnold-excerpt-from-fantasy-for-trumpet-op.-100",
      "fantasy-for-trombone",
      "siciliano-from-prelude-siciliano-and-rondo",
      "eight-children-s-pieces-op.36---malcolm-arnold",
      "piano-reduction-mvt-i-from-four-cornish-dances---malcolm-arnold",
      "whistle-down-the-wind---malcolm-arnold",
    ],
    composerBirthYear: 1921,
    genre: "Classical",
    style: "British, Orchestral",
    country: "UK",
  },
  {
    slug: "mark_fradkin",
    midis: [
      "techyot-reka-volga---muzyka-m-fradkin",
      "doroga-na-berlin---mark-grigorevich-fradkin",
      "sluchaynyy-vals---m.-fradkin",
    ],
    composerBirthYear: 1926,
    genre: "Film Score, Classical",
    style: "Orchestral, Cinematic",
    country: "Russia",
  },
  { slug: "arkady_ostrovsky", composerBirthYear: 1914, country: "Russia", midis: ["good_night_kids_-vitalis",
      "spyat-ustalye-igrushki",
    ] },
  {
    slug: "aleksey_rybnikov",
    midis: [
      "ya-tebya-nikogda-ne-zabudu---o.-ribnikov",
      "pesnjakrasnoishapochki",
      "pesnya-krasnoy-shapochki---a.-rybnikov",
      "pesnya-krasnoy-shapochki---aleksey-rybnikov",
      "poslednyaya-poema-the-last-poem---aleksey-rybnikov", // many strategies
      "pisnya-kota-bazilio-ta-lisici-alisi---o.-ribnikov",
      "meeting-a.-rybnikov---zustrich-o.-ribnikov",
      "misyachna-pisnya---o.-ribnikov",
      "main---alexey-rybnikov-golovna-tema---oleksiy-ribnikov",
      "belyy-shipovnik---o.-ribnikov",
      "tema-mriy---oleksiy-ribnikov-dream-theme-alexey-rybnikov",
      "v-parke---aleksey-rybnikov-v-parke---aleksey-rybnikov-iz-kinofilma-vam-i-ne-snilos",
      "recognition-alexey-rybnikov-a.-rybnikov-priznanie",
      "groza---aleksey-rybnikov-iz-k-f-cherez-ternii-k-zvezdam",
      "a.-rybnikov----the-lamplighter-s-song-ost-the-adventures-of-buratino-1976",
      "ostrov-sokrovishch-aleksey-lvovich-rybnikov",
      "mlechnyy-put-milky-way",
    ],
    composerBirthYear: 1945,
    genre: "Film Score, Classical",
    style: "Film, Popular Music",
    country: "Russia",
  },
  {
    slug: "aleksandr_zatsepin",
    midis: [
      "island-of-misfortune-ostrov-nevezeniya---o.-zacepin",
      "pesenka-o-medvedyah---a.-zacepin",
      "s-lyubovyu-vstretitsya---a.-zacepin",
      "hudozhniki---a.-zacepin",
      "volki-gonyat-olenya---a.-zacepin",
      "pesnya_pro_zaycev",
      "proshchay---a.-zacepin",
      "tango-do-k-f-12-stulev---o.-zacepin",
      "kak-zhe-mne-teper-tebya-lyubit---a.-zacepin", // triton sub
      "lunnaya-serenada---a.-zacepin",
      "volshebnik-nedouchka---aleksandr-zacepin",
      "talk_with_happyness",
    ],
    composerBirthYear: 1926,
    genre: "Film Score, Popular",
    style: "Film, Popular Music",
    country: "Russia",
  },
  {
    slug: "tihon_hrennikov",
    midis: [
      "vals---t.-hrennikov",
      "vals-davnim-davno---t.-hrennikov",
      "prelyudiya---t.-hrennikov",
      "moskovskie-okna-bossa-nova",
      "moskovskie-okna-ansambl",
      "chto-tak-serdce-rastrevozheno",
      "marsh-artilleristov---t.-n.-hrennikov",
      "proshchanie---tihon-hrennikov-proshchanie",
      "koliskova-svitlani---t.-hrennikov",
      "chastushki---t.-hrennikov",
    ],
    composerBirthYear: 1913,
    genre: "Classical",
    style: "Russian, Nationalist",
    country: "Russia",
  },
  {
    slug: "sergey_banevich",
    midis: [
      "fantaziya---s.-banevich",
      "soldatik-i-balerina",
      "at-the-station-na-vokzale",
      "road", // seventh chords in minor, change of meter
      "pesenka-pro-vovu-rasteryashku", // Iadd6 = ii65, V+/IV
    ],
    composerBirthYear: 1952,
    genre: "Classical",
    style: "Contemporary",
    country: "Russia",
  },
  {
    slug: "bslick",
    composerBirthYear: 1990,
    country: "USA",
    midis: [
      "let-go-piggy-book-2-soundtrack---bslick",
      "the-untold-story-ft.-melissa-medina---bslick",
      "archie-theme-scary-shanty---bslick",
    ],
    // Unknown composer and country, genre/style unclear.
  },
  {
    slug: "alan_hovhaness",
    midis: [
      "hovhaness-symphony-no-8-arjuna",
      "mountain-lullaby---jealous-of-the-birds-piano-solo",
      "prayer-of-st-gregory---alan-hovhaness",
      "symphony-no.-2-mysterious-mountain---alan-hovhaness-mysterious_mountain_iii",
    ],
    composerBirthYear: 1911,
    genre: "Classical",
    style: "Symphonic, Mystical",
    country: "USA",
  },
  {
    slug: "duke_ellington",
    midis: [
      "solitude---duke-ellington",
      "solitude---duke-ellington-eddie-de-lange-and-irving-mills-piano-version",
      "solitude---duke-ellington-as-played-by-roland-hanna",
      "satin-doll-494333",
    ],
    composerBirthYear: 1899,
    genre: "Jazz, Swing",
    style: "Big Band, Jazz",
    country: "USA",
  },
  {
    slug: "rhythm_changes",
    midis: [
      "oleo---sonny-rollins",
      "cottontail_sax_soli",
      "cotton-tail---duke-ellington",
      "cotton-tail---duke-ellington-musescore3",
      "cotton-tail",
      "dexterity",
      "dexterity---charlie-parker",
      "fungii-mama---richard-blue-mitchell",
    ],
    genre: "Jazz",
    style: "Bebop, Swing",
    country: "USA",
  },
  {
    slug: "georgy_firtich",
    composerBirthYear: 1938,
    country: "Russia",
    midis: [
      "ne-hodit-diti-v-afriku-gulyati---georgiy-firtich",
      "captain-wrongel-s-song----g.-firtich----easy-violin",
    ],
  },
  {
    slug: "charlie_parker",
    composerBirthYear: 1920,
    country: "USA",
    midis: [
      "anthropology",
      "ornithology",
      "moose_the_mooche",
      "confirmation",
      "billies_bounce",
      "straight_no_chaser",
      "au_privave",
      "donna-lee---charlie-parker---lead-sheet-bass-clef-up-8va-from-real-book-ver",
    ],
  },
  {
    slug: "overcooked",
    composerName: "Oli Wood",
    midis: [
      "overcooked---menu-theme",
      "overcooked-ost---main-menu",
      "overcooked_main_theme_orchestral",
      "overcooked-2-medley",
      "overcooked-medley",
      "moreish-mines---overcooked-2",
      "overcooked-2---map-theme-piano-solo",
      "overcooked-2-carnival-of-chaos---fairground-night",
      "overcooked-2---ravenous-rapids---ghost-town-games---oli-wood-overcooked-2---ravenous-rapids---for-jazz-band",
      "overcooked-restaurant-theme-aka-penne-for-your-thoughts",
    ],
    composerBirthYear: 1980,
    genre: "Video Game Music",
    style: "Video Game Music",
    country: "USA",
  },
  {
    slug: "l_m_gottschalk",
    midis: [
      "grande-tarantelle---gottschalk-1872",
      "the-dying-swan-1870",
      "souvenirs-d-andalousie-1855",
      "morte-l.-m.-gottschalk-in-memoriam", // corrupted grid somehow
      "bamboula-1849",
      "the-banjo-1855",
      "tremolo---gottschalk-1868",
      "le-bananier-chanson-negre-de-l.m-gottschalk-1846",
      "souvenir-de-porto-rico-200-i.e.-206-follower-special",
      "god-save-the-queen---gottschalk-c.1860",
    ],
    composerBirthYear: 1829,
    genre: "Romantic",
    style: "Virtuoso Piano, Early American",
    country: "USA",
  },
  {
    slug: "jean_henri_ravina",
    midis: [
      "etude---ravina-no.-22-op.-50---h-moll",
      "petit-bolero-op.-62---jean-henri-ravina",
      "nocturne-op.112---jean-henri-ravina",
    ],
    composerBirthYear: 1813,
    genre: "Romantic",
    style: "French Romanticism",
    country: "France",
  },
  {
    slug: "jean-luc_ponty",
    midis: ["faith-in-you"],
    composerBirthYear: 1942,
    genre: "Jazz Fusion",
    style: "Jazz, Fusion",
    country: "France",
  },
  {
    slug: "placebo",
    midis: ["every-you-every-me---placebo", "the-bitter-end---placebo"],
    composerBirthYear: 1974,
    genre: "Alternative Rock",
    style: "Alternative Rock, Britpop",
    country: "UK",
  },
  {
    slug: "john_cacavas",
    midis: [
      "jazzy-sax---john-cacavas",
      "corsage-for-winds---john-cacavas-string-quartet",
    ],
    composerBirthYear: 1930,
    genre: "Jazz",
    style: "Jazz, Classical Crossover",
    country: "USA",
  },
  {
    slug: "joe_zawinul",
    midis: [
      "birdland-piano",
      "mercy-mercy-mercy---joe-zawinul",
      "mercy-mercy-mercy---joe-zawinul-2",
      "boogie-woogie-waltz-zawinul-leadsheet",
      "walk-tall---joe-zawinul",
      "125th-street-congress-zawinul-leadsheet",
      "cucumber-slumber-leadsheet-johnson-zawlinul",
    ],
    composerBirthYear: 1932,
    genre: "Jazz Fusion",
    style: "Fusion, Funk, Jazz",
    country: "Austria",
  },
  {
    slug: "lucas_pope",
    midis: ["papers-please", "papers-please---death-theme"],
    composerBirthYear: 1977,
    genre: "Video Game Music",
    country: "USA",
  },
  {
    slug: "asuka_ota_and_ryo_nagamatsu",
    midis: ["coconut-mall---mario-kart-wii"],
    composerBirthYear: 1980,
    genre: "Video Game Music",
    country: "Japan",
  },
  {
    slug: "asuka_hayazaki",
    midis: [
      "daisy-circuit---mario-kart-wii",
      "winning-results-race---mario-kart-wii",
    ],
    country: "Japan",
    genre: "Video Game Music",
    composerBirthYear: 1981,
  },
  {
    slug: "selected",
    midis: [
      "monk-maz-koshia---the-legend-of-zelda-breath-of-the-wild-",
      "vizisi",
      "marx-theme-from-kirby-super-star---jun-ishikawa",
    ],
  },
  {
    slug: "ron_wasserman",
    composerBirthYear: 1961,
    country: "USA",
    midis: [
      "mighty-morphin-power-rangers-sheet-music-easy-piano",
      "x-men-97-opening-theme",
    ],
  },
  {
    slug: "taku_iwasaki",
    composerBirthYear: 1968,
    country: "Japan",
    midis: [
      "il-mare-eterno-nella-mia-anima-piano-arrangement---caesar-death-theme",
    ],
  },
  {
    slug: "manaka_kataoka",
    midis: [
      "main-theme---the-legend-of-zelda-tears-of-the-kingdom---manaka-kataoka-yasuaki-iwata-and-hajime-wakai-totk-sheet-music",
      "kass-theme--full-the-legend-of-zelda-breath-of-the-wild",
      "mipha-s-theme---breath-of-the-wild-piano-solo",
      "attack-on-vah-naboris---manaka-kataoka",
      "monk-maz-koshia---the-legend-of-zelda-breath-of-the-wild-",
      "prince-sidon-the-legend-of-zelda-breath-of-the-wild",
    ],
    composerBirthYear: 1985,
    genre: "Video Game Music",
    country: "Japan",
  },
  {
    slug: "tj_hill",
    country: "USA",
    midis: [
      "owl-house-credits-theme",
      "marcy-s-theme---t.j.-hill-amphibia-ost",
      "the-owl-house-theme-song-piano",
    ],
    composerBirthYear: 1985,
  },
  {
    slug: "altin_gun",
    midis: [
      "goca-dunya---altin-gun-goca-dunya.xml",
      "rakiya-su-katamam---selami-sahin-altin-gun",
      "badi-sabah-olmadan---altin-gun-badi-sabah-olmadan.xml",
    ],
    composerBirthYear: 1970,
    genre: "Psychedelic Folk, Turkish Folk",
    style: "Folk, Psychedelic",
    country: "Netherlands, Turkey",
  },
  {
    slug: "cesar_franck",
    country: "Belgium, France",
    midis: [
      "prelude-from-prelude-fugue-et-variation---op.-18-no.-3---cesar-franck",
      "panis-angelicus",
      "dextera-domini---franck",
      "prelude-fugue-et-variation-op.18---cesar-franck-prelude-ndeg1",
    ],
    composerBirthYear: 1822,
    similarTo: ["chopin_misc", "saint_saens"],
  },
  {
    slug: "herbie_hancock",
    midis: [
      "cantaloupe-island",
      "cantaloupe-island-avec-les-solos-de-freddie-herbie",
    ],
    composerBirthYear: 1940,
    genre: "Jazz",
    style: "Jazz, Fusion",
    country: "USA",
  },
  {
    slug: "michel_camilo",
    midis: [
      "one-more-once---michel-camilo", // 12-bar blues
      "michel-camilo-from-within",
      "blue-bossa-salsa---michel-camilo",
      "caribe---michel-camilo",
    ],
    composerBirthYear: 1954,
    genre: "Jazz",
    style: "Latin Jazz",
    country: "Dominican Republic",
  },
  {
    slug: "hiromi_uehara",
    midis: [
      "the-tom-and-jerry-show---hiromi-uehara",
      "hiromi-uehara---haze",
      "hiromi-uehara---old-castle-by-the-river-in-the-middle-of-a-forest",
      "mr.-c.c.-cm-ver.---hiromi-uehara",
      "spark-by-hiromi-uehara-the-trio-project-piano-score",
    ],
    composerBirthYear: 1979,
    genre: "Jazz",
    style: "Jazz Fusion, Contemporary Jazz",
    country: "Japan",
  },
  {
    slug: "george_duke",
    midis: ["if-you-will---george-duke", "george-duke---it-s-on"],
    composerBirthYear: 1946,
    genre: "Jazz",
    style: "Fusion, R&B, Funk",
    country: "USA",
  },
  {
    slug: "gabriel_faure",
    country: "France",
    midis: ["pavane-op.50---faure", "sicilienne-opus-78-in-g-minor"],
    composerBirthYear: 1845,
    similarTo: ["saint_saens"],
  },
  {slug: "aleksey_nikolaev", composerBirthYear: 1931, country: "Russia", midis: ["aleksey_nikolaev_tarantella_26", ]},
  {slug: 'aleon_raven',
    composerBirthYear: 1990, // Estimated birth year for timeline placement; unverified.
    country: "Bulgaria", midis: ['aleon-raven-vertigo']},
    {slug: 'kenny_dorham', composerBirthYear: 1924, midis:["blue-bossa",
      "blue-bossa-kenny-dorham-bushgrafts", ]},
  {
    slug: "tonal_stretch",
    midis: [

      "heroes-of-might-magic-iii---fortress-town-theme",
      "jaws-theme",
      "narodniy-tanec---miroslav-skorik",
      "na-krilah-vitru---a.-minov",
      "uvertyura--a.-petrov",
      "pitch-black-horror---jun-ishikawa---kirby-and-the-forgotten-land",
      "marx-theme-from-kirby-super-star---jun-ishikawa",
      "gnomus",
      "piazzolla_histoire_du_tango_concert_aujourdhui",

      "skyscraper---wynn-anne-rossi",
      "team-fortress---rise-of-the-living-bread---mike-morasky",
      "eight-children-s-pieces-op.36---malcolm-arnold",
      "the-tom-and-jerry-show---hiromi-uehara",
      "irken-armada-invasion-zim-s-theme---mattias-hakulinen-and-pontus-askbrink",
      "do-you-remember-king-s-theme---in-stars-and-time",

      "aleksey_nikolaev_tarantella_26",

      "twilight-in-benares-1923",
      "alien-lair",
      "greenpath---christopher-larkin",
      "qiao-shang-nozhan-i-battle-on-the-bridge---final-fantasy-tactics-ps1---hitoshi-sakimoto",

      "lavender-town-pokemon-r-b-y",
      "amor-sacro---giovanni-allevi",
      "blastin-banter-battle-battle-of-jerry-mountain---shinkonet-blastin-banter-battle",
      "fantasiestuck---oskar-schuster",
      "papers-please---death-theme",
      "pastorale---marcelle-taillefesse-germaine-tailleferre-1919",

      "criss_cross",
      "in-double-time",
      "super-paper-mario---naoko-mitome-and-chika-sekigawa-staff-roll-",
      "fantasia---lucrecia-roces-kasilag",
      "manhattan-skyline---david-shire-manhattan-skyline---piano-interpretation",
      "heroes-of-might-and-magic-3---necropolis-town-theme",

      "opening-sijag-parasite-gisaengcung-ost",
      "perplexing-pool---pikmin-2",



      "jurassic-park---journey-to-the-island",
    ],
  },
  { slug: "ilmari_hakkola", composerBirthYear: 1979, // Estimated birth year for timeline placement; unverified.
    country: "Finland", midis: ["bad-piggies-theme"] },
  {
    slug: "gibran_alcocer",
    midis: [
      "idea-15---gibran-alcocer",
      "idea-15---gibran-alcocer-transkun",
      "idea-n.10---gibran-alcocer",
      "idea-22---gibran-alcocer",
      "idea-25-piano-solo-version---gibran-alcocer-andrea-vanzo",
      "idea-8---gibran-alcocer",
      "idea-12---gibran-alcocer",

      "idea-7---gibran-alcocer",
      "idea-20---gibran-alcocer",
      "idea-1---gibran-alcocer",

      "idea-9---gibran-alcocer",
      "idea-5---gibran-alcocer",
      "idea-19---gibran-alcocer",
      "idea-2---gibran-alcocer",

      "idea-22---gibran-alcocer-abridged",
      "idea_15_basic_pitch",



    ],
    composerBirthYear: 2003,
    genre: "21st Century Piano",
    country: "Mexico",
  },
  {
    slug: "andrea_vanzo",
    midis: [
      "intimacy---andrea-vanzo",
      "soulmate---andrea-vanzo",
      "spring---andrea-vanzo",
      "valzer-d-inverno---andrea-vanzo",
      "one-little-waltz-tonight---andrea-vanzo",
      "sunlight---andrea-vanzo",
      "snowflakes---andrea-vanzo",
      "valzer-d-autunno---andrea-vanzo",
      "fire-burns-inside-me---andrea-vanzo",
      "il-tuo-profumo---andrea-vanzo",
    ],
    similarTo: ["gibran_alcocer"],
    genre: "Felt Piano",
    composerBirthYear: 1989,
    country: "Italy",
  },
  {
    slug: "oskar_schuster",
    composerBirthYear: 1987,
    country: "Germany",
    midis: [
      "les-sablons---oskar-schuster",
      "fantasiestuck---oskar-schuster",
      "fjarlaegur-distant---oskar-schuster",
      "eftir-sneeuwland---oskar-schuster",
      "matilda---oskar-schuster",
    ],
    similarTo: ["andrea_vanzo"],
  },
  {
    slug: "aaron_copland",
    midis: [
      "copland_s_third_symphony_first_movement",
      "copland_symphony_3_mov_1_rewired",
      "appalachian-spring---aaron-copland-appalachian-spring",
      "hoe-down---aaron-copland",
      "at-the-river-g",
      "aaron-copland---story-of-our-town",
      "the-cat-and-the-mouse",
      "appalachian-spring---aaron-copland",
      "copland-s-third-symphony---first-movement",
    ],
    composerBirthYear: 1900,
    genre: "Classical",
    style: "American Classical",
    country: "USA",
  },
  {
    slug: "revaz_laghidze",
    midis: ["simg-era-t-bilisze---revaz-lag-iz-e"],
    composerBirthYear: 1930,
    genre: "Classical",
    style: "Georgian Classical",
    country: "Georgia",
  },
  {
    slug: "ralph_vaughan_williams",
    country: "UK",
    midis: ["lark-ascending"],
    composerBirthYear: 1872,
  },
  {
    slug: "john_williams",
    midis: [
      "john-william---jurassic-park-theme",
      "jurassic-park-theme---john-williams-jurrasic-park-theme---john-williams",
      "somewhere-in-my-memory-by-john-williams",
      "theme-from-schindler-s-list---piano-solo",
      "jurassic-park---journey-to-the-island", // what's going on?
      "e.t.-end-credits-piano-solo",
      "e.t.-theme---ywcm",
      "jazz-autographs---john-williams-jazz-autographs-from-the-terminal---john-williams",
      "holiday-flight-from-home-alone-2---john-williams-joni-leiman-solo-piano-transcription",
      "jaws-theme",
      "the-tale-of-viktor-navorski-john-williams",
      "catch-me-if-you-can-sax-solo",
      "nbc-sunday-night-football-theme",
      "the-fabelmans---john-williams",
      "helena-s-theme---john-williams-from-indiana-jones-and-the-dial-of-destiny",
      "with-malice-toward-none---trumpet-solo-john-williams", // very coplandinan quartal language

      "a-new-hope---approaching-the-death-star",
      "a-new-hope---the-moisture-farm",
      "a-new-hope---princess-leia-s-theme",
      "a-new-hope---chasm-crossfire",
      "a-new-hope---cantina-band-1",
      "a-new-hope---end-title",
      "a-new-hope---the-dune-sea-of-tatooine---jawa-sandcrawler",

      "the-empire-strikes-back---may-the-force-be-with-you",
      "Schindlers_List",
      "star-wars-v_-empire-strikes-back---the-imperial-march",
      "the-fablemans---john-williams",
    ],
    composerBirthYear: 1932,
    genre: "Film Score",
    style: "Film Music, Classical",
    country: "USA",
  },
  {
    slug: "john_philip_sousa",
    midis: [
      "the-liberty-bell-march---john-philip-sousa---1893",
      "semper-fidelis-piano-john-philip-sousa",
      "the-stars-and-stripes-forever--john-f-sousa---arr.-v-horowitz",
    ],
    composerBirthYear: 1854,
    genre: "March",
    style: "Military March, American Patriotic",
    country: "USA",
  },
  {
    slug: "cameron_lee_simpson",
    midis: [
      "mr.rogers-theme-wont-you-be-my-neighbor-arr.-cameron-lee-simpson",
      "picking-the-chicken---cameron-lee-simpson---pjotr-kolster",
    ],
    composerBirthYear: 1930,
    genre: "Pop, Children’s Music",
    style: "Children’s Music, Jazz",
    country: "USA",
  },
  {
    slug: "art_tatum",
    composerName: "Art Tatum",
    midis: [TATUM_BODY_AND_SOUL_SLUG],
    genre: "Jazz",
  },
  {
    slug: "chick_corea",
    midis: [
      "spain---chick-corea",
      "crystal-silence---chick-corea",

      "children-s-song-no.-7---chick-corea",
      "children-s-song-no.-6",
      "children-s-song-2",
      "children-s-song-no.-5",

      "tones-for-joan-s-bones",
      "fingerprints---chick-corea",
      "chick-corea-s-scriabin",

      "pijama_chick-corea_plays_desafinado---live-in-berlin-2018",
    ],
    composerBirthYear: 1941,
    genre: "Jazz",
    style: "Jazz Fusion, Latin Jazz",
    country: "USA",
  },
  {
    slug: "dennis_alexander",
    midis: [
      "reflections-by-dennis-alexander",
      "titanium_toccata-50",
      "appaloosa-spirit---dennis-alexander",
      "going-places---dennis-alexander",
      "toccate---dennis-alexander-.",
      "valse-romantique-sriram",
      "grumpy-old-witch---dennis-alexander",
      "nocturne-in-e-flat-major---dennis-alexander",
    ],
    composerBirthYear: 1957, // Dennis Alexander was born in 1957
    genre: "Classical", // Mainly classical, with some contemporary influences
    style: "Romantic, Contemporary", // Known for both romantic and contemporary piano works
    country: "USA", // American composer
  },
  {
    slug: "fabrizio_paterlini",
    midis: [
      // natural minor
      "distractions---fabrizio-paterlini",
      "fire---fabrizio-paterlini",
      "waltz---fabrizio-paterlini",
      "empty-room---fabrizio-paterlini",
      "rue-des-trois-freres---fabrizio-paterlini",
      "fabrizio-paterlini---midsummer-tiny-song",
      "fabrizio-paterlini---snow",
      "week-11---fabrizio-paterlini",
      "week-8---fabrizio-paterlini-new-week8",
      "there-s-a-light-we-might-see---fabrizio-paterlini",
      "found-letters---fabrizio-paterlin",
      "soffia-la-notte---fabrizio-paterlini",
      "white-forest-in-kazan---fabrizio-paterlini",
      "leave---fabrizio-paterlini",

      // "fabricio-paterlini--there-is-a-light-we-might-see---dernierpianista",

      "fabrizio-paterlini---racconto-di-luna",
      "dawn---fabrizio-paterlini",
      "pensieri-confusi---fabrizio-paterlini", // chord scale: v
      "the-hall-is-dancing---fabrizio-paterlini", // dorian

      // minor V
      "lost-song---fabrizio-paterlini",
      "my-piano-the-clouds---paterlini",
      "fabrizio-paterlini---my-misty-mornings",
      // "all-my-joy-all-my-pain---fabrizio-paterlini",
      "all-my-joy-all-my-pain---fabrizio-paterlini-5f8e06",
      "week-10---fabrizio-paterlini",

      "primi-passi---fabrizio-paterlin",
      "if-only-i-could-tell---fabrizio-paterlini",
      "silent-eyes---fabrizio-paterlini", // V/V

      // major
      "la-polvere-e-l-incanto---fabrizio-paterlini",
      "sottovoce---fabrizio-paterlini",
      "five-thirty-am---fabrizio-paterlini",
      "il-gigante-e-la-balena---fabrizio-paterlini",
      "medley---fabrizio-paterlini",
      "waltz---fabrizio-paterlini-26af02",
      "wind-song---fabrizio-paterlini",
    ],
    composerBirthYear: 1973,
    country: "Italy",
  },
  {
    slug: "johan_soderqvist_and_patrik_andren",
    composerBirthYear: 1966, // Timeline reference: Johan Soderqvist's birth year.
    country: "Sweden",
    midis: [
      "devastation---johan-soderqvist-and-patrik-andren-devastation---johan-soderqvist-patrik-andren",
      "homing-pigeon-violin-piano---in-d-major-b-minor",
      "then-we-are-together---johan-soderqvist",
      "battlefield-v-norway---johan-soderqvist",
      "battlefield-1-lacrimosa---johan-soderqvist",
      "under-no-flag-battlefield-v---johan-soderqvist-patrik-andren",
      "flight-of-the-pigeon---johan-soderqvist-flight-of-the-pigeon-by-johan-soderqvist-from-battlefield-1",
    ],
  },
  {
    slug: "wayne_shorter",
    composerBirthYear: 1933,
    country: "USA",
    midis: ["footprints.mscz", "footprints_r", "footprints", "nefertiti",
      "nefertiti-48e122",
      "juju---wayne-shorter---budo-saurus",
    ],
  },
  {
    slug: "manfred_schmitz",
    midis: [
      "manfred-schmitz---kleine-pop-romanze-short-pop-romance",
      "barkarole---manfred-schmitz",
      "zimniy-vecher-winter-evening---manfred-shmitc-manfred-schmitz",
      "am-abend---manfred-schmitz",
      "elegie---manfred-schmitz",
      "mickey-mouse---manfred-schmitz", // rag
      "andrea---manfred-schmitz",
      "for-linda-king---manfred-schmitz",
      "manfredschmitzunpeutriste",
      "old-movie-man---manfred-schmitz",
      "bagatelle---manfred-schmitz",
      "romance-melancolique---manfred-schmitz-easy",
      "praerie-song---manfred-schmitz",
      "episode---manfred-schmitz",
      "spieluhr-serenade---manfred-schmitz",
      "poetische-skizze---manfred-schmitz",
      "prelude---manfred-schmitz",
      "in-double-time",
    ],
    composerBirthYear: 1950, // Born in 1950, known for contemporary classical compositions
    genre: "Teacher Music, Classical, Pop", // Combines classical and pop elements
    country: "Germany", // German composer
  },
  {
    slug: "ignacy_feliks_dobrzynski",
    midis: [
      "feliks-dobrzynski---farewell-nocturne",
      "nocturne-op.21-no1---ignacy-feliks-dobrzynski",
      "nocturne-in-f-minor-op.24-no.1---ignacy-feliks-dobrzynski",
      "adagio---ignacy-feliks-dobrzynski",
      "fantaisie-op.14---ignacy-feliks-dobrzynski",
    ],
    composerBirthYear: 1807, // Born in 1807
    genre: "Classical", // Classical composer
    style: "Romantic", // Romantic period composer
    country: "Poland", // Polish composer
  },
  { slug: "jacob_do_bandolim", composerBirthYear: 1918, country: "Brazil", midis: ["vibracoes---jacob-do-bandolim"] },
  {
    slug: "ignacy_jan_paderewski",
    midis: [
      "elegy-op.4---ignacy-jan-paderewski",
      "miscellanea-op.16---ignacy-jan-paderewski-no.4-nocturne",
      "piano-concerto-op.17---ignacy-jan-paderewski",
      "ignacy-jan-paderewski-sarabande-op.-14-no-2",
    ],
    composerBirthYear: 1860, // Born in 1860
    genre: "Classical", // Classical, especially known for his piano compositions
    style: "Late-Romantic", // Late Romantic era style
    country: "Poland", // Polish composer and statesman
  },
  {slug: 'anatoly_lyadov', composerBirthYear: 1855, country: "Russia", midis: [
"anatoly_lyadov_valse_op_9_1",
  ]},
  {
    slug: "nikolay_zubov",
    midis: [
      "ne-uhodi-pobud-so-mnoyu-don-t-go-stay-with-me-romance",
      "o-ni-nemaie-mriyi---m.-zubov",
      "poglyad-tvoyih-chornih-ochey---m.-zubov",
    ],
    composerBirthYear: 1915, // Born in 1915
    genre: "Romantic", // Romantic and early 20th-century style
    style: "Romantic", // Predominantly Romantic style
    country: "Ukraine", // Ukrainian composer
  },
  {
    slug: "mykola_mozgovyy",
    midis: [
      "minaie-den-minaie-nich---mikola-mozgoviy",
      "moya-zemlya---mikola-mozgoviy",
      "zacharuy-nas-lyubov---mikola-mozgoviy",
      "nazvi---m.-mozgoviy",
    ],
    composerBirthYear: 1943, // Born in 1943
    genre: "Folk, Classical", // Combines folk music with classical traditions
    style: "Romantic, Folk", // Romantic influences with Ukrainian folk music
    country: "Ukraine", // Ukrainian composer
  },
  { slug: "hart_a_wand", composerBirthYear: 1887, country: "USA", midis: ["dallas-blues-1912"] },
  {
    slug: "myroslav_skoryk",
    midis: [
      "melodiya-lya-minor-dlya-skripki-i-fortepiano---m.-skorik",
      "namalyuy-meni-nich---m.-skorik",
      "listok-do-albomu---miroslav-skorik",
      "narodniy-tanec---miroslav-skorik",
      "zhartivliva-p-iesa---miroslav-skorik",
      "sini-ochi---miroslav-skorik",
      "nav-yazliviy-motiv---miroslav-skorik",
      "v-narodnomu-stili---miroslav-skorik",
      "tanec-iz-guculskogo-triptiha",
    ],
    composerBirthYear: 1938, // Born in 1938
    genre: "Classical, Folk", // Classical and folk influences
    style: "Contemporary, Folk", // Contemporary with traditional folk elements
    country: "Ukraine", // Ukrainian composer
  },
  {
    slug: "moritz_moszkowski",
    midis: [
      "moszkowski---la-jongleuse-op.52-no.4",
      "tarentelle-10-pieces-mignonnes-op.-77-no.-6-m.-moszkowski",
      "spanish-dance---moritz-moszkowski",
      "moszkowski---etincelles-op.36-no.6",
    ],
    composerBirthYear: 1854, // Born in 1854
    genre: "Classical", // Classical and Romantic composer
    style: "Romantic", // Romantic era style
    country: "Poland", // Polish composer
  },
  {
    slug: "platon_mayboroda",
    midis: [
      "bili-kashtani---platon-mayboroda",
      "kiyivskiy-vals---p.-mayboroda",
      "ridna-mati-moya-pisnya-pro-rushnik---p.-mayboroda",
    ],
    composerBirthYear: 1918, // Born in 1918
    genre: "Folk, Classical", // Combines Ukrainian folk and classical traditions
    style: "Romantic, Folk", // Romantic and folk elements
    country: "Ukraine", // Ukrainian composer
  },

  { slug: "max_richter", composerBirthYear: 1966, country: "Germany, UK", midis: [] },
  {
    slug: "yaroslav_kis",
    midis: ["liricheskiy-vals---yaroslav-kis"],
    composerBirthYear: 1980, // Born in 1980
    genre: "Classical", // Classical composer
    style: "Romantic", // Romantic piano music
    country: "Ukraine", // Ukrainian composer
  },
  {
    slug: "yuriy_zubay",
    midis: [
      "babusya-yagusya---yu.-zubay",
      "osinnya-pisnya---yuriy-zubay",
      "koncertino---yu.-zubay",
    ],
    composerBirthYear: 1952, // Born in 1952
    genre: "Classical, Folk", // Classical with folk influences
    style: "Folk, Contemporary", // Folk-inspired classical compositions
    country: "Ukraine", // Ukrainian composer
  },
  {
    slug: "loginvovchyk_single",
    midis: [
      "na-krilah-vitru---a.-minov",
      "dobriy-vechir-dole---o.-pushkarenko",
    ],
    genre: "Folk, Classical", // Folk and classical music
    style: "Folk", // Traditional folk music
    country: "Ukraine", // Ukrainian composers
  },
  {
    slug: "valery_zubkov",
    midis: [
      "vozvrashchenie---v.-zubkov-return---v.-zubkov",
      "gypsy-v.-zubkov-cygan-v.-zubkov",
      "muzyka-k-kinofilmu-cygan---vladimir-zubkov-melodiya-iz-kinofilma-cygan", // same?
    ],
    composerBirthYear: 1949, // Born in 1949
    genre: "Classical, Folk", // Classical with folk influences
    style: "Folk", // Ukrainian folk and classical music
    country: "Ukraine", // Ukrainian composer
  },
  {
    slug: "john_field",
    midis: [
      "nocturne-no.5---h.37---john-field---edited-by-liszt",
      "nocturne-no.1---field",
      "john-field-nocturne-no.-12",
    ],
    composerBirthYear: 1782, // Born in 1782
    genre: "Classical", // Classical composer
    style: "Romantic", // Early Romantic composer
    country: "Ireland", // Irish composer
  },
  {
    slug: "fuzzy",
    composerBirthYear: 1939,
    midis: [
      "julenat",
      "en-gammel-knark---gamle-er-unge-der-er-blevet-aeldre",
      "en-by-i-provinsen-mus3",
    ],
    genre: "Pop, Folk", // Pop and folk influences
    style: "Pop, Folk", // Pop and traditional folk
    country: "Denmark", // Danish artists
  },
  {
    slug: "king_gnu",
    composerBirthYear: 1992, // Timeline reference: Daiki Tsuneta's birth year.
    country: "Japan",
    midis: [
      "specialz---king-gnu---jujutsu-kaisen-season-2-op2-full-version",
      "banana-fish-ed-1-prayer-x",
      "king-gnu-ni-meng-sakayume-zhou-shu-hui-zhan-0-ju-chang-ban-ed-piano-cover-sheet",
    ],
  },
  {
    slug: "yoshimasa_terui",
    composerBirthYear: 1987,
    country: "Japan",
    midis: [
      "if-i-am-with-you---yoshimasa-terui-jujutsu-kaisen-s2-ost-digital-sheet-music",
      "vague-reasons---yoshimasa-terui---jujutsu-kaisen-s2-ost-nanami-theme",
      "malevolent-shrine---yoshimasa-terui---jujutsu-kaisen-s2-ost-full-version",
      "piano-sheet-jujutsu-kaisen-ost---xu-nara-if-i-am-with-you---yoshimasa-terui",
    ],
  },
  {
    slug: "ebbe_raun",
    composerBirthYear: 1950, // Estimated birth year for timeline placement; unverified.
    midis: [
      "melodien-som-evert-taube-aldrig-skrev",
      "noget-om-mit-hjerterum",
      "ingen-er-evig-ung",
    ],
    genre: "Folk", // Primarily folk music
    style: "Folk", // Folk music
    country: "Denmark", // Danish composer
  },
  {
    slug: "ringmasters",
    midis: [
      "kung-liljekonvalje",
      "you-ll-never-walk-alone",
      "between-the-devil-and-the-deep-blue-sea",
    ],
    composerBirthYear: 1975,
    genre: "Barbershop", // Barbershop style
    style: "Barbershop", // Traditional barbershop quartet
    country: "Sweden", // Swedish barbershop quartet
  },
  {
    slug: "white_star_line_1912",
    midis: [
      "the-quaker-girl-valse---lionel-monckton-carl-kiefert-1910", // iiø-V->V7/V
      "barber-of-seville-overture",
      "overture-to-poet-and-peasant---franz-von-suppe-piano-reduction-solo",
    ],
    composerBirthYear: 1870,
    genre: "Classical", // Classical music
    style: "Romantic", // Late Romantic period
    country: "UK", // British composers
  },
  {
    slug: "louis_vierne",
    composerBirthYear: 1870,
    country: "France",
    midis: ["vierne-organ-symphony-no.-1-part-vi---final"],
  },
  {
    slug: "bobby_prince",
    composerBirthYear: 1947,
    country: "USA",
    midis: ["04---episode-1---the-city-streets-robert-prince"],
  },
  {slug: 'reinhold_gliere', composerBirthYear: 1875, country: "Russia", midis:["reinhold_gliere---12-pieces-enfantines-op.31no7-romance","walzer-op-31-no-6---reinhold-gliere",  ]},
  {
    slug: "roberto_cacciapaglia",
    country: "Italy",
    midis: [
      "roberto-cacciapaglia---tema-celeste",
      "roberto-cacciapaglia---seconda-navigazione",
      "roberto-cacciapaglia---atlantico",
      "oceano---roberto-cacciapaglia-piano-and-violin",
      "wild-side---roberto-cacciapaglia",
      "roberto-cacciapaglia---floating",
      "roberto-cacciapaglia---nuvole-di-luce",
      "luminous-night",
    ],
    composerBirthYear: 1959,
  },
  { slug: "nat_d_ayer", composerBirthYear: 1887, country: "USA", midis: ["oh-you-beautiful-doll---nat-d.-ayer"] },
  {
    slug: "tchaikovsky",
    midis: [
      "trepak-russian-dance---tchaikovsky---piano-transcription",
      "dance-of-the-reed-flutes-the-nutcracker-suite---tchaikovsky",
      "chinese-dance---the-nutcracker-suite---peter-tchaikovsky",
      "tchaikovsky-waltz-of-the-flowers-from-the-nutcracker-piano-4-hands",
      "dance-of-the-sugar-plum-fairy",
      "swan-lake-theme---tchaikovsky",

      "the-seasons-op.-37b---1.-january-at-the-fireside-t.-yaskawa",

      "march-of-the-toy-soldiers---pyotr-ilyich-tchaikovsky",

      "tchaikovsky---album-for-the-young-1.-morning-prayer",
      "tchaikovsky---album-for-the-young-2.-winter-morning",
      "tchaikovsky---album-for-the-young-3.-the-little-horseman",
      "dg__barcarolle-in-g-minor-june-op.-37-no.-6---pyotr-ilyich-tchaikovsky",
      "The_Swan_Lake_Suite_1._Scene_Piano_solo_arrangement",
    ],
    composerBirthYear: 1840, // Born in 1840
    genre: "Classical", // Classical composer
    style: "Romantic", // Romantic era composer
    country: "Russia", // Russian composer
  },
  { slug: "chad_lawson", composerBirthYear: 1969, country: "USA", midis: ["stay---chad-lawson"] },
  {
    slug: "rob_costlow",
    country: "USA",
    midis: [
      // Sophomore Jinx, 2005
      "rob-costlow---bliss",
      "rob-costlow---i-do",
      "rob-costlow---forever",
      "rob-costlow---goodbyes",
      "rob-costlow---oceans",
    ],
    composerBirthYear: 1973,
  },
  {
    slug: "wagner",
    midis: [
      "wagner-siegfried-s-funeral-march-from-gotterdammerung-piano-solo",
      "wagner-elsa-s-procession-to-the-cathedral-from-the-opera-lohengrin-piano-solo",
      "wagner_tannhauser_overture_piano_solo",
    ],
    composerBirthYear: 1813, // Born in 1813
    genre: "Classical", // Classical composer
    style: "Romantic", // Romantic opera composer
    country: "Germany", // German composer
  },
  {
    slug: "timothy_brown",
    midis: [
      "dance-of-the-wind---timothy-brown",
      "toccatina---timothy-brown",
      "summer-song",
      "scherzino---timothy-brown", // i like this one. simple and effective
    ],
    composerBirthYear: 1961, // Born in 1961
    genre: "Contemporary Classical", // Contemporary classical music
    style: "Minimalism", // Minimalism style
    country: "USA", // American composer
  },
  {
    slug: "lionel_yu",
    midis: [
      "fight-for-freedom---lionel-yu",
      "i-will-love-you-always---lionel-yu",
      "the-cursed-path",
    ],
    composerBirthYear: 1989,
    genre: "Contemporary", // Contemporary classical and cinematic
    style: "Cinematic", // Cinematic and contemporary classical
    country: "China, USA", // American composer
  },
  {
    slug: "melody_bober",
    midis: [
      "stealth-mode---melody-bober",
      "blues-006---blyuz-006",
      "midnight-ride---melody-bober-midnight-ride",
      "melody-bober----yellowhammer-stomp",
      "antique-music-box---melody-bober",
      "dance-of-the-autumn-leaves---melody-bober",
    ],
    composerBirthYear: 1952, // Born in 1952
    genre: "Classical, Educational", // Classical with an educational focus
    style: "Contemporary, Educational", // Contemporary educational music
    country: "USA", // American composer
  },
  {
    slug: "wynn-anne_rossi",
    midis: [
      "skyscraper---wynn-anne-rossi",
      "cafe-cha-cha---wynn-anne-rossi",
      "alma-del-tango---wynn-anne-rossi",
    ],
    composerBirthYear: 1964, // Born in 1964
    genre: "Classical, Jazz", // Classical with jazz influences
    style: "Contemporary, Jazz", // Contemporary classical with jazz influences
    country: "USA", // American composer
  },
  {
    slug: "jennifer_linn",
    midis: ["the-dreamcatcher", "snowcrystals---jennifer-linn"],
    composerBirthYear: 1978, // Born in 1978
    genre: "Classical", // Classical music
    style: "Contemporary", // Contemporary classical music
    country: "USA", // American composer
  },
  {
    slug: "john_adams",
    midis: [
      "piano-arr.-short-ride-in-a-fast-machine---john-adams",
      "phrygian-gates-china-gates---john-adams",
    ],
    composerBirthYear: 1947, // Born in 1947
    genre: "Minimalism", // Minimalism composer
    style: "Minimalism", // Famous for Minimalism music
    country: "USA", // American composer
  },
  {
    slug: "ignacio_cervantes",
    midis: [
      "no-me-toques-danza-cubana-de-ignacio-cervantes",
      "soledad-.-habanera-par-ignazio-cervantes",
      "los-tres-golpes-danza-ignacio-cervantes",
      "soledad-.-habanera-par-ignazio-cervantes-05aad7",
    ],
    composerBirthYear: 1847, // Born in 1847
    genre: "Classical", // Classical and Cuban music
    style: "Romantic", // Romantic period composer
    country: "Cuba", // Cuban composer
  },
  { slug: "borrtex", country: "Czech Republic", midis: ["flowing---borrtex"], composerBirthYear: 1999 },
  {
    slug: "kristofer_maddigan",
    country: "Canada",
    midis: [
      "inkwell-hell-piano-from-cuphead---kristofer-maddigan",
      "cuphead---kristofer-maddigan---die-house",
      "inkwell-isle-four-piano---kristofer-maddigan",
      "inkwell-isle-three",
      "snow-cult-scuffle---kristofer-maddigan",
      "inkwell-isle-three---kristofer-maddigan",
    ],
    composerBirthYear: 1985,
  },
  {
    slug: "mozart",
    midis: [
      "fantasia_in_d_minor_k_397_385g_wolfgang_amadeus_mozart",
      "i_allegro_symphony_no_4_in_d_major_k_19_w_a_mozart",
      "mozart_rondo_in_d_major_k_485_professional_production_score",

      "mozart_string_quartet_no_18_in_a_major_k464",
      "mozart_string_quartet_no_19_in_c_major_k465_dissonance",

      "string_quartet_no_23_in_f_major_k_590_wolfgang_amadeus_mozart",

      "sonata_no_9_3rd_movement_k_311",
      "mozart_sonata_11_1st",
      "sonata_no_13_1st_movement_k_333",
      "piano_sonata_no_16_in_c_major_k_545_wolfgang_amadeus_mozart_piano_solo",

      "wa-mozart-marche-turque-turkish-march-fingered",

      "lacrimosa---requiem",

      "eine-kleine-nachtmusik",
      "serenade-no.-13-_eine-kleine-nachtmusik_-k525---ii.-romanze",
      "mozart-sonata-k331-theme-and-the-1st-variation",
      "sonata_no_12_2nd_movement_k_332",
      "sonata-no.-9-2nd-movement-k.-311",
      "mozart-piano-sonata-k-330-ii-andante-cantabile",
    ],
    composerBirthYear: 1756, // Born in 1756
    genre: "Classical", // Classical composer
    style: "Classical", // Classical period composer, known for his operas, symphonies, and chamber music
    country: "Austria", // Austrian composer
  },
  {
    slug: "chopin",
    midis: [
      "nocturnes-op.-9---no.-1-in-b-minor-d.-inoue",
      "Chopin_-_Nocturne_Op_9_No_2_E_Flat_Major",
      "chopin_nocturne_op9_no2_maestro_2011r3d3t5",
      "nocturne-in-c-minor-op.-posth.-d.-inoue",
      "nocturne-in-c-sharp-minor",
      "nocturnes-op.-9---no.-3-in-b-d.-inoue",
      "nocturnes-op.-15---no.-1-in-f-d.-inoue",
      "nocturnes-op.-15---no.-2-in-f-d.-inoue",
      "nocturne-opus-15-no.-2-in-f-major",
      "nocturne-opus-15-no.-3-in-g-minor",
      "nocturne-opus-27-no.-1-in-c-minor",
      "nocturne-opus-27-no.-2-in-d-major",
      "nocturne-opus-32-no.-1-in-b-major",
      "nocturne-opus-32-no.-2-in-a-major",
      "nocturne-opus-48-no.-1-in-c-minor",
      "nocturne-opus-55-no.-1-in-f-minor",
      "nocturne-opus-62-no.-1-in-b-major",

      "waltz-opus-18-in-e-major-grande-valse-brillante",
      "waltz-opus-64-no.-2-in-c-minor",
      "waltz-opus-69-no.-1-in-a-major",
      "waltz-opus-69-no.-2-in-b-minor",
      "waltz-opus-70-no.-1-in-g-major",
      "waltz-b.-133-in-e-major---chopin",
      "Waltz_in_A_MinorChopin",
      "waltz-no.-11-in-g-flat-major-op.70-no.1---frederic-chopin",
      "chopin---waltz-no.-1-in-d-flat-major-op.-64", // harmonic prototype for Scott Joplin

      "chopin_ballade_fminor_op52",
      "chopin_ballade_no_1_in_g_minor_op_23",
      "chopin_ballade_no_4_piano_solo",
      "chopin_military_polonaise",

      "fantaisie-impromptu-in-c-minor---chopin",

      "etude-opus-10-no.-1-in-c-major",
      "etude-opus-10-no.-2-in-a-minor",
      "etude-opus-10-no.-5-in-g-major",
      "etude-op.-10-no.-5-black-keys-pentatonic-arrangement",
      "etudes-op.-10---no.-12-in-c-minor-revolutionary-n.-carter",
      "etude-opus-10-no.-8-in-f-major",
      "etude-op.25-no.9-butterfly---f.-chopin",
      "etude-opus-25-no.-11-winter-wind-in-a-minor",

      "mazurka-op.68-no.4---chopin---posth.",
      "mazurkas-op.-63---no.-2-in-f-minor-r.-lubetsky",

      "chpn_op35_1_piano_sonata_no2_mov1",

      "prelude-opus-28-no.-1-in-c-major",
      "prelude-opus-28-no.-2-in-a-minor",

      "chopin-prelude-e-minor-op-28-no-4-w-chord-symbols",
      "24-preludes-op.-28---no.-4-in-e-minor-suffocation-g.-d.-robertson",

      "prelude-opus-28-no.-6-in-b-minor",
      "chopin_preludes_op_28_no_6_in_b_minor_e_falzone",
      "prelude-opus-28-no.-7-in-a-major---chopin",
      "prelude-opus-28-no.-8-in-f-minor",

      "chopin_raindrop_prelude",
      "chopin_sonata_2_1st",
      "chopin_sonata_2_op35_mov1",
      "nocturne-opus-37-no.-2-in-g-major",
      "nocturne-opus-62-no.-2-in-e-major",
      "chopin-sonata-no-2-op-35-i-grave-doppio-movimento-vocgab",
      "chopin-sonata-no-2-op-35-i-grave-doppio-movimento-d13xqi",
    ],
    composerBirthYear: 1810, // Born in 1810
    genre: "Classical", // Classical composer
    style: "Romantic", // Romantic period composer, known for his piano works
    country: "Poland", // Polish composer (spent much of his life in France)
  },
  {slug: "elemer_balazs", composerBirthYear: 1967, country: "Hungary", midis: ["elemer_balazs_chopin_reflection_6", "balazs_chopin_reflection_iv",  ]},
  { slug: "dawid_bowie", composerBirthYear: 1947, country: "UK", midis: ["space-oddity---david-bowie"] },
  {
    slug: "grieg",
    midis: [
      "grieg_arietta_yaskawa",
      "grieg_lyric_2_waltz_yaskawa",
      "in-the-hall-of-the-mountain-king-dovregubbens-hall",
      "piano-sonata-in-e-minor-op.-7-b.-hisamori",
    ],
    composerBirthYear: 1843, // Edvard Grieg
    genre: "Classical", // Late Romantic period
    style: "Romantic", // Known for his expressive piano pieces
    country: "Norway", // Grieg was Norwegian
  },
  { slug: "anthony_maggio", composerBirthYear: 1876, country: "USA", midis: ["i-got-the-blues-1908"] },
  {
    slug: "yuki_kaijura",
    midis: [
      "nara-no-kyoukai-vol.-2---m01",
      "a-tender-feeling-sword-art-online",
      "at-nightfall---yuki-kajiura",
      "demon-slayer-mugen-train-rengoku-theme-9th-form---yuki-kajiura",
      "melody-lacie-s-song---yuki-kajiura",
      "decretum---yuki-kajiura-puella-magi-madoka-magica-ost",
      "everytime-you-kissed-me---yuki-kajiura",
    ],
    composerBirthYear: 1963, // Yuki Kajiura
    genre: "Soundtrack", // Known for composing anime soundtracks
    style: "Orchestral, Electronic", // Combines orchestral with electronic music
    country: "Japan", // Yuki Kajiura is Japanese
  },
  {
    slug: "jacob_axel_josephson",
    midis: ["albumblad"],
    composerBirthYear: 1850, // Jacob Axel Josephson
    genre: "Classical", // Primarily known for his works in the classical genre
    style: "Romantic", // Romantic era composer
    country: "Sweden", // Josephson was Swedish
  },
  {
    slug: "christian_hymns_worldwide",
    midis: ["karibu-na-bwana"],
    composerBirthYear: undefined, // No specific composer
    genre: "Gospel", // Christian hymns are often gospel in style
    style: "Gospel, Hymn", // Traditional Christian hymns
  },
  {
    slug: "medleys",
    midis: ["seru-giran-medley---charly-garcia"],
  },
  {
    slug: "medorei",
    midis: [
      "zhao-he-aidorumedore", // Showa Era J-Pop Idol Medley
    ],
    composerBirthYear: undefined, // Medley, no specific composer
    genre: "Pop", // J-Pop, Japanese pop music
    style: "J-Pop, Idol", // Showa era idol music
    country: "Japan", // J-Pop is a genre from Japan
  },
  {
    slug: "dora_pejacevic",
    midis: [
      "the-life-of-flowers-violet---dora-pejacevic",
      "papillon-op.-6---dora-pejacevic",
    ],
    composerBirthYear: 1885, // Dora Pejacevic
    genre: "Classical", // Primarily classical composer
    style: "Romantic", // Works in the late Romantic style
    country: "Croatia", // Dora Pejacevic was Croatian
  },
  { slug: "bessie_smith", composerBirthYear: 1894, country: "USA", midis: [
      "backwater-blues",
      "backwater-blues-easy",
    ] },
  { slug: "michael_gundlach", composerBirthYear: 1963, country: "Germany", midis: ["crazy-blues"] },
  { slug: "vladimir_vysotsky", composerBirthYear: 1938, country: "Russia", midis: ["beda"] },
  {
    slug: "mikulas_schneider_trnavsky",
    midis: [
      "otec-nebesky-jks017---mikulas-schneider-trnavsky",
      "kriste-zo-srdca-celeho-jks272---mikulas-schneider-trnavsky",
      "hospodine-vyslys-nas-jks527---mikulas-schneider-trnavsky",
    ],
    composerBirthYear: 1881, // Mikuláš Schneider-Trnavský
    genre: "Classical", // Classical music with folk influences
    style: "Folk-inspired, Sacred", // Known for sacred and folk-inspired compositions
    country: "Slovakia", // Schneider-Trnavský was Slovak
  },
  {
    slug: "boris_mokrousov",
    midis: [
      "neulovimye-mstiteli---pogonya---misc-soundtrack-pogonya-k-f-novye-priklyucheniya-neulovimyh",
      "vesna-na-zarechnoy-ulice---kogda-vesna-pridet",
      "odinokaya-garmon---misc-traditional-obr.-dlya-bayana",
      "kuplety-kurochkina---b.-mokrousov",
      "pesnya-neulovimyh-mstiteley---boris-mokrousov",
      "osinnie-listya-full-version---b.-mokrousov",
    ],
    country: "Russia",
    composerBirthYear: 1909,
  },
  {
    slug: "mihail_krug",
    midis: [
      "prihodite-v-moy-dom",
      "fraer---mihail-krug",
      "kolshchik",
      "devochka---pai",
      "vladimirskiy_tsentral_-katerinskiy_andrei",
      "mihail-krug-vladimirskiy-central",
    ],
    composerBirthYear: 1962, // Mikhail Krug
    genre: "Russian chanson", // Popular in Russian chanson genre
    style: "Chanson", // Known for his distinctive style in Russian chanson
    country: "Russia", // Mikhail Krug was Russian
  },
  { slug: "eagles",
    composerBirthYear: 1948, // Timeline reference: Glenn Frey's birth year.
    country: "USA", midis: ["hotel-california.7"] },
  {
    slug: "danny_elfman",
    midis: [
      "victor-s-piano-solo---danny-elfman---corpse-bride",
      "the-simpsons-main-title-theme---piano",
      "the-simpsons-main-theme---danny-elfman",
      "everybody-knows",
      "hong-kong-disneyland-mystic-manor-theme-remastered---danny-elfman",
      "hero-s-theme---justice-league-2017---danny-elfman---piano-solo",
      "opening-titles-from-edward-scissorhands",
      "main-titles-from-doctor-strange-in-the-multiverse-of-madness-2022---danny-elfman",
      "wednesday---piano-opening-theme---danny-elfman-wednesday---piano-opening-theme",
      "alice-in-wonderland",
      "this-is-halloween-short-version---danny-elfman",
      "doctor-octopus-theme-no-way-home-soundtrack---danny-elfman",
    ],
    composerBirthYear: 1953, // Danny Elfman
    genre: "Film Score", // Known for film scores and movie soundtracks
    style: "Orchestral, Gothic, Pop", // A blend of orchestral, gothic, and sometimes pop elements
    country: "USA", // Danny Elfman is American
  },
  {
    slug: "george_bruns",
    midis: [
      "les-aristochats---george-bruns",
      "overture-from-the-jungle-book---george-bruns-overture-the-jungle-book---george-bruns",
      "yo-ho-a-pirate-s-life-for-me---george-bruns-xavier-atencio-yo-ho-a-pirates-life-for-me",
      "prince-john-s-march-robin-hood-ost-disney---george-bruns",
      "animal-robin-hood-parade-tune",
      "love-walt-disney-s-robin-hood-organ-cover",
      "animal-robin-hood-parade-tune",
    ],
    composerBirthYear: 1914, // George Bruns
    genre: "Film Score", // Composer of film scores
    style: "Orchestral", // Traditional orchestral film scoring
    country: "USA", // George Bruns was American
  },
  {
    slug: "yu-peng_chen",
    midis: [
      "rex-incognito-zhongli-s-theme-from-genshin-impact---yu-peng-chen-hoyo-mix",
      "ganyu-radiant-dreams-genshin-impact---yu-peng-chen",
      "kamisato-dance-cg-bgm-for-piano---genshin-impact-2.0-inazuma---yu-peng-chen",
      "ruu-s-song---yu-peng-chen",
      "yoimiya-dazzling-lights-in-the-summer-genshin-impact---yu-peng-chen",
      "moonlike-smile---yu-peng-chen",
      "genshin-impact---inazuma-miscellany---yu-peng-chen-genshin-impact-2.0-livestream-piano-part-1",
      "genshin-impact-main-theme",
      "genshin-impact---inazuma-miscellany---yu-peng-chen-genshin-impact-2.0-livestream-piano-part-1-7ed310",
      "rapid-as-wildfires-liyue-battle-theme-i-genshin-impact---yu-peng-chen",
    ],
    composerBirthYear: 1984,
    genre: "Video Game Music", // Composer for video games, primarily Genshin Impact
    style: "Orchestral, Cinematic", // Cinematic style with orchestral elements
    country: "China", // Yu-Peng Chen is Chinese
  },
  {
    slug: "udo_jurgens",
    midis: [
      "griechischer-wein---udo-jurgens-griechischer-wein---udo-jurgens",
      "griechischer-wein---udo-jurgens",
      "zehn-nach-elf-udo-jurgens-piano-cover",
      "vielen-dank-fur-die-blumen---udo-jurgens",
      "ein-ehrenwertes-haus---udo-jurgens",
    ],
    composerBirthYear: 1934, // Udo Jürgens
    genre: "Schlager, Pop", // Schlager is a key genre he worked in
    style: "Pop, Easy Listening", // His style was easy listening and pop
    country: "Austria", // Udo Jürgens was Austrian
  },
  {
    slug: "geoffrey_gregoire_kargmax",
    midis: [
      "oriental-breath",
      "menuet-en-mib-mineur",
      "espieglerie-grazioso-entre-violon-et-piano-mi-m",
    ],
    composerBirthYear: 1985, // Estimated birth year for timeline placement; unverified.
    genre: "Classical", // Classical genre
    style: "Baroque, Classical", // Works in classical and baroque style
    country: "France", // Best guess; country not independently confirmed.
  },
  {
    slug: "emmerich_kalman",
    midis: [
      "the-tercet-from-die-bajadere-by-emmerich-kalman-tercet-iz-operetty-bayadera-i.-kalmana",
      "grafin-mariza.-no-7a-komm-zigany---emmerich-kalman",
      "die-zirkusprinzessin---emmerich-kalman-reminiszenz_nr.15a_die-zirkusprinzessin_emmerich-kalman",
      "die-herzogin-von-chicago-nr.1a---emmerich-kalman",
      "i-still-can-dream---emmerich-kalman",
      "throw-me-a-rose---emmerich-kalman-throw-me-a-rose",
      "grafin-mariza.-no-3-wenn-es-abend-wird---emmerich-kalman-wenn-es-abend-wird",
    ],
    composerBirthYear: 1882, // Emmerich Kálmán
    genre: "Operetta", // Known for operettas and light opera
    style: "Operetta, Classical", // Works in operetta and classical styles
    country: "Hungary", // Emmerich Kálmán was Hungarian
  },
  {
    slug: "vicenzo_piano",
    composerBirthYear: 1985, // Estimated birth year for timeline placement; unverified.
    country: "Italy", // Best guess; country not independently confirmed.
    midis: [
      "winter---lucia-salieri-vicenzo-piano",
      "letter-to-my-mother---vicenzo-piano",
      "awakening---vicenzo-piano",

      "day-off---vicenzo-piano",
      "a-dream-i-had---vicenzo-piano",

      // minor
      "introspection---vicenzo-piano",
      "farewell---vicenzo-piano",
      "the-golden-waltz---vicenzo-piano",
      "the-midnight-waltz---vicenzo-piano",
      "interstellar---vicenzo-piano",
    ],
    genre: "New Age", // New Age piano compositions
    style: "Instrumental, Classical Crossover, Generative", // Instrumental with elements of classical crossover
  },
  {
    slug: "todd_owen",
    midis: [
      "leaves-upon-tess",
      "at-the-klutzy-ball",
      "backpack-quest",
      "when-i-am-dust-in-arcadia",
      "sincerest-betrayal",
    ],
    composerBirthYear: 1970, // Information about Vicenzo Piano's birth year is unclear
    genre: "Indie, Classical", // Indie-classical style music
    style: "Minimalism", // Minimalism piano compositions
    country: "USA", // Best guess; country not independently confirmed.
  },
  {
    slug: "SIX",
    midis: [
      "heart-of-stone-from-six-the-musical",
      "six-the-musical---broadway-six-medley",
    ],
    composerBirthYear: 1984, // Toby Marlow & Lucy Moss (co-composers of Six)
    genre: "Musical Theatre", // Broadway musical
    style: "Pop Musical", // Pop-influenced musical style
    country: "UK", // SIX originated in the UK
  },
  {
    slug: "xix_century_russian_romance",
    midis: [
      "no-ya-vas-vse-taki-lyublyu...-nevertheless-i-love-you...---russian-romance",
    ],
  },
  {
    slug: "johann_pachelbel",
    midis: [
      "Canon_in_D",
      "johann-pachelbel-1653~1706---fugue-in-c-major-p.144",
      "pachelbel-chaconne-in-f-minor",
      "canon-in-d-strings-quartet-original-score",
      "canon-in-d-quartet---johann-pachelbel",
      "canon_in_d_instrumented_panned",
    ],
    composerBirthYear: 1653, // Johann Pachelbel's birth year
    genre: "Baroque", // Pachelbel was a Baroque composer
    style: "Classical", // Common style descriptor for Baroque music
    country: "Germany", // Pachelbel was German
  },
  {
    slug: "bebu_silvetti_and_raul_di_blasio",
    midis: [
      "mexico-de-noche",
      "quiero-amanecer-con-alguien---daniela-romo",
      "melissa---bebu-silvetti", // canon in D
      // "bebu-silvetti---piano",
      "volviendo-a-casa-raul-di-blasio",
      "barroco---raul-di-blasio",
      "piano---raul-di-blasio",
      "corazon-de-nino-child-s-heart-by-raul-di-blasio---raul-di-blasio-corazon-de-nino-child-s-heart-by-raul-di-blasio",
    ],
    composerBirthYear: 1939, // Bebu Silvetti's birth year
    genre: "Latin", // Bebu Silvetti was known for Latin music
    style: "Pop", // Known for Latin pop arrangements
    country: "Argentina", // Silvetti was from Argentina
  },
  {
    slug: "c_austin_miles",
    midis: ["in-the-garden---c.-austin-miles"],
    composerBirthYear: 1868, // C. Austin Miles' birth year (composer of "In the Garden")
    genre: "Gospel", // "In the Garden" is a Christian hymn
    style: "Hymn", // Hymnal style music
    country: "USA", // C. Austin Miles was American
  },
  {
    slug: "mikhail_glinka",
    midis: [
      "glinka---the-lark-from-a-farewell-to-saint-petersburg-no.-10",
      "ya-pomnyu-chudnoe-mgnovene",
      "noktyurn-razluka-nocturne-la-separation---m.-i.-glinka-m.-i.-glinka-razluka",
    ],
    composerBirthYear: 1804, // Glinka's birth year
    genre: "Romantic", // Glinka was a Romantic composer
    style: "Classical", // Typical descriptor for his style
    country: "Russia", // Glinka was Russian
  },
  {
    slug: "jared_emerson-johnson",
    midis: [
      "sam-and-max-save-the-world-the-office---jared-emerson-johnson",
      "cruisin---jared-emerson-johnson",
      "prologue---the-wolf-among-us",
      "crane-s-business-office-the-wolf-among-us",
    ],
    composerBirthYear: 1980, // Approximate birth year
    genre: "Video Game", // Known for video game music
    style: "Orchestral, Electronic", // Blend of orchestral and electronic styles
    country: "USA", // Emerson-Johnson is American
  },
  {
    slug: "david_wise",
    midis: [
      "gang-plank-galleon-donkey-kong-country",
      "aquatic-ambience",
      "aquatic_ambiance_solo_cover_aaron_grooves",
      "jib-jig-donkey-kong-country-2",
      "donkey-kong-country-2---bramble-blast-stickerbrush-symphony-piano",
    ],
    composerBirthYear: 1967, // David Wise's birth year
    genre: "Video Game", // Known for video game music, specifically Donkey Kong Country
    style: "Electronic, Orchestral", // Known for a mix of electronic and orchestral elements in video game scores
    country: "UK", // David Wise is from the UK
  },
  {
    slug: "andrew_prahlow",
    midis: [
      "andrew-prahlow---echoes-of-the-eye",
      "andrew-prahlow---end-times",
      "outer-wilds---main-theme---andrew-prahlow",
      "outer-wilds---timber-hearth",
      "andrew-prahlow---the-river",
    ],
    composerBirthYear: 1988,
    genre: "Video Game", // Known for video game music, particularly Outer Wilds
    style: "Ambient, Electronic", // Prahlow's music is largely ambient with electronic influences
    country: "USA", // Prahlow is American
  },
  {
    slug: "bear_mccreary",
    midis: [
      "the-walking-dead---theme-song-tv-series-2010---bear-mccreary",
      "god-of-war-ragnarok---raeb-s-lament---bear-mccreary",
      "nori-brandyfoot---lord-of-the-rings-the-rings-of-power",
      "this-wandering-day---bear-mccreary---the-rings-of-power",
      "percy-jackson-and-the-olympians---bear-mccreary-piano-solo",
      "god-of-war-ragnarok---giantess-of-ironwood---bear-mccreary",
      "leonardo-s-theme",
      "the-witcher-blood-origin---the-black-rose---bear-mccreary",
      "the-day-will-come---bear-mccreary",
      "the-veil-of-time---outlander-score",
      "agents-of-s.h.i.e.l.d.-theme",
    ],
    composerBirthYear: 1979, // Bear McCreary's birth year
    genre: "Film, TV", // Known for composing for films and TV series
    style: "Orchestral, Electronic, Rock", // McCreary blends orchestral, electronic, and rock styles
    country: "USA", // McCreary is American
  },
  { slug: "tj_hill", composerBirthYear: 1985, country: "USA", midis: [] },
  {
    slug: "joe_hisaishi",
    midis: [
      "Merry_Go_Round_of_Life_Howls_Moving_Castle_Piano_Tutorial_",
      "One_Summers_Day_Spirited_Away",
      "Summer_Joe_Hisaishi",
      "a-town-with-an-ocean-view--joe-hisaishi--natural-key-signature",
      "joe-hisaishi---hana-bi",
      "the-name-of-life-inochi-no-namae-joe-hisaishi",
      "itsumo-nando-demo-always-with-me---spirited-away",
      "howl-s-moving-castle---promise-of-the-world",
      "princess-mononoke-theme",
      "hutatabi-qian-xun-nowarutu-qian-toqian-xun-noshen-yin-si-yori-waltz-of-chihiro-spirited-away---joe-hisaishi",
    ],
    composerBirthYear: 1950, // Joe Hisaishi's birth year
    genre: "Film, Anime", // Known for composing music for films and anime
    style: "Orchestral", // His compositions are often orchestral
    country: "Japan", // Hisaishi is Japanese
  },
  {
    // https://musescore.com/user/19710/sets/3559241
    slug: "mussorgsky",
    midis: [
      "promenade-i",
      "gnomus",
      "promenade-ii",
      "il-vecchio-castello",
      "promenade-iii",
      "tuileries-dispute-d-enfants-apres-jeux",
      "bydlo",

      "night-on-bald-mountain-noch-na-lysoy-gore",

      "une-larme-a-teardrop---modest-mussorgsky-une-larme-a-teardrop",
      "mussorgsky_une_larme",
    ],
    composerBirthYear: 1834, // Modest Mussorgsky's birth year (composer of Pictures at an Exhibition)
    genre: "Romantic", // Mussorgsky was a Romantic composer
    style: "Classical", // Typical descriptor for Romantic era music
    country: "Russia", // Mussorgsky was Russian
  },
  {
    slug: "zequinha_de_abreu",
    composerBirthYear: 1880,
    country: "Brazil",
    midis: [
      "tico-tico-no-fuba---zequinha-de-abreu",
      "nao-me-toques-chorinho---zequinha-de-abreu",
      "os-pintinhos-no-terreiro-zequinha-de-abreu",
      "levanta-poeira-chorinho---zequinha-de-abreu",
      "bafo-de-onca",
      "sururu-na-cidade",
    ],
  },
  {
    slug: "saint_saens",
    midis: [
      "danse-macabre-opus-40-s.-555",
      "Saint_Saens_Symphony_3_1st",
      "le-carnaval-des-animaux---aquarium",
      "le-cygne-the-swan",
      "feuillet-d-album-op.169---camille-saint-saens",
    ],
    composerBirthYear: 1835,
    genre: "Romantic",
    country: "France",
  },
  {
    // https://www.discogs.com/release/17759461-Various-%D0%A8%D0%B5%D0%B4%D0%B5%D0%B2%D1%80%D1%8B-%D0%9A%D0%BB%D0%B0%D1%81%D1%81%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%BE%D0%B9-%D0%9C%D1%83%D0%B7%D1%8B%D0%BA%D0%B8-%D0%9A%D0%BE%D0%BB%D0%BB%D0%B5%D0%BA%D1%86%D0%B8%D1%8F-2-%D0%92%D1%8B%D0%BF%D1%83%D1%81%D0%BA-5
    // https://musescore.com/user/12163676
    slug: "popular_classics",
    midis: [
      "valse---coppelia---piano-solo---arr.-leo-delibes",

      "hungarian-march---hector-berlioz",

      "swan-lake-op.-20-act-iii-no.-20-danse-hongroise-hungarian-dance-czardas",
      "funiculi-funicula",
      "grand-march-from-the-opera-aida-by-giuseppe-verdi",

      "thema-aus-die-moldau---b-smetana-s-sitnikava",
      "mein-vaterland-nr2-moldau---bedrich-smetana-for-piano-solo",
      "fantasia-on-greensleeves---ralph-vaughan-williams",
      "der-flohwalzer",

      "imslp181922-wima.ec84-oginski_polonez_a",
      "Entry_of_the_Gladiators_-_Julius_Fuk_-_1897",
    ],
    composerBirthYear: 1836,
    style: "Classical",
    genre: "Classical, Romantic",
  },
  {
    slug: "sergei_lyapunov",
    composerBirthYear: 1859,
    country: "Russia",
    midis: [
      "lyapunov-reverie-du-soir-op.3",
      "tarantelle-opus-25-in-b-minor",
      "the-vulture---children-s-game-op.35---lyapunov",
    ],
  },
  {
    slug: "stanley_myers",
    country: "UK",
    midis: ["stanley-myers---cavatina-arranged-for-piano"],
    composerBirthYear: 1930,
  },
  {slug: 'carl_czerny', composerBirthYear: 1791, country: "Austria", midis:["czerny_op740_no50_g_minor",
    "czerny---school-of-velocity---op.-299-no.-1",
    "czerny---op-740-the-art-of-finger-dexterity---no-14",
      "czerny---school-of-velocity---op.-299-no.-7",
    ]},
  {
    slug: "smetana",
    midis: [
      "thema-aus-die-moldau---b-smetana-s-sitnikava",
      "bedrich-smetana---vltava-ma-vlast",
      "mein-vaterland-nr2-moldau---bedrich-smetana-for-piano-solo",
    ],
    composerBirthYear: 1824, // Bedřich Smetana (1824-1884)
    genre: "Romantic", // Romantic era composer
    style: "Symphonic, Nationalism", // Known for his symphonic poems and Czech nationalistic music
    country: "Czech Republic", // Born in what is now the Czech Republic
  },
  {
    slug: "austin_farwell",
    composerBirthYear: 1999,
    country: "USA",
    midis: [
      "city-lights---austin-farwell",
      "wedding-ballet---austin-farwell",
      "once-upon-a-time---austin-farwell",
    ],
  },
  { slug: "dylan_john_sparkes",
    composerBirthYear: 1990, // Estimated birth year for timeline placement; unverified.
    country: "UK", midis: ["butterfly"] },
  {
    slug: "hania_rani",
    midis: [
      "glass---hania-rani",
      "eden---hania-rani",
      "sun---hania-rani",
      "silent-night---hania-rani",
      "hania-rani---rurka",
    ],
    genre: "Minimalism",
    composerBirthYear: 1990,
    country: "Poland",
  },
  {
    slug: "johann_strauss_ii",
    composerBirthYear: 1825,
    country: "Austria",
    midis: [
      "johann-strauss-jr.---an-der-schonen-blauen-donau",
      "strauss---tritsch-tratsch-polka-piano",
    ],
  },
  {
    slug: "kelly_bailey",
    midis: [
      "triage-at-dawn",
      "portal-radio-music-for-trombone",
      "something-secret-steers-us",
    ],
    composerBirthYear: 1967, // Kelly Bailey (born 1967)
    genre: "Video Game Music", // Known for composing for video games, notably Portal and Half-Life
    style: "Electronic, Ambient", // Often uses electronic and ambient styles in his compositions
    country: "USA", // American composer
  },
  {
    slug: "arif_malikov",
    midis: [
      "sehrli-xalat-filminin-musiqisi---arif-m-likov",
      "cix-yasil-duz---arif-m-likov-azerbaijan-folk-song",
      "brilliant-dadasova---gull-rim",
    ],
    composerBirthYear: 1933, // Arif Malikov (born 1933)
    genre: "Classical, Film Music", // Known for classical compositions and film scores
    style: "Romantic, Nationalism", // Romanticism with elements of national identity in his music
    country: "Azerbaijan", // Azerbaijani composer
  },
  {
    slug: "alexander_nakarada",
    composerBirthYear: 1992,
    country: "Norway",
    midis: [
      "adventure---alexander-nakarada",
      "village-ambiance---alexander-nakarada",
    ],
  },
  {
    slug: "thelonius_monk",
    composerBirthYear: 1917,
    country: "USA",
    midis: [
      "thelonious-monk-dinah",
      "criss_cross",
      "straight-no-chaser-thelonious-monk",
      "blue-monk-piano",
      "round-midnight---thelonious-monk",
      "epistrophy",
      "well_you_needn-t",
      "well-you-needn-t",
      "Blue_Monk_piano",
    ],
  },
  {
    slug: "kevin_macleod",
    midis: [
      "monkey-spinning-monkeys---kevin-macleod",
      "if-i-had-a-chicken---kevin-macleod",
      "carefree---kevin-macleod",
      "amazing-plan---kevin-macleod",
    ],
    composerBirthYear: 1972,
    genre: "Stock Music, Video Game Music",
    country: "USA",
  },
  {
    slug: "pete_johnson",
    composerBirthYear: 1904,
    midis: [
      "boogie-woogie-jump---pete-johnson",
      "dive-bomber---pete-johnson",
      "boogie-woogie-7a11a3",
      "shuffle-boogie---pete-johnson",
    ],
    style: "Boogie Woogie",
    country: "USA",
  },
  {
    slug: "stevie_wonder",
    midis: [
      "boogie-on-reggae-woman.1",
      "do-i-do",
      "don-t-you-worry-bout-a-thing",
      "for-your-love",
      "golden-lady.1",
      "happy-birthday-stevie-wonder",
      "higher-ground.2",
      "i-just-called-to-say-i-love-you.6",
      "i-wish.1",
      "isn-t-she-lovely-2",
      "master-blaster",
      "my-cherie-amour.1",
      "overjoyed.1",
      "part-time-lover.3",
      "ribbon-in-the-sky.1",
      "send-one-your-love",
      "signed-sealed-delivered-i-m-yours.1",
      "sir-duke",
      "superstition",
      "uptight-everything-s-alright",
      "you-are-the-sunshine-of-my-life.5",

      // no wonder
      "a-place-in-the-sun",
      "ebony-ivory",
      "for-once-in-my-life.2",
      "heaven-help-us-all",
      "that-s-what-friends-are-for",
      "i-wish.1-ba1559",
    ],
    composerBirthYear: 1950,
    genre: "Soul, R&B, Funk",
    country: "USA, Ghana",
  },
  {slug: "robert_fripp", composerBirthYear: 1946, country: "UK", midis: ["king_crimson_red"]},
  {
    slug: "tom_jobim",
    midis: [
      "wave---antonio-carlos-jobim-jazz-piano-solo",
      "desafinado",
      "jobim-antonio-carlos---desafinado.mid",
      "desafinado-melody",

      "aguas-de-marco---elis-regina-e-tom-jobim",
      "how_insensitive_insensatez",
      "corcovado",
      "a_felicidade",
      "one_note_samba",
      "how-insensitive-insensatez-tom-jobim",
    ],
    composerBirthYear: 1927, // Antônio Carlos Jobim (1927–1994)
    genre: "Bossa Nova", // Pioneer of the bossa nova genre
    style: "Jazz, Brazilian", // Known for blending jazz with Brazilian rhythms
    country: "Brazil", // Brazilian composer
  },
  {
    slug: "chico_buarque",
    midis: ["atras_da_porta"],
    composerBirthYear: 1944, // Chico Buarque (born 1944)
    genre: "Bossa Nova, MPB", // Brazilian popular music (MPB) and bossa nova
    style: "Samba, Bossa Nova", // Combines samba and bossa nova in his compositions
    country: "Brazil", // Brazilian composer
  },
  {
    slug: "borislav_slavov",
    midis: ["down-by-the-river---borislav-slavov-baldur-s-gate-3-ost"],
    composerBirthYear: 1980, // Borislav Slavov (born 1980)
    genre: "Video Game Music", // Composer for video game soundtracks like Baldur's Gate 3
    style: "Orchestral, Cinematic", // Orchestral music with cinematic qualities
    country: "Bulgaria", // Bulgarian composer
  },
  {
    slug: "hajime_wakai",
    composerBirthYear: 1969,
    country: "Japan",
    midis: [
      "forest-of-hope-pikmin",
      "the-legend-of-zelda-skyward-sword",
      "perplexing-pool---pikmin-2",
    ],
  },
  {
    slug: "takeshi_abo",
    midis: [
      "gate-of-steiner",
      "suzuha-s-farewell-wakare---steins-gate",
      "steins-gate-0---messenger-piano",
      "hacking-to-the-gate-steins-gate",
      "karma",
      "steins-gate-amadeus",
      "christina-steins-gate",
      "believe-me-steins-gate",
    ],
    composerBirthYear: 1977, // Takeshi Abo (born 1977)
    genre: "Video Game Music", // Known for composing music for visual novels and video games
    style: "Electronic, Orchestral", // A mix of electronic and orchestral elements in his compositions
    country: "Japan", // Japanese composer
  },
  {
    slug: "esther_abrami",
    midis: [
      "no.9-esther-s-waltz---esther-abrami",
      "no.2-remembering-her---esther-abrami",
      "no.1-a-minor-waltz---esther-abrami-no-1-a-minor-waltz",
    ],
    composerBirthYear: 1995, // Esther Abrami (born 1995)
    genre: "Classical", // Classical composer and violinist
    style: "Romantic", // Often performs and composes in the Romantic style
    country: "France", // French composer and violinist
  },
  {
    slug: "brawl_stars",
    midis: [
      "brawl-stars---menu-theme",
      "brawl-stars-metropolis-theme",
      "brawl-stars---footbrawl-theme",
      "brawl-stars---win-theme-piano",
      "brawl-stars---draw-theme",
      "brawl-stars---lose-theme",
      "brawl-stars-ost---battle-8",
      "brawl-stars-brawl-oween-battle-1",
      "brawl-stars---brawl-o-ween-battle-2",
      "brawl-star",
      "brawl-stars-summer-of-monsters-battle-2-insane",
      "theme-from-starr-toon-studios---brawl-stars",
    ],
    composerBirthYear: 1980,
    genre: "Video Game Music",
    style: "Electronic, Orchestral",
    country: "Finland",
  },
  {
    slug: "65daysofstatic",
    midis: [
      "don-t-go-down-to-sorrow---65daysofstatic",
      "no-man-s-sky-escape-velocity---65daysofstatic",
    ],
    composerBirthYear: 1980,
    genre: "Post-Rock, Electronic", // Known for their mix of post-rock and electronic music
    style: "Instrumental", // Primarily instrumental music
    country: "UK", // British band
  },
  {
    slug: "mogwai",
    midis: ["take-me-somewhere-nice---mogwai"],
    composerBirthYear: 1976,
    genre: "Post-Rock", // A pioneering band in the post-rock genre
    style: "Instrumental, Atmospheric", // Known for their atmospheric instrumental compositions
    country: "Scotland", // Scottish band
  },
  {
    slug: "dmitry_kabalevsky",
    midis: [
      "slow-waltz-24-pieces-for-children-op.39-no.-23---dmitry-kabalevsky",
      "clowns---dmitri-kabalevsky", // I~i mix
      "a-happy-outing-24-pieces-for-children-op.39-no.-24---dmitry-kabalevsky",
      "animato-24-pieces-for-children-op.-39-no.-18---dmitri-kabalevsky",
    ],
    composerBirthYear: 1904, // Dmitri Kabalevsky (1904–1987)
    genre: "Classical", // Prominent 20th-century classical composer
    style: "Neoclassical", // Neoclassical style, often with elements of folk music
    country: "Russia", // Russian composer
  },
  {
    slug: "nikolai_medtner",
    midis: [
      "nikolai-medtner---3-skazki-op.-9-no.-3",
      "medtner---2-skazki-op.20-no.1",
      "medtner---2-skazki-op.20-no.2",
      "medtner---4-skazki-op.26-no.1",
      "medtner---6-skazki-op.-51-no.-6-fairy-tales",
      "sonata-in-f-minor-opus-5---nikolai-medtner",
    ],
    composerBirthYear: 1880,
    country: "Russia",
    genre: "Romantic",
  },
  {
    slug: "mattias_hakulinen",
    midis: [
      "nickelodeon-all-star-brawl-menu-theme---mattias-hakulinen",
      "irken-armada-invasion-zim-s-theme---mattias-hakulinen-and-pontus-askbrink",
      "i-m-thinking---ittle-dew",
      "that-cold-place-2nd-floor---ittle-dew",
      "princess-remedy---shark-of-omen-shore",
    ],
    composerBirthYear: 1976,
    genre: "Video Game Music", // Composed for various video games
    style: "Electronic, Orchestral", // A mix of electronic and orchestral music
    country: "Finland", // Finnish composer
  },
  {
    slug: "james_newton_howard",
    midis: [
      "the-hunger-games-mockingjay-pt.-2-piano-suite",
      "running-on-raindrops-from-raya-and-the-last-dragon---james-newton-howard",
    ],
    composerBirthYear: 1951, // James Newton Howard (born 1951)
    genre: "Film Music", // Famous for film scores
    style: "Orchestral, Cinematic", // Orchestral and cinematic compositions for films
    country: "USA", // American composer
  },
  {
    slug: "claude_morgan",
    midis: [
      "el-bimbo---claude-morgan",
      "la-balanga",
      "tchoo-tchoo-hold-on-the-line",
    ],
    composerBirthYear: 1947,
    genre: "Pop",
    style: "Pop",
    country: "Tunisia",
  },
  {
    slug: "vladimir_dashkevich",
    midis: [
      "rekviem-iz-k-f-sobache-serdce---vladimir-dashkevich",
      "tam-na-nevedomyh-dorozhkah---v.-dashkevich",
      "irene-adler-waltz----v.-dashkevich",
      "marsh-krasnoarmeycev---vladimir-dashkevich-perelozhenie-dlya-fortepiano-i-golosa",
      "uvertyura---v.-dashkevich",
      "song-of-the-sea-pisnya-pro-more---v.-dashkevich",
      "surovye-gody-uhodyat-iz-k-f-sobache-serdce---vladimir-dashkevich-yuriy-kim",
    ],
    composerBirthYear: 1938, // Vladimir Dashkevich (1938–2019)
    genre: "Film Music", // Known for composing film scores, particularly for Soviet films
    style: "Orchestral, Cinematic", // His music is often cinematic and orchestral in style
    country: "Russia", // Russian composer
  },
  {
    slug: "singles",
    midis: [
      "catherine-howard-s-fate---blackmore-s-night",
      "moskau---dschinghis-khan-moskau",
    ],
    // Not enough info to provide composerBirthYear, genre, style, and country
  },
  {
    slug: "anton_rubinstein",
    midis: [
      "melody-in-f-op.-3-no.-1---anton-rubinstein",
      "morceau-d-anton-rubinstein-toreador-et-andalouse",
      "melody-in-b-op.-3-no.-2---anton-rubinstein",
    ],
    composerBirthYear: 1829, // Anton Rubinstein (1829–1894)
    genre: "Classical", // Classical composer and pianist
    style: "Romantic", // Romantic era composer
    country: "Russia", // Russian composer
  },
  {
    slug: "evgeny_krylatov",
    composerBirthYear: 1934,
    country: "Russia",
    midis: [
      "kaby-ne-bylo-zimy-iz-m-f-zima-v-prostokvashino---evgeniy-krylatov-kaby-ne-bylo-zimy-iz-m-f-zima-v-prostokvashino",
      "prekrasnoe-dalyoko---ievgen-krilatov",
      "krylatye-kacheli-priklyucheniya-elektronika",
      "tema-pirativ---ie.-krilatov",
      "lullaby-for-a-polar-bear-cub----e.-krylatov----easy-violin-and-piano",
      "troe-iz-prostokvashino",
      "poyavlenie-alisy-gostya-iz-budushchego",
      "lesnoy-olen",
      "tri-belyh-konya---e.-krylatov",
    ],
  },
  {
    slug: "russian_singles",
    midis: [
      "belym-snegom---muzyka-e-rodygina-belym-snegom---muzyka-e.-rodygina",
      "elochka_lesnoy_aromat",
      "i-hear-the-noise-of-birches...---konstantin-orbelyan",
      "vot_kto-to_s_gorochki_spustilsya",
      "saundtrek-k-filmu-brat-2-brother-2-movie-ost",
      "pyat-minut",
      "pyat-minut-cdd7e6",
    ],
    composerBirthYear: 1950, // Konstantin Orbelyan was born in 1950
    country: "Russia",
  },
  {
    slug: "agata_kristi",
    composerBirthYear: 1964, // Timeline reference: Vadim Samoylov's birth year.
    country: "Russia",
    midis: [
      "skazochnaya-tayga-fabulous-taiga---agata-kristi-agatha-christie",
      "chyornaya-luna---agata-kristi",
    ],
  },
  {
    slug: "bulat_okudzhava",
    composerBirthYear: 1924,
    country: "Russia",
    midis: [
      "beri_shinel-_poshli_domoy",
      "beri_shinel_poshli_domoi",
      "nam-nuzhna-odna-pobeda---dudakovmv",
    ],
  },
  {
    slug: "fleur",
    midis: [
      "formalin-formalin---flyour",
      "shelkopryad---flyour",
      "teplye-koty---flyour",
    ],
    composerBirthYear: 1980,
    genre: "Electronic", // Based on the style of the artist
    style: "Ambient", // Ambient electronic style
    country: "Russia", // Assuming the artist is from Russia
  },
  {
    slug: "manisha_vremeni",
    midis: [
      "moy-drug---mashina-vremeni",
      "odnazhdy-mir-prognetsya-pod-nas.",
      "she-walks-through-life-a-smile-on-her-face----a.-makarevich",
      "povorot",
      "razgovor_v_poezde",
    ],
    composerBirthYear: 1949, // Andrei Makarevich (composer of Mashina Vremeni) was born in 1949
    genre: "Rock", // Russian rock
    style: "Progressive Rock", // Progressive elements in Mashina Vremeni
    country: "Russia",
  },
  {
    slug: "melnitsa",
    midis: [
      "melnica---korolevna",
      "melnica---doroga-sna",
      "melnica----nevesta-poloza",
    ],
    composerBirthYear: 1976,
    genre: "Folk Rock", // Folk-rock style
    style: "Celtic Folk", // Heavy influence of folk traditions
    country: "Russia",
  },
  { slug: "erich_korngold", composerBirthYear: 1897, country: "Austria", midis: ["neil-young---harvest-moon-piano-solo"] },
  {
    slug: "igor_kornelyuk",
    midis: [
      "banditskiy-peterburg-gorod-kotorogo-net-fortepiano-a-town-that-does-not-exist",
      "syuyita-mayster-ta-margarita---i.-kornelyuk",
      "banditskii-peterburg---baron",
    ],
    composerBirthYear: 1961, // Igor Kornelyuk was born in 1961
    genre: "Classical", // Mostly classical and cinematic music
    style: "Cinematic", // Often composes for films and TV
    country: "Russia",
  },
  {
    slug: "krematoriy",
    midis: ["katmandu-polnaya-versiya", "musornyy-veter-gr.-krematoriy"],
    composerBirthYear: 1960,
    genre: "Rock", // Russian rock
    style: "Post-punk", // Post-punk and alternative rock elements
    country: "Russia",
  },
  {
    slug: "wang_jian",
    midis: ["fei-niao-he-chan-ren-ran"],
    composerBirthYear: 1973, // Wang Jian, a Chinese composer, born in 1973
    genre: "Classical", // Chinese classical music
    style: "Traditional", // Traditional Chinese music
    country: "China",
  },
  { slug: "gene_vincent", composerBirthYear: 1935, country: "USA", midis: ["be-bop-a-lula"] },
  {
    slug: "chuck_berry",
    composerBirthYear: 1926,
    country: "USA",
    midis: [
      "johnny-b.-goode-rock-n-roll-piano-solo-arr",
      "roll-over-beethoven",
      "johnny-b-goode.3",
      "you-never-can-tell",
    ],
  },
  {
    slug: "chinese_single_pieces",
    midis: [
      "spring-festival-overture-chun-jie-xu-qu---li-huan-zhi-piano-cover",
      "cai-yun-zhui-yue-colorful-clouds-chasing-the-moon--piano-solo", // ren guang
    ],
    genre: "Classical", // Classical Chinese music
    style: "Traditional", // Traditional Chinese styles
    country: "China",
  },
  {
    slug: "cornelius_gurlitt",
    midis: [
      "night-journey---cornelius-gurlitt",
      "little-waltz---gurlitt-op.-205-no-10",
      "gurlitt-cornelius---sonatina-in-a-minor-op.-76-no.-5-3rd-mvmt",
    ],
    composerBirthYear: 1823, // Cornelius Gurlitt was born in 1823
    genre: "Classical", // 19th-century German classical
    style: "Romantic", // Romantic period style
    country: "Germany",
  },
  {
    slug: "clara_schumann",
    midis: [
      "schumann-clara---lieder-op.12-no.4---liebst-du-um-schonheit",
      "clara-schumann--notturno",
    ],
    composerBirthYear: 1819, // Clara Schumann was born in 1819
    genre: "Classical", // Classical, Romantic music
    style: "Romantic", // Romantic period
    country: "Germany",
  },
  {
    slug: "robert_schumann",
    midis: [
      "schumann-carnaval---no.-12-chopin-piano-solo",
      "schumann-kinderszenen-no.7-op.15--dreaming-traumerei",
      "schumann-the-wild-horseman-op.-68-no.-8",
      "r.-schumann---kinderszenen-no.-1-von-fremden-landern-und-menschen.",
      "the-merry-peasant---robert-schumann-frohlicher-landmann-von-der-arbeit-zuruckkehrend",
    ],
    composerBirthYear: 1810, // Robert Schumann was born in 1810
    genre: "Classical", // Classical, Romantic music
    style: "Romantic", // Romantic period
    country: "Germany",
  },
  { slug: "mikhail_meerovich", composerBirthYear: 1920, country: "Russia", midis: ["yozhik_v_tumane"] },
  {
    slug: "norbert_schultze",
    midis: [
      "lili-marlene---norbert-schultz",
      "von-finnland-bis-zum-schwarzen-meer",
      "das-lied-vom-deutschen-u-boot-mann",
    ],
    composerBirthYear: 1911, // Norbert Schultze was born in 1911
    genre: "Film Music", // German film composer
    style: "Military", // Often associated with wartime themes
    country: "Germany",
  },
  {
    slug: "boban_markovic",
    midis: [
      "majstorski-cocek---boban-markovic",
      "beli-dvor---boban-markovic",
      "za-beograd---boban-markovic",
      "zivot-cigana---boban-markovic",
      "ciganin-kuca---boban-markovic",
    ],
    composerBirthYear: 1964, // Boban Marković was born in 1964
    genre: "Balkan Brass", // Traditional Balkan brass
    style: "Balkan", // Traditional Serbian brass band music
    country: "Serbia",
  },
  {
    slug: "russian_folk",
    midis: [
      "vyydu-ya-na-ulicu---russkaya-narodnaya-pesnya-vyydu-ya-na-ulicu",
      "poydu-l-ya-vyydu-l-ya-da.---russkaya-narodnaya",
      "podgorka-russkaya-plyaska---narodnaya-plyasovaya-podgorka",
      "ah-ty-nochenka.-russkaya-narodnaya-pesnya",
      "kamarinskaya---russkaya-narodnaya-kamarinskaia",
      "veselaya-kadril---russkaya-narodnaya-pesnya-folk-malenkaya-kadril",
      "vo-lesochke-komarochkov-mnogo-urodilos---russkaya-narodnaya-pesnya",
    ],
  },
  {
    slug: "thomas_attwood",
    midis: [
      "allegro---first-movement-from-sonatina-no.-1-in-g-trinity-grade-2-piano",
    ],
    composerBirthYear: 1765, // Thomas Attwood was born in 1765
    genre: "Classical", // Classical period music
    style: "Classical", // Classical style
    country: "United Kingdom",
  },
  {
    slug: "nat_king_cole",
    midis: ["nat-king-cole---easy-listening-blues-transcription"],
    composerBirthYear: 1919, // Nat King Cole was born in 1919
    genre: "Jazz", // Jazz, Swing
    style: "Swing", // Swing jazz style
    country: "USA",
  },
  {
    slug: "martin_kratochwil",
    midis: [
      "potato-blues",
      "sour-apple-blues",
      "lonesome-broccoli-blues-_-easy-piano",
    ],
    composerBirthYear: 1960,
    genre: "Blues", // Blues music
    style: "Jazz Blues", // Influences of jazz in blues
    country: "USA", // Based on his genre
  },
  {
    slug: "hitoshi_sakimoto",
    midis: [
      "qiao-shang-nozhan-i-battle-on-the-bridge---final-fantasy-tactics-ps1---hitoshi-sakimoto",
      "randam-waltz---final-fantasy-tactics-ps1---hitoshi-sakimoto",
    ],
    composerBirthYear: 1969,
    genre: "Video Game Music",
    country: "Japan",
  },
  {
    slug: "dan_forden",
    composerBirthYear: 1963,
    country: "USA",
    midis: ["mortal_kombat_1_character_zb", "mk_genesis_gorolair_zb",
      "in-church---mortal-kombat-3",
    ],
  },
  {
    slug: "glenn_stafford",
    midis: [
      "starcraft-2---wings-of-liberty---piano-solo",
      "warcraft-2-human-1---by-glenn-stafford-arranged-by-gori-fater",
      "warcraft-ii---orcs-betrayal", // bvi in a functional context
      "brood-war-aria---glenn-stafford-and-neal-acree",
      "warcraft-ii---humans-beyond-the-dark-portal",
      "warcraft-2-intro---glenn-stafford",
      "drustvar",
      "grizzly-hills-wow",
      "warcraft-iii---orc-theme-old-school-battle-net-theme",
    ],
    composerBirthYear: 1969, // Glenn Stafford was born in 1969
    genre: "Video Game Music", // Music for video games
    style: "Cinematic", // Often cinematic in nature
    country: "USA",
  },
  {
    slug: "ludwig_goransson",
    midis: [
      "can-you-hear-the-music---ludwig-goransson-from-oppenheimer",
      "the-book-of-boba-fett---main-title-theme---ludwig-goransson---piano-version",
      "venom-theme",
      "wakanda-forever-from-wakanda-forever---ludwig-goransson",
      "main-theme---black-panther---ludwig-goransson---piano-solo",
      "foils---ludwig-goransson-from-tenet",
      "the-mandalorian---main-theme",
      "greendale-is-where-i-belong---ludwig-goransson---community",
    ],
    composerBirthYear: 1982, // Ludwig Göransson was born in 1982
    genre: "Film Music", // Film music composer
    style: "Cinematic", // Film score style
    country: "Sweden",
  },
  {
    slug: "brian_tyler",
    midis: [
      "formula-1-theme---brian-tyler",
      "peaches-from-super-mario-bros-movie-for-violin---brian-tyler-jack-blackman",
      "theme-from-rambo-brian-tyler",
    ],
    composerBirthYear: 1972, // Brian Tyler was born in 1972
    genre: "Film Music", // Film music composer
    style: "Cinematic", // Film score style
    country: "USA",
  },
  {
    slug: "miki_higashino_sukoiden_2",
    midis: ["reminiscence---suikoden-2", "two-rivers---suikoden-2"],
    composerBirthYear: 1960,
    genre: "Video Game Music", // Music for video games
    style: "Orchestral", // Orchestral soundtrack
    country: "Japan",
  },
  {
    slug: "rob_hubbard",
    midis: ["monty-on-the-run"],
    composerBirthYear: 1955,
    genre: "Video Game Music", // Music for video games
    style: "Chiptune", // Early video game music style
    country: "UK",
  },
  {
    slug: "yoshinao_nakada",
    country: "Japan",
    midis: ["the-song-of-twilight---yoshinao-nakada"],
    composerBirthYear: 1923,
  },
  {
    slug: "tsukasa_saitoh",
    composerBirthYear: 1974,
    country: "Japan",
    midis: ["elden-ring-ost---the-final-battle---tsukasa-saitoh"],
  },

  {
    slug: "jeremy_soule",
    midis: [
      "harry-potter-ii-game-main-menu---jeremy-soule",
      "diagon-alley---jeremy-soule-from-harry-potter-and-the-chamber-of-secrets---solo-piano-arr.",
      "happy-hogwarts-from-harry-potter-and-the-philosopher-s-stone",
      "call-of-magic-nerevar-rising---the-elder-scrolls-morrowind-jeremy-soule",
      "dragonborn---skyrim-theme-song-piano-solo",
      "secunda-the-elder-scrolls-v-skyrim",
      "fear-not-this-night-guild-wars-2-piano-version",
      "guild-wars-2-trailer---jeremy-soule",
      "guild-wars-factions-theme",
      "ashford-abbey---jeremy-soule-guild-wars",
      "overture-from-guild-wars-2",
      "far-horizons---the-elder-scrolls-v-skyrim-piano-cover",
    ],
    composerBirthYear: 1975, // Jeremy Soule was born in 1975
    genre: "Video Game Music", // Music for video games
    style: "Cinematic", // Often cinematic and orchestral
    country: "USA",
  },
  {
    slug: "natalia_lafourcade",
    midis: ["soledad-y-el-mar", "mi-tierra-veracruzana---natalia-lafourcade"],
    composerBirthYear: 1984,
    genre: "Pop", // Latin pop
    style: "Folk", // Latin folk influence
    country: "Mexico", // Mexican artist
  },
  {
    slug: "inti-illimani",
    midis: [
      "el-pueblo-unido---inti-illimani",
      "dolencias---inti-illimani-dolencias",
      "huajra---inti-illimani",
    ],
    composerBirthYear: 1942,
    country: "Chile",
  },
  {
    slug: "handel",
    midis: [
      "minuet-from-music-for-the-royal-fireworks---georg-friedrich-handel",
      "gavotte_in_g_major_hwv_491_handel_george_frideric",
      "passacaglia---handel-halvorsen",
      "water-music-suite-in-d-major-ii---alla-hornpipe-handel",
      "the-arrival-of-the-queen-of-sheba---handel",
      "passacaglia---handel-halvorsen-61dqgw",
    ],
    composerBirthYear: 1685, // Georg Friedrich Handel was born in 1685
    genre: "Classical", // Baroque period
    style: "Baroque", // Baroque style
    country: "Germany",
  },
  {
    slug: "bo_burnham",
    midis: [
      "welcome-to-the-internet---bo-burnham-s-inside",
      "straight-white-male-bo-burnham",
    ],
    composerBirthYear: 1990,
    genre: "Comedy", // Comedy music and satire
    style: "Satirical", // Satirical comedy
    country: "USA",
  },
  {
    slug: "lin-manuel_miranda",
    midis: [
      "We_Dont_Talk_about_Bruno",
      "waiting-on-a-miracle-from-encanto---lin-manuel-miranda",
      "keep-the-beat---lin-manuel-miranda-keep-the-beat",
      "surface-pressure-disney-s-encanto",
      "surface-pressure---encanto",
      "moana-lin-manuel-miranda---you-re-welcome-piano-solo",
      "how-far-i-ll-go-~-moana-ost",
      "dos-oruguitas---lin-manuel-miranda-by-adonay-guedes",
      "where-you-are-from-moana---lin-manuel-miranda-where-you-are-easy",
      "aaron-burr-sir",
      "lauren-s-interlude",
      "the-family-madrigal-from-encanto---lin-manuel-miranda-simplified-for-kids-beginners-piano",
    ],
    composerBirthYear: 1980, // Lin-Manuel Miranda was born in 1980
    genre: "Musical Theatre", // Musical theatre music
    style: "Broadway", // Broadway-style musical compositions
    country: "USA",
  },
  {
    slug: "three_part_harmony",
    midis: ["yksin-op.29b-no.4---toivo-kuula", "ekialde-dantza"],
  },
  {
    slug: "dario_marianelli",
    midis: [
      "Dawn_Pride_and_Prejudice",
      "liz-on-top-of-the-world",
      "your-hands-are-cold-from-pride-and-prejudice-2005-soundtrack",
      "elegy-for-dunkirk---dario-marianelli",
    ],
    composerBirthYear: 1963, // Dario Marianelli was born in 1963
    genre: "Film Score", // Known for composing film scores
    style: "Orchestral", // Marianelli is recognized for his orchestral and emotive compositions
    country: "Italy", // Italian composer
  },
  { slug: "robin_beanland", composerBirthYear: 1968, country: "UK", midis: ["bosun-bill---sea-of-thieves"] },
  {
    slug: "enya",
    midis: [
      "watermark-enya",
      "caribbean-blue---enya",
      "a-day-without-rain---enya",
      "only-time---enya",
      "shepherd-moons---enya",
      "fairytale---enya",
    ],
    composerBirthYear: 1961, // Enya was born in 1961
    genre: "New Age", // Enya is a prominent artist in the New Age genre
    style: "Ambient, Celtic", // Known for ambient and Celtic musical influences
    country: "Ireland", // Enya is from Ireland
  },
  {
    slug: "charles_villiers_stanford",
    midis: [
      "stanford-charles-villiers---the-blue-bird",
      "when-mary-thro-the-garden-went---charles-villiers-stanford",
    ],
    composerBirthYear: 1852, // Born in 1852
    genre: "Classical", // Stanford was a classical composer
    style: "Romantic", // His work is typically associated with the Romantic era
    country: "United Kingdom", // Stanford was English
  },
  {
    slug: "2002_band",
    midis: ["suddenly-yours---2002-band", "we-meet-again---2002-band"],
    composerBirthYear: 1960, // Estimated birth year of Randy Copus, used as the band's timeline reference.
    genre: "Pop", // The 2002 band is known for pop music
    style: "Soft Pop", // Their music has a soft pop style
    country: "South Korea", // 2002 was a South Korean band
  },
  {
    slug: "lyle_mays",
    midis: ["lyle-mays-chorinho-arr.-for-solo-piano"],
    composerBirthYear: 1949, // Born in 1949
    genre: "Jazz", // Lyle Mays was a jazz composer and pianist
    style: "Jazz Fusion", // Known for his fusion of jazz with other styles
    country: "USA", // Lyle Mays was American
  },
  {
    slug: "poulenc",
    midis: ["poulenc-melancolie-piano-solo"],
    composerBirthYear: 1899, // Born in 1899
    genre: "Classical", // Poulenc was a classical composer
    style: "20th Century", // His works are characterized by 20th-century classical music styles
    country: "France", // Poulenc was French
  },
  {
    slug: "chinese",
    midis: ["han-gong-chun-li-chun-ri---song-yu-ning", "shan-zhi-gao---song"],
    composerBirthYear: undefined, // The specific composer is unclear for these tracks
    genre: "Traditional Chinese", // The music is traditional Chinese
    style: "Folk", // Folk music style with traditional Chinese instruments
    country: "China", // Likely from China, given the titles
  },
  {slug: 'mykola_dremliuha', composerBirthYear: 1917, country: "Ukraine", midis: ["lirichna-pisnya---mikola-dremlyuga", ]},
  {
    slug: "karel_svoboda",
    midis: [
      "drei-haselnusse-fur-aschenbrodel---karel-svoboda-by-jacroby",
      "n-a-v-s-t-e-v-n-i-c-i",
      "cirkus-humberto",
    ],
    composerBirthYear: 1938, // Born in 1938
    genre: "Film Score", // Known for composing film scores
    style: "Orchestral", // His film scores are typically orchestral
    country: "Czech Republic", // Svoboda was Czech
  },
  {
    slug: "benjamin_wallfisch",
    midis: [
      "a-cure-for-wellness---benjamin-wallfisch",
      "volmer-s-lab-a-cure-for-wellness",
      "magnificent-isn-t-it-a-cure-for-wellness",
      "blade-runner",
      "we-can-fix-this-the-flash-movie.-2023-ost",
    ],
    composerBirthYear: 1976, // Born in 1976
    genre: "Film Score", // Known for composing film scores
    style: "Modern Orchestral", // Modern orchestral style with electronic elements
    country: "United Kingdom", // Benjamin Wallfisch is from the UK
  },
  {
    slug: "takashi_yoshimatsu",
    midis: [
      "waltz-of-rainbow-colored-roses---takashi-yoshimatsu",
      "waltz-in-green---takashi-yoshimatsu-lu-nowarutu",
      "velvet-waltz---takashi-yoshimatsu-berubetutowarutu",

      "yoshimatsu---4-little-dream-songs-ii.-summer---distorted-waltz-on-august",
      "pleiades-dances-book-2---takashi-yoshimatsu",
      "yoshimatsu-waltz-in-obtuse-angle-from-pleiades-dances-ix",
      "yoshimatsu---koo-s-waltz",
      "velvet-waltz---takashi-yoshimatsu-berubetutowarutu-f10dd3",
    ],
    composerBirthYear: 1953,
    country: "Japan",
  },
  {
    slug: "shinichi_osawa",
    midis: [
      "the-last-waltz---banana-fish",
      "liberty---banana-fish",
      "blue-bird---banana-fish",
    ],
    composerBirthYear: 1967,
    country: "Japan",
  },
  {
    slug: "john_kander",
    midis: ["cabaret---john-kander-and-fred-ebb-bb-clarinet-and-piano"],
    composerBirthYear: 1927,
    genre: "Broadway",
    country: "USA",
  },
  {
    slug: "karol_szymanowski",
    midis: [
      "9-preludes-op.1---karol-szymanowski-9-preludes-op.-1-no.-1---karol-szymanowski",
      "9-preludes-op.1---karol-szymanowski",
    ],
    composerBirthYear: 1882,
    style: "Romantic",
    country: "Poland",
  },
  {
    slug: "schubert",
    midis: [
      "marche-militaire---franz-schubert",
      "moments_musicaux_d_780_no_3_in_f_minor",
      // "moments_musicaux_d_780_op_94_no_3_franz_schubert",
      "schubert-impromptu-op.-90-no.-4",
      "serenade---schubert",
      "schubert-liszt---standchen",
      "schubert-waltz-in-b-minor-op.-18-no.-6-d.145",
      "schubert-waltz-in-bb---d.783-op.-33-no.-7",
      "schubert-waltz-in-a-minor-d.924-op.-91a-no.-9",
      "waltz-ndeg-7---op.-18---d.145",
      "36-original-dances-no.-27---franz-schubert",
      "franz-schubert---waltz-in-d-flat-major-op.-9-no.-14",
      "36-originaltanze-d.365---franz-schubert",
      "12-graz-waltzes-ndeg3---schubert",
      "franz-schubert---waltz-in-b-major-d.-145-nr2",
      // "ecossaise-no-3-d.529---franz-schubert",
      "schubert-ecossaise-no.-4-op-18-d.145",
      "schubert-ecossaise-no-8-op-18-d.145",
      "ecossaise-in-c-major-no-8-d.299---franz-schubert",
      "schubert-german-dance-d.783-op.-33-no.-2",
      "german-dance-and-ecossaise-d.643---franz-schubert",
      "schubert---sonata-in-a-op.120-d.664-movement-i",
      "ave-maria-d839---schubert---solo-piano-arrg.",
      'schubert_d960_1',
      "dg__ave-maria-d839---schubert---solo-piano-arrg.",
      "schubert_death_and_maiden_string_quartet",
      "schubert-ecossaise-d.145-op.-18-no.-2",
    ],
    composerBirthYear: 1797,
    genre: "Classical",
    country: "Austria",
  },
  {
    slug: "germaine_tailleferre",
    midis: ["pastorale---marcelle-taillefesse-germaine-tailleferre-1919"],
    composerBirthYear: 1892,
    genre: "Classical",
    country: "France",
  },
  {
    slug: "schubert_op9_d365",
    composerName: "Schubert",
    midis: [
      // simple V I
      // "wima.7e1e-schubert_deut.tanz-d.365.09",
      "schubert_d365_09",
      "wima.e480-schubert_de.-tanz-d.365.25",
      "wima.1124-schubert_de.-tanz-d.365.26",
      "wima.4be9-schubert_de.-tanz-d.365.28",

      // subdominant
      "wima.dc1e-schubert_deut.tanzd365.12", // ii65
      "wima.d5ac-schubert_deut.tanzd365.13", // IV
      "wima.e3f7-schubert_deut.tanzd365.17", // IV
      "wima.3657-schubert_deut.tanzd365.18", // ii

      // minor (relative symmetry)
      "wima.738b-schubert_de.-tanz-d.365.27",
      "wima.01fa-schubert_deut.tanz-d.365.22",

      // modulatory
      "wima.02f6-schubert_deut.tanz-d.365.33",

      "wima.a880-schubert_deut.tanz-d.365.20",
      "wima.67e3-schubert_deut.tanz-d.365.32",

      // V/V and V/vi
      "wima.d719-schubert_atzenbrugger-tanz-d.365.30",
      "wima.8729-deut.tanz-d-365-nr.01",
      "wima.3e58-schubert_deut.tanz-d.365.3",
      "wima.28fc-schubert_de.-tanz-d.365.24", // reverse V/vi

      // V/ii
      "wima.7295-schubert_deut.tanzd365.19",
      "wima.b3a9-schubert_deut.tanz-d.365.06",
      "wima.5ded-schubert_deut.tanzd365.15",
      "wima.30c1-schubert_deut.tanz-d.365.08",

      // V/IV
      "wima.3306-schubert_deut.tanz-d.365.21",
      "wima.5426-schubert_de.-tanz-d.365.23",
      "wima.3fc1-schubert_deut.tanz-d.365.05",
      "wima.ae09-schubert_deut.tanz-d.365.10",
      "wima.8229-schubert_deut.tanz-d.365.11",
      "wima.0384-schubert_deut.tanzd365.16", // V/IV and all

      // nowhere
      "wima.7abe-schubert_deut.tanz-d.365.35",

      // Ger, chromatic
      "wima.8469-schubert_deut.tanz-d.365.34", // Ger
      "wima.eac7-schubert_deut.tanzd365.14",
      "wima.a20b-schubert_deut.tanzd365.36", // very chromatic

      // voice-leading chromatic tones
      "wima.c953-schubert_deut.tanz-d.365.07",

      // diminished
      "wima.41cc-schubert_deut.tanz-d.820.3",
      "wima.52f1-deut.tanz-d.820nr.6",
      "36-originaltaenze-d.365-op.9---no.1---f.schubert",
      "schubert_36_first_waltzes_op9_d365_-c-yogore",
    ],
    composerBirthYear: 1797,
    genre: "Classical",
    country: "Austria",
  },
  { slug: "aaron_parks", composerBirthYear: 1983, country: "USA", midis: ["doors-open---aaron-parks"] },
  {
    slug: "brad_mehldau",
    midis: ["anthropology---brad-mehldau", "i.-waking-up---brad-mehldau"],
    composerBirthYear: 1970,
    genre: "Jazz",
    style: "Post-bop, Contemporary Jazz",
    country: "USA",
  },
  {
    slug: "aziza_mustafa_zadeh",
    midis: [
      "aziza_mustafa_zadeh_dance_of_fire_2010_live_trio",
      "aziza_mustafa_zadeh_dance_of_fire_2010",
      "dance_of_fire_nicola_morali",
      "always---aziza-mustafa-zadeh",
    ],
    composerBirthYear: 1969, // Aziza Mustafa Zadeh was born in 1969
    genre: "Jazz", // She is a jazz pianist and composer
    style: "Fusion, Avant-garde Jazz", // Known for jazz fusion and avant-garde styles
    country: "Azerbaijan", // Born in Baku, Azerbaijan
  },
  {
    // https://musescore.com/user/24069/sets/5098783
    slug: "dvorak",
    midis: [
      "dvorak-symphony-no-6-op-60-iii-scherzo-furiant",
      "Symphony_No9_From_The_New_World_1st_movement_for_piano_solo_",
      "Symphony_No9__From_The_New_World__2nd_movement",
      "Symphony_No.9_From_The_New_World_3rd_movement_Scherzo",
      "Symphony_No9_From_The_New_World_4th_movement__Z_Novho_Svta",
      "antonin-dvorak-serenade-for-string-orchestra-in-e-major-op.22-ii.-tempo-di-valse",
    ],
    composerBirthYear: 1841, // Antonín Dvořák was born in 1841
    genre: "Classical", // He was a classical composer
    style: "Romantic", // Part of the Romantic movement
    country: "Czech Republic", // Born in what is now the Czech Republic
  },
  {
    // https://musescore.com/user/19710/sets
    slug: "beethoven",
    midis: [
      "sonatina_in_g_beethoven_anh_5_no_1_beethoven",

      "beethoven-symphony-no.-5-1st-movement-piano-solo",

      "beethoven---sonata-in-f-minor-op.2-no.1-movement-i",
      "beethoven_sonata_in_f_minor_op_2_no_1_movement_i",
      "beethoven_sonate_02_hisamori",
      "piano_sonata_no_3_in_c_major_op_2_no_3_ludwig_van_beethoven_piano_sonata_no_3_in_c_major_op_2_no_3_complete",
      "beethoven_sonate_5_1st",
      "beethoven_sonata_8_pathetique_op_13_mov_1",
      "beethoven_sonata_in_g_op_14_no_2_movement_i",
      "beethoven_op_22_sonata_11_mov_1",
      "Sonate_No._14_Moonlight_1st_Movement",
      "moonlight_sonata_ludwig_van_beethoven_piano_solo",
      "sonata-no.-14-moonlight-2nd-movement",
      "Sonate_No._14_Moonlight_3rd_Movement",
      "moonlight_sonata_14_mov_3_bernd_krueger",
      "sonate-no.-17-tempest-3rd-movement",
      "sonate-no.-19-1st-movement",
      "sonate-no.-19-2nd-movement",
      "beethoven---piano-sonata-no.-20-in-g-major-op.-49-1st-movement",
      "sonate-no.-20-2nd-movement",
      "beethoven_sonata_26_op81a_mov1_les_adieux",
      "beethoven_sonata_27_opus90_1",
      "beethoven_piano_sonata_n32_op111_mov1",


      "beethoven_trio_for_clarinet_cello_and_piano_no_4_op_11_2nd_movement",
      "Fr_Elise",

      "bagatelle_in_g_minor_op_119_no_1_ludwig_van_beethoven_16_07_1770_26_03_1827_piano_solo",
      "beethoven---bagatelle-no.-4-in-a-major-op.-119",
      "beethoven---bagatelle-in-a-minor-no.-9---op.-119",
      "beethoven---bagatelle-in-a-major-no.-10---op.-119",
      "bagatelle-op.-119.-no-2---ludwig-van-beethoven",
      "bagatelle-op.119-no.5-beethoven",
      "bagatelle-n1-op.119---ludwig-van-beethoven",
      "~beethoven-virus",
      "beethoven-12-minuets-woo-7-no-1",
    ],
    composerBirthYear: 1770, // Ludwig van Beethoven was born in 1770
    genre: "Classical", // Beethoven bridged the Classical and Romantic eras, but is primarily associated with Classical music
    style: "Romantic", // Beethoven's later works, particularly from his middle period onward, are often considered Romantic
    country: "Germany", // Beethoven was German (born in Bonn, which was part of Electorate of Cologne, now Germany)
  },
  {
    slug: "einaudi",
    midis: [
      "the_earth_prelude_ludovico_einaudi_piano_solo",
      "ludovico-einaudi-una-mattina",
    ],
    composerBirthYear: 1955, // Ludovico Einaudi was born in 1955
    genre: "Classical", // Modern classical music
    style: "Minimalism, 21st Century Piano", // Known for Minimalism and contemporary classical style
    country: "Italy", // Born in Italy
  },
  {
    slug: "michel_petrucciani",
    composerBirthYear: 1962,
    country: "France",
    midis: ["home-1998-solo-live-transcription---michel-petrucciani"],
  },
  {slug: 'nikolay_rakov', midis: ["nikolai-rakov-vocalise-piano", ]},
  {
    slug: "andrey_petrov",
    midis: [
      "a_naposledok_ya_skazhu",
      "sluzhebnyy_roman",
      "osinnie-listya-full-version---b.-mokrousov",
      "ya-shagayu-po-moskve---a.-petrov",
      "uvertyura--a.-petrov",
      "ranok-morning---a.-petrov",
      "poyizd-the-train---a.-petrov",
      "pisnya-pro-pogodu---a.-petrov",
      "a-cygan-idyot",
      "and-the-gypsy-is-coming-a-cygan-idet",
      "pisnya-pro-druga---a.-petrov",
      "waltz-from-beware-of-the-car----a.-petrov-vals-iz-k-f-beregis-avtomobilya----a.-petrov",
      "moey-dushe-pokoya-net---a.-petrov",
      "pod-laskoy-plyushevogo-pleda",
    ],
    country: "Russia",
    composerBirthYear: 1930,
  },
  {
    slug: "bulgarian_fakebook",
    composerName: null,
    country: "Bulgaria",
    midis: fakebookSettings.flatMap(({ slug }) => slug ? [slug] : []),
  },
  {
    slug: "horo",
    composerName: null,
    midis: [
      "aytoska-rchenica---unknown-aitoska_rachenitsa",
      "backovsko-horo",
      "bakovsko-horo",
      "bavno-horo",
      "bistrica-kopanica",
      "bistrishka-kopanica",
      "bistrishka-kopanitsa",
      "blagoevgradsko-horo",
      "bregovsko-horo-1",
      "bregovsko-horo-2",
      "brestaska-racenica---misc-traditional-brestaska-racenica",
      "bulcenska-racenica",
      "bulchenska-rachenitsa",
      "cecovoto-horo-9-8",
      "celebinsko-horo",
      "cerovska-kopanica",
      "cesto-horo",
      "cetvorno-horo",
      "cetvorno-horo-2",
      "cetvorno-horo-4",
      "chetvorno-horo---sofia",
      "chetvorno-shopsko-horo",
      "chtvorno-horo---misc-traditional",
      "daichovo-horo",
      "daichovo-horo---viacheslav-semyonov",
      "daichovo-horo-2",
      "daichovo-horo-3",
      "daichovo_horo_1",
      "roumen-sirakov-s-daichevo",
      "denjovo-horo",
      "devetorka-samokovsko-horo",
      "drjanovska-racenica-ii",
      "dudino-horo---boris-karlov",
      "dunavsko-horo---diko-iliev-diko-iliev",
      "eleno-mome-elenino-horo",
      "elenska-racenica",
      "elenska-racenica---misc-traditional-elenska-racenica",
      "gankino_horo",
      "gankino_horo_traditionnel_bulgare",
      "gjusevska-racenica",
      "glavinishko-cetvorno",
      "gr-uan-vcarsko-horo",
      "gr-uan-vcarsko-horo-1",
      "gr-uan-vcarsko-horo-2",
      "hanukah-in-santa-monica---tom-lehrer-8bbe875464c17f6faa9a162192557cf1a17a257d-2",
      "ivailovsko-horo-in-c",
      "kemensko-horo",
      "kojovo-horo",
      "kolev-s-kopanitsa",
      "koljovo-horo",
      "konushenska-rchenica---konushenski-orkestr",
      "kopanica",
      "kopanitsa",
      "kopanitsa-a-la-turka",
      "krajdunavsko-horo",
      "krivo-horo",
      "krivo_sadovsko_horo",
      "kulsko-horo",
      "kulsko-horo-1",
      "kulsko-horo-2",
      "lazarsko-horo",
      "lazarsko-horo-1",
      "lomka-po-lomka-kasapsko-horo",
      "malisevsko-horo",
      "mihaiylovgradsko-horo",
      "misino-horo",
      "momino-horo",
      "mr-zvonsky-s-kopanica",
      "novoselsko-kopanica",
      "paidushko-choro",
      "paidushko-horo",
      "paidushko-horo-2",
      "paidusko-horo",
      "pajdusko-horo",
      "pamela-s-ruchenitsa",
      "pasard-vzijska-kopanica",
      "pernishka-rchenica---ibro-lolov",
      "pravo-horo-version-2",
      "rachenica-for-three",
      "rachenitsa",
      "rachenitsa-1",
      "rachenitsa-2",
      "radino-horo",
      "radomirsko-horo",
      "sandansko-horo",
      "sandansko-horo-1",
      "satovcensko-horo",
      "serbian-racenica",
      "severnyashka-racenica",
      "seymour_blagoevgradsko_horo",
      "seymour_cekurjankino_horo",
      "seymour_drjanovska_rachenica",
      "seymour_elenska_rachenica",
      "seymour_gjusevska_rachenica",
      "shopska-rachenitsa",
      "sitno-krajdunavsko-horo",
      "smeceno_horo",
      "starceska-racenica",
      "suleman-s-kopanitsa",
      "svatbarska-racenica---bulgarien",
      "svatbarska-rachenitsa",
      "svornato-horo",
      "traditional-music---petrunino-horo",
      "traditional_music_plevensko_daichovo_horo",
      "trakijska-rachenica",
      "trakiyska-rchenica",
      "varnensko-horo",
      "vcekurjankino-horo",
      "vcerkesko-horo-3",
      "veselinovo-horo",
      "veselinovo-horo-1",
      "veselinovo-horo-2",
      "veselinovo-horo-3",
      "yareshko-horo",
      "sandansko-oro",
      "seymour_jambolsko_pajdushko",
      "seymour_paidushko",
      "seymour_pajdusko_oro",
      "bavno-oro",
      "dospatsko-oro---misc-tunes",
      "gankino",
      "gankino-2",
      "kasapsko",
      "maricensko",
      "chetvorno_shopsko_fixed",
      "daichovo-chara",
      "daichovo-hora",
      "arnautsko-horo",
      "bulchenska-rachenitsa----piano-tutorial",
      "bulgarian-dances-balkan-brass-elenino-horo-no.1",
      "djinovsko-horo",
      "dospatsko-choro",
      "dospatsko-horo",
      "dospatsko-oro",
      "dospatsko-oro---misc-tunes-dospatsko-horo",
      "ekizliisko-horo",
      "filipovsko-horo",
      "gankino-horo---misc-tunes",
      "gankino-horo---misc-tunes-gankino-horo",
      "gergebunarsko-horo",
      "greece---makedonikos-horos",
      "kopanitsa-1",
      "krivo-horo-1",
      "krivo-ihtimansko-horo",
      "lyavo-horo",
      "makedonsko-horo",
      "makedonsko-horo-01-c-moll-leadsheeet-alt-saxophon-1-1",
      "malisjevsko-horo",
      "mominsko-horo",
      "mominsko-horo-1",
      "novozagorsko-horo",
      "petrunino-horo-muse3",
      "pravo-horo-3",
      "pravo-horo",
      "pravo-trakijsko-horo-1",
      "seymour_daichovo_horo",
      "shenovo-horo---maksim-band-shonovo-horo---maksim-band-shenovo-horo-basset-clarinet",
      "sopsko-horo",
      "sopsko-horo----piano-tutorial",
      "strandzhansko-horo-3",
      "vidinsko-horo",
      "elenino-horo",
      "pernishka-rchenica---ibro-lolov----piano-tutorial",
      "pravo-horo-straight-choro",
      "smeseno_horo",
    ],
    country: "Bulgaria",
  },
  {
    slug: "franz_xaver_gruber",
    midis: ["stille-nacht-heilige-nacht-the-1818-original-silent-night"],
    composerBirthYear: 1787,
    country: "Austria",
    genre: "Classical",
    style: "Romantic",
  },
  {
    slug: "r_bryan_anthony",
    country: "USA", // Best guess; country not independently confirmed.
    midis: [
      "away-in-a-manger-by-william-j.-kirkpatrick-arranged-by-r-bryan-anthony",
      "silent-night-holy-night-piano-solo---arranged-by-r-bryan-anthony",
    ],
    composerBirthYear: 1980,
    style: "Modern Jazz",
  },
  {
    slug: "ernest_shand",
    midis: [
      "andante-espressivo-op-60---shand-ernest",
      "songes-d-ete-op-95---shand-ernest",
    ],
    composerBirthYear: 1868,
    genre: "Classical Guitar",
    country: "UK",
  },
  {
    slug: "william_j_kirkpatrick",
    midis: [
      "away-in-a-manger-cradle-song",
      "crown-him-with-many-crowns-kirkpatrick---wm.-j.-kirkpatrick",
    ],
    composerBirthYear: 1838,
    country: "Ireland, USA",
    genre: "Classical",
    style: "Hymn",
  },
  {
    slug: "franz_gordon",
    composerBirthYear: 1971, // Estimated birth year for timeline placement; unverified.

    country: "Sweden",
    midis: [
      "the-french-library---franz-gordon",
      "song-for-johanna---franz-gordon",
    ],
  },
  {
    slug: "kevin_kern",
    country: "USA",
    midis: [
      // diatonic major
      "kevin-kern---through-the-arbor",
      "remembering-the-light---kevin-kern",
      "kevin-kern-the-silence-of-knowing",
      "kevin-kern-through-your-eyes",

      // chromatic major
      "sundial-dreams---kevin-kern",
      "the-enchanted-garden-kevin-kern",
      "pastel-reflections---kevin-kern",
      "always-near---kevin-kern",
      "dance-of-the-dragonfly",
      "endless-blue-sky---kevin-kern",

      // minor
      "pearls-of-joy---kevin-kern",
      "fairy-wings---kevin-kern",
      "the-winding-path---kevin-kern",
    ],
    genre: "New Age",
    composerBirthYear: 1958,
  },
  {
    slug: "tetris_theme_a",
    midis: [
      "tetris---ukulele",
      "tetris-type-a",
      "tetris-theme-korobeniki-easy-to-play",
      "korobeiniki-simple",
      "tetris-theme---impossible-piano",
      "Tetris_Theme",
      "Kyle_Landrys_Tetris_Theme_Variations_for_Piano_SoloKorobeiniki",

      "tetris---very-accessible-arrangement-w-intermediate-options",
      "tetris-theme-for-piano",
      "tetris-theme",
      "tetris-theme---epic-piano-arrangement",
      "tetris-theme-a",
      "tetris-theme---very-hard",
      "tetris-duet-ukulele",
      "tetris---theme-a---ukulele-tab",
      "korobeiniki-tetris",
      "tetris-ragtime",
      "murican-tetris-.rag...",
      "tetris---a-theme-with-variations",
      "korobeiniki-tetris-theme",
      "tetris-remix",
      "tetris-medley",
      "korobeiniki_tetris_theme_piano_tiles_version",
      "murican-tetris-.rag",
      "tetris",
      "tetris-korobeiniki-tango",
      "tetris-korobeiniki---tango",
    ],
  },
  {
    slug: "paul_de_senneville",
    midis: [
      "mariage-d-amour---paul-de-senneville-marriage-d-amour",
      "ballade-pour-adeline---richard-clayderman",
      "moon-tango---r.-clayderman",
      "les-fleurs-sauvages---richard-clayderman",
      "souvenirs-d-enfance---richard-clayderman",
      "concerto-des-etoiles",
      "a-comme-amour-by-paul-de-senneville-arranged-richard-clayderman-for-piano",
      "nostalgy-by-olivier-toussaint-arranged-richard-clayderman-for-piano",
      "jardin-secret-by-paul-de-senneville-arranged-richard-clayderman-for-piano",
      "lyphard-melody---richard-clayderman",
      "dolannes-melody--richard-clayderman",
      "les-premiers-sourires-de-vanessa-by-richard-clayderman-for-piano",
      "coeur-fragile",
      "lettre-a-ma-mere",
      "coup-de-coeur-coup-de-coeur-serenade-de-l-etoile--richard-clayderman",
      "les-oiseaux-tristes-du-zuiderzee",
      "triste-coeur",
      "concerto-pour-une-jeune-fille-nommee-je-t-aime",
      "la-fuite-du-temps-by-richard-clayderman-for-piano",
      "hungarian-sonata---paul-de-senneville",
      "voyage-a-venice---richard-clayderman",
      "couleur-tendresse",
      "revivre-sa-vie--richard-clayderman",
      "eden-is-a-magic-world---paul-de-senneville-and-oliver-toussaint",
      "promenade-dans-les-bois",
      "murmures-murmullos",
      "concerto-la-madrague----paul-de-senneville-jean-baudlot",
      "le-deuxieme-slow----paul-de-senneville-jean-baudlot",
      "eleana",
      "hungarian-sonata",
      "Mariage_dAmour",
    ],
    composerBirthYear: 1933,
    genre: "Easy Listening, Intrumental Pop", // Known for his romantic and easy-listening style
    country: "France", // Born in Paris, France
  },
  {
    slug: "marc_streitenfeld",
    midis: [
      "honoring-the-dead---marc-streitenfeld",
      "american-gangster-frank-lucas---marc-streitenfeld",
      "the-grey",
    ],
    composerBirthYear: 1968, // Marc Streitenfeld was born in 1968
    genre: "Film Score", // Known for composing film scores
    style: "Orchestral, Cinematic", // His style is orchestral and cinematic
    country: "Germany", // Born in Frankfurt, Germany
  },
  {
    slug: "brian_eno",
    midis: [
      "music_for_airports_1_1-eno",
      "by-this-river---brian-eno",
      "harold-budd-brian-eno---not-yet-remembered",
      "blonde-by-roger-and-brian-eno",
    ],
    composerBirthYear: 1948, // Brian Eno was born in 1948
    genre: "Ambient, Electronic", // Known for ambient and electronic music
    style: "Ambient, Experimental", // Pioneer of ambient music and experimental sound
    country: "UK", // Born in England
  },
  {
    slug: "campyfire",
    midis: ["greed---campyfire", "nut-cracker-march---arsenal-emote-music"],
    composerBirthYear: 2000, // Estimated birth year for timeline placement; unverified.
    genre: "Electronic", // Electronic music
    style: "Chiptune, Lo-fi", // Lo-fi and chiptune elements are present in their music
    country: "USA", // Best guess; country not independently confirmed.
  },
  {
    slug: "gabriele_traietti",
    midis: ["a-trip-to-rapture-i-in-the-bathysphere"],
    composerBirthYear: 1990, // Estimated birth year for timeline placement; unverified.
    genre: "Electronic", // Likely an electronic artist based on the music
    style: "Ambient, Soundtrack", // The track suggests a cinematic and ambient style
    country: "Italy", // Best guess; country not independently confirmed.
  },
  {
    slug: "lofi",
    midis: ["cool-lofi-hip-hop-song"],
    composerBirthYear: undefined, // No specific birth year for this genre
    genre: "Lo-fi Hip Hop", // The genre is lo-fi hip hop
    style: "Chill, Instrumental", // Lo-fi is typically chill and instrumental
    country: undefined, // Country not available
  },
  {
    slug: "horace_silver",
    midis: [
      "song-for-my-father---horace-silver",
      "senor-blues",
      "nica-s-dream",
      "nica-s-dream.1",
    ],
    composerBirthYear: 1928, // Horace Silver was born in 1928
    genre: "Jazz", // A legendary jazz pianist and composer
    style: "Hard Bop", // Known for the hard bop style of jazz
    country: "USA", // Born in the United States
  },
  {
    slug: "mulatu_astatke",
    midis: ["yekermo_sew_-_mulatu_astatke-no-acc"],
    composerBirthYear: 1943, // Mulatu Astatke was born in 1943
    genre: "Jazz, Ethio-jazz", // Known for Ethio-jazz, a fusion of jazz and traditional Ethiopian music
    style: "Fusion, Ethio-jazz", // Pioneer of Ethio-jazz
    country: "Ethiopia", // Born in Addis Ababa, Ethiopia
  },
  {
    slug: "kanye_west",
    midis: [
      "runaway---kanye-west-ramin-djawadi-arr.-by-alex-patience",
      "kanye-west-homecoming-piano-cover",
    ],
    composerBirthYear: 1977,
    genre: "Hip-hop",
    country: "USA",
  },
  {
    slug: "ramin_djawadi",
    midis: [
      // "Game_of_Thrones_Easy_piano",
      "game-of-thrones-main-piano",
      "light-of-the-seven---ramin-djawadi-complete-transcription",
      "the-night-king---ramin-djawadi",
      "ramin-djawadi---a-lannister-always-pays-his-debts-piano",
      "exit-music-for-a-film---ramin-djawadi-exit-music-for-a-film",
      "game-of-thrones-easy-piano",
    ],
    composerBirthYear: 1973, // Ramin Djawadi was born in 1973
    genre: "Film Score, Classical", // Known for his film scores
    style: "Orchestral, Cinematic", // Orchestral and cinematic style, particularly in soundtracks
    country: "Germany", // Born in Germany
  },
  {
    slug: "vivaldi",
    midis: [
      "vivaldi---summer---piano",
      "vivaldi---winter-rousseau-version-original",
      "dg__antonio-vivaldi---rv-128",
      "Vivaldi_-_Summer__The_Four_Seasons__-_Rousseau",
      "vivaldi_summer_part1",
      "vivaldi_summer_part2",
      "vivaldi_summer_part3",
      "summer---third-movement",
    ],
    composerBirthYear: 1678,
    genre: "Classical",
    style: "Baroque",
    country: "Italy",
  },
  {
    slug: "coldplay",
    midis: [
      "Viva_La_Vida_Coldplay",
      "the-scientist---coldplay-piano-arrangement",
      "clocks---coldplay",
      "fix-you---coldplay",
      "viva-la-vida---coldplay-viva-la-vida---coldplay",
    ],
    composerBirthYear: 1977,
    genre: "Pop, Pop Rock, Alternative Rock",
    country: "UK",
  },
  {
    slug: "brad_breeck",
    midis: [
      "Gravity_Falls_Opening",
      "gravity-falls-theme-easy-piano-version-digital-sheet-music",
      "gravity-falls---weirdmageddon-theme",
      "eda-s-requiem---brad-breeck-piano",
      "we-ll-meet-again---gravity-falls",
    ],
    composerBirthYear: 1978,
    genre: "Animation",
    country: "USA",
  },
  {
    slug: "bruno_mars",
    midis: [
      "when-i-was-your-man---bruno-mars-600e3a",
      "bruno-mars-leave-the-door-open",
      "die-with-a-smile---lady-gaga-bruno-mars",
      "when-i-was-your-man-by-bruno-mars",
      "Bruno_Mars_When_I_was_your_man",
      "when-i-was-your-man",
      "when-i-was-your-man---bruno-mars",
    ],
    composerBirthYear: 1985,
    genre: "Pop",
    country: "USA",
  },
  {
    slug: "luo_ni",
    midis: [
      "g-minor-bach-original",
      "crazy-pharaoh",
      "miss-fox-piano-tiles-2",
      "childhood-piano-tiles-2",
    ],
    composerBirthYear: 1980,
    genre: "Music Game",
    country: "China",
  },
  {
    slug: "congfei_wei",
    midis: [
      "bluestone-alley-piano-tiles-2",
      "aurora---congfei-wei-piano-tiles-2",
      "monochrome-filter",
      "don-t-be-shy---congfei-wei-from-pocket-3d-world",
      "ji-mu-sen-lin-forest-of-blocks---wei-cong-fei-congfei-wei",
    ],
    composerBirthYear: 1992,
    genre: "Video Game Music",
    country: "China",
  },
  {
    slug: "toshifumi_hinata",
    midis: [
      "reflections---ri-xiang-min-wen-toshifumi-hinata",
      "menuet---toshifumi-hinata-piano-and-violin-duet",
      "epilogue---toshifumi-hinata",
      "sarah-menuet---toshifumi-hinata-from-sarah-s-crime",
    ],
    composerBirthYear: 1955,
    country: "Japan",
  },
  {
    slug: "syml",
    composerBirthYear: 1983,
    country: "USA",
    midis: [
      "i-wanted-to-leave---syml",
      "bright-as-ever---syml",
      "wildfire---syml",
    ],
  },
  {
    slug: "laura_shigihara",
    midis: [
      "plants-vs-zombies-grasswalk",
      "crazy-dave-intro-theme---laura-shigihara-from-plants-vs.-zombies",
      "loonboon---laura-shigihara-arranged-by-piano-keyng",
      "moongrains---laura-shigihara",
      "plants-vs-zombies---watery-graves",
      "to-the-moon-for-river-johnny-s-version-48aa2a",

      "yours-rakuen-by-laura-shgihara", // vocal
      "morizora-s-cave-rakuen",
    ],
    composerBirthYear: 1980,
    genre: "Music Game",
    country: "US, Japan",
  },
  {
    slug: "yosuke_yamashita",
    composerBirthYear: 1942,
    midis: [
      "never-ending-saga---yosuke-yamashita",
      "hikari-e---franchouchou-hikari-e---yosuke-yamashita-zombieland-saga",
      "ookami-blues-tv-size---seton-academy-ed",
    ],
    country: "Japan",
  },
  { slug: "bobby_darin", composerBirthYear: 1936, country: "USA", midis: [] },
  {
    slug: "christopher_larkin",
    midis: [
      "hollow-knight-main-theme---christopher-larkin",
      "greenpath---christopher-larkin",
      "sealed-vessel---christopher-larkin",
      "the-grimm-troupe---christopher-larkin",
      "soul-sanctum---christopher-larkin",
      "crossroads---christopher-larkin-hollow-knight",
      "dirtmouth---christopher-larkin-hollow-knight-7e5846",
      "hive-knight---christopher-larkin-hive-knight---christopher-larkin",
      "broken-vessel---christopher-larkin---theme-from-hollow-knight-for-piano",
      "dirtmouth---christopher-larkin-hollow-knight",
    ],
    composerBirthYear: 1992,
    genre: "Video Game Music",
    country: "Australia",
  },
  {
    slug: "jose_asuncion_flores",
    midis: [
      "panambi-vera---manuel-ortiz-guerrero-y-jose-asuncion-flores",
      "nde-rendape-aju-jose-a-suncion-flores-manuel-ortiz-guerrero",
    ],
    composerBirthYear: 1904,
    genre: "Guarania",
    country: "Paraguay",
  },
  { slug: "norihiro_tsuru", composerBirthYear: 1959, country: "Japan", midis: ["norihiro-tsuru---last-carnival"] },
  {
    slug: "fujii_kaze",
    midis: [
      "shinunoga-e-wa---fujii-kaze-si-nunogaiiwa",
      "matsuri---fujii-kaze",
    ],
    country: "Japan",
    genre: "J-Pop",
    composerBirthYear: 1997,
  },
  {
    slug: "kazumi_totaka",
    midis: [
      "mii-channel-piano",
      "wii-sports-theme-piano",
      "wii-shop-theme-piano-solo",
      "main-theme---animal-crossing-new-horizons",
      "kazumi-totaka---k.k.ragtime-animal-crossing",
      "bubblegum-k.k",
      "animal-crossing-the-roost-piano-cover",
    ],
    composerBirthYear: 1967,
    genre: "Video Game Music",
    country: "Japan",
  },
  {
    slug: "hirokazu_tanaka",
    midis: [
      "overworld-from-kid-icarus---hirokazu-tanaka",
      "adobansuadobentiya-pokemon-ag-japanese-op1-piano---hirokazu-tanaka",
    ],
    composerBirthYear: 1957,
    country: "Japan",
    genre: "Video Game Music",
  },
  {
    slug: "tony_ann",
    composerBirthYear: 1994,
    country: "Canada",
    midis: [
      "icarus---tony-ann",
      "experience-flows-in-you---tony-ann",
      "rain---tony-ann",
      "my-neighbour-s-car-alarm",
    ],
  },
  { slug: "akeboshi", composerBirthYear: 1978, country: "Japan", midis: ["wind-piano-sheet-music-naruto-ending-1"] },
  {
    slug: "kohei_tanaka",
    midis: [
      "one-piece---bink-s-sake---kohei-tanaka",
      "overtaken---kohei-tanaka-overtaken-one-piece---kohei-tanaka",
      "if-you-live-one-piece-ost-bgm---kohei-tanaka-maranoch",
    ],
    composerBirthYear: 1954,
    country: "Japan",
    genre: "Video Game Music",
  },
  {
    slug: "hidenori_maezawa",
    midis: [
      "prelude---castlevania-iii",
      "aquarius---castlevania-iii-dracula-s-curse",
      "alien-lair",
      "stage-1-jungle",
    ],
    composerBirthYear: 1958,
    country: "Japan",
    genre: "Video Game Music",
  },
  {
    slug: "koji_kondo",
    midis: [
      "legend-of-zelda-main-theme-score",
      "Legend_of_Zelda_Great_Fairy_Fountain",
      "Super_Mario_Bros_Main_Theme",
      "Zeldas_Lullaby",
      "ocarina-of-time-lost-woods-piano",
      "gerudo-valley",
      "super-mario-galaxy---rosalina-in-the-observatory---piano",
      "super-mario-world-athletic-theme",
      "yoshi-s-island---athletic-theme",
      "main-theme---legend-of-zelda",
      "super_mario_bros_2_usa_overworld_theme_in_ragtime",
      "the-legend-of-zelda-main-theme-easy",
      "zelda-s-lullaby-the-legend-of-zelda-ocarina-of-time---easy-version",
    ],
    composerBirthYear: 1961,
    genre: "Video Game Music",
    country: "Japan",
  },
  {
    slug: "imagine_dragons",
    midis: ["demons-imagine-dragons", "Believer_-_Imagine_Dragons"],
    composerBirthYear: 1984,
    country: "USA",
    genre: "Rock",
  },
  { slug: "adele", composerBirthYear: 1988, country: "UK", midis: ["someone-like-you", "easy-on-me---adele",
      "adele---skyfall",
      "someone-like-you-instrumental",
      "Someone_Like_You_easy_piano",
    ] },
  {
    slug: "parov_stelar",
    composerBirthYear: 1974,
    country: "Austria",
    midis: [
      "booty-swing---parov-stelar",
      "chambermaid-swing---parov-stelar---piano-notes",
      "catgroove-piano-solo",
      "all-night",
      "mojo-radio-gang---parov-stelar-parov-stelar---mojo-radio-gang-all-piano",
    ],
  },
  {
    slug: "hans_zimmer",
    composerBirthYear: 1957,
    country: "Germany",
    midis: [
      "Interstellar",
      "molossus---batman-begins",
      "eptesicus---batman-begins",
      "antrozous---batman-begins",
      "tennessee-piano---in-c-major-a-minor",
      "davy_jones_theme",
    ],
  },
  {
    slug: "chris_allen",
    composerBirthYear: 1970, // Estimated birth year for timeline placement; unverified.
    country: "UK", // Best guess; country not independently confirmed.
    midis: ["nurture-piano---in-eb-major-c-minor"],
  },
  { slug: "bo_en", composerBirthYear: 1991, country: "UK", midis: ["bo-en---my-time", "tussle-among-trees---bo-en",
      "my-time-oyasumi-bo-en",] },
  {
    slug: "pedro_silva",
    composerBirthYear: 1986, // Estimated birth year for timeline placement; unverified.
    country: "USA",
    midis: [
      "Omori_Duet",
      "omori---gator-gambol---ost-no.-103---pedro-silva",
      "omori---sugar-star-planetarium---ost-no.-21---pedro-silva",
      "by-your-side.---omori",
      "omori-ost---006---let-s-get-together-now---pedro-silva",
      "a-home-for-flowers-tulip---pedro-silva",
    ],
  },
  {
    slug: "chikayo_fukuda",
    composerBirthYear: 1971,
    country: "Japan",
    midis: [
      "solatorobo-ost_re-coda",
      "mau---the-bower-from-solatorobo-red-the-hunter",
      "solatorobo--slums-of-basset",
      "yasashii-ryoute---chikayo-fukuda",
      "he-who-howls-and-rages",
    ],
  },
  {
    slug: "toshio_masuda",
    composerBirthYear: 1959,
    country: "Japan",
    midis: [
      "sadness-and-sorrow-for-piano-solo",
      "afternoon-of-konoha---toshio-masuda",
      "tenten-s-theme---naruto",
      "the-raising-fighting-spirit---toshio-masuda---jarvis-phan",
      "gaara-s-childhood-theme---toshio-masuda",
      "Sadness_and_Sorrow",
    ],
  },
  {
    slug: "go_ichinose",
    composerBirthYear: 1969,
    country: "Japan",
    midis: [
      "littleroot-town---pokemon-oras-for-piano",
      "national-park---pokemon-gold-silver-junichi-masuda-go-inchinose-transcribed-by-onakaru",
      "national-park---pokemon-gold-silver-junichi-masuda-go-inchinose-transcribed-by-onakaru-e17a92",
    ],
  },
  {
    slug: "brian_crain",
    composerBirthYear: 1961,
    country: "USA",
    midis: [
      "song-for-sienna",
      "butterfly-waltz---brian-crain",
      "at-the-ivy-gate---brian-crain",
      "dream-of-flying---brian-crain",
      "wind---brian-crain-piano-and-violin-duet-please-see-videoscore",
      "dream-of-dreams---brian-crain",
    ],
  },
  {
    slug: "dan_salvato",
    composerBirthYear: 1989,
    country: "USA",
    midis: [
      "doki-doki-literature-club-ost---your-reality",
      "okay-everyone---dan-salvato-okay-everyone",
      "my-confession---dan-salvato-my-confession-ddlc",
      "ohayou-sayori---dan-salvato-ohayou-sayori-ddlc",
      "play-with-me---dan-salvato---doki-doki-literature-club",
      "i-still-love-you",
      "poem-panic---ddlc",
      "daijoubu---doki-doki-literature-club",
      "my-feelings",
      "dreams-of-love-and-literature",
      "my-song-your-note-piano---dan-salvato",

      "your-obnoxious-reality---your-reality-but-sadder", // this piece does not exist!,
      "play-with-me---ddlc",
      "sayo-nara",
    ],
  },
  {
    slug: "requiem_for_a_dream",
    midis: [
      "requiem-for-a-dream-easy",
      "requiem-for-a-dream-easy-version",
      "Requiem_for_a_Dream",
      "dying-dream-arrangement-by-reik",

      "lux-aeterna---clint-mansell-my-arrangment-of-requiem-of-a-dream",
      "requiem-for-a-dream-4hands-v1",
      "requiem-for-a-dream-very-difficult",
    ],
  },
  {
    slug: "clint_mansell",
    composerBirthYear: 1963,
    country: "UK",
    midis: [
      "Requiem_for_a_Dream",
      "dying-dream-arrangement-by-reik",
      "the-last-man-by-clint-mansell",
      "leaving-earth---mass-effect-3",
      "first-sleep---clint-mansell",
      "memories-someone-we-ll-never-know",
      "requiem-for-a-dream---clint-mansell-requiem-for-a-dream",
    ],
  },
  {
    slug: "yanni",
    midis: [
      "yanni---one-man-s-dream",
      "nostalgia---yanni-live-at-the-acropolis-live-the-symphony-concerts-1993",
      "marching-season-yanni-piano-solo",
    ],
    similarTo: ["paul_de_senneville"],
    composerBirthYear: 1954,
    country: "Greece",
  },
  {
    slug: "yann_tiersen",
    country: "France",
    midis: [
      "Yann_Tiersen_Amelie",
      "rue-des-cascades---yann-tiersen",
      "tiersen-yann----j-y-suis-jamais-alle",
      "les-jours-triste",
      "la-valse-d-amelie-piano",
      "la-noyee---yann-tiersen-la-noyee",
      "a-quai---yann-tiersen",
      "le-moulin---yann-tiersen",
      "la-dispute---yann-tiersen",
      "l-autre-valse-d-amelie---yann-tiersen-l-autre-valse-d-amelie",
      "comptine-d-un-autre-ete-l-apres-midi---yann-tiersen",
      "j-y-suis-jamais-alle-i-ve-never-been-there",
    ],
    composerBirthYear: 1970,
  },
  {
    slug: "michael_giacchino",
    composerBirthYear: 1967,
    country: "USA",
    midis: [
      "Disney_Pixar_Up_Theme",
      "imperial-suite---michael-giacchino-~piano~",
      "catwoman---michael-giacchino",
      "ratatouille-main-theme---michael-giacchino",
      "spider-man-far-from-home-suite---michael-giacchino-piano-arrangement",
      "Michael_Giaccino_Married_Life",
    ],
  },
  {
    slug: "fkj",
    midis: [
      "fee-just-piano-version---fkj",
      "way-out---fkj",
      "meeting-again-in-the-void-just-piano-version---fkj",
      "sundays-just-piano-version---fkj---fkj",
      "tui---fkj-tui",
      "last-hour-just-piano-version---fkj",
      "does-it-exist---fkj",
      "ylang-ylang---fkj-transcribed-by-lilroo",
      "10-years-ago---fkj",
      "pe---fkj",
      "pe---fkj-just-piano-version",
    ],
    genre: "Lofi",
    composerBirthYear: 1990,
    country: "France",
  },
  {
    slug: "benny_goodman",
    composerBirthYear: 1909,
    country: "USA",
    midis: ["sing-sing-sing-1938-carnegie-hall-piano-transcription"],
  },
  {
    slug: "mac_miller",
    midis: [
      "congratulations---mac-miller",
      "good-news---mac-miller---easy-piano",
      "come-back-to-earth-by-mac-miller",
      "circles---mac-miller",
      "everybody---mac-miller-medium-piano",
      "once-a-day---mac-miller",
      "dunno---mac-miller",
    ],
    country: "USA",
    composerBirthYear: 1992,
  },
  {
    slug: "yasuharu_takanashi",
    midis: [
      "fairy-tail-main-theme",
      "fairy-tail-ost---natsu-theme",
      "fairy-tail--past-story",
      "fairy-tail---mirajane-no-theme---yasuharu-takanashi-fairy-tail---mirajane-no-theme---yasuharu-takanashi-mira-s-theme",
      "fairy-tail-sad-theme",
      "dragon-slayer---fairy-tail",
      "fairy-tail-opening-14---fairy-tail-yakusoku-no-hi",
    ],
    country: "Japan",
    composerBirthYear: 1963,
  },
  { slug: "john_stump", composerBirthYear: 1944, country: "USA", midis: ["faerie-s-aire-and-death-waltz"] },

  {
    slug: "taro_umebayashi",
    midis: [
      "yuri-on-ice---piano-theme-full",
      "minako-s-mood-choose-your-costume---taro-umebayashi-yuri-on-ice",
      "serenade-for-two-from-yuri-on-ice",
    ],
    composerBirthYear: 1980,
    country: "Japan",
  },
  // Low-confidence decade estimate, not a verified birth year: piano transcriber active by 2019.
  // https://musescore.com/user/17754756/scores/5659724
  { slug: "jojomk2", composerBirthYear: 1990, midis: ["canon-in-c-jazz-piano-duets"] },
  {
    slug: "hayato_sumino",
    composerBirthYear: 1995,
    country: "Japan",
    midis: [
      "new-birth-tai-dong---hayato-sumino-cateen",
      "let-the-battles-begin-those-who-fight-cateen-version---final-fantasy-vii",
    ],
  },
  {
    slug: "yugo_kanno",
    midis: [
      "Jojo_s_Bizarre_Adventure_Golden_Wind_Giornos_Theme_Ver_2",
      "jolyne-s-theme---yugo-kanno---stone-ocean-piano-solo",
      "jotaro-s-theme---yugo-kanno-blue-devils-2023-marimba---jojo-s-bizarre-adventure",
      "killer-yoshikage-kira-s-theme---jojo-s-bizarre-adventure-part-4-diamond-is-unbreakable---yugo-kanno-quiet-life",
      "josuke-s-theme-for-piano-breakdown",
      "pucci-theme---yugo-kanno-pale-snake-from-jojo-stone-ocean",
    ],
    composerBirthYear: 1977,
    country: "Japan",
  },
  {
    slug: "jule_styne",
    midis: [
      "it-s-been-a-long-long-time---harry-james",
      "let-it-snow---jule-styne",
      "people---jule-styne",
      "cornet-man---bob-merrill",
    ],
    composerBirthYear: 1905,
    country: "USA",
    genre: "Broadway",
  },
  {
    slug: "takahiro_obata",
    composerBirthYear: 1984,
    country: "Japan",
    midis: [
      "isabella-s-lullaby-the-promised-neverland-emotional-anime-on-piano-vol.-2",
      "norman-s-theme-22194",
      "emma-s-sorrow---the-promised-neverland",
      "krone-on-the-gf-string",
      "shoshimin-ost---main-theme---takahiro-obata",
    ],
  },
  {
    slug: "emin_sabitoglu",
    midis: ["ols-m...-bagisla-1989---emin-sabitoglu"],
    composerBirthYear: 1937,
    country: "Azerbaijan",
    similarTo: ["elza_ibrahimova"],
  },
  {
    slug: "mdk",
    composerBirthYear: 1991,
    country: "Canada",
    midis: [
      "press-start",
      "fingerbang---mdk-mdk---fingerbang-piano-solo",
      "dash---mdk",
      "interlaced---mdk",
      "dash-destroyer---mdk",
      "fingerdash",
      "space-invaders---teminite-mdk",
    ],
  },
  {
    slug: "jim_yosef",
    composerBirthYear: 1991,
    country: "Sweden",
    midis: [
      "jim-yosef-link",
      "jim-yosef--firefly",
      "animal---jim-yosef",
      "jim-yosef--eclipse-ncs-release",
    ],
  },
  {
    slug: "bella_ciao",
    midis: [
      "bella-ciao---sad-and-slow-piano-version-arranged-by-rafal-piwowarczuk-la-casa-de-papel",
      "Bella_Ciao",
      "bella-ciao---misc-traditional-bella-ciao-melodie-1-main",
      "bella-ciao-melody",
    ],
  },
  {
    slug: "pedro_tintorer",
    composerBirthYear: 1803,
    country: "Spain",
    midis: [
      "matilde---tintorer-pedro",
      "i-que-place",
      "i-que-gusto",
      "neguita",
      "panchita",
    ],
    genre: "Habanera",
  },
  {
    slug: "danny_baranowsky",
    composerBirthYear: 1984,
    country: "USA",
    midis: [
      "c.h.a.d.-s-lullaby---super-meat-boy",
      "betus-blues---super-meat-boy-hospital-light-world-theme",
      "forest-funk-retro---super-meat-boy",
    ],
  },
  {
    slug: "yehezkel_raz",
    composerBirthYear: 1978, // Estimated birth year for timeline placement; unverified.

    country: "Israel",
    midis: [
      "ballerina---yehezkel-raz",
      "laniakea---yehezkel-raz", // does not exist
      "carousel---yehezkel-raz", // it's called laniakea on youtube
      "continuance---yehezkel-raz",
      "slowly-understanding---yehezkel-raz",
      "breath-in---yehezkel-raz",
      "breath-out---yehezkel-raz",
      "after-you-came---yehezkel-raz",
      "before-you-left---yehezkel-raz", // does not exist
      "closing-time---yehezkel-raz",
      "milestone---yehezkel-raz",
      "early-morning-haze---yehezkel-raz",
      "komorebi-piano-solo-version---yehezkel-raz-andrea-vanzo",
    ],
    similarTo: ["andrea_vanzo"],
  },
  { slug: "johnny_cash", composerBirthYear: 1932, country: "USA", midis: ["Johnny_Cash_Hurt", "folsom-prison-blues.1"] },
  { slug: "led_zeppelin",
    composerBirthYear: 1944, // Timeline reference: Jimmy Page's birth year.
    country: "UK", midis: ["rock-and-roll.3"] },
  {
    slug: "penta_hexa",
    midis: [
      "night-train---philip-glass-arr.-for-solo-piano",
      "philip-glass---floe",
      "team-fortress-2-main-theme---mike-morasky-team-fortress-2-piano-solo",
      "tf2---mannrobics---piano",
      "prelude-etnika---piano-transcription",
      "dry-hands-minecraft",
      "minecraft-title",
      "shake-it-off---taylor-swift",
      "burundi-national-anthem",
      "saren-kowga-jowxtm-goc",
      "yar-jan-ari---komitas-vardapet",
      "target-renegade-main-theme---gari-biasillo",
      "e.ben-tian-e.honda-japan---sutoritohuaitaii-street-fighter-ii-ac---yoko-shimomura",
      "icelandic-dance-op.-11-no.-1---jon-leifs",
      "feather---nujabes",
      "magdalene---akira-yamaoka",
      "boogie-woogie-waltz-zawinul-leadsheet",
      "roberto-cacciapaglia---tema-celeste",
      "flowing---borrtex",
      "triage-at-dawn",
      "something-secret-steers-us",
      "take-me-somewhere-nice---mogwai",
      "backovsko-horo",
      "bakovsko-horo",
      "chetvorno-shopsko-horo",
      "denjovo-horo",
      "glavinishko-cetvorno",
      "seymour_jambolsko_pajdushko",
      "kasapsko",
      "yekermo_sew_-_mulatu_astatke-no-acc",
      "i-still-love-you",
      "laniakea---yehezkel-raz",
      "carousel---yehezkel-raz",
      "continuance---yehezkel-raz",
      "breath-in---yehezkel-raz",
      "breath-out---yehezkel-raz",
      "after-you-came---yehezkel-raz",
      "early-morning-haze---yehezkel-raz",
      "still-dre---variation-composition",
      "stranger-things-theme",
      "kids---kyle-dixon-michael-stein-stranger-things---arranged-by-nana",
      "Alice_DJ_Better_Off_Alone",

      "etude-op.-10-no.-5-black-keys-pentatonic-arrangement",
      "pyos",
      "steve-reich---piano-phase",
      "tipichnaya_vecherinka_s_basseynom",
    ],
  },
  {
    slug: "masaru_yokoyama",
    composerBirthYear: 1982,
    country: "Japan",
    midis: [
      "my-lie-watashi-no-uso---your-lie-in-april",
      "again-your-lie-in-april---masaru-yokoyama",
      "classroom-of-the-elite-season-2-theme---masaru-yokoyama-kana-hashiguchi",
      "presence-otouto-mitai-na-sonzai---your-lie-in-april-si-yue-hajun-noxu",
      "horimiya-ep-4-untitled-track---masaru-yokoyama-please-don-t-go",
      "yi-yu-zhi-xian-qu-yiyu---shi-jie-zhi-wai-sheng-ri-wu-ming-pian-duan-beyond-the-world---heng-shan-ke-yokoyama-masaru",
      "fate-apocrypha-hope---masaru-yokoyama",
      "orange-your-lie-in-april-ed2",
    ],
  },
  {
    slug: "marcin_przybylowicz",
    composerBirthYear: 1985,
    country: "Poland",
    midis: [
      "the-witcher-3---priscilla-s-song",
      "the-witcher-3---geralt-of-rivia",
      "kaer-morhen---the-witcher-3-wild-hunt-ost",
      "hunt-or-be-hunted---the-witcher-3-wild-hunt",
      "sword-of-destiny-the-witcher-3-wild-hunt",
    ],
  },
  {
    slug: "shoji_meguro",
    midis: [
      "beneath-the-mask-piano-arr.---persona-5-royal",
      "velvet-room-theme---aria-of-the-soul---solo-piano",
      "persona-4---heaven",
      "alleycat----persona-5",
      "persona-3---memories-of-you-kimi-no-kioku",
    ],
    composerBirthYear: 1971,
    country: "Japan",
  },
  {
    slug: "osman_zeki_ungor",
    composerBirthYear: 1880,
    country: "Turkey",
    midis: ["istiklal-marsi-turkish-national-anthem"],
  },
  {
    slug: "christian_petzold",
    composerBirthYear: 1677,
    country: "Germany",
    midis: [
      "minuet-bwv-anhang-114-in-g-major",
      "bach-minuet-in-g-minor-bwv-anh.-115",
    ],
  },
  {slug: 'john_hayes_and_mike_patti', midis: ["legacy-of-the-void-my-life-for-aiur-piano-arrangement", ],
    composerBirthYear: 1970,
  },
  {
    slug: MUSESCORE_TOP_100_SLUG,
    posttext: AboutTop100Corpus,
    midis: [
      "river-flows-in-you", // Yiruma
      "Merry_Go_Round_of_Life_Howls_Moving_Castle_Piano_Tutorial_", // Joe Hisaishi
      "Canon_in_D", // Pachelbel
      "Clair_de_Lune__Debussy", // Debussy
      "Fr_Elise", // Beethoven
      "Chopin_-_Nocturne_Op_9_No_2_E_Flat_Major", // Chopin
      "Gymnopdie_No._1__Satie", // Satie
      "Undertale_-_Megalovania_Piano_ver._3", // Toby Fox
      "Golden_Hour__JVKE_Updated_Ver.", // JVKE
      "Je_Te_Laisserai_Des_Mots_-_Patrick_Watson", // Patrick Watson

      "Hallelujah", // Leonard Cohen
      "Interstellar", // Hans Zimmer
      "Another_Love__-_Tom_Odell_Professional", // Tom Odell
      "Sweden_Minecraft", // C418
      "Pirates_of_the_Caribbean_-_Hes_a_Pirate", // Klaus Badelt
      "game-of-thrones-main-piano", // Ramin Djawadi
      "someone-you-loved-lewis-capaldi", // Lewis Capaldi
      "Ed_Sheeran_Perfect", // Ed Sheeran
      "Liebestraum_No._3_in_A_Major", // Liszt
      "Believer_-_Imagine_Dragons", // Imagine Dragons

      "All_Of_Me_-_John_Legend_Piano_Cover_-_ReiK", // John Legend
      "Mad_world_Piano", // Roland Orzabal
      "mariage-d-amour---paul-de-senneville-marriage-d-amour", // Paul de Senneville
      "someone-like-you", // Adele
      "my-heart-will-go-on", // James Horner
      "Jojo_s_Bizarre_Adventure_Golden_Wind_Giornos_Theme_Ver_2", // Yugo Kanno
      "Carol_of_the_Bells", // Mykola Leontovych
      "piano-man-piano", // Billy Joel
      "Fly_Me_to_the_Moon", // Bart Howard
      "passacaglia---handel-halvorsen", // Handel

      "prelude-i-in-c-major-bwv-846---well-tempered-clavier-first-book", // Bach
      "All_I_Want_for_Christmas_is_You", // Mariah Carey
      "Waltz_No._2_The_Second_Waltz_by_Dmitri_Shostakovich_for_Piano", // Shostakovich
      "wa-mozart-marche-turque-turkish-march-fingered", // Mozart
      "Viva_La_Vida_Coldplay", // Coldplay
      "Gravity_Falls_Opening", // Brad Breeck
      "the_entertainer_scott_joplin", // Scott Joplin
      "Disney_Pixar_Up_Theme", // Michael Giacchino
      "a-thousand-years", // Christina Perri
      "John_Lennon_Imagine", // John Lennon

      "runaway---kanye-west-ramin-djawadi-arr.-by-alex-patience", // Kanye West
      "Lovely_Billie_Eilish", // Billie Eilish
      // "lovely-billie-eilish-and-khalid",
      "Omori_Duet", // Pedro Silva
      "Never_Gonna_Give_You_Up", // Mike Stock
      "despacito-piano-cover-peter-bence", // Luis Fonsi
      "solas---jamie-duffy", // Jamie Duffy
      "autumn-leaves-jazz-piano", // Joseph Kosma
      "still-dre---variation-composition", // Andre Young
      // Jake 25.17 - duplicate, replaced
      "mii-channel-piano", // Kazumi Totaka

      "sadness-and-sorrow-for-piano-solo", // Toshio Masuda
      "Super_Mario_Bros_Main_Theme", // Koji Kondo
      "Cant_Help_Falling_In_Love", // Jean-Paul-Égide Martini
      "g-minor-bach-original", // Luo Ni
      "when-i-was-your-man---bruno-mars-600e3a", // Bruno Mars
      "gurenge--demon-slayer-kimetsu-no-yaiba-op", // Kayoko Kusano
      "Let_Her_Go_Passenger", // Passenger
      "we-are-number-one-but-it-s-a-piano-transcript", // Máni Svavarsson
      "dragonborn---skyrim-theme-song-piano-solo", // Jeremy Soule
      "doki-doki-literature-club-ost---your-reality", // Dan Salvato

      "ylang-ylang---fkj-transcribed-by-lilroo", // FKJ
      "attack-on-titan-theme-guren-no-yumiya", // Revo
      "Bella_Ciao", // Italian folk
      "minuet-bwv-anhang-114-in-g-major", // Christian Petzold
      "Take_on_me", // a-ha
      "congratulations---mac-miller", // Mac Miller
      // "the-office---opening-titles-theme-song-for-piano", // Jay Ferguson
      "the-office", // Jay Ferguson
      "it-s-been-a-long-long-time---harry-james", // Jule Styne
      "Dawn_Pride_and_Prejudice", // Dario Marianelli
      "kimi-no-na-wa---sparkle-theishter-2016", // Radwimps, Yojiro Noda

      "Yann_Tiersen_Amelie", // Yann Tiersen
      "sia---snowman", // Sia
      "isabella-s-lullaby-the-promised-neverland-emotional-anime-on-piano-vol.-2", // Takahiro Obata
      "theme-from-schindler-s-list---piano-solo", // John Williams
      "happy-birthday", // Patty Smith Hill
      "flight-of-the-bumblebee", // Nikolai Rimsky-Korsakov
      "dance-of-the-sugar-plum-fairy", // Pyotr Ilyich Tchaikovsky
      "dont-stop-believing-piano", // Journey
      "sign-of-the-times---harry-styles", // Harry Styles
      "Requiem_for_a_Dream", // Clint Mansell

      "yuri-on-ice---piano-theme-full", // Taro Umebayashi + Taku Matsushiba
      "ye-niqu-keru-yoru-ni-kakeru---racing-into-the-night", // Ayase
      "africa---toto", // Toto
      "vivaldi---summer---piano", // Vivaldi
      "Love_Like_You_Steven_Universe", // Aivi & Surasshu
      "alan-walker---alone-piano", // Alan Walker
      "my-lie-watashi-no-uso---your-lie-in-april", // Masaru Yokoyama
      "anastasia---once-upon-a-december", // Stephen Flaherty
      "Test_Drive_How_to_Train_Your_Dragon", // John Powell
      "Pokemon_Theme_Song", // John Siegler

      "your-song-piano", // Elton John
      "nothing-else-matters---metallica", // Metallica
      "calum-scott---you-are-the-reason-piano-sheet-lyrics-lyrics-version-link-in-description", // Calum Scott
      "fairy-tail-main-theme", // Yasuharu Takanashi
      "welcome-to-the-black-parade---my-chemical-romance", // My Chemical Romance
      "how-far-i-ll-go-~-moana-ost", // Lin-Manuel Miranda
      "la-vie-en-rose-solo-accordion", // Louiguy
      "Im_Blue_Eiffel_65", // Eiffel 65
      "old-town-road---lil-nas-x-ft.-billy-ray-cyrus", // Lil Nas X
      "abba--the-winner-takes-it-all", // ABBA
      "A_Thousand_Miles", // Vanessa Carlton
    ],
  },
  {
    slug: "abba",
    composerBirthYear: 1946, // Timeline reference: Benny Andersson's birth year.
    country: "Sweden",
    midis: ["abba--the-winner-takes-it-all", "the-winner-takes-it-all.6",
      "chiquitita-abba---piano",
    ],
  },
  {
    slug: "aivi_surasshu_and_rebecca_sugar",
    composerBirthYear: 1987, // Timeline reference: Rebecca Sugar's birth year.
    country: "USA, Netherlands",
    midis: [
      "Love_Like_You_Steven_Universe",
      "steven-universe-full-theme-song-for-piano",
      "it-s-over-isn-t-it-steven-universe-ost",
      "here-comes-a-thought",
      "drift-away-steven-universe-the-movie---piano-arrangement",
      "other-friends-steven-universe-the-movie",
      "happily-ever-after-steven-universe-the-movie",
      "it-s-over-isn-t-it---steven-universe-digital-sheet-music",
      "we-are-the-crystal-gems--steven-universe",
    ],
  },
  {
    slug: "revo",
    composerBirthYear: 1978,
    country: "Japan",
    midis: [
      "Attack_on_Titan_Shinzou_wo_Sasageyo",
      "attack-on-titan-theme-guren-no-yumiya",
    ],
  },
  {
    slug: "liszt",
    midis: [
      "tude_S._1413_in_G_Minor_La_Campanella__Liszt",
      "liszt---trois-etudes-de-concert-no.-3-un-sospiro",
      "liszt---hungarian-rhapsody-no.-2",
      "Liebestraum_No._3_in_A_Major",
      "hungarian-rhapsody-no.-2",
    ],
    composerBirthYear: 1811,
    genre: "Classical",
    style: "Romantic",
    country: "Austria, Hungary",
  },
  {
    slug: "billie_eilish",
    midis: ["Billie_Eilish_Bad_Guy", "Lovely_Billie_Eilish",
      "lovely-by-billie-eilish-and-khalid",
      "lovely-billie-eilish-and-khalid",
    ],
    composerBirthYear: 2001,
    genre: "Pop",
    country: "USA",
  },
  {
    slug: "toby_fox",
    midis: [
      "undertale-once-upon-a-time-piano-solo",
      "undertale-battle-against-a-true-hero",
      "temmie-village---undertale",
      "undertale---ruins-piano",
      "undertale-dog-song-piano-solo",
      "undertale---his-theme-solo-free-dl",
      "spear-of-justice---undertale-piano-solo",
      "snowy-from-undertale",
      "undertale---memory",

      "undertale-ost---hopes-and-dreams-save-the-world",
      "undertale-undertale-piano",
      "undertale-ost---nyeh-heh-heh-bonetrousle",
      "Fallen_Down_Undertale",
      "asgore-an-undertale-boss-theme",
      "spider-dance---undertale",
    ],
    composerBirthYear: 1991,
    genre: "Video Game Music",
    country: "USA",
  },
  {
    slug: "erik_satie",
    midis: [
      "satie-e.---gnossienne-no.-1",
      "gnossienne-no.-2-dery",
      "gnossienne-no.-3-dery",
      "Gymnopdie_No._1__Satie",
      "erik-satie---gnossienne-ndeg1",
      "gnossienne-no.-1",
      "gnossienne-no.-1-ebd5e5",
      "embryons-book-1-no.-1-bachovich",
    ],
    composerBirthYear: 1866,
    genre: "Classical",
    style: "Romantic",
    country: "France",
  },
  {
    slug: "ed_sheeran",
    midis: [
      "Ed_Sheeran_Shape_of_you",
      "Photograph_Ed_Sheeran",
      "shivers_ed_sheeran_shivers_ed_sheeran_mixed_ensemble",
      "Ed_Sheeran_Perfect",
      "ed-sheeran---perfect-easy-for-beginners",
      "ed_sheeran_shivers",
    ],
    composerBirthYear: 1991,
    genre: "Pop",
    country: "UK",
  },
  {
    slug: "musescore_top100_more_works_same_composer",
    midis: [
      "ren-sheng-nomerigorando---jiu-shi-rang-jazz-arranged",
      "the-office-opening-theme",
    ],
  },

  {
    slug: "henry_mancini",
    midis: [
      "Pink_Panther",
      "lujon---henry-mancini",
      "moon-river-for-flute---henry-mancini",
      "Moon_River_Breakfast_at_Tiffanys",
    ],
    composerBirthYear: 1924,
    genre: "Film Score, Jazz, Pop, Easy Listening",
    country: "USA",
  },
  {
    slug: "edward_macdowell",
    midis: [
      "to-a-wild-rose-from-woodland-sketches-op.-51---edward-macdowell",
      "will-o-the-wisp-from-woodland-sketches-op.-51---edward-macdowell",
      "at-an-old-trysting-place-from-woodland-sketches-op.-51---edward-macdowell",
      "in-autumn-from-woodland-sketches-op.-51---edward-macdowell",
      "from-an-indian-lodge-from-woodland-sketches-op.-51---edward-macdowell",
      "to-a-water-lily-from-woodland-sketches-op.-51---edward-macdowell",
      "from-uncle-remus-from-woodland-sketches-op.-51---edward-macdowell",
      "a-deserted-farm-from-woodland-sketches-op.-51---edward-macdowell",
      "by-a-meadow-brook-from-woodland-sketches-op.-51---edward-macdowell",
      "told-at-sunset-from-woodland-sketches-op.-51---edward-macdowell",

      "to-a-humming-bird----edward-macdowell",
      "clair-de-lune----edward-macdowell",
    ],
    composerBirthYear: 1860,
    country: "USA",
  },
  {
    slug: "stephen_schwartz",
    midis: [
      "defying-gravity-from-wicked---stephen-schwartz",
      "when-you-believe-film-version---stephen-schwartz",
    ],
    composerBirthYear: 1948,
    country: "USA",
  },
  {
    slug: "nino_rota",
    midis: [
      "Godfather",
      "romeo-and-juliet---nino-rota-a-time-for-us-flute-piano",
      "fellini-8-1-2-rota-8-1-2-fellini-rota---nino-rota-8-1-2-fellini-rota---rota-fellini-8-1-2",
      "the-godfather-waltz",
      "Godfather.1",
    ],
    composerBirthYear: 1911,
    country: "Italy",
    genre: "Film Score",
  },
  { slug: "miles_davis", composerBirthYear: 1926, country: "USA", midis: ["nardis"] },
  {
    slug: "kristen_anderson_lopez_and_robert_lopez",
    midis: [
      "Let_It_Go_Disney_Frozen",
      "remember-me---kristen-anderson-lopez-robert-lopez-from-disney-pixar-s-coco-arr-for-solo-piano",
      "wandavision-from-wandavision-ep-2---kristen-anderson-lopez-robert-lopez",
      "a-newlywed-couple-from-wandavision-ep-1---kristen-anderson-lopez-robert-lopez",
    ],
    composerBirthYear: 1972,
    genre: "Animation Score",
    country: "USA",
  },
  {
    slug: "jingle_bells",
    midis: [
      "jingle-bells",
      "jingle-bells---minor-ragtime-advanced---piano",
      "jingle-bells-boogie-woogie-cover",
      "jingle-bells-boogie",
      "jingle-bells---jazz-piano",
    ],
  },
  {
    slug: "marshmello",
    midis: [
      "marshmello-ft.-bastille---happier",
      "Alone_Marshmello",
      "marshmello-alone-sergio-moy-20201220161814-nonstop2k.com",
    ],
    composerBirthYear: 1992,
    genre: "Electronic",
    country: "USA",
  },
  {
    slug: "go_shiina",
    midis: [
      "kamado-tanjiro-no-uta-~-demon-slayer-ep-19-ed-ost-fonzi-m-improvised-hard-version",
      "code-vein---go-shiina",
    ],
    composerBirthYear: 1974,
    genre: "Video Game Music",
    country: "Japan",
  },
  {
    slug: "carlos_gardel",
    midis: [
      "tango-por-una-cabeza",
      "volver---carlos-gardel",
      "melodia-de-arrabal---carlos-gardel",
      "cuesta-abajo---carlos-gardel",
      "golondrinas---carlos-gardel",
      "rubias-de-new-york---carlos-gardel",
      "silencio---horacio-pettorossi-y-carlos-gardel",
    ],
    composerBirthYear: 1890,
    country: "Argentina",
    genre: "Tango",
  },
  {
    slug: "the_script",
    midis: ["hall-of-fame", "the-script---superheroes"],
    composerBirthYear: 1980,
    genre: "Pop Rock",
    country: "Ireland",
  },
  {
    slug: "kyle_dixon_and_michael_stein",
    midis: [
      "stranger-things-theme",
      "kids---kyle-dixon-michael-stein-stranger-things---arranged-by-nana",
      "aftermath---kyle-dixon-and-michael-stein",
    ],
    composerBirthYear: 1983,
    country: "USA",
  },
  {
    slug: "dave_brubeck",
    midis: ["take-five", "Blue_Rondo_A_La_Turk",
      "take_five_the_dave_brubeck_quartet_piano_solo",
    ],
    composerBirthYear: 1920,
    country: "USA",
    genre: "Jazz",
  },
  {
    slug: "junichi_masuda",
    composerBirthYear: 1968,
    country: "Japan",
    midis: [
      "pallet-town---pokemon-red-blue-green-yellow-by-junichi-masuda",
      "viridian-pewter-saffron-city---pokemon-rby---junichi-masuda",
      "pokemon-rse---route-101---junichi-masuda",
      "lavender-town-pokemon-r-b-y",
    ],
  },
  {
    slug: "brahms",
    country: "Germany",
    midis: [
      "hungarian_dance_1_-c-yogore",
      "hungarian-dance-no.-1",
      "hungarian_dance_2_-c-yogore",
      "hungarian_dance_3_-c-yogore",
      "hungarian-dance-no-5-in-g-minor",
      "brahms_118_1",
      "brahms_op118_1",
      "waltz-in-a-major-op.39-no.15-by-johannes-brahms",
      "brahms---waltz-op.39-no.3",
      "waltz-in-d-minor-op.39-no.9---johannes-brahms",
      "Waltz_in_A_Major_Op.39_No.15_by_Johannes_Brahms",
    ],
    composerBirthYear: 1833,
  },
  {
    slug: "justin_hurwitz",
    country: "USA",
    midis: ["gold-coast-rhythm-jack-s-party---justin-hurwitz",
      "city-of-stars-from-la-la-land---ryan-gosling-emma-stone-piano-solo",
    ],
    composerBirthYear: 1985,
  },
  {
    slug: "david_shire",
    composerBirthYear: 1937,
    country: "USA",
    midis: [
      "the-conversation",
      "manhattan-skyline---david-shire-manhattan-skyline---piano-interpretation",
      "the-village-stompers---washington-square",
      "the-end-of-the-day---david-shire-from-the-soundtrack-of-the-conversation",
    ],
  },
  {
    slug: "hikaru_shirosu",
    composerBirthYear: 1987, // Estimated birth year for timeline placement; unverified.

    country: "Japan",
    midis: ["waltz-no.1-op.6-collapse---hikaru-shirosu"],
  },
  {
    slug: "karl_jenkins",
    composerBirthYear: 1944,
    country: "UK",
    midis: [
      "karl-jenkins-concerto-grosso-for-string-orchestra-palladio-i.-allegretto---for-piano-solo",
    ],
  },
  {
    slug: "evgeny_grinko",
    country: "Russia",
    midis: [
      "evgeny-grinko---valse",
      "carousel---evgeny-grinko",
      "it-s-foggy-today---evgeny-grinko---by-fatih-erol",
      "melting---evgeny-grinko",
      "wind-brought---evgeny-grinko",
      "prologue---evgeny-grinko",

      "jane-maryam---evgeny-grinko", // Iranian song
      "lullaby-for-erik---evgeny-grinko",
    ],
    composerBirthYear: 1984,
  },
  {
    slug: "amachas_music_studio",
    composerBirthYear: 1965, // Estimated birth year for timeline placement; unverified.
    country: "Japan",
    midis: [
      "old-doll-puppet---ib-mad-father-old-doll",
      "yu-nolian-ren-tati---gan-cha-noyin-le-gong-fang",
      "kagayakuquan-a-shining-spring",
      "still-in-memory-from-witch-s-heart",
      "jin-yao-noye-ni-on-friday-night",
    ],
  },
  {
    slug: "musescore_top200",
    midis: [
      "Godfather", // Nino Rota
      "Pink_Panther", // Henry Mancini
      "Let_It_Go_Disney_Frozen", // Kristen Anderson-Lopez & Robert Lopez
      "bts-bangtansonyeondan---i-need-u-suga-piano-full-solo", // BTS
      "rihanna-ft.-mikky-echo---stay", // Mikky Echo
      "kamado-tanjiro-no-uta-~-demon-slayer-ep-19-ed-ost-fonzi-m-improvised-hard-version", // Go Shiina
      "marshmello-ft.-bastille---happier", // Marshmello
      "linus-and-lucy-peanuts---vince-guaraldi", // Vince Guaraldi
      "tango-por-una-cabeza", // Carlos Gardel
      "chasing-kou---hidekazu-sakamoto-drowning-love---ni-rerunaihu-mule-bbajin-naipeu-ost", // Hidekazu Sakamoto

      "hall-of-fame", // The Script
      "olivia-rodrigo---drivers-license", // Olivia Rodrigo
      "stranger-things-theme", // Kyle Dixon & Michael Stein
      "forest-gump---main-title-feather-theme", // Alan Silvestri
      "senorita---shawn-mendes-camilla-cabello", // Shawn Mendes & Camila Cabello
      "i-see-the-light-from-disney-s-tangled", // Alan Menken
      "take-five", // Dave Brubeck
      "somewhere-only-we-know---keane", // Keane
      "glimpse-of-us", // Joji
      "lost-boy---ruth-b", // Ruth B

      "Misty_piano_solo", // Erroll Garner
      "Wellerman_Sea_Shanty", // New Zealand folk song
      "flower-dance-dj-okawari", // DJ Okawari
      "Jingle_Bell_Rock", // Joseph Carleton Beal and James Ross Boothe
      "the-night-we-met", // Lord Huron
      "Tetris_Theme", // Russian folk song
      "dearly-beloved-piano-collections-kingdom-hearts", // Yoko Shimomura
      "for-the-damaged-coda---blonde-redhead", // Blonde Redhead
      "unravel-acoustic-ver-tokyo-ghoul-theishter-sheet-music-full-sheets", // Toru Kitajima
      "stand-by-me", // Ben E. King

      "solo-violin-caprice-no.-24-in-a-minor---n.-paganini-op.-1-no.-24", // Niccolo Paganini
      "la-foule-edith-piaf-piano-chant", // Angel Cabral
      "Ophelia", // The Lumineers
      "turning-page---sleeping-at-last-piano-string-quartet", // Sleeping at Last
      "hungarian-dance-no-5-in-g-minor", // Johannes Brahms
      "take-me-to-church---hozier", // Andrew Hozier
      "it-s-been-so-long-fnaf-2-song", // The Living Tombstone
      "hollow-knight-main-theme---christopher-larkin", // Christopher Larkin
      "7-years---lukas-graham", // Lukas Graham
      "one-piece---bink-s-sake---kohei-tanaka", // Kohei Tanaka

      "Gershwin_Rhapsody_in_Blue_Piano_solo", // George Gershwin
      "idea-22---gibran-alcocer", // Gibran Alcocer
      "Hit_the_Road_Jack", // Percy Mayfield
      "lavender-town-pokemon-r-b-y", // Junichi Masuda
      "rachmaninoff-piano-concerto-no.-2-1st-mvmt.-arr.-for-2-pianos", // Rachmaninoff
      "the-weeknd---blinding-lights---advanced-cover-by-majorandminor", // The Weeknd
      "in-the-end---linkin-park", // Linkin Park
      "czardas-by-vittorio-monti", // Vittorio Monti
      "a-wanderer-s-song-zigeunerweisen-gypsy-airs-op.20", // Pablo de Sarasate
      "ave-maria-d839---schubert---solo-piano-arrg.", // Schubert

      "liebesleid-piano-solo---kreisler-rachmaninoff-alt-wiener-tanzweisen", // Fritz Kreisler
      "just-the-two-of-us", // Ralph MacDonald and William Salter
      "to-build-a-home-~-the-cinematic-orchestra", // The Cinematic Orchestra
      "great-balls-of-fire---jerry-lee-lewis", // Jerry Lee Lewis
      "westlife---beautiful-in-white", // Westlife
      "victory-piano-solo---two-steps-from-hell", // Thomas Bergersen
      "hikaru-nara-your-lie-in-april", // Goose House
      "seven-nation-army-arr.-nikodem-lorenz", // The White Stripes
      "peaches---the-super-mario-bros.-movie-piano-solo-arrangement", // Jack Black
      "alexander-rybak---fairytale", // Alexander Rybak

      "libertango", // Astor Piazzolla
      "old-doll-puppet---ib-mad-father-old-doll", // Amacha's Music Studio
      "amazing-grace-choir-saa---john-newton", // John Newton
      "2---onerepublic---counting-stars", // OneRepublic
      "genshin-impact-main-theme", // Yu-Peng Chen
      "slander-dylan-matthew---love-is-gone-acoustic", // Slander
      "national-anthem-of-the-ussr", // Alexander Alexandrov
      "in-the-hall-of-the-mountain-king-dovregubbens-hall", // Edvard Grieg
      "where-is-my-mind-solo-piano-by-pixies-maxence-cyrin", // Pixies
      "evgeny-grinko---valse", // Evgeny Grinko
      "barfuss-am-klavier---annenmaykantereit-69e4ae", // Annenmaykantereit

      "arcade---duncan-laurence", // Duncan Laurence
      "le-cygne-the-swan", // Saint-Saëns
      "can-you-hear-the-music---ludwig-goransson-from-oppenheimer", // Ludwig Göransson
      "all-star", // Smash Mouth
      "succession-main-theme", // Nicholas Britell
      "to-the-moon-for-river-johnny-s-version", // Kan Gao, Laura Shigihara
      "time-travel-theme-by-jay-chou-from-secret-2007-film", // Jay Chou
      "blue-bird", // Ikimono-gakari
      "baby-shark-song", // folk
      "My_War_Attack_on_Titan", // Shinsei Kamattechan
      "kass-theme--full-the-legend-of-zelda-breath-of-the-wild", // Manaka Kataoka

      "greensleeves-for-piano-easy-and-beautiful", // English folk song
      "fukashigi-no-carte", // Kawai Luigi or Hidehiro Kawai
      "from-the-start---laufey", // Laufey
      "goner", // Twenty One Pilots
      "titanium", // David Guetta feat. Sia
      "Avril_14_Aphex_Twin", // Aphex Twin
      "~beethoven-virus~", // Lee Pil-ho
      "mystery-of-love-call-me-by-your-name", // Sufjan Stevens
      "lose-yourself-by-eminem", // Eminem
      "a-cruel-angel-s-thesis---neon-genesis-evangelion", // Hidetoshi Sato

      "chasing-cars---snow-patrol", // Snow Patrol
      // SpongeBob SquarePants
      "Feliz_Navidad", // Jose Feliciano
      "richard-marx---right-here-waiting", // Richard Marx
      "Axel_F_Beverly_Hills_Cop_III", // Harold Faltermeyer

      // skipped tons of vocal works beyond this point

      "adagio-in-g-minor---for-solo-piano", // Remo Giazotto
      "can-can", // Jacques Offenbach
      "offenbach---can-can-from-orpheus-in-the-underworld-piano-arrangement",
    ],
  },
  {
    slug: "musescore_instrumental_top",
    // Instrumental works, including wordless themes; excludes arrangements of vocal songs.
    // Top 100 uses isVocal flags, also excluding the unflagged vocal song Your Reality.
    // Top 200 is curated below.
    midis: [
      // From top_100_musescore_composers.
      "river-flows-in-you", // Yiruma
      "Merry_Go_Round_of_Life_Howls_Moving_Castle_Piano_Tutorial_", // Joe Hisaishi
      "Canon_in_D", // Pachelbel
      "Clair_de_Lune__Debussy", // Debussy
      "Fr_Elise", // Beethoven
      "Chopin_-_Nocturne_Op_9_No_2_E_Flat_Major", // Chopin
      "Gymnopdie_No._1__Satie", // Satie
      "Undertale_-_Megalovania_Piano_ver._3", // Toby Fox
      "Interstellar", // Hans Zimmer
      "Sweden_Minecraft", // C418
      "Pirates_of_the_Caribbean_-_Hes_a_Pirate", // Klaus Badelt
      "game-of-thrones-main-piano", // Ramin Djawadi
      "Liebestraum_No._3_in_A_Major", // Liszt
      "mariage-d-amour---paul-de-senneville-marriage-d-amour", // Paul de Senneville
      "passacaglia---handel-halvorsen", // Handel
      "prelude-i-in-c-major-bwv-846---well-tempered-clavier-first-book", // Bach
      "Waltz_No._2_The_Second_Waltz_by_Dmitri_Shostakovich_for_Piano", // Shostakovich
      "wa-mozart-marche-turque-turkish-march-fingered", // Mozart
      "Gravity_Falls_Opening", // Brad Breeck
      "the_entertainer_scott_joplin", // Scott Joplin
      "Disney_Pixar_Up_Theme", // Michael Giacchino
      "Omori_Duet", // Pedro Silva
      "solas---jamie-duffy", // Jamie Duffy
      "mii-channel-piano", // Kazumi Totaka
      "sadness-and-sorrow-for-piano-solo", // Toshio Masuda
      "Super_Mario_Bros_Main_Theme", // Koji Kondo
      "g-minor-bach-original", // Luo Ni
      "ylang-ylang---fkj-transcribed-by-lilroo", // FKJ
      "minuet-bwv-anhang-114-in-g-major", // Christian Petzold
      "the-office", // Jay Ferguson
      "Dawn_Pride_and_Prejudice", // Dario Marianelli
      "Yann_Tiersen_Amelie", // Yann Tiersen
      "isabella-s-lullaby-the-promised-neverland-emotional-anime-on-piano-vol.-2", // Takahiro Obata
      "theme-from-schindler-s-list---piano-solo", // John Williams
      "flight-of-the-bumblebee", // Nikolai Rimsky-Korsakov
      "dance-of-the-sugar-plum-fairy", // Pyotr Ilyich Tchaikovsky
      "Requiem_for_a_Dream", // Clint Mansell
      "yuri-on-ice---piano-theme-full", // Taro Umebayashi + Taku Matsushiba
      "vivaldi---summer---piano", // Vivaldi
      "my-lie-watashi-no-uso---your-lie-in-april", // Masaru Yokoyama
      "Test_Drive_How_to_Train_Your_Dragon", // John Powell
      "fairy-tail-main-theme", // Yasuharu Takanashi

      // From musescore_top200.
      "Godfather", // Nino Rota
      "Pink_Panther", // Henry Mancini
      "linus-and-lucy-peanuts---vince-guaraldi", // Vince Guaraldi
      "chasing-kou---hidekazu-sakamoto-drowning-love---ni-rerunaihu-mule-bbajin-naipeu-ost", // Hidekazu Sakamoto
      "stranger-things-theme", // Kyle Dixon & Michael Stein
      "forest-gump---main-title-feather-theme", // Alan Silvestri
      "take-five", // Dave Brubeck
      "Misty_piano_solo", // Erroll Garner
      "flower-dance-dj-okawari", // DJ Okawari
      "Tetris_Theme", // Russian folk song
      "dearly-beloved-piano-collections-kingdom-hearts", // Yoko Shimomura
      "for-the-damaged-coda---blonde-redhead", // Blonde Redhead
      "solo-violin-caprice-no.-24-in-a-minor---n.-paganini-op.-1-no.-24", // Niccolo Paganini
      "hungarian-dance-no-5-in-g-minor", // Johannes Brahms
      "hollow-knight-main-theme---christopher-larkin", // Christopher Larkin
      "Gershwin_Rhapsody_in_Blue_Piano_solo", // George Gershwin
      "idea-22---gibran-alcocer", // Gibran Alcocer
      "lavender-town-pokemon-r-b-y", // Junichi Masuda
      "rachmaninoff-piano-concerto-no.-2-1st-mvmt.-arr.-for-2-pianos", // Rachmaninoff
      "czardas-by-vittorio-monti", // Vittorio Monti
      "a-wanderer-s-song-zigeunerweisen-gypsy-airs-op.20", // Pablo de Sarasate
      "liebesleid-piano-solo---kreisler-rachmaninoff-alt-wiener-tanzweisen", // Fritz Kreisler
      "victory-piano-solo---two-steps-from-hell", // Thomas Bergersen
      "libertango", // Astor Piazzolla
      "old-doll-puppet---ib-mad-father-old-doll", // Amacha's Music Studio
      "genshin-impact-main-theme", // Yu-Peng Chen
      "in-the-hall-of-the-mountain-king-dovregubbens-hall", // Edvard Grieg
      "evgeny-grinko---valse", // Evgeny Grinko
      "le-cygne-the-swan", // Saint-Saëns
      "can-you-hear-the-music---ludwig-goransson-from-oppenheimer", // Ludwig Göransson
      "succession-main-theme", // Nicholas Britell
      "to-the-moon-for-river-johnny-s-version", // Kan Gao, Laura Shigihara
      "time-travel-theme-by-jay-chou-from-secret-2007-film", // Jay Chou
      "kass-theme--full-the-legend-of-zelda-breath-of-the-wild", // Manaka Kataoka
      "Avril_14_Aphex_Twin", // Aphex Twin
      "~beethoven-virus~", // Lee Pil-ho
      "Axel_F_Beverly_Hills_Cop_III", // Harold Faltermeyer
      "adagio-in-g-minor---for-solo-piano", // Remo Giazotto
      "can-can", // Jacques Offenbach
      "offenbach---can-can-from-orpheus-in-the-underworld-piano-arrangement",
    ],
  },
  {
    slug: "jacques_offenbach",
    composerBirthYear: 1819,
    country: "France",
    midis: [
      "can-can", // Jacques Offenbach
      "offenbach---can-can-from-orpheus-in-the-underworld-piano-arrangement",
      "barcarolle---offenbach---arr.-bazille",
      "les-oiseaux-dans-la-charmille---jacques-offenbach",
    ],
  },
  {
    slug: "gustav_holst",
    midis: [
      "Jupiter_-_arr._for_two_pianos_by_Gustav_Holst",
      "neptune-the-mystic---gustav-holst-piano-reduction",
      "the-planets-op.-32----ii.-venus-bringer-of-peace-for-piano",
    ],
    composerBirthYear: 1874,
    country: "United Kingdom",
  },
  {
    slug: "scarlatti",
    midis: [
      "sonata_k159_scarlatti",
      "scarlatti-sonata-aria-k.32",
      "sonata-in-e-major-k-380",
    ],
    composerBirthYear: 1685, // Domenico Scarlatti was born in 1685
    genre: "Classical", // Classical composer
    style: "Baroque", // Baroque period composer
    country: "Italy", // Born in Naples, Italy
  },

  {
    slug: "bruckner",
    composerBirthYear: 1824,
    country: "Austria",
    midis: [
      "bruckner_7_1",
      "bruckner_7_2",
      "bruckner_8",
      "bruckner_8_a_j",
      "bruckner_symphony_4_1",
    ],
  },

  {
    slug: "irving_aaronson",
    midis: ["jazz-classique-1919"],
    genre: "Fox Trot",
    composerBirthYear: 1895,
    country: "USA",
  },

  {
    slug: "niki_reiser",
    midis: [
      "nordsee---niki-reiser-punktchen-und-anton",
      "das-fliegende-klassenzimmer---overture",
      "der-klang-der-berge-the-sound-of-the-mountains-from-heidi---niki-reiser",
    ],
    composerBirthYear: 1958,
    country: "Switzerland",
  },
  {
    slug: "jonathan_coulton",
    country: "USA",
    midis: ["portal_still_alive", "re-your-brains-jonathan-coulton",
      "portal---still-alive",
    ],
    composerBirthYear: 1970,
    genre: "Folk Rock, Indie Rock, Comedy Rock",
  },
  {
    slug: "haydn",
    midis: [
      "haydn_piano_sonata_c_major_xvi_7_1",
      "haydn_piano_sonata_c_major_xvi_7_2",
      "haydn_piano_sonata_c_major_xvi_7_3",
      "haydn_xvi_10_c_major_sonata_6_mov1_moderato",
      "sonata_in_e_minor_hob_xvi_34_joseph_haydn_piano_sonata_hob_xvi_34_2_adagio",
      "string_quartet_in_g_major_hob_iii_75_op_76_no_1_joseph_haydn",
      "haydn_100_1",
      "1.-andante-grazioso-b-major-hob.xvii-anh---joseph-haydn",
      "2.-allegro-f-major-hob.xvii-anh---joseph-haydn",
      "haydn-piano-trio-hob-xv-27-iii-finale-presto",
    ],
    composerBirthYear: 1732,
    style: "Classical",
    country: "Austria",
  },
  {
    slug: "michel_legrand",
    composerBirthYear: 1932,
    country: "France",
    midis: [
      "i-will-wait-for-you---michel-legrand",
      "the-windmills-of-your-mind---michel-legrand",
      "concerto-les-demoiselles-de-rochefort",
      "the-summer-knows---michel-legrand",
      "legrand_le_messager_may_december",
      "les-moulins-de-mon-coeur---michel-legrand",
      "i-will-wait-for-you---michel-legrand-yyq0hj",
      "i-will-wait-for-you---michel-legrand-ntr4jw",
    ],
  },
  {
    slug: "sebastian_yradier",
    composerBirthYear: 1809,
    country: "Spain",
    midis: [
      "la-paloma-cancion-americana-sebastian-yradier-vers-1863",
      "maria-dolores-1860-tango-du-maestro-sebastian-yradier",
      "el-chin-chin-chan-cancion-habanera-de-sebastian-yradier",
      "una-declaracion.-a-quema-ropa-....de-sebastian-yradier",
      "el-arreglito---sebastian-yradier",
      "la-paloma-cancion-americana-sebastian-yradier-vers-1863-kqcdx0",
      "la-paloma-cancion-americana-sebastian-yradier-vers-1863-z8refe",
    ],
  },
  {
    slug: "manuel_saumell",
    midis: [
      "los-ojos-de-pepa-manuel-saumell-contradanza",
      "el-panuelo-de-pepa-de-manuel-saumell",
      "la-linda-contradanza-manuel-saumell",
      "la-veleta-contradanza-by-manuel-saumell",
      "saludo-a-cuba-contradanza-saumell",
      "ayes-del-alma-contradanza-de-manuel-saumell",
      "el-bazar-contradanza-saumell-robredo-manuel",
      "pero-por-que-contradanza-de-manuel-saumell",
      "dice-que-no-contradanza-saumell",
    ],
    country: "Cuba",
    composerBirthYear: 1818,
    genre: "Contradanza",
  },
  {
    slug: "goran_bregovic",
    composerBirthYear: 1950,
    country: "Bosnia and Herzegovina",
    midis: [
      "bubamara",
      "underground-cocek",
      "underground-tango---goran-bregovic-string-quartet",
      "kalasnjikov",
      "mesecina",
    ],
  },
  { slug: "exercises", midis: ["average_rag_1", "average_rag_2"] },
  {
    slug: "examples",
    midis: [
      "the_seven_diatonic_natural_minor_chords_in_a_minor",
      "thirty_five_smallest_non_diatonic_chords_in_c_or_b",
      "ii-v-i-jazz-voicings",
      "ii-v-i-warmup",
      "the-blues-scale-in-all-12-keys",
    ],
  },
  {
    slug: "linkin_park",
    composerBirthYear: 1977, // Timeline reference: Mike Shinoda's birth year.
    country: "USA",
    midis: ["Numb_-_Linkin_Park", "in-the-end---linkin-park"],
  },
  {
    slug: "ross_bagdasarian",
    composerBirthYear: 1919,
    country: "USA",
    midis: ["christmas-don-t-be-late-the-chipmunk-song"],
  },
  {
    slug: "thefatrat",
    composerBirthYear: 1979,
    country: "Germany",
    midis: [
      "TheFatRat_Monody",
      "TheFatRat_Unity",
      "jackpot-thefatrat",
      "thefatrat---close-to-the-sun",
      "thefatrat---time-lapse-piano-arrangement",
      "thefatrat---origin-reprise-dota-2-music-pack",
      "thefatrat---windfall",
      "xenogenesis---thefatrat",
      "elegy---thefatrat-piano-cover",
      "sunlight---thefatrat-phaera",
      "thefatrat---envelope-dota-2-music-pack",
      "rule-the-world---thefatrat-and-alexa-piano-cover",
      "thefatrat-slaydit---solitude",
      "thefatrat-prelude-jackpot-ep-track-3",
    ],
  },
  { slug: "moka",
    composerBirthYear: 1961, // Timeline reference: Yukio Kondo's birth year.
    country: "Japan", midis: ["elfen-lied---lilium"] },
  {
    slug: "francis_lai",
    composerBirthYear: 1932,
    country: "France",
    midis: ["Love_Store_Francis_Lai", "un-homme-et-une-femme---francis-lai",
      "love-story--richard-clayderman",],
  },
  {
    slug: "luiz_bonfa",
    composerBirthYear: 1922,
    country: "Brazil",
    midis: [
      "la-chanson-d-orphee-manha-do-carnaval---luis-bonfa",
      "l2004_03---la-chanson-d-orphee",
      "gentle_rain",
    ],
    genre: "Bossa Nova",
  },
  {
    slug: "joep_beving",
    midis: ["ala---joep-beving", "sleeping-lotus---joep-beving"],
    composerBirthYear: 1976,
    country: "Netherlands",
    genre: "Contemporary Classical",
  },
  {
    slug: "vasiliy_agapkin",
    composerBirthYear: 1884,
    country: "Russia",
    midis: ["march-slav-s-farewel-marsh-proshchanie-slavyanki"],
  },
  {
    slug: "kyle_landry",
    composerBirthYear: 1990,
    country: "USA",
    midis: [
      "Kyle_Landrys_Tetris_Theme_Variations_for_Piano_SoloKorobeiniki",
      "comptine-d-un-autre-ete-arr.-kyle-landry-2021",
    ],
  },
  {
    slug: "misirlou",
    midis: ["misirlou-pulp-fiction", "misirlou-pulp-fiction-f28e66"],
  },
  {
    slug: "vangelis",
    midis: [
      "conquest-of-paradise-vangelis",
      "chariots-of-fire-theme",
      "alpha---vangelis",
      "piano-in-an-empty-room---vangelis",
      "messages-easy-piano---vangelis",
      "love-theme-blade-runner---vangelis-for-keyboard",
      "plelude---vangelis",
      "Vangelis_Chariots_of_fire",
    ],
    composerBirthYear: 1943,
    country: "Greece",
  },
  {
    slug: "georgy_sviridov",
    composerBirthYear: 1915,
    country: "Russia",
    midis: [
      "Sviridov_Snowstorm_Waltz",
      "Sviridov_Time_Foward",
      "Sviridov_Time_Foward.1",
    ],
  },
  {
    slug: "jan_a_p_kaczmarek",
    composerBirthYear: 1953,
    country: "Poland",
    midis: ["goodbye---jan-a.p-kaczmarek-from-the-movie-hachi-a-dog-s-tale",
      "goodbye-hachiko",],
  },
  { slug: "chauncey_olcott", composerBirthYear: 1858, country: "USA", midis: ["my_wild_irish_rose"] },
  {
    slug: "cody_fry",
    composerBirthYear: 1990,
    country: "USA",
    midis: [
      "cody_fry_eleanor_rigby_no_lead_vocal",
      "eleanor_rigby_cody_fry_no_perc1",
      "cody-fry-i-hear-a-symphony-arr.-ej-marcos",
      "photograph---cody-fry",
      "underground-by-cody-fry",
    ],
  },
  {
    slug: "kirill_molchanov",
    midis: ["zhuravlina-pisnya---k.-molchanov", "ogney-tak-mnogo-zolotyh"],
    composerBirthYear: 1922,
    country: "Russia",
  },
  {slug: "tom_hojnacki", composerBirthYear: 1960, // Estimated birth year for timeline placement; unverified.
    country: "USA", midis: ["tom_hojnacki_it_could_have_been_the_summertime",
    "tom_hojnacki_lucky_secondary_dominants", "tom_hojnacki_lucky_substitute_dominants", "tom_hojnacki_to_the_bitter_dregs", ]},
  {
    slug: "unsorted",
    midis: [
      "Alice_DJ_Better_Off_Alone",

      "Anders_Thue_Sonne",

      "Avicii_Wake_me_up",

      "Billie_s_Bounce_Billies_Bounce",

      "Blues_for_Alice",
      "Blues_in_the_Closet_Lead_sheet_",

      "Chris_Isaak_Wicked_Game",

      "Close_to_the_edge",
      "Coffin_dance",

      "Dream_a_little_dream_of_me",

      "Flight_Facilities_Crave_You",
      "Flight_Facilities_Crave_You_2",

      "How_long_blues",

      "Johnny_Cash_Hurt",

      "Jolene",
      "20th-century-fox-fanfare-piano-arr.",
      "rush-e-but-it-s-as-difficult-as-humanly-possible",

      "Krylya_Nautilus_duo",

      "Lady_Gaga_Always_remember_us_this_way",

      "Liana_Flores_Rises_the_Moon",

      "Morphine_Cure_for_Pain",

      "Sandu",

      "Sorcerers_doll___-_The_King_and_the_Jester___",

      "Super_Mario_Bros_Peaches",

      "Sweet_Dreams",
      "Sweet_home_Chicago",

      "The_Prince_of_Silence____Nautilus_Pompilius",
      "The_Strokes_Reptilia",
      "The_Strokes_Reptilia_2",
      "The_Strokes_Reptilia_3",
      "The_Weeknd_Blinding_Lights",
      "Titanic",
      "To_be_over",

      "Walking_On_a_dream",

      "all-major-scales-arpeggios",
      "all_of_the_girls_you_loved_before_taylor_swift",
      "alto_sax_natural_minor_scales_and_arpeggios",
      "as_it_was_harry_styles",

      "cheek_to_cheek",

      "classical_music_mashup",
      "closed-topic----xiu-ti",

      "contract---poshlaya-molly-easy-piano",
      "corelli_op1_no8_ii",
      "cuphead_a_quick_break",

      "dance-of-the-knights-transcription-for-piano-solo",
      "dazhe-moya-beybi-ne-znaet---poshlaya-molli",
      "diatonic-7th-chords-in-major-key",
      "directed_by_robert_b_weide",

      "don_t_deal_with_the_devil_barbershop_quartet_cuphead",

      "earth_wind_fire_september",
      "ederlezi",

      "etude-op.-10-no.-5-black-keys-pentatonic-arrangement",
      "examples_of_chord_progressions_in_a_minor",

      "firuze",
      "four-chord-song",
      "gamzedeyim_deva_bulmam",

      "gavotte",
      "gavotte_f_j_gossec",

      "god_only_knows_bioshock_infinite_2013",
      "gotye_feat_kimbra_somebody_that_i_used_to_know",
      "hanna-montana---poshlaya-molli-hannamontana---poshlaya-molli",
      "hannamontana---poshlaya-molli-agga",

      "idotdotdot---yiruma",

      "kars_1_tigran_hamasyan",

      "kukla_kolduna",
      "mahler_4_3",
      "major_diatonic_chords",

      "motion-sickness---phoebe-bridgers",

      "mpaintoyska",

      "never_gunna_give_you_up_barbershop",
      "now_voyager_suite_max_steiner",
      "opa-cupa",

      "piano_tutorial",
      "pizzicati-from-sylvia-act-iii-no.-20---leo-delibes---1876",
      "pornofilmy-prosti_proshyay_privet",
      "pornofilmy-prosti_proshyay_privet.1",
      "pornofilmy-prosti_proshyay_privet.2",
      "pornofilmy-ya_tak_soskuchilsya",
      "pornofilmy-ya_tak_soskuchilsya.1",
      "pornofilmy-ya_tak_soskuchilsya.2",

      "prelude_in_c_major_bach_piano_solo",

      "pyos",

      "sadness-and-sorrow",

      "sasha_2",

      "skyrim-theme-for-piano",

      "sonatina-in-c-major---dennis-alexander",

      "sorcerer_s_puppet_the_king_and_the_jester",
      "steve-reich---piano-phase",

      "string_quartet_no_8_in_e_minor_opus_59_rasumovsky_no_2",

      "symphony_8_1",
      "symphony_no_1_k_16_2nd_movement",

      "the-four-chord-song---axis-of-awesome",

      "the-washington-post-piano-john-philip-sousa",

      "the_lamp_is_low",

      "this_charming_man_the_smiths_piano_vocal_guitar",
      "tipichnaya_vecherinka_s_basseynom",
      "tomorrow---giovanni-allevi",

      "white_christmas",

      "something-human---muse",
      "priboi",

      "maromis-theme---smoke",

      "genesis-that-s-all-piano",
      "home---edward-sharpe-and-the-magnetic-zeros-home---edward-sharpe",
    ],
  },
  {
    slug: "natural_minor",
    midis: [
      "river-flows-in-you",
      "yiruma_river_flows_in_you_easy",
      "River_Flows_In_You",
      "harmony-piano-arrangement-runescape-3",
      "b.-bartok-for-children-vol.-1-nr.29-pentatonic-tune-sz42",
      "moxevis-k-alo-t-inao",
      "deadline---elissa-milne",
      "saman---olafur-arnalds",
      "happiness-does-not-wait---olafur-arnalds",
      "olafur-arnalds---tomorrow-s-song",
      "llorando-se-fue---los-kjarkas",
      "inci---ahmed-adnan-saygun",
      "ninni---ahmed-adnan-saygun",
      "aria-math---c418-from-minecraft",
      "moog-city-minecraft",
      "dry-hands-minecraft",
      "bts-bangtansonyeondan---i-need-u-suga-piano-full-solo",
      "bts-bangtansonyeondan---fake-love",
      "the-truth-untold---bts",
      "dirt-theme-hope---heroes-of-might-and-magic-iv---celtic-harp",
      "tokyo-ghoul-a-kisetsu-wa-tsugitsugi-shindeiku",
      "the-letterbox",
      "nascence-journey-main-theme",
      "zireh-gonbadeh-kabood",
      "aghaye-hekayati",
      "no-body-no-crime---taylor-swift",
      "autumn_leaves_diatonic",
      "target-renegade-main-theme---gari-biasillo",
      "e.ben-tian-e.honda-japan---sutoritohuaitaii-street-fighter-ii-ac---yoko-shimomura",
      "metro-2033-main-menu-theme",
      "metro-last-light-ending-bad-ending",
      "represent",
      "peacock---dj-okawari",
      "over-the-rain---dj-okawari-x-emily-styler",
      "perfect-blue---dj-okawari-piano-solo-hard",
      "ming-ri-fang-zhou-arknights---speed-of-light-piano-transcription",
      "another-reflection---nujabes",
      "nujabes--blessing-it-remix",
      "m.-theodorakis---ena-to-helidoni---greek-music-001",
      "pyx-lax---de-tha-dakryso-pia-gia-sena---greek-music-043",
      "m.-tokas---exartatai---greek-music-068",
      "never-forgive-me-never-forget-me---akira-yamaoka",
      "silent-hill-not-tomorrow-lisa-s-death",
      "akira-yamaoka---true",
      "rosemary-s-theme-the-giver",
      "chainsaw-man-ost---sweet-dreams-by-kensuke-ushio-arranged-by-thezewmusic",
      "funeral-march---f.-chopin-halloween-scary-version---easy-to-intermediate",
      "every-you-every-me---placebo",
      "the-bitter-end---placebo",
      "boogie-woogie-waltz-zawinul-leadsheet",
      "idea-15---gibran-alcocer",
      "idea-n.10---gibran-alcocer",
      "idea-22---gibran-alcocer",
      "idea-9---gibran-alcocer",
      "distractions---fabrizio-paterlini",
      "fabrizio-paterlini---snow",
      "waltz---fabrizio-paterlini",
      "fire---fabrizio-paterlini",
      "there-s-a-light-we-might-see---fabrizio-paterlini",
      "rue-des-trois-freres---fabrizio-paterlini",
      "week-8---fabrizio-paterlini-new-week8",
      "dawn---fabrizio-paterlini",
      "fabrizio-paterlini---racconto-di-luna",
      "soffia-la-notte---fabrizio-paterlini",
      "fabrizio-paterlini---midsummer-tiny-song",
      "week-11---fabrizio-paterlini",
      "white-forest-in-kazan---fabrizio-paterlini",
      "leave---fabrizio-paterlini",
      "empty-room---fabrizio-paterlini",
      "fabricio-paterlini--there-is-a-light-we-might-see---dernierpianista",
      "found-letters---fabrizio-paterlin",
      "rob-costlow---bliss",
      "rob-costlow---i-do",
      "rob-costlow---forever",
      "rob-costlow---goodbyes",
      "rob-costlow---oceans",
      "kolshchik",
      "prologue---the-wolf-among-us",
      "crane-s-business-office-the-wolf-among-us",
      "aquatic-ambience",
      "andrew-prahlow---end-times",
      "andrew-prahlow---the-river",
      "the-veil-of-time---outlander-score",
      "triage-at-dawn",
      "something-secret-steers-us",
      "don-t-go-down-to-sorrow---65daysofstatic",
      "take-me-somewhere-nice---mogwai",
      "that-cold-place-2nd-floor---ittle-dew",
      "belym-snegom---muzyka-e-rodygina-belym-snegom---muzyka-e.-rodygina",
      "can-you-hear-the-music---ludwig-goransson-from-oppenheimer",
      "liz-on-top-of-the-world",
      "the_earth_prelude_ludovico_einaudi_piano_solo",
      "ludovico-einaudi-una-mattina",
      "chetvorno-shopsko-horo",
      "drjanovska-racenica-ii",
      "glavinishko-cetvorno",
      "kojovo-horo",
      "koljovo-horo",
      "lomka-po-lomka-kasapsko-horo",
      "malisevsko-horo",
      "momino-horo",
      "seymour_drjanovska_rachenica",
      "sandansko-oro",
      "seymour_jambolsko_pajdushko",
      "kasapsko",
      "honoring-the-dead---marc-streitenfeld",
      "the-grey",
      "the-scientist---coldplay-piano-arrangement",
      "i-wanted-to-leave---syml",
      "all-night",
      "sadness-and-sorrow-for-piano-solo",
      "your-obnoxious-reality---your-reality-but-sadder",
      "leaving-earth---mass-effect-3",
      "Yann_Tiersen_Amelie",
      "rue-des-cascades---yann-tiersen",
      "tiersen-yann----j-y-suis-jamais-alle",
      "fairy-tail-main-theme",
      "fairy-tail-sad-theme",
      "dragon-slayer---fairy-tail",
      "norman-s-theme-22194",
      "jim-yosef-link",
      "jim-yosef--firefly",
      "animal---jim-yosef",
      "breath-in---yehezkel-raz",
      "breath-out---yehezkel-raz",
      "before-you-left---yehezkel-raz",
      "milestone---yehezkel-raz",
      "early-morning-haze---yehezkel-raz",
      "again-your-lie-in-april---masaru-yokoyama",
      "classroom-of-the-elite-season-2-theme---masaru-yokoyama-kana-hashiguchi",
      "kaer-morhen---the-witcher-3-wild-hunt-ost",
      "Another_Love__-_Tom_Odell_Professional",
      "All_Of_Me_-_John_Legend_Piano_Cover_-_ReiK",
      "Lovely_Billie_Eilish",
      "despacito-piano-cover-peter-bence",
      "still-dre---variation-composition",
      "Let_Her_Go_Passenger",
      "alan-walker---alone-piano",
      "undertale---his-theme-solo-free-dl",
      "Ed_Sheeran_Shape_of_you",
      "marshmello-ft.-bastille---happier",
      "Alone_Marshmello",
      "marshmello-alone-sergio-moy-20201220161814-nonstop2k.com",
      "hall-of-fame",
      "the-script---superheroes",
      "kids---kyle-dixon-michael-stein-stranger-things---arranged-by-nana",
      "aftermath---kyle-dixon-and-michael-stein",
      "carousel---evgeny-grinko",
      "it-s-foggy-today---evgeny-grinko---by-fatih-erol",
      "melting---evgeny-grinko",
      "wind-brought---evgeny-grinko",
      "jane-maryam---evgeny-grinko",
      "rihanna-ft.-mikky-echo---stay",
      "lost-boy---ruth-b",
      "Wellerman_Sea_Shanty",
      "the-night-we-met",
      "in-the-end---linkin-park",
      "arcade---duncan-laurence",
      "Avril_14_Aphex_Twin",
      "mystery-of-love-call-me-by-your-name",
      "the_seven_diatonic_natural_minor_chords_in_a_minor",
      "Numb_-_Linkin_Park",
      "TheFatRat_Monody",
      "comptine-d-un-autre-ete-arr.-kyle-landry-2021",
      "Alice_DJ_Better_Off_Alone",
      "Coffin_dance",
      "Johnny_Cash_Hurt",
      "Jolene",
      "all_of_the_girls_you_loved_before_taylor_swift",
      "alto_sax_natural_minor_scales_and_arpeggios",
      "contract---poshlaya-molly-easy-piano",
      "examples_of_chord_progressions_in_a_minor",
      "kukla_kolduna",
      "sadness-and-sorrow",
      "tipichnaya_vecherinka_s_basseynom",
      "genesis-that-s-all-piano",
      "home---edward-sharpe-and-the-magnetic-zeros-home---edward-sharpe",
    ],
  },
  {
    slug: "minor_V",
    midis: [
      "yiruma_reminiscent",
      "Avicii_Wake_me_up",
      "cats-of-whisker-hollow-spooky-autumn---derek-fiechter",
      "thefatrat---close-to-the-sun",
      "spanish-tango",
      "idea-7---gibran-alcocer",
      "week-10---fabrizio-paterlini",
      "Hallelujah",
      "alma-del-tango---wynn-anne-rossi",
      "thinking-time---in-stars-and-time-ost---studio-thumpy-puppy",
      "ballad-for-our-time",
      "silent-night---hania-rani",
      "de-ushuaia-a-la-quiaca",
      "roberto-cacciapaglia---seconda-navigazione",
      "7-years---lukas-graham",
      "waltz-of-the-temple-forest-elves-trine-2-soundtrack",
      "gurenge--demon-slayer-kimetsu-no-yaiba-op",
      "pornofilmy-prosti_proshyay_privet.1",
      "gray",
      "senorita---shawn-mendes-camilla-cabello",
      "idea-1---gibran-alcocer",
      "pornofilmy-prosti_proshyay_privet",
      "primi-passi---fabrizio-paterlin",
      "nickelodeon-all-star-brawl-menu-theme---mattias-hakulinen",
      "peaches-from-super-mario-bros-movie-for-violin---brian-tyler-jack-blackman",
      "olafur-arnalds---raein",
      "Pirates_of_the_Caribbean_-_Hes_a_Pirate",
      "bella-ciao---sad-and-slow-piano-version-arranged-by-rafal-piwowarczuk-la-casa-de-papel",
      "my-piano-the-clouds---paterlini",
      "ocarina-of-time-lost-woods-piano",
      "m.-theodorakis---vrehei-sti-ftohogeitonia---greek-music-052",
      "lettre-a-ma-mere",
      "decretum---yuki-kajiura-puella-magi-madoka-magica-ost",
      "thefatrat---envelope-dota-2-music-pack",
      "dolencias---inti-illimani-dolencias",
      "lost-song---fabrizio-paterlini",
      "if-only-i-could-tell---fabrizio-paterlini",
      "attack-on-titan-theme-guren-no-yumiya",
      "cuphead---kristofer-maddigan---die-house",
      "the-witcher-3---priscilla-s-song",
      "dying-dream-arrangement-by-reik",
      "hungarian-sonata---paul-de-senneville",
      "marble-zone-from-sonic-the-hedgehog",
      "m.-theodorakis---omorfi-poli---greek-music-036",
      "after-you-came---yehezkel-raz",
      "introspection---vicenzo-piano",
      "my-kazakhstan",
      "voyage-a-venice---richard-clayderman",
      "queen-of-hearts",
      "Requiem_for_a_Dream",
      "Je_Te_Laisserai_Des_Mots_-_Patrick_Watson",
      "tango-to-evora",
      "meditation---ie.-doga",
      "jeanny-falco",
      "brawl-stars---lose-theme",
      "ah-ty-nochenka.-russkaya-narodnaya-pesnya",
      "catherine-howard-s-fate---blackmore-s-night",
      "quiero-amanecer-con-alguien---daniela-romo",
      "corazon-de-nino-child-s-heart-by-raul-di-blasio---raul-di-blasio-corazon-de-nino-child-s-heart-by-raul-di-blasio",
      "huajra---inti-illimani",
      "le-moulin---yann-tiersen",
      "tetris-theme-korobeniki-easy-to-play",
      "Sorcerers_doll___-_The_King_and_the_Jester___",
      "sorcerer_s_puppet_the_king_and_the_jester",
      "eda-s-requiem---brad-breeck-piano",
      "the-tale-of-the-firebird---derek-brandon-fiechter",
      "touhou-8---maiden-s-capriccio-~-dream-battle",
      "reminiscence-~-dl-6-incident---masakazu-sugimori-phoenix-wright-ace-attorney",
      "na-tihoreckuyu-sostav-otpravitsya",
      "the-day-will-come---bear-mccreary",
      "tetris-theme",
      "tetris-theme---epic-piano-arrangement",
      "s-n-yadima-dus-nd",
      "tetris-theme-for-piano",
      "idea-20---gibran-alcocer",
      "Gravity_Falls_Opening",
      "fabrizio-paterlini---my-misty-mornings",
      "h.-nikolopoylos---ston-aggelon-ta-mpoyzoykia---greek-music-062",
      "ciganin-kuca---boban-markovic",
      "all-my-joy-all-my-pain---fabrizio-paterlini",
      "The_Prince_of_Silence____Nautilus_Pompilius",
      "fado---rosinha-dos-limoes-4-piano",
      "papers-please",
      "walk-to-school-tales-from-the-loop",
      "Believer_-_Imagine_Dragons",
      "awake-celeste-ost",
      "tetris-type-a",
      "tales-from-the-loop",
      "tetris-theme---impossible-piano",
      "erla-s-waltz-olafur-arnalds",
      "farewell---vicenzo-piano",
      "lena-raine---rubedo",
      "czarne-chmury-black-clouds-soundtrack-theme---waldemar-kazanecki",
      "Tetris_Theme",
      "freylekh-zain---frohlich-sein",
      "i-m-cruella---nicholas-britell",
      "the-midnight-waltz---vicenzo-piano",
      "la-dispute---yann-tiersen",
    ],
  },
  {
    slug: "simple_major",
    secondary: true,
    sections: simpleMajorSections,
    showComposerTimeline: true,
    midis: [
      // I, V and V7 only.
      "dance-suite",
      "chopsticks",
      "kaqavik",
      "maraba-blue---abdullah-ibrahim",
      "b.-bartok-for-children-vol-1-nr-1-children-at-play",
      "beethoven---bagatelle-in-a-major-no.-10---op.-119",
      "wima.02f6-schubert_deut.tanz-d.365.33",
      "marry-had-a-little-lamb",
      "schubert_d365_09",
      "wima.4be9-schubert_de.-tanz-d.365.28",
      "wima.1124-schubert_de.-tanz-d.365.26",
      "wima.7e1e-schubert_deut.tanz-d.365.09",
      "fado-de-coimbra---anonimo",
      "a-house-with-a-heart---brandon-hesslau---buddy-simulator-1984",
      "afacan-kedi---ahmed-adnan-saygun",
      "b.-bartok-for-children-vol.-1-nr-38-winter-solstice-song-sz42",
      // Adds IV: I, IV, V and V7.
      "music_for_airports_1_1-eno",
      "m.-loizos---koytsi-kithara---greek-music-048",
      "old-black-joe-by-stephen-foster",
      "happy_birthday_bass_and_chords",
      "minuet-from-music-for-the-royal-fireworks---georg-friedrich-handel",
      "happy_birthday_easy",
      "happy_birthday_to_you",
      "happy-birthday-easy-to-play",
      "za-beograd---boban-markovic",
      "happy-birthday",
      "homecoming-song---abdullah-ibrahim",
      "hbd-3-ll112",
      "happy-birthday-waltz",
      "when-i-am-dust-in-arcadia",
      "gone-from-my-heart---stephen-c.-foster",
      "smth2",
      "oh-susanna",
      "wima.e3f7-schubert_deut.tanzd365.17",
      "wima.e480-schubert_de.-tanz-d.365.25",
      "stille-nacht-heilige-nacht-the-1818-original-silent-night",
      "run-feat.-ed-sheeran-taylor-s-version-from-the-vault---taylor-swift-run-feat.-ed-sheeran-taylor-s-version-from-the-vault---flute-and-clarinet-duet",
      "la-senorita---catherine-rollin",
      // Triads with vi.
      "radino-horo",
      "rachenica-for-three",
      "by-this-river---brian-eno",
      "chinar-es-komitas",
      "prelude-etnika---piano-transcription",
      "minecraft-title",
      "sign-of-the-times---harry-styles",
      "where-you-are-from-moana---lin-manuel-miranda-where-you-are-easy",
      "devetorka-samokovsko-horo",
      "heathcliff-theme-song",
      "Ophelia",
      "shepherd-moons---enya",
      "pinkfong-babyshark-anonymous-20190203093900-nonstop2k.com",
      "n.-portokalogloy---to-kalokairaki---greek-music-044",
      "four-chord-song",
      "baby-shark-song",
      "feliz-navidad.2",
      "slander-dylan-matthew---love-is-gone-acoustic",
      "baby",
      "love-story---taylor-swift-taylor-s-version",
      "dreams-of-love-and-literature",
      "only-time---enya",
      "closing-time---yehezkel-raz",
      "bts-bangtansonyeondan---dynamite-piano-version",
      "ed-sheeran---perfect-easy-for-beginners",
      "a-thousand-years",
      "stand-by-me",
      "Good_Bye_Hachiko",
      "overcooked-2---map-theme-piano-solo",
      // Triads with ii.
      "nujabes---counting-stars---loop-piano-cover",
      "icelandic-dance-op.-11-no.-1---jon-leifs",
      "wima.3657-schubert_deut.tanzd365.18",
      "fearless---taylor-swift-2",
      "weep-no-more---stephen-c.-foster",
      "evermore---taylor-swift-feat.-bon-iver",
      "les-premiers-sourires-de-vanessa-by-richard-clayderman-for-piano",
      "the-family-madrigal-from-encanto---lin-manuel-miranda-simplified-for-kids-beginners-piano",
      "tango-flamenco---luis-de-soria-1851---1935",
      "theme-from-hoosiers",
      "shake-it-off---taylor-swift",
      "blank-space---taylor-swift-easy-piano",
      "viridian-pewter-saffron-city---pokemon-rby---junichi-masuda",
      "yiruma_its_your_day",
      "forest-gump---main-title-feather-theme",
      "someone-you-loved-lewis-capaldi",
      "cardigan---taylor-swift",
      "letter-to-my-mother---vicenzo-piano",
      "pallet-town---pokemon-red-blue-green-yellow-by-junichi-masuda",
      "wildest-dreams---taylor-swift",
      "Feliz_Navidad",
      // Triads with iii or vii diminished.
      "lesotho-national-anthem",
      "mi-tierra-veracruzana---natalia-lafourcade",
      "zimbabwe-national-anthem",
      "A_Thousand_Miles",
      "chariots-of-fire-theme",
      "Vangelis_Chariots_of_fire",
      "the-office",
      "a-lovely-little-town---brandon-hesslau---buddy-simulator-1984",
      "runaway---kanye-west-ramin-djawadi-arr.-by-alex-patience",
      "the-office-theme",
      "undertale-dog-song-piano-solo",
      "idea-5---gibran-alcocer",
      "the-office---opening-titles-theme-song-for-piano",
      "dazhe-moya-beybi-ne-znaet---poshlaya-molli",
      "schubert-german-dance-d.783-op.-33-no.-2",
      "nigeria-national-anthem",
      "etude-op.-10-no.-5-black-keys-pentatonic-arrangement",
      "turning",
      "demons-imagine-dragons",
      "goner",
      "target-renegade-end-theme---gari-biasillo",
      "this-wandering-day---bear-mccreary---the-rings-of-power",
      "someone-like-you-instrumental",
      "yours-rakuen-by-laura-shgihara",
      "westlife---beautiful-in-white",
      "animato-24-pieces-for-children-op.-39-no.-18---dmitri-kabalevsky",
      "titanium",
      "piano-serenade-in-a-flat",
      "triste-coeur",
      "as_it_was_harry_styles",
      "enchanted-taylor-s-version---taylor-swift",
      "awakening---vicenzo-piano",
      "marcy-s-theme---t.j.-hill-amphibia-ost",
      "outer-wilds---timber-hearth",
      "amazing-grace-choir-saa---john-newton",
      "ttng_26_is_dancier_than_4_tablature",
      "leaves-upon-tess",
      "turning-page---sleeping-at-last-piano-string-quartet",
      "kagayakuquan-a-shining-spring",
      "yuri-on-ice---piano-theme-full",
      "our-happy-ending---brandon-hesslau---buddy-simulator-1984",
      "always-with-me-piano-cover",
      "yiruma_kiss_the_rain_easy",
      "stay---chad-lawson",
      "greendale-is-where-i-belong---ludwig-goransson---community",
      "fairy-tail---mirajane-no-theme---yasuharu-takanashi-fairy-tail---mirajane-no-theme---yasuharu-takanashi-mira-s-theme",
      "someone-like-you",
      "sunlight-waltz---catherine-rollin",
      "butterfly",
      "we-had-today",
      "itsumo-nando-demo-always-with-me---spirited-away",
      "we-had-today---rachel-portman",
      "m.-loizos---o-dromos---greek-music-003",
      "my-feelings",
      "chasing-kou---hidekazu-sakamoto-drowning-love---ni-rerunaihu-mule-bbajin-naipeu-ost",
      "richard-marx---right-here-waiting",
      "georgy_zakharov_hw5",
      "prelude-no.-17-bwv-862-in-a-major",
      // Other seventh chords and extensions.
      "nde-rendape-aju-jose-a-suncion-flores-manuel-ortiz-guerrero",
      "alagyas-alaghiyssh-clarinettepiano-komitas-komitas",
      "circles---mac-miller",
      "Walking_On_a_dream",
      "Photograph_Ed_Sheeran",
      "chasing-cars---snow-patrol",
      "dolannes-melody--richard-clayderman",
      "here-s-your-perfect---jamie-miller",
      "city-lights---austin-farwell",
      "ii-v-i-warmup",
      "saren-kowga-jowxtm-goc",
      "happy-birthday-akkordeon",
      "mandela---abdullah-ibrahim--y8-african-music",
      "happybirthday_simlpe_chords-al",
      "outer-wilds---main-theme---andrew-prahlow",
      "wildfire---syml",
      "messages-easy-piano---vangelis",
      "la-bamba.1",
      "fairytale---enya",
      "priboi",
      "neil-young---harvest-moon-piano-solo",
      "priboi-mp3",
      "wedding-ballet---austin-farwell",
      "wima.d5ac-schubert_deut.tanzd365.13",
      "Viva_La_Vida_Coldplay",
      "horimiya-ep-4-untitled-track---masaru-yokoyama-please-don-t-go",
      "undertale---memory",
      "Ed_Sheeran_Perfect",
      "to-build-a-home-~-the-cinematic-orchestra",
      "it-s-your-day---yiruma",
      "monochrome-filter",
      "heart-of-stone-from-six-the-musical",
      "prologue---evgeny-grinko",
      "fix-you---coldplay",
      "roberto-cacciapaglia---tema-celeste",
      "backpack-quest",
      "dearly-beloved-piano-collections-kingdom-hearts",
      "raymond-pauls-ptichka-na-vetke",
      "lullaby-for-erik---evgeny-grinko",
      "remembering-the-light---kevin-kern",
      "ttng---empty-palms-tablature",
      "eclipse---nujabes",
      "John_Lennon_Imagine",
      "olivia-rodrigo---drivers-license",
      "yu-nolian-ren-tati---gan-cha-noyin-le-gong-fang",
      "kevin-kern-through-your-eyes",
      "going-places---dennis-alexander",
      "winter---lucia-salieri-vicenzo-piano",
      "you-and-i---buddy-simulator-1984",
      "revivre-sa-vie--richard-clayderman",
      "kevin-kern-the-silence-of-knowing",
      "forever-and-always---taylor-swift",
      "subwoofer-lullaby-minecraft",
      "Someone_Like_You_easy_piano",
      "someone-like-you-easy-piano",
      "michishirube---violet-evergarden-ed",
      "the-fabelmans---john-williams",
      "hojnacki_1",
      "tom_hojnacki_it_could_have_been_the_summertime",
      "a-whiter-shade-of-pale-~-david-lanz",
      "major_diatonic_chords",
    ],
  },
  {
    slug: "sia",
    composerBirthYear: 1975,
    midis: [
      "55348_elastic-heart",
      "elastic-heart",
      "sia_elastic_heart",
      "sia_elastic_heart-bbad42",
      "elastic-heart-sia",
    ],
  },
  {
    slug: "anton_webern",
    composerBirthYear: 1883,
    midis: [
      "anton-webern---variationen-op.-27",
      "elf-kurze-stucke-no.-4---anton-webern",
    ],
  },
  {
    slug: "annenmaykantereit",
    midis: [
      "barfuss-am-klavier---annenmaykantereit",
    ],
  },
  {
    slug: "radiohead",
    midis: [
      "creep---radiohead-solo-piano",
      "You_and_whose_army",
    ],
  },
  {
    slug: "charlie_christian",
    composerBirthYear: 1916,
    midis: [
      "dg__grand-slam---charlie-christian",
    ],
  },
  {
    slug: "keygen_church",
    composerBirthYear: 1979, // Victor Love (Vittorio D'Amore), the project's composer.
    midis: [
      "e-puro-fobca-dafluic-eque-pure---keygen-church",
      "gebuerjeit---keygen-church",
      "keygen-church---tenebre-rosso-sangue",
      "keygen-church-ultrachurch-ultrakill-20240226152402-nonstop2k.com",
    ],
  },
  {
    slug: "mac_demarco",
    composerBirthYear: 1990,
    midis: [
      "freaking-out-the-neighborhood-by-mac-demarco",
    ],
  },
  {
    slug: "giorgio_moroder",
    composerBirthYear: 1940,
    midis: [
      "giorgio-moroder---together-in-electric-dreams___www.midisfree.com",
      "together_in_electric_dreams",
    ],
  },
  {
    slug: "jamie_miller",
    composerBirthYear: 1997,
    midis: [
      "here-s-your-perfect---jamie-miller",
    ],
  },
  {
    slug: "hiroyuki_sawano",
    composerBirthYear: 1980,
    midis: [
      "hiroyuki-sawano---vogel-im-kafig",
    ],
  },
  {
    slug: "mitski",
    composerBirthYear: 1990,
    midis: [
      "i-bet-on-losing-dogs---mitski",
    ],
  },
  {
    slug: "frank_zappa",
    composerBirthYear: 1940,
    midis: [
      "igor-s-boogie---frank-zappa",
      "igors-boogie---frank-zappa",
    ],
  },
  {
    slug: "steve_swallow",
    composerBirthYear: 1940,
    midis: [
      "ladies-in-mercedes",
      "ladies-in-mercedes---steve-swallow",
    ],
  },
  {
    slug: "ruth_b",
    composerBirthYear: 1995,
    midis: [
      "lost-boy---ruth-b-a40f76",
    ],
  },
  {
    slug: "maneskin",
    midis: [
      "maneskin_honey_are_u_comingv1rock",
    ],
  },
  {
    slug: "erich_wolfgang_korngold",
    composerBirthYear: 1897,
    midis: [
      "marietta-s-song-by-korngold-for-violin-and-piano",
    ],
  },
  {
    slug: "metallica",
    midis: [
      "master-of-puppets",
      "metallica-no_dorian",
      "nothing-else-matters.2",
    ],
  },
  {
    slug: "tally_hall",
    midis: [
      "misery_fell__tally_hall_tally_hall_misery_fell",
    ],
  },
  {
    slug: "deftones",
    midis: [
      "my-own-summer-shove-it---deftones",
    ],
  },
  {
    slug: "caetano_veloso",
    composerBirthYear: 1942,
    midis: [
      "o-leaozinho---caetano-veloso-o-leaozinho-by-caetano-veloso",
    ],
  },
  {
    slug: "the_white_stripes",
    midis: [
      "seven-nation-army",
      "seven-nation-army-arr.-nikodem-lorenz-2798b6",
    ],
  },
  {
    slug: "beach_house",
    midis: [
      "space-song---beach-house-space-song---beach-house",
    ],
  },
  {
    slug: "the_strokes",
    midis: [
      "strokes_youonlyliveonce",
    ],
  },
  {
    slug: "emerson_lake_and_palmer",
    midis: [
      "tarkus-full-score-still-working-on-the-drums---emerson-lake-palmer",
      "tarkus-organ",
    ],
  },
  {
    slug: "lord_huron",
    midis: [
      "the-night-we-met---lord-huron",
    ],
  },
  {
    slug: "the_smiths",
    midis: [
      "there-is-a-light-that-never-goes-out---the-smiths",
    ],
  },
  {
    slug: "jake25_17",
    // Low-confidence decade estimate, not a verified birth year: TikTok pianist active around 2020.
    // https://lhuwenkai.bandcamp.com/track/what-falling-in-love-feels-like-jake2517-fanmade-extended-cover
    composerBirthYear: 2000,
    midis: [
      "what-falling-in-love-feels-like---jake25.17-fanmade-extended-version",
    ],
  },
  {
    slug: "zveri",
    midis: [
      "zveri---bryunetki-i-blondinki-midifind.com",
    ],
  },
  {
    slug: "lyube",
    midis: [
      "prorvemsya-opera---lyube",
    ],
  },
  {
    slug: "karen_khachaturian",
    composerBirthYear: 1920,
    midis: [
      "tarantella---karen-hachaturyan",
    ],
  },
  {
    slug: "mykola_leontovych",
    composerBirthYear: 1877,
    midis: [
      "shchedrik---n.-leontovich-m.-leontovich---shchedrik",
    ],
  },
  {
    slug: "hidekazu_sakamoto",
    // Decade estimate, not a verified birth year: established film/TV composer by the early 2010s.
    // https://www.tunecore.co.jp/artists/Hidekazu-Sakamoto?lang=en
    composerBirthYear: 1980,
    midis: [
      "chasing-kou-oboreru-knife",
    ],
  },
  {
    slug: "christie",
    midis: [
      "christie-yellow-river",
    ],
  },
  {
    slug: "earth_wind_and_fire",
    midis: [
      "ewf_september",
    ],
  },
  {
    slug: "murray_gold",
    composerBirthYear: 1969,
    midis: [
      "i-am-the-doctor",
    ],
  },
  {
    slug: "jimi_hendrix",
    composerBirthYear: 1942,
    midis: [
      "little-wing",
    ],
  },
  {
    slug: "lewis_capaldi",
    composerBirthYear: 1996,
    midis: [
      "Someone_You_Loved",
    ],
  },
  {
    slug: "keith_jarrett",
    composerBirthYear: 1945,
    midis: [
      "the-koln-concert---part-1",
    ],
  },
  {
    slug: "jay_ferguson",
    composerBirthYear: 1947,
    midis: [
      "the-office---opening-titles-theme-song-for-piano-32c14a",
      "the-office---opening-titles-theme-song-for-piano",
      "the-office-theme",
    ],
  },
  {
    slug: "kino",
    midis: [
      "zvezda-po-imeni-solnce",
    ],
  },
  {
    slug: "korol_i_shut",
    midis: [
      "JLXFArplKFjrhA1wFVm2",
      "Cwk1351m3AhdXpOjEOhJ",
    ],
  },
  {
    slug: "orphaned",
    midis: [
      "-be3336",
      "0ECvNpF9B86e7nwUh2xV",
      "3TAkNzLqoa3db1C9c3Eb",
      "6YRmN3iTFqc1mcwHEWkW",
      "9BeyWQ8qtKs3iCS5J1Au",
      "alexandershekhovtsov_pentatonic",
      "alexandershekhovtsov_pentatonic2",
      "anton_rykachevskii_to_alcocer",
      "baby",
      "clarinet-advanced-major-scales-and-arpeggios",
      "dg__christmas-connon",
      "dg__lord-have-mercy.",
      "dg__weekend-breeze-piano-solo",
      "drop-2-arpeggiations-of-seventh-chords-in-c-maj-for-saxophone",
      "funky-piano",
      "goby_waltz",
      "hava-nagila-30d02c",
      "i-still-love-you-4f1981",
      "imprp",
      "ivan002",
      "ivan003-v4",
      "ivan005",
      "J05EVev8fb7rM0Fc0N9a",
      "jazz-lounge-wip",
      "jazzbutterfly",
      "major-amp-minor-scales-on-diatonic-chords-i-iv-amp-v",
      "major-diatonic-chords",
      "major-scales-chords-and-arpeggios",
      "marg_kaiumpermanganat",
      "marry-had-a-little-lamb",
      "merged_midi_output",
      "music-theory-i-.-arpeggiating-a-chord---dm",
      "new",
      "nPvQb4Ib3qu3Ju1bt4HC",
      "on-parole---a-paris---frese-nouvele---anonymous",
      "priboi-mp3",
      "pyos2",
      "pyos3",
      "pyos4",
      "sasha_1",
      "senor2",
      "smth",
      "smth2",
      "sollozos---jean-luc",
      "studio-ghibli-lofi-piano---jimindorothy---thanks-for-50-followers",
      "super-bounce-2b4703",
      "the-lick-in-all-12-keys--for-trombone",
      "tmpboujr2y7",
      "twinkle-twinkle-little-star-easy",
      "unfinishedpp",
      "wunder",
      "XXNGQtxz9usxpV0cdsxJ",
      "vstrecha",
      "pole-chudes---minuta-na-razmyshlenie",
    ],
  },
  {
    slug: "daft_punk",
    composerName: "Daft Punk",
    midis: [
      "around-the-world---daft-punk---piano-version---maxence-cyrin",
    ],
  },
  {
    slug: "jose_feliciano",
    composerName: "José Feliciano",
    midis: [
      "feliz-navidad-easy-piano",
    ],
  },
  {
    slug: "youmi_kimura",
    composerName: "Youmi Kimura",
    midis: [
      "always-with-me-piano-cover",
    ],
  },
  {
    slug: "2025-homework",
    composerName: null,
    secondary: true,
    midis: [
      "alexander_shekhovtsov_dz3",
      "evan_dz3",
      "evan_evan_dz2",
      "georgy_zakharov_hw_8",
      "georgy_zakharov_hw5",
      "student-e-01-sunset",
      "student-ib-005",
      "student-ivan003-v3",
      "student-lp-dorian-4-in-minor",
      "student-lp-dorian-4-in-minor2",
      "student-vp-piano1",
    ],
  },
  {
    slug: "konami_kukeiha_club",
    composerName: "Konami Kukeiha Club",
    midis: [
      "aquarius---castlevania-circle-of-the-moon",
    ],
  },
  {
    slug: "olivier_toussaint",
    composerName: "Olivier Toussaint",
    midis: [
      "concerto-des-etoiles---richard-clayderman",
    ],
  },
  {
    slug: "luis_fonsi_daddy_yankee_and_erika_ender",
    composerName: "Luis Fonsi, Daddy Yankee & Erika Ender",
    midis: [
      "Despacito",
    ],
  },
  {
    slug: "joni_mitchell",
    composerName: "Joni Mitchell",
    midis: [
      "help-me",
    ],
  },
  {
    slug: "muse",
    composerName: "Muse",
    midis: [
      "hysteria",
    ],
  },
  {
    slug: "freddie_perren_and_dino_fekaris",
    composerName: "Freddie Perren & Dino Fekaris",
    midis: [
      "i-will-survive.1",
    ],
  },
  {
    slug: "yutaka_minobe_and_yasufumi_fukuda",
    composerName: "Yutaka Minobe & Yasufumi Fukuda",
    midis: [
      "innocent-life-a-futuristic-harvest-moon---easter-ruins",
    ],
  },
  {
    slug: "jun_ishikawa_and_hirokazu_ando",
    composerName: "Jun Ishikawa & Hirokazu Ando",
    midis: [
      "kirby_triple_deluxe_walking_to_a_flowery_coup",
      "kirbys_return_to_dream_land_clash_mid_boss_tower",
    ],
  },
  {
    slug: "ritchie_valens",
    composerName: "Ritchie Valens",
    midis: [
      "la-bamba.1",
    ],
  },
  {
    slug: "jack_black",
    composerName: "Jack Black",
    midis: [
      "peaches-the-super-mario-bros.-movie",
    ],
  },
  {
    slug: "chris_andrews",
    composerName: "Chris Andrews",
    midis: [
      "pretty-belinda",
    ],
  },
  {
    slug: "jake_kaufman",
    composerName: "Jake Kaufman",
    midis: [
      "shovel_knight_tango_of_the_troupple_king",
    ],
  },
  {
    slug: "the_ventures",
    composerName: "The Ventures",
    midis: [
      "surf-rider-pulp-fiction",
    ],
  },
  {
    slug: "ron_jones_and_butch_hartman",
    composerName: "Ron Jones & Butch Hartman",
    midis: [
      "the-fairly-oddparents-theme-song-short-piano-arr.",
    ],
  },
  {
    slug: "bob_dylan",
    composerName: "Bob Dylan",
    midis: [
      "the-byrds---my-back-pages-ver-2-by-dascore",
      "the-byrds---my-back-pages-ver-2-by-dascore-2",
    ],
  },
  {
    slug: "ylvis",
    composerName: "Ylvis",
    midis: [
      "what-does-the-fox-say",
    ],
  },
  {
    slug: "eduard_khanok",
    composerName: "Eduard Khanok",
    midis: [
      "zima_potolok_ledjanoi_-diomin_vjacheslav",
    ],
  },
  {
    slug: "oleg_mityaev",
    composerName: "Oleg Mityaev",
    midis: [
      "izgib-gitaryzhyoltoy",
    ],
  },
];
