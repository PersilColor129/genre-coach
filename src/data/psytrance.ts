import type { GenreFamily } from './types'

// Subgenres, descriptions and Apple Music previews (checked 10.10.2026; listening check and level mode 28.11.2026).
export const psytrance: GenreFamily = {
  slug: "psytrance",
  leaderboardId: "psy",
  theme: "psytrance",
  title: "Psytrance",
  brand: "PSYTRANCE",
  cardName: "PSYTRANCE",
  bpm: "~145 BPM",
  word: { de: "Subgenre", en: "subgenre" },
  extraRule: {
    icon: "🍄",
    text: {
      de: "14 Subgenres von Psychill bis Psycore – von 90 bis über 200 BPM.",
      en: "14 subgenres from psychill to psycore – from 90 to over 200 BPM.",
    },
  },
  subgenres: {
    progressive: {
      name: { de: "Progressive Psy", en: "Progressive Psy" },
      desc: {
        de: "Langsamer (130–140 BPM) und auf Groove und Flow ausgelegt: Der Track entwickelt sich über lange Zeit, statt auf einen einzelnen Signature-Sound oder großen Drop zu setzen. Entstanden Mitte der 2000er in Europa.",
        en: "Slower (130–140 BPM) and all about groove and flow: the track develops over a long time instead of relying on one signature sound or a big drop. Emerged in mid-2000s Europe.",
      },
      trait: { de: "Tiefer, fließender Groove ohne großen Drop", en: "A deep, flowing groove without a big drop" },
      tip: {
        de: "Achte auf den Verlauf: Der Groove ist tief und ruhig und fließt lange weiter, statt auf einen Drop hinzuarbeiten. Das ist Progressive Psy.",
        en: "Listen to how it develops: the groove is deep and calm and keeps flowing instead of building to a drop. That's progressive psy.",
      },
      confusable: ["offbeat", "psytechno", "psychill"],
      tracks: [
        { appleId: 1682325618, artist: "Bitkit", title: "Meteorite", previewPath: "AudioPreview126/v4/48/0a/15/480a156a-11c7-4624-88fa-1bd016f69336/mzaf_9943843365314625712.plus.aac.p.m4a", start: 1 },
        { appleId: 1739812307, artist: "Porat", title: "Undipresia", previewPath: "AudioPreview211/v4/f7/46/84/f7468404-3401-64a5-6e35-fc0c59727381/mzaf_5612554764280929544.plus.aac.p.m4a", start: 8 },
        { appleId: 180828555, artist: "Vibrasphere", title: "Morning Breeze", previewPath: "AudioPreview125/v4/e9/b2/de/e9b2de7a-b9e8-97b2-eb1c-817bcb70c4b0/mzaf_8457771777526572313.plus.aac.p.m4a", start: 8 },
        { appleId: 1806383021, artist: "Ace Ventura & Liquid Soul", title: "Neurochemistry", previewPath: "AudioPreview221/v4/43/14/8e/43148e6e-bde2-5122-f337-8ca4c0bfa5d3/mzaf_12039832237017334057.plus.aac.p.m4a", start: 11 },
        { appleId: 1265720918, artist: "Bitkit", title: "Tunnelvision (Spirit Architect Remix)", previewPath: "AudioPreview115/v4/65/07/e1/6507e1bb-448c-e102-288d-08681488cb7b/mzaf_14597811095236404300.plus.aac.p.m4a", start: 17 },
        { appleId: 1809142252, artist: "Ace Ventura & Animato", title: "Moments of Ecstasy", previewPath: "AudioPreview221/v4/61/4f/e0/614fe046-85f9-608b-c52c-4fe66c33d0ab/mzaf_9437504021019532044.plus.aac.p.m4a", start: 16 },
        { appleId: 1113093225, artist: "Zyce & Morten Granau", title: "Shiva", previewPath: "AudioPreview211/v4/16/43/2a/16432afd-ce04-469c-1e59-e107cf237be4/mzaf_12599181839876555991.plus.aac.p.m4a", start: 11 },
      ],
    },
    psytechno: {
      name: { de: "Psy-Techno", en: "Psy-Techno" },
      desc: {
        de: "Mischung aus Psytrance und Techno mit 125–137 BPM: von deep und minimal bis hart und rau, meist mit Techno-Groove und psychedelischen Effekten statt rollender Psy-Bassline.",
        en: "A blend of psytrance and techno at 125–137 BPM: from deep and minimal to hard and rough, usually with a techno groove and psychedelic effects instead of a rolling psy bassline.",
      },
      trait: { de: "Techno-Beat mit psychedelischen Effekten", en: "A techno beat with psychedelic effects" },
      tip: {
        de: "Achte auf den Beat: Er groovt wie Techno, ohne rollende Psy-Bassline – darüber psychedelische Effekte. Das ist Psy-Techno.",
        en: "Listen to the beat: it grooves like techno, without a rolling psy bassline – with psychedelic effects on top. That's psy-techno.",
      },
      confusable: ["progressive", "offbeat"],
      tracks: [
        { appleId: 1729336919, artist: "Hedustma", title: "Existence", previewPath: "AudioPreview126/v4/07/d5/19/07d519a6-6e14-6299-4ce9-800dd7a03630/mzaf_8696612316247273801.plus.aac.p.m4a", start: 8 },
        { appleId: 1521530382, artist: "Trilingo", title: "Get Something", previewPath: "AudioPreview115/v4/0e/d4/a5/0ed4a5e7-d7af-5334-74cf-51026afc7d4f/mzaf_8721794782709322864.plus.aac.p.m4a", start: 8 },
        { appleId: 1439178910, artist: "Allaby", title: "Scoop", previewPath: "AudioPreview118/v4/7b/66/dd/7b66ddbb-3385-033f-ddc5-dbb54871805f/mzaf_3812626774997598457.plus.aac.p.m4a", start: 8 },
        { appleId: 989687486, artist: "Ectima", title: "Symbiosis", previewPath: "AudioPreview115/v4/58/1d/15/581d15cc-70a3-a74b-de47-081bd8ca9b6c/mzaf_10160518021992770919.plus.aac.p.m4a", start: 17 },
        { appleId: 1439178909, artist: "Allaby", title: "Black Sands", previewPath: "AudioPreview125/v4/31/dd/66/31dd666c-120b-9f2a-bd92-4233ae3d4ab7/mzaf_2659274240836138568.plus.aac.p.m4a", start: 8 },
        { appleId: 1346354409, artist: "Trilingo", title: "Flayx", previewPath: "AudioPreview115/v4/0e/04/db/0e04db2d-f51f-2691-2765-86698cb7f396/mzaf_14400554422134901010.plus.aac.p.m4a", start: 8 },
        { appleId: 1729790363, artist: "Trilingo", title: "Aika", previewPath: "AudioPreview116/v4/ca/5e/7e/ca5e7ecb-2498-7a17-e605-6642519a46c4/mzaf_51426959014602159.plus.aac.p.m4a", start: 18 },
        { appleId: 1317666765, artist: "Allaby & Bedders", title: "Hollywood", previewPath: "AudioPreview115/v4/c2/fc/53/c2fc535b-386b-4481-6f5a-8ad2087ae68e/mzaf_900454993777525175.plus.aac.p.m4a", start: 8 },
      ],
    },
    tribal: {
      name: { de: "Tribal", en: "Tribal" },
      desc: {
        de: "Erkennbar an Basslines in Triolen statt der üblichen Achtel, dazu ethnische Trommeln und Vocal-Samples, 136–140 BPM. Von Juno Reactor geprägt und durch Vini Vici populär geworden.",
        en: "Recognisable by basslines in triplets instead of the usual eighth notes, plus ethnic drums and vocal samples, 136–140 BPM. Shaped by Juno Reactor and popularised by Vini Vici.",
      },
      trait: { de: "Galoppierender Bass in Triolen mit Trommeln", en: "A galloping bass in triplets, with drums" },
      tip: {
        de: "Achte auf den Bass: Er galoppiert in Dreiergruppen statt gleichmäßig, dazu Stammestrommeln. Das ist Tribal.",
        en: "Listen to the bass: it gallops in groups of three instead of evenly, with tribal drums. That's tribal.",
      },
      confusable: ["fullon", "goa"],
      tracks: [
        { appleId: 1130843025, artist: "Omiki & Planet 6", title: "Troya", previewPath: "AudioPreview125/v4/69/a1/b1/69a1b1da-61e1-0ed2-b7c8-2d856ecfbcb3/mzaf_6794905606614700836.plus.aac.p.m4a", start: 18 },
        { appleId: 95693133, artist: "Juno Reactor", title: "Pistolero", previewPath: "AudioPreview125/v4/aa/3a/07/aa3a070c-4e5b-988f-cd2c-216aad380ab8/mzaf_8023910576862626032.plus.aac.p.m4a", start: 9 },
        { appleId: 83435135, artist: "Juno Reactor", title: "Conga Fury", previewPath: "AudioPreview211/v4/2a/24/34/2a2434a6-bbb4-3e47-675b-91e599cbc8c0/mzaf_5976289278746001336.plus.aac.p.m4a", start: 8 },
        { appleId: 1729323181, artist: "Hilight Tribe", title: "Free Tibet (Vini Vici Remix)", previewPath: "AudioPreview221/v4/53/68/4d/53684d3f-d201-816d-117c-8db312a8543b/mzaf_13925755297372160813.plus.aac.p.m4a", start: 2 },
        { appleId: 575595083, artist: "Invisible Reality & Space Hypnose", title: "Invisible Hypnose", previewPath: "AudioPreview115/v4/24/dd/23/24dd23e7-054a-0672-8516-b6826ba4097a/mzaf_7080710052418313190.plus.aac.p.m4a", start: 8 },
        { appleId: 1697152532, artist: "Juno Reactor", title: "Return of the Pistolero", previewPath: "AudioPreview126/v4/8a/e4/bd/8ae4bde1-ea5f-8b4f-5121-c67c95bdc229/mzaf_7545475331413309118.plus.aac.p.m4a", start: 14 },
        { appleId: 1455444571, artist: "Juno Reactor", title: "Conquistador (Astrix Remix)", previewPath: "AudioPreview211/v4/17/20/d1/1720d18b-9489-b003-cdb2-36f118360959/mzaf_15555346291416943994.plus.aac.p.m4a", start: 4 },
        { appleId: 299489229, artist: "Hilight Tribe & Whicked Hayo", title: "Shankara", previewPath: "AudioPreview221/v4/88/dc/1a/88dc1a6c-e8da-a4d8-d7f0-ee29a177f77f/mzaf_11349906758737312127.plus.aac.p.m4a", start: 8 },
      ],
    },
    offbeat: {
      name: { de: "Offbeat", en: "Offbeat" },
      desc: {
        de: "Pro Schlag nur ein einzelner Basston, genau zwischen den geraden Kicks, dazu gegatete oder gesidechainte Sprachsamples. 134–140 BPM, entstanden Ende der 2000er in Hamburg.",
        en: "Just one bass note per beat, right between the straight kicks, plus gated or side-chained speech samples. 134–140 BPM, emerged in Hamburg in the late 2000s.",
      },
      trait: { de: "Ein einzelner Basston hüpft zwischen die Kicks", en: "A single bass note bounces between the kicks" },
      tip: {
        de: "Achte auf den Bass: Kick – Bass – Kick – Bass, pro Schlag nur ein einzelner Ton genau dazwischen. Das ist Offbeat.",
        en: "Listen to the bass: kick – bass – kick – bass, just one single note per beat, right in between. That's offbeat.",
      },
      confusable: ["progressive", "fullon", "psytechno"],
      tracks: [
        { appleId: 599184759, artist: "Symphonix", title: "Hit And Run", previewPath: "AudioPreview115/v4/c5/3e/6a/c53e6ae1-cd32-6aa1-ee71-d9c431c2e0dc/mzaf_17837443979524912631.plus.aac.p.m4a", start: 8 },
        { appleId: 1887530974, artist: "Neelix", title: "Waterfall (feat. The Gardener & The Tree)", previewPath: "AudioPreview221/v4/42/03/02/42030200-11e9-3a78-b085-123e3accc863/mzaf_16907495156734733031.plus.aac.p.m4a", start: 17 },
        { appleId: 6782965897, artist: "Neelix", title: "Die Welt steht still (The Official Nature One 2026 Anthem)", previewPath: "AudioPreview211/v4/46/ee/e3/46eee31c-0b6d-1811-868e-4e38fa1244a7/mzaf_12669077647987888300.plus.aac.p.m4a", start: 15 },
        { appleId: 399192079, artist: "Symphonix", title: "Downtown", previewPath: "AudioPreview211/v4/1b/67/7c/1b677c99-adda-c3c4-3399-22a2290c3181/mzaf_1585075401944896088.plus.aac.p.m4a", start: 0 },
        { appleId: 345488813, artist: "Vaishiyas", title: "Satisflaxion", previewPath: "AudioPreview116/v4/5b/ec/f1/5becf178-a1db-cd2b-fef5-b8c645c015bc/mzaf_6140394457627599465.plus.aac.p.m4a", start: 8 },
        { appleId: 599184761, artist: "Symphonix", title: "Time of Punk", previewPath: "AudioPreview115/v4/d8/a7/56/d8a7561f-928f-9685-610b-f1d290b49092/mzaf_260972480558873595.plus.aac.p.m4a", start: 4 },
        { appleId: 1025296633, artist: "Symphonix & Nok", title: "Feel's Like", previewPath: "AudioPreview125/v4/6d/37/0a/6d370a69-f69a-f597-3b9d-780f5dc6fec3/mzaf_2268396973636710352.plus.aac.p.m4a", start: 18 },
        { appleId: 343720351, artist: "Vaishiyas", title: "2nd Fynn (Symphonix Remix)", previewPath: "AudioPreview115/v4/d8/8d/94/d88d94b0-6308-96eb-c9e4-cfbac00529b2/mzaf_7175847265022400438.plus.aac.p.m4a", start: 1 },
      ],
    },
    goa: {
      name: { de: "Goa Trance", en: "Goa Trance" },
      desc: {
        de: "Der Vorfahre des Psytrance (Goa, Indien, 80er/90er): orientalische, indisch beeinflusste Melodien, viele melodische Ebenen und Anspielungen auf hinduistische und buddhistische Mythologie, 135–150 BPM.",
        en: "The ancestor of psytrance (Goa, India, 80s/90s): oriental, Indian-influenced melodies, many melodic layers and references to Hindu and Buddhist mythology, 135–150 BPM.",
      },
      trait: { de: "Mehrere orientalische Melodien übereinander", en: "Several oriental melodies layered on top of each other" },
      tip: {
        de: "Achte auf die Melodien: Mehrere orientalisch klingende Linien schlängeln sich gleichzeitig durch den Track. Das ist Goa Trance.",
        en: "Listen to the melodies: several oriental-sounding lines weave through the track at the same time. That's goa trance.",
      },
      confusable: ["nitzhonot", "suomi"],
      tracks: [
        { appleId: 6786050329, artist: "Oforia", title: "Oasis", previewPath: "AudioPreview211/v4/a1/cf/15/a1cf1546-1008-e8c3-e701-f54bbc5926d6/mzaf_14220536819455822034.plus.aac.p.m4a", start: 12 },
        { appleId: 1683814201, artist: "Artifact303", title: "Feelings (2023 Mix)", previewPath: "AudioPreview116/v4/e7/8c/8b/e78c8b84-f4ce-1fe6-da56-12ccf0c2e0f9/mzaf_22195910737255021.plus.aac.p.m4a", start: 8 },
        { appleId: 1633039490, artist: "Filteria", title: "Dog Days Bliss (Album Edit)", previewPath: "AudioPreview122/v4/6f/ae/2a/6fae2a50-06a8-3e13-6665-8e0e02ac684d/mzaf_16478814996203899528.plus.aac.p.m4a", start: 13 },
        { appleId: 1427679001, artist: "Artifact303", title: "Trancemission", previewPath: "AudioPreview125/v4/c9/0b/e8/c90be8e6-cc11-6b75-665f-325603799175/mzaf_12789430019559657236.plus.aac.p.m4a", start: 8 },
        { appleId: 1427678999, artist: "Artifact303", title: "Magnetic Fields", previewPath: "AudioPreview125/v4/be/ba/fe/bebafe8e-300b-f001-cdff-b58da5b2a217/mzaf_12856944748711985629.plus.aac.p.m4a", start: 8 },
        { appleId: 1427679005, artist: "Artifact303", title: "Mysterious Fantasy", previewPath: "AudioPreview125/v4/df/fe/44/dffe4417-d2be-8666-ae12-12df5eb6d132/mzaf_7548977415746902189.plus.aac.p.m4a", start: 8 },
      ],
    },
    nitzhonot: {
      name: { de: "Nitzhonot", en: "Nitzhonot" },
      desc: {
        de: "Israelische Weiterentwicklung des Goa aus den Mitt-90ern: schneller (145–160 BPM), mit hoch klingenden Kicks und sehr schnellen orientalischen Melodien. Der Name bedeutet »Siege«.",
        en: "An Israeli offshoot of Goa from the mid-90s: faster (145–160 BPM), with high-pitched kicks and very fast oriental melodies. The name means 'victories'.",
      },
      trait: { de: "Schnelle orientalische Melodien über harter, heller Kick", en: "Fast oriental melodies over a hard, bright kick" },
      tip: {
        de: "Achte auf die Kick: hell und hart, darüber sehr schnelle orientalische Melodien. Das ist Nitzhonot.",
        en: "Listen to the kick: bright and hard, with very fast oriental melodies on top. That's nitzhonot.",
      },
      confusable: ["goa", "fullon"],
      tracks: [
        { appleId: 688421191, artist: "Goalien", title: "Psychedelic Dilemma", previewPath: "AudioPreview71/v4/6d/2c/55/6d2c556b-c619-cf65-2550-3cb035effd00/mzaf_6485158327934377916.plus.aac.p.m4a", start: 2 },
        { appleId: 1737522733, artist: "Nova Fractal", title: "Perception", previewPath: "AudioPreview211/v4/f3/d3/2b/f3d32b16-fbce-3d47-d965-9323694c8ccc/mzaf_3859092929811047775.plus.aac.p.m4a", start: 8 },
        { appleId: 1508172064, artist: "Cyan", title: "A New Galaxy", previewPath: "AudioPreview125/v4/fb/0c/40/fb0c408e-08b4-a926-9e04-2c599a09908d/mzaf_17827852122825684016.plus.aac.p.m4a", start: 9 },
        { appleId: 885786405, artist: "Goalien", title: "Spiritual Rising", previewPath: "AudioPreview115/v4/b0/2c/07/b02c0729-b1d7-434a-967d-aeac35206227/mzaf_3471077987677821285.plus.aac.p.m4a", start: 8 },
        { appleId: 682858875, artist: "Goalien", title: "Discarded Entity (Part I)", previewPath: "AudioPreview115/v4/cb/a0/b3/cba0b361-c9b3-b4ec-cdc5-faf7b28856a0/mzaf_11850888920406343812.plus.aac.p.m4a", start: 8 },
        { appleId: 885786392, artist: "Agneton", title: "Fermi Paradox", previewPath: "AudioPreview115/v4/a8/ff/55/a8ff5567-0fd9-b0a7-88ef-9734abda8752/mzaf_10746668709940673697.plus.aac.p.m4a", start: 8 },
        { appleId: 1445593254, artist: "Nova Fractal", title: "Perception (Sky Technology Remix)", previewPath: "AudioPreview125/v4/e1/0a/17/e10a1755-1cb4-74d0-e8e3-bbdbd00b9753/mzaf_11579459108543984413.plus.aac.p.m4a", start: 8 },
      ],
    },
    fullon: {
      name: { de: "Full-on", en: "Full-on" },
      desc: {
        de: "Verspielt und positiv, 140–148 BPM: Die Bassline springt über verschiedene Töne und Oktaven, statt nur einen Ton zu wiederholen. Dazu fröhliche, energiegeladene Leads – typischer Morning-Sound.",
        en: "Playful and positive, 140–148 BPM: the bassline jumps across different notes and octaves instead of repeating one note. Plus happy, high-energy leads – the typical morning sound.",
      },
      trait: { de: "Hüpfende Bassline über mehrere Töne, fröhliche Leads", en: "A bouncing bassline over several notes, happy leads" },
      tip: {
        de: "Achte auf den Bass: Er springt über verschiedene Töne und Oktaven, dazu fröhliche, energiegeladene Melodien. Das ist Full-on.",
        en: "Listen to the bass: it jumps across different notes and octaves, with happy, high-energy melodies on top. That's full-on.",
      },
      confusable: ["nightfullon", "tribal", "nitzhonot"],
      tracks: [
        { appleId: 592282082, artist: "Digicult", title: "Cosmic Company (Talamasca Remix)", previewPath: "AudioPreview115/v4/f6/42/aa/f642aab8-c2fb-0c46-ebcf-57bf188191b6/mzaf_15864891857362075630.plus.aac.p.m4a", start: 14 },
        { appleId: 261794299, artist: "Electro Sun", title: "Faded Memories (White Noize Remix)", previewPath: "AudioPreview125/v4/21/98/c7/2198c701-0c18-743a-1bc1-b0f3eb7a957d/mzaf_1414591079831337805.plus.aac.p.m4a", start: 4 },
        { appleId: 370791881, artist: "Digicult", title: "Star Travel", previewPath: "AudioPreview115/v4/57/e3/3a/57e33a6e-4a0b-3715-4426-8c608477feb0/mzaf_14282354820602559302.plus.aac.p.m4a", start: 1 },
        { appleId: 965883515, artist: "Digicult", title: "Lost in a Mental Universe", previewPath: "AudioPreview115/v4/b7/0b/5f/b70b5f42-7d02-b1d7-3cdb-58471b7674d9/mzaf_17336021906661511042.plus.aac.p.m4a", start: 8 },
        { appleId: 1868437908, artist: "Sonic Species & Fusion Field", title: "Tweak It", previewPath: "AudioPreview211/v4/ac/4a/e5/ac4ae5f5-b7f2-1598-6fe7-3fe28a238557/mzaf_18142335804670215965.plus.aac.p.m4a", start: 13 },
        { appleId: 902637642, artist: "Sonic Species", title: "Tokyo Sunrise", previewPath: "AudioPreview221/v4/d7/74/d1/d774d1ae-fa9f-eac1-3853-23001d114ef7/mzaf_16041284699824891691.plus.aac.p.m4a", start: 8 },
        { appleId: 1730459258, artist: "GMS", title: "Goa (GMS & Stryker Remix)", previewPath: "AudioPreview211/v4/d0/18/29/d0182933-6091-df3b-900d-e4ae96f118f3/mzaf_16645168362881335940.plus.aac.p.m4a", start: 9 },
        { appleId: 1735777084, artist: "Sonic Species", title: "The First and the Last", previewPath: "AudioPreview211/v4/e3/b0/46/e3b04649-c380-2895-d247-a6c180694c81/mzaf_3970507831530360789.plus.aac.p.m4a", start: 8 },
      ],
    },
    nightfullon: {
      name: { de: "Night Full-on", en: "Night Full-on" },
      desc: {
        de: "Das dunkle Gegenstück zu Full-on, 145–150 BPM: ähnlich schnelle Bass- und Lead-Linien, aber mit verdrehten, synthetischen und düsteren Sounds. Wird auf Festivals meist nachts gespielt.",
        en: "The dark counterpart to full-on, 145–150 BPM: similarly fast bass and lead lines, but with twisted, synthetic and gloomy sounds. Usually played at night at festivals.",
      },
      trait: { de: "Springende Bassline, aber düster und verdreht", en: "A jumping bassline, but dark and twisted" },
      tip: {
        de: "Achte auf die Stimmung: Aufgebaut wie Full-on mit springendem Bass, aber die Sounds klingen dunkel und verdreht. Das ist Night Full-on.",
        en: "Listen to the mood: built like full-on with a jumping bass, but the sounds are dark and twisted. That's night full-on.",
      },
      confusable: ["fullon", "dark"],
      tracks: [
        { appleId: 176211343, artist: "CPU", title: "Processing Unit", previewPath: "Music/02/c0/64/mzm.fsrcszgi.aac.p.m4a", start: 2 },
        { appleId: 259043994, artist: "Azax Syndrom", title: "Flawless Victory", previewPath: "AudioPreview125/v4/25/9e/4e/259e4e6e-da04-12b5-25a9-0e3bd0aa2bec/mzaf_8156543214865423263.plus.aac.p.m4a", start: 6 },
        { appleId: 1544018291, artist: "Outer Signal & Absolum", title: "Get Up Now (Ex-Gen Remix)", previewPath: "AudioPreview124/v4/77/c4/da/77c4daf5-2632-a80d-34f4-91b91b7394aa/mzaf_3294596885358408459.plus.aac.p.m4a", start: 1 },
        { appleId: 259044296, artist: "Azax Syndrom", title: "Cognetive Incident", previewPath: "AudioPreview125/v4/9f/b1/b1/9fb1b1d0-605b-c72e-5241-9352cf13cb99/mzaf_9819649567707292766.plus.aac.p.m4a", start: 11 },
        { appleId: 175475594, artist: "Absolum", title: "The Stomper", previewPath: "AudioPreview115/v4/ef/e3/e2/efe3e244-8e10-7f52-17f0-b84b03a9de10/mzaf_711140443636709117.plus.aac.p.m4a", start: 12 },
        { appleId: 261502368, artist: "Absolum", title: "Astral Body Surfing V2.2", previewPath: "AudioPreview125/v4/bb/42/0e/bb420e1e-cb82-19f2-7af1-f75508e342e0/mzaf_9754437345346810459.plus.aac.p.m4a", start: 8 },
        { appleId: 1050865444, artist: "Alienn", title: "The Power of Positive Thoughts", previewPath: "AudioPreview125/v4/cd/17/b6/cd17b6b5-29c6-852c-3614-e8571d488181/mzaf_2610289754840917297.plus.aac.p.m4a", start: 16 },
      ],
    },
    dark: {
      name: { de: "Dark Psy", en: "Dark Psy" },
      desc: {
        de: "Dunkel, kalt und gruselig mit 140–155 BPM: Laser, Alien-Sounds und viele künstliche Effekte, sehr robotisch. Viele Produzenten kommen aus Russland.",
        en: "Dark, cold and spooky at 140–155 BPM: lasers, alien sounds and lots of artificial effects, very robotic. Many producers come from Russia.",
      },
      trait: { de: "Kalte Roboter- und Alien-Sounds, gruselig", en: "Cold robot and alien sounds, creepy" },
      tip: {
        de: "Achte auf die Klänge: Laser, Alien-Geräusche und kalte, robotische Effekte wie in einem Horrorfilm im Weltall. Das ist Dark Psy.",
        en: "Listen to the sounds: lasers, alien noises and cold, robotic effects like a horror film in space. That's dark psy.",
      },
      confusable: ["forest", "nightfullon", "psycore"],
      tracks: [
        { appleId: 1698686339, artist: "Kaza & Asylom", title: "No Time to Die", previewPath: "AudioPreview116/v4/74/b6/90/74b69096-881c-be70-1128-2498bac607fb/mzaf_8577710850103982181.plus.aac.p.m4a", start: 8 },
        { appleId: 717339785, artist: "Sychotria & Fungoloyds", title: "Alien Fashion", previewPath: "AudioPreview62/v4/4d/fb/b3/4dfbb389-f028-1454-dd47-bc9fed8c6021/mzaf_6894731832620368867.plus.aac.p.m4a", start: 8 },
        { appleId: 1513453751, artist: "Blisargon & Demogorgon", title: "Space Invaders", previewPath: "AudioPreview113/v4/00/0c/94/000c948f-fb49-d5d6-8794-d41d619e304f/mzaf_13443790918197259953.plus.aac.p.m4a", start: 8 },
        { appleId: 1667148512, artist: "Blisargon Demogorgon", title: "Deceptive History", previewPath: "AudioPreview123/v4/7c/85/2a/7c852a92-38ba-497c-3ad0-4e0d0869644f/mzaf_8516675885046444788.plus.aac.p.m4a", start: 8 },
        { appleId: 1094230416, artist: "KinDzaDza", title: "Keep Going", previewPath: "AudioPreview125/v4/bb/8e/74/bb8e74ea-f5ad-a068-daa6-dc33ee539491/mzaf_13824411685228445397.plus.aac.p.m4a", start: 8 },
        { appleId: 1685616556, artist: "Sychotria", title: "Tamil Mushroom", previewPath: "AudioPreview116/v4/61/86/6d/61866d09-bca3-3134-addd-f364facd7e48/mzaf_12762977295048207376.plus.aac.p.m4a", start: 14 },
        { appleId: 1457049682, artist: "KinDzaDza & Daash", title: "Kefal Ebannaya", previewPath: "AudioPreview125/v4/dc/cb/f0/dccbf031-0c1c-b9c0-4b9d-453559910352/mzaf_17057581927577688165.plus.aac.p.m4a", start: 1 },
        { appleId: 1137096407, artist: "Sychotria", title: "Kanak Danse", previewPath: "AudioPreview125/v4/c9/32/e1/c932e12e-a5ee-b27f-0c46-b82cdf173bc0/mzaf_14960829796899085700.plus.aac.p.m4a", start: 17 },
        { appleId: 1615794076, artist: "Kaza & Asylom", title: "Cujareno", previewPath: "AudioPreview126/v4/76/4f/5b/764f5b7c-dd9f-69ff-afbc-386171f98b2b/mzaf_18290332351672490256.plus.aac.p.m4a", start: 8 },
        { appleId: 1094230414, artist: "KinDzaDza", title: "M Fusion", previewPath: "AudioPreview125/v4/cf/7d/57/cf7d576a-e7f1-3717-f943-d7f079c53d47/mzaf_5547019282321270486.plus.aac.p.m4a", start: 6 },
      ],
    },
    forest: {
      name: { de: "Forest Psy", en: "Forest Psy" },
      desc: {
        de: "Ähnlich wie Dark Psy, aber weniger robotisch: Naturgeräusche und unheimliche Wald-Atmosphäre, etwa 145–155 BPM und geradlinig arrangiert, mit wenigen Breakdowns.",
        en: "Similar to dark psy but less robotic: nature sounds and an eerie forest atmosphere, around 145–155 BPM and arranged straightforwardly, with few breakdowns.",
      },
      trait: { de: "Düster, mit Tier- und Naturgeräuschen", en: "Dark, with animal and nature sounds" },
      tip: {
        de: "Achte auf die Atmosphäre: düster wie ein Wald bei Nacht, mit Tier- und Naturgeräuschen statt Roboter-Sounds. Das ist Forest Psy.",
        en: "Listen to the atmosphere: dark like a forest at night, with animal and nature sounds instead of robot sounds. That's forest psy.",
      },
      confusable: ["dark", "suomi"],
      tracks: [
        { appleId: 314819979, artist: "Helan & Halvan", title: "Gnomen", previewPath: "Music/d5/7e/2c/mzm.elrlykag.aac.p.m4a", start: 8 },
        { appleId: 1688025271, artist: "Egon's Embrace", title: "Aleinn a Ny", previewPath: "AudioPreview116/v4/fd/14/50/fd145029-76ec-7fe2-c386-8992d0a33b68/mzaf_612832887019133548.plus.aac.p.m4a", start: 8 },
        { appleId: 1640363887, artist: "Helan & Halvan", title: "Knirkefabrikken", previewPath: "AudioPreview221/v4/ec/26/ca/ec26ca66-e07c-4e65-4cac-fb1a3795a8b7/mzaf_7620928704021456038.plus.aac.p.m4a", start: 8 },
        { appleId: 804877376, artist: "Distorted Goblin", title: "Light Sleeper", previewPath: "AudioPreview125/v4/61/dc/23/61dc2303-4c6f-42ea-9b03-9b6cc0202576/mzaf_7713574221686119338.plus.aac.p.m4a", start: 8 },
        { appleId: 927252299, artist: "Distorted Goblin", title: "Abraxas", previewPath: "AudioPreview115/v4/0d/57/10/0d5710ad-ee14-fdeb-d6ba-7ec90441b574/mzaf_308060918162518875.plus.aac.p.m4a", start: 8 },
        { appleId: 1688025275, artist: "Egon's Embrace & Third Eye of Monkey", title: "A Memory of a Memory", previewPath: "AudioPreview126/v4/9b/7a/c9/9b7ac931-43f9-1303-4f38-ee3822b494a3/mzaf_16094233851146045216.plus.aac.p.m4a", start: 8 },
      ],
    },
    hitech: {
      name: { de: "Hi-Tech", en: "Hi-Tech" },
      desc: {
        de: "Extrem schnell (170–200 BPM) und voller Energie: von Full-on beeinflusst, mit wahnsinnig schnellen, detailreichen Sounds und oft einem verspielten, fast albernen Humor.",
        en: "Extremely fast (170–200 BPM) and full of energy: influenced by full-on, with insanely fast, detailed sounds and often a playful, almost silly humour.",
      },
      trait: { de: "Extrem schnell und verspielt, fast lustig", en: "Extremely fast and playful, almost funny" },
      tip: {
        de: "Achte aufs Tempo: extrem schnell und voller winziger Details – aber verspielt, oft mit albernen Samples. Das ist Hi-Tech.",
        en: "Listen to the tempo: extremely fast and full of tiny details – but playful, often with silly samples. That's hi-tech.",
      },
      confusable: ["psycore", "dark"],
      tracks: [
        { appleId: 1735710740, artist: "Acajou", title: "Deez Nuts", previewPath: "AudioPreview112/v4/f3/3f/9c/f33f9cbe-ac95-c69a-dfae-65a5a1b50b4d/mzaf_7753844203620490837.plus.aac.p.m4a", start: 8 },
        { appleId: 1692924862, artist: "Gotalien", title: "Diwali", previewPath: "AudioPreview126/v4/98/4d/09/984d0982-0e4f-280a-e32c-77a38f9a166a/mzaf_11954234054678046069.plus.aac.p.m4a", start: 6 },
        { appleId: 1734409570, artist: "Ixotul & Flowrest", title: "Sonic Singularity", previewPath: "AudioPreview112/v4/a7/80/bc/a780bc31-688a-59f2-c8ba-fb7d17e575ae/mzaf_6431010549550750693.plus.aac.p.m4a", start: 11 },
        { appleId: 1550403451, artist: "Yuxibu", title: "Kernkraft 400", previewPath: "AudioPreview114/v4/09/fb/f9/09fbf98f-1587-9968-946b-d3ed7605500f/mzaf_2865168168276792424.plus.aac.p.m4a", start: 13 },
        { appleId: 1653242599, artist: "Ixotul & Flowrest", title: "Affirmation", previewPath: "AudioPreview122/v4/95/e1/ac/95e1ac41-1ab3-62e3-bef5-c74cac2fa775/mzaf_12279561320227485847.plus.aac.p.m4a", start: 8 },
        { appleId: 1653242596, artist: "Ixotul & Flowrest", title: "Eye Light", previewPath: "AudioPreview122/v4/b0/1c/89/b01c89fa-a11a-b64e-9a6b-63b57426026e/mzaf_16825548341356422209.plus.aac.p.m4a", start: 17 },
        { appleId: 1661641368, artist: "Acajou & Psykoze", title: "Coma Control", previewPath: "AudioPreview113/v4/04/87/71/048771bb-7c5a-e348-bd4f-04e8e7f147ed/mzaf_10767252482501599338.plus.aac.p.m4a", start: 8 },
        { appleId: 1606023734, artist: "Acajou", title: "Freak Message", previewPath: "AudioPreview126/v4/c7/dc/25/c7dc25ab-be91-51ee-fc24-9b1fac93a637/mzaf_7455848447446146111.plus.aac.p.m4a", start: 0 },
        { appleId: 1143476440, artist: "Highko", title: "Magic Bike", previewPath: "AudioPreview112/v4/4b/fe/37/4bfe37d7-15eb-b108-db96-3366bf119c1e/mzaf_2843160034428429408.plus.aac.p.m4a", start: 12 },
      ],
    },
    psycore: {
      name: { de: "Psycore", en: "Psycore" },
      desc: {
        de: "Der Hardcore des Psytrance, meist 190–250 BPM: brutal, intensiv und aggressiv, mit glitchigen Effekten. Der Groove ist oft kaum noch herauszuhören.",
        en: "The hardcore of psytrance, mostly 190–250 BPM: brutal, intense and aggressive, with glitchy effects. The groove is often barely audible.",
      },
      trait: { de: "Brutal schnell und chaotisch, fast Lärm", en: "Brutally fast and chaotic, almost noise" },
      tip: {
        de: "Achte auf die Härte: so schnell und brutal, dass der Groove fast im Lärm verschwindet. Das ist Psycore.",
        en: "Listen to how hard it is: so fast and brutal that the groove almost disappears in the noise. That's psycore.",
      },
      confusable: ["hitech", "dark"],
      tracks: [
        { appleId: 1709355326, artist: "Mother Of Datura", title: "Baptized in Witchblood", previewPath: "AudioPreview116/v4/22/a2/66/22a2661c-4490-e164-68e7-a00bc0bda08a/mzaf_13174530314727696683.plus.aac.p.m4a", start: 7 },
        { appleId: 1480742558, artist: "Mother Of Datura", title: "Between the Layers", previewPath: "AudioPreview113/v4/c4/cb/31/c4cb3120-3056-0204-1f95-0b2e4b11b3e2/mzaf_9055392439734757592.plus.aac.p.m4a", start: 8 },
        { appleId: 1709355328, artist: "Mother Of Datura", title: "Take Me Home (Remastered version)", previewPath: "AudioPreview116/v4/4f/ed/1b/4fed1b48-335a-529f-ff5b-99ad14453b15/mzaf_13024535341730530351.plus.aac.p.m4a", start: 8 },
        { appleId: 1716348314, artist: "XianZai", title: "Sizestenz", previewPath: "AudioPreview116/v4/6c/63/cf/6c63cfac-d251-018f-1ea7-c1b3d12a00dc/mzaf_8879241652780389045.plus.aac.p.m4a", start: 8 },
        { appleId: 1729816793, artist: "Neberius", title: "Sake in Delic", previewPath: "AudioPreview126/v4/9b/e3/43/9be34359-89a8-d003-5d69-e29196195286/mzaf_12640108412352280376.plus.aac.p.m4a", start: 15 },
        { appleId: 1648343112, artist: "Neberius", title: "Slam Bxd (feat. Zama)", previewPath: "AudioPreview122/v4/fb/57/6a/fb576ab2-7a0c-2124-3f6b-b0f02cbb00a9/mzaf_4864231337930598755.plus.aac.p.m4a", start: 8 },
        { appleId: 1709355325, artist: "Mother Of Datura", title: "The pale bridge End", previewPath: "AudioPreview116/v4/a0/8a/13/a08a13f1-b2c2-d753-f0f5-c9c46a100a17/mzaf_12538484042461318481.plus.aac.p.m4a", start: 8 },
      ],
    },
    suomi: {
      name: { de: "Suomi", en: "Suomi" },
      desc: {
        de: "Finnischer Freiform-Psy mit 135–145 BPM: experimentell und melodisch, mit Einflüssen aus frühem Goa, Acid, Tribal-Beats, funkigen Gitarren- und Keyboard-Loops und 80er-Sounds. Oft schräg und humorvoll.",
        en: "Finnish free-form psy at 135–145 BPM: experimental and melodic, with influences from early Goa, acid, tribal beats, funky guitar and keyboard loops and 80s sounds. Often quirky and humorous.",
      },
      trait: { de: "Schräger Mix aus Gitarre, Orgel und Quatsch-Samples", en: "A quirky mix of guitar, organ and silly samples" },
      tip: {
        de: "Achte auf die Zutaten: funkige Gitarren, Orgel, 80er-Sounds und absurde Samples – schräg und humorvoll. Das ist Suomi.",
        en: "Listen to the ingredients: funky guitars, organ, 80s sounds and absurd samples – quirky and funny. That's suomi.",
      },
      confusable: ["goa", "forest"],
      tracks: [
        { appleId: 1716388969, artist: "Puoskari", title: "Far from Home", previewPath: "AudioPreview126/v4/fe/d8/42/fed8427b-0556-1434-0938-86c7268c3ae2/mzaf_2710731893878110068.plus.aac.p.m4a", start: 8 },
        { appleId: 958908373, artist: "Aavepyörä", title: "Unessaelämä", previewPath: "Music5/v4/bc/14/d7/bc14d769-4ca4-9779-298b-f9a16bc58bdb/mzaf_6359956034587660240.plus.aac.p.m4a", start: 5 },
        { appleId: 1739375988, artist: "Puoskari", title: "Heera Janis", previewPath: "AudioPreview221/v4/59/90/44/599044f5-a185-c4f3-09ab-4c9aa5a3067a/mzaf_7050042198153567347.plus.aac.p.m4a", start: 10 },
        { appleId: 1739375744, artist: "Puoskari", title: "Aivomayra", previewPath: "AudioPreview211/v4/af/e0/94/afe094a0-da4c-3847-0dfc-fc3186d1efba/mzaf_10884131096911343017.plus.aac.p.m4a", start: 12 },
        { appleId: 1716367451, artist: "Salakavala", title: "Formula 6000", previewPath: "AudioPreview126/v4/eb/ef/65/ebef65fe-09c6-03f9-11ee-38412ed0b171/mzaf_12066491692806659848.plus.aac.p.m4a", start: 3 },
        { appleId: 1378045529, artist: "Salakavala", title: "Magic Carpet", previewPath: "AudioPreview115/v4/45/53/ff/4553ffad-0b5e-dc7a-c2b8-df8a92503c7a/mzaf_1696021205507449646.plus.aac.p.m4a", start: 8 },
        { appleId: 958908341, artist: "Aavepyörä", title: "Auringon Kanssa", previewPath: "AudioPreview125/v4/29/35/09/29350925-a145-aab4-0741-5f645e90cbde/mzaf_6731464709873447875.plus.aac.p.m4a", start: 8 },
        { appleId: 958908339, artist: "Aavepyörä", title: "Et in Arcadia Ego (If You Go, You'd Better Goa All the Way Mix)", previewPath: "AudioPreview125/v4/10/40/f5/1040f57a-b6d8-f526-9976-4425a8ee0aa8/mzaf_13791518684698426805.plus.aac.p.m4a", start: 2 },
        { appleId: 1069842327, artist: "James Reipas", title: "Reipas Innovation", previewPath: "Music49/v4/25/50/9e/25509ecc-aacc-f4a2-fff1-85851404c6f9/mzaf_8037517352542171246.plus.aac.p.m4a", start: 8 },
        { appleId: 1378045528, artist: "Salakavala", title: "Catronaut", previewPath: "AudioPreview115/v4/5f/5f/d3/5f5fd3ab-166d-efc5-827f-c4836e6f97d6/mzaf_10595625938445550600.plus.aac.p.m4a", start: 8 },
        { appleId: 1739375740, artist: "Puoskari", title: "Hit and Run", previewPath: "AudioPreview211/v4/8e/e4/c3/8ee4c399-e5d9-461d-286c-83f1bc9886bd/mzaf_8470266347704255544.plus.aac.p.m4a", start: 8 },
      ],
    },
    psychill: {
      name: { de: "Psychill", en: "Psychill" },
      desc: {
        de: "Downtempo-Psy mit 90–120 BPM zum Entspannen, fast meditativ: klassische Goa-Kicks und 303-Sounds, aber langsam und mit üppigen, atmosphärischen Flächen.",
        en: "Downtempo psy at 90–120 BPM for relaxing, almost meditative: classic Goa kicks and 303 sounds, but slow and with lush, atmospheric pads.",
      },
      trait: { de: "Langsamer, schwebender Beat mit weiten Flächen", en: "A slow, floating beat with wide pads" },
      tip: {
        de: "Achte aufs Tempo: Psychedelische Sounds, aber so langsam und weich, dass man eher liegt als tanzt. Das ist Psychill.",
        en: "Listen to the tempo: psychedelic sounds, but so slow and soft you'd rather lie down than dance. That's psychill.",
      },
      confusable: ["progressive"],
      tracks: [
        { appleId: 1508187468, artist: "Astronaut Ape", title: "High Above the Clouds", previewPath: "AudioPreview115/v4/f7/3f/1d/f73f1d83-6434-a150-64d8-4ad391dc126f/mzaf_10909236962225153601.plus.aac.p.m4a", start: 18 },
        { appleId: 1190370543, artist: "Flucturion 2.0", title: "Pro Temporo", previewPath: "AudioPreview111/v4/cc/40/f3/cc40f33c-fdda-eb8a-1362-0e0384fada53/mzaf_143829604372033922.plus.aac.p.m4a", start: 18 },
        { appleId: 959563524, artist: "Gyrro", title: "From Metariel", previewPath: "Music3/v4/35/1b/b3/351bb313-d8d6-a508-54c0-a307a5ea8388/mzaf_5929070423029795102.plus.aac.p.m4a", start: 8 },
        { appleId: 251638743, artist: "Bluetech", title: "Oleander (Phutureprimitive Symbiotic Remix)", previewPath: "AudioPreview115/v4/88/fe/a8/88fea8dc-d3c1-88fc-c229-856cf35de409/mzaf_14394880404185091502.plus.aac.p.m4a", start: 18 },
        { appleId: 615893618, artist: "Kaya Project", title: "Only the Brave", previewPath: "AudioPreview221/v4/41/bf/62/41bf62cb-721f-84fd-db25-48a67713e2d2/mzaf_7759582224182190674.plus.aac.p.m4a", start: 16 },
        { appleId: 122046876, artist: "Desert Dwellers", title: "Prana Shakti", previewPath: "AudioPreview221/v4/d6/50/51/d650513a-5238-bfbf-b85a-221ab5e071f5/mzaf_15703105099835609156.plus.aac.p.m4a", start: 8 },
        { appleId: 297223445, artist: "Entheogenic", title: "Midnight Eyes", previewPath: "AudioPreview116/v4/53/b5/b2/53b5b21d-4d0d-e2a7-82d1-88ff585bad55/mzaf_12141497781007260285.plus.aac.p.m4a", start: 4 },
        { appleId: 543256443, artist: "Kalya Scintilla", title: "Rises in the East", previewPath: "AudioPreview211/v4/bc/e6/af/bce6af9c-f33d-4b9e-5ab5-0e2ff9aa16ff/mzaf_10409937493148452125.plus.aac.p.m4a", start: 8 },
        { appleId: 365395782, artist: "Androcell", title: "Neurosomatic Circuit", previewPath: "AudioPreview125/v4/53/a5/4a/53a54aae-ec67-1285-e203-ce8946617dac/mzaf_12325373090937831574.plus.aac.p.m4a", start: 18 },
        { appleId: 297223455, artist: "Entheogenic", title: "Zero Plus", previewPath: "AudioPreview116/v4/6a/e3/d0/6ae3d02c-b820-0cf8-edb3-642d6891f205/mzaf_16713186738096210288.plus.aac.p.m4a", start: 8 },
      ],
    },
  },
  // Difficulty levels (like Drum & Bass and Techno): 6 levels, two to four new subgenres per level.
  levels: [
    // 1: four very different subgenres, only "which subgenre do you hear?"
    { subgenres: ["psychill", "goa", "fullon", "dark"] },
    // 2: + Progressive, Hi-Tech, Psy-Techno, and "which clip is X?"
    { subgenres: ["psychill", "goa", "fullon", "dark", "progressive", "hitech", "psytechno"], pick: true },
    // 3: + Forest, Night Full-on, Tribal, and "what do you hear?"
    { subgenres: ["psychill", "goa", "fullon", "dark", "progressive", "hitech", "psytechno", "forest", "nightfullon", "tribal"], pick: true, hear: true },
    // 4: + Psycore, Suomi, and knowledge questions
    {
      subgenres: ["psychill", "goa", "fullon", "dark", "progressive", "hitech", "psytechno", "forest", "nightfullon", "tribal", "psycore", "suomi"],
      pick: true,
      hear: true,
      knowledge: ["goa-sound", "psychill-tempo", "fullon-bass", "dark-sound", "forest-vs-dark", "progressive-sound", "hitech-tempo", "psytechno-sound", "nightfullon-sound", "tribal-bass", "psycore-sound", "suomi-sound", "hitech-vs-psycore"],
    },
    // 5: + Nitzhonot, Offbeat – all 14 subgenres
    {
      subgenres: ["psychill", "goa", "fullon", "dark", "progressive", "hitech", "psytechno", "forest", "nightfullon", "tribal", "psycore", "suomi", "nitzhonot", "offbeat"],
      pick: true,
      hear: true,
      knowledge: ["goa-sound", "psychill-tempo", "fullon-bass", "dark-sound", "forest-vs-dark", "progressive-sound", "hitech-tempo", "psytechno-sound", "nightfullon-sound", "tribal-bass", "psycore-sound", "suomi-sound", "hitech-vs-psycore", "nitzhonot-sound", "offbeat-bass"],
    },
    // 6 (master): only similar-sounding pairs, and a shorter speed bonus
    {
      subgenres: ["psychill", "goa", "fullon", "dark", "progressive", "hitech", "psytechno", "forest", "nightfullon", "tribal", "psycore", "suomi", "nitzhonot", "offbeat"],
      pick: true,
      hear: true,
      knowledge: ["goa-sound", "psychill-tempo", "fullon-bass", "dark-sound", "forest-vs-dark", "progressive-sound", "hitech-tempo", "psytechno-sound", "nightfullon-sound", "tribal-bass", "psycore-sound", "suomi-sound", "hitech-vs-psycore", "nitzhonot-sound", "offbeat-bass"],
      pairsOnly: true,
      bonusTime: 6,
    },
  ],
  knowledge: [
    {
      id: "goa-sound",
      question: { de: "Was ist typisch für Goa Trance?", en: "What is typical of goa trance?" },
      options: [
        { de: "Mehrere orientalische Melodien schlängeln sich übereinander", en: "Several oriental melodies weave over each other" },
        { de: "Ein einzelner Basston genau zwischen den Kicks", en: "A single bass note right between the kicks" },
      ],
      explain: {
        de: "Goa Trance entstand Ende der 1980er in Goa (Indien) und ist der Vorfahre des Psytrance: viele melodische Ebenen, oft orientalisch. Der einzelne Basston zwischen den Kicks ist typisch für Offbeat.",
        en: "Goa trance emerged in the late 1980s in Goa (India) and is the ancestor of psytrance: many melodic layers, often oriental. A single bass note between the kicks is typical of offbeat.",
      },
    },
    {
      id: "psychill-tempo",
      question: { de: "In welchem Subgenre liegt das Tempo bei etwa 90–120 BPM?", en: "Which subgenre sits at around 90–120 BPM?" },
      options: [
        { de: "Psychill", en: "Psychill" },
        { de: "Progressive Psy", en: "Progressive Psy" },
      ],
      explain: {
        de: "Psychill ist Downtempo-Psy zum Entspannen. Progressive Psy ist zwar ruhiger als andere Psy-Stile, liegt aber bei etwa 130–140 BPM.",
        en: "Psychill is downtempo psy for chilling out. Progressive psy is calmer than other psy styles, but sits at around 130–140 BPM.",
      },
    },
    {
      id: "fullon-bass",
      question: { de: "Was macht die Bassline im Full-on?", en: "What does the bassline do in full-on?" },
      options: [
        { de: "Sie springt über verschiedene Töne und Oktaven", en: "It jumps across different notes and octaves" },
        { de: "Sie läuft in Triolen", en: "It runs in triplets" },
      ],
      explain: {
        de: "Im Full-on hüpft der Bass zwischen mehreren Tönen, statt nur einen zu wiederholen – das macht ihn so verspielt. Ein Bass in Triolen ist typisch für Tribal.",
        en: "In full-on the bass bounces between several notes instead of repeating just one – that's what makes it so playful. A bass in triplets is typical of tribal.",
      },
    },
    {
      id: "dark-sound",
      question: { de: "Was ist typisch für Dark Psy?", en: "What is typical of dark psy?" },
      options: [
        { de: "Kalte, robotische Effekte wie Laser und Alien-Geräusche", en: "Cold, robotic effects like lasers and alien noises" },
        { de: "Fröhliche, energiegeladene Melodien", en: "Happy, high-energy melodies" },
      ],
      explain: {
        de: "Dark Psy ist dunkel und gruselig, mit vielen künstlichen Effekten; viele Produzenten kommen aus Deutschland und Russland. Fröhliche Melodien gehören zu Full-on.",
        en: "Dark psy is dark and creepy, with lots of artificial effects; many producers come from Germany and Russia. Happy melodies belong to full-on.",
      },
    },
    {
      id: "forest-vs-dark",
      question: { de: "Was unterscheidet Forest Psy von Dark Psy?", en: "What sets forest psy apart from dark psy?" },
      options: [
        { de: "Naturgeräusche statt robotischer Sounds", en: "Nature sounds instead of robotic sounds" },
        { de: "Ein viel langsameres Tempo", en: "A much slower tempo" },
      ],
      explain: {
        de: "Forest Psy ist ein Ableger des Dark Psy: genauso düster, aber organischer, mit Tier- und Waldgeräuschen. Das Tempo ist ähnlich (etwa 145–155 BPM).",
        en: "Forest psy is an offshoot of dark psy: just as dark, but more organic, with animal and forest sounds. The tempo is similar (around 145–155 BPM).",
      },
    },
    {
      id: "progressive-sound",
      question: { de: "Was ist typisch für Progressive Psy?", en: "What is typical of progressive psy?" },
      options: [
        { de: "Ein tiefer, fließender Groove, der sich lange entwickelt", en: "A deep, flowing groove that develops over a long time" },
        { de: "Extrem schnelle, glitchige Sounds", en: "Extremely fast, glitchy sounds" },
      ],
      explain: {
        de: "Progressive Psy setzt auf Groove und Flow statt auf große Drops, bei etwa 130–140 BPM. Extrem schnelle, glitchige Sounds sind typisch für Hi-Tech.",
        en: "Progressive psy is about groove and flow rather than big drops, at around 130–140 BPM. Extremely fast, glitchy sounds are typical of hi-tech.",
      },
    },
    {
      id: "hitech-tempo",
      question: { de: "Welches Subgenre ist extrem schnell (etwa 170–200 BPM) und oft verspielt, fast albern?", en: "Which subgenre is extremely fast (around 170–200 BPM) and often playful, almost silly?" },
      options: [
        { de: "Hi-Tech", en: "Hi-Tech" },
        { de: "Dark Psy", en: "Dark Psy" },
      ],
      explain: {
        de: "Hi-Tech ist voller winziger, schneller Details und hat oft einen schrägen Humor. Dark Psy ist langsamer und vor allem gruselig.",
        en: "Hi-tech is full of tiny, fast details and often has a quirky sense of humour. Dark psy is slower and, above all, creepy.",
      },
    },
    {
      id: "psytechno-sound",
      question: { de: "Was ist typisch für Psy-Techno?", en: "What is typical of psy-techno?" },
      options: [
        { de: "Ein Techno-Groove statt rollender Psy-Bassline", en: "A techno groove instead of a rolling psy bassline" },
        { de: "Orientalische Melodien in mehreren Ebenen", en: "Oriental melodies in several layers" },
      ],
      explain: {
        de: "Psy-Techno mischt Techno-Beats mit psychedelischen Effekten, meist bei 125–137 BPM. Orientalische Melodien in mehreren Ebenen sind typisch für Goa Trance.",
        en: "Psy-techno mixes techno beats with psychedelic effects, usually at 125–137 BPM. Oriental melodies in several layers are typical of goa trance.",
      },
    },
    {
      id: "nightfullon-sound",
      question: { de: "Was ist Night Full-on?", en: "What is night full-on?" },
      options: [
        { de: "Full-on-Aufbau mit düsteren, verdrehten Sounds", en: "Full-on structure with dark, twisted sounds" },
        { de: "Full-on im halben Tempo", en: "Full-on at half the tempo" },
      ],
      explain: {
        de: "Night Full-on hat die schnellen, springenden Bass- und Lead-Linien des Full-on, klingt aber dunkel – auf Festivals läuft es meist nachts. Das Tempo ist ähnlich, nicht halbiert.",
        en: "Night full-on has the fast, jumping bass and lead lines of full-on, but sounds dark – at festivals it mostly plays at night. The tempo is similar, not halved.",
      },
    },
    {
      id: "tribal-bass",
      question: { de: "Woran erkennst du Tribal?", en: "How do you recognise tribal?" },
      options: [
        { de: "Der Bass galoppiert in Triolen, dazu Trommeln", en: "The bass gallops in triplets, with drums" },
        { de: "Der Bass springt über mehrere Oktaven", en: "The bass jumps across several octaves" },
      ],
      explain: {
        de: "Tribal wurde von Juno Reactor geprägt: Bass in Dreiergruppen, ethnische Trommeln und Gesänge. Der Bass, der über Oktaven springt, ist typisch für Full-on.",
        en: "Tribal was shaped by Juno Reactor: bass in groups of three, ethnic drums and chants. A bass that jumps across octaves is typical of full-on.",
      },
    },
    {
      id: "psycore-sound",
      question: { de: "Was ist typisch für Psycore?", en: "What is typical of psycore?" },
      options: [
        { de: "Brutal schnell und chaotisch, mit glitchigen Effekten", en: "Brutally fast and chaotic, with glitchy effects" },
        { de: "Schwebende Flächen zum Entspannen", en: "Floating pads for chilling out" },
      ],
      explain: {
        de: "Psycore ist der „Hardcore“ des Psytrance, meist 190–250 BPM – der Groove ist kaum noch zu hören. Schwebende Flächen zum Entspannen gehören zu Psychill.",
        en: "Psycore is the \"hardcore\" of psytrance, mostly 190–250 BPM – you can barely hear the groove. Floating pads for chilling out belong to psychill.",
      },
    },
    {
      id: "suomi-sound",
      question: { de: "Was ist typisch für Suomi?", en: "What is typical of suomi?" },
      options: [
        { de: "Ein schräger Mix aus Gitarren-, Orgel- und Quatsch-Samples", en: "A quirky mix of guitar, organ and silly samples" },
        { de: "Kalte, robotische Effekte", en: "Cold, robotic effects" },
      ],
      explain: {
        de: "Suomi (Suomisaundi, „finnischer Sound“) entstand Mitte der 1990er in Finnland: experimentell, melodisch und oft humorvoll. Kalte, robotische Effekte sind typisch für Dark Psy.",
        en: "Suomi (suomisaundi, \"Finnish sound\") emerged in Finland in the mid-1990s: experimental, melodic and often funny. Cold, robotic effects are typical of dark psy.",
      },
    },
    {
      id: "hitech-vs-psycore",
      question: { de: "Was unterscheidet Hi-Tech von Psycore?", en: "What sets hi-tech apart from psycore?" },
      options: [
        { de: "Hi-Tech ist verspielt, Psycore brutal", en: "Hi-tech is playful, psycore is brutal" },
        { de: "Hi-Tech ist viel langsamer", en: "Hi-tech is much slower" },
      ],
      explain: {
        de: "Beide sind extrem schnell. Hi-Tech wirkt dabei verspielt und detailreich, Psycore aggressiv und chaotisch.",
        en: "Both are extremely fast. Hi-tech feels playful and detailed, psycore aggressive and chaotic.",
      },
    },
    {
      id: "nitzhonot-sound",
      question: { de: "In welchem Subgenre treffen schnelle orientalische Melodien auf eine harte, helle Kick?", en: "In which subgenre do fast oriental melodies meet a hard, bright kick?" },
      options: [
        { de: "Nitzhonot", en: "Nitzhonot" },
        { de: "Goa Trance", en: "Goa Trance" },
      ],
      explain: {
        de: "Nitzhonot entstand Mitte der 1990er in Israel als schnellere, härtere Weiterentwicklung des Goa; der Name bedeutet „Siege“. Goa ist langsamer und hat mehr melodische Ebenen.",
        en: "Nitzhonot emerged in Israel in the mid-1990s as a faster, harder development of goa; the name means \"victories\". Goa is slower and has more melodic layers.",
      },
    },
    {
      id: "offbeat-bass",
      question: { de: "Was ist typisch für Offbeat?", en: "What is typical of offbeat?" },
      options: [
        { de: "Pro Schlag ein einzelner Basston genau zwischen den Kicks", en: "One single bass note per beat, right between the kicks" },
        { de: "Ein rollender Bass mit mehreren Tönen pro Schlag", en: "A rolling bass with several notes per beat" },
      ],
      explain: {
        de: "Offbeat entstand Ende der 2000er in Hamburg (Neelix): Kick – Bass – Kick – Bass. Ein rollender Bass mit mehreren Tönen pro Schlag ist typisch für Progressive Psy und Full-on.",
        en: "Offbeat emerged in Hamburg in the late 2000s (Neelix): kick – bass – kick – bass. A rolling bass with several notes per beat is typical of progressive psy and full-on.",
      },
    },
  ],
}
