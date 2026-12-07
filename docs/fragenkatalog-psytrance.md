# Fragenkatalog Psytrance

Grundlage für Level, Hör-Merkmale, Hör-Tipps, Verwechslungspaare und Wissensfragen im Psytrance-Spiel (gleicher Ablauf wie `fragenkatalog-techno.md`).

**Ablauf**
1. Steckbriefe fachlich prüfen und abhaken. ✅ (28.11.2026, von Philipp freigegeben; Antworten der zwei Prüfer werden nachgetragen)
2. Aus geprüften Steckbriefen leitet Claude die Fragen ab. ✅ (Entwurf 28.11.2026, siehe „Schritt 2“ unten)
3. Fragen prüfen und freigeben. ✅ (28.11.2026) – **im Spiel seit 28.11.2026** (Branch `psy-hoercheck`)

**Legende:** *(prüfen)* = Detail, bei dem sich Claude nicht ganz sicher ist – bitte besonders genau ansehen.

Stand: 28.11.2026 · 14 Subgenres · **14 von 14 freigegeben** · Hörcheck abgeschlossen (111 Tracks)

**Subgenre-Auswahl (entschieden 26.11.2026):** Raus fallen Psytrance und Psychedelic (Oberbegriffe ohne eigenes Erkennungsmerkmal), Raw Trance (Beatport-Kategorie aus dem Trance-Bereich) und Hypnotic Psy (noch kein eigenes Subgenre, eher eine Beschreibung). Quelle der bisherigen Beschreibungen: [Psytrance Guide](https://psytranceguide.com).

**Level-Aufteilung (abgestimmt 26.11.2026)**

| Level | Neu dazu | Subgenres gesamt |
|---|---|---|
| 1 | Psychill, Goa Trance, Full-on, Dark Psy | 4 |
| 2 | Progressive Psy, Hi-Tech, Psy-Techno | 7 |
| 3 | Forest Psy, Night Full-on, Tribal | 10 |
| 4 | Psycore, Suomi | 12 |
| 5 | Nitzhonot, Offbeat | 14 |
| 6 | Meister: alle 14, nur ähnlich klingende Paare | 14 |

Die Steckbriefe stehen in dieser Level-Reihenfolge. Die Beschreibung im Spiel (`desc` in `src/data/psytrance.ts`) ist schon da; die Steckbriefe gehen darüber hinaus. Schlüsselnamen sind vor allem Künstler, die schon mit Tracks im Spiel sind.

---

# Level 1

## Psychill *(Level 1)*
- [x] fachlich geprüft

- **Kurzprofil:** langsam, schwebend, zum Entspannen
- **Rhythmus:** ca. 90–120 BPM; ruhiger Beat, manchmal fast ohne Kick
- **Bass:** weich und tief, eher getragen als treibend
- **Sounds:** üppige, atmosphärische Flächen, psychedelische Effekte, Goa- und 303-Klänge im Zeitlupentempo, oft Weltmusik-Samples
- **Herkunft:** späte 1990er; bekannt geworden durch Shpongle („Are You Shpongled?“, 1998). Auch „Psybient“ genannt
- **Schlüsselnamen:** Shpongle, Man With No Name, Astronaut Ape, Gyrro
- **Verwechslungsgefahr:** Progressive Psy (auch ruhig und fließend, aber mit durchgehender Kick und schneller)
- **Erkennungstipp:** Psychedelische Sounds, aber so langsam, dass man eher liegt als tanzt → Psychill.

## Goa Trance *(Level 1)*
- [x] fachlich geprüft

- **Kurzprofil:** melodisch, orientalisch, verspielt
- **Rhythmus:** ca. 135–150 BPM; gerade Kick
- **Bass:** rollend, im Offbeat
- **Sounds:** orientalische, indisch beeinflusste Melodien, viele Melodie-Ebenen übereinander, 303-Linien
- **Herkunft:** Goa (Indien), späte 1980er und 1990er – der Vorfahre des Psytrance
- **Schlüsselnamen:** Astral Projection, Man With No Name (Klassiker) · Filteria, Artifact303, Oforia (heute)
- **Verwechslungsgefahr:** Nitzhonot (auch orientalisch, aber schneller und härter), Suomi (auch verspielt und retro, aber schräger)
- **Erkennungstipp:** Mehrere orientalische Melodien schlängeln sich gleichzeitig durch den Track → Goa Trance.

## Full-on *(Level 1)*
- [x] fachlich geprüft

- **Kurzprofil:** fröhlich, energiegeladen, verspielt
- **Rhythmus:** ca. 140–148 BPM
- **Bass:** springt über verschiedene Töne und Oktaven, statt nur einen Ton zu wiederholen
- **Sounds:** fröhliche, energiegeladene Leads, große Aufbauten und Drops
- **Herkunft:** späte 1990er und 2000er, vor allem in Israel, beeinflusst von Nitzhonot – typischer „Morning“-Sound auf Festivals
- **Schlüsselnamen:** Electro Sun, Sundose, Alternative Control, Digicult
- **Verwechslungsgefahr:** Night Full-on (gleicher Aufbau, aber düster), Tribal, Nitzhonot
- **Erkennungstipp:** Eine hüpfende Bassline, die über mehrere Töne springt, dazu fröhliche Melodien → Full-on.

## Dark Psy *(Level 1)*
- [x] fachlich geprüft

- **Kurzprofil:** dunkel, kalt, gruselig
- **Rhythmus:** ca. 145–155 BPM *(prüfen)*
- **Bass:** schnell rollend, kalt
- **Sounds:** Laser, Alien-Geräusche, viele künstliche Effekte, sehr robotisch, oft gruselige Sprach-Samples
- **Herkunft:** ab Anfang der 2000er, vor allem in Deutschland und Russland
- **Schlüsselnamen:** KinDzaDza, Sychotria, Blisargon & Demogorgon, Kaza
- **Hinweis (Prüfer B, 07.12.2026):** Fungus Funk liegt eher zwischen Forest Psy und Night Full-on („Twilight“), nicht im Dark Psy.
- **Verwechslungsgefahr:** Forest Psy (auch dunkel, aber organischer mit Naturgeräuschen), Night Full-on (auch düster, aber melodischer), Psycore (noch schneller und brutaler)
- **Erkennungstipp:** Kalt und robotisch wie ein Horrorfilm im Weltall → Dark Psy.

---

# Level 2

## Progressive Psy *(Level 2)*
- [x] fachlich geprüft

- **Kurzprofil:** groovig, fließend, tief
- **Rhythmus:** ca. 130–140 BPM
- **Bass:** rollend und tief, eher sanft als aggressiv
- **Sounds:** der Track entwickelt sich lange und gleichmäßig, wenig große Drops; Einflüsse aus Progressive House und Techno
- **Herkunft:** Mitte der 2000er in Europa
- **Schlüsselnamen:** Ace Ventura, Liquid Soul, Vibrasphere, Bitkit, Porat
- **Verwechslungsgefahr:** Offbeat (auch langsamer, aber mit einzelnem Basston zwischen den Kicks), Psy-Techno (Techno-Groove statt rollendem Bass), Psychill (viel langsamer)
- **Erkennungstipp:** Ruhiger und tiefer als normaler Psy, der Track fließt, statt auf einen Drop hinzuarbeiten → Progressive Psy.

## Hi-Tech *(Level 2)*
- [x] fachlich geprüft

- **Kurzprofil:** extrem schnell, detailreich, verspielt
- **Rhythmus:** ca. 170–200 BPM *(prüfen – manche Quellen: ab 160)*
- **Bass:** sehr schnell rollend, fast ein Brummen
- **Sounds:** wahnsinnig schnelle, glitchige und detailreiche Sounds, oft mit albernem Humor (Cartoon- und Film-Samples)
- **Herkunft:** 2000er, eng verwandt mit Dark Psy
- **Schlüsselnamen:** Acajou, Gotalien, Yuxibu, Psykoze
- **Verwechslungsgefahr:** Psycore (auch extrem schnell, aber brutal statt verspielt), Dark Psy (langsamer)
- **Erkennungstipp:** Extrem schnell, aber verspielt und fast lustig statt böse → Hi-Tech.

## Psy-Techno *(Level 2)*
- [x] fachlich geprüft

- **Kurzprofil:** treibend, hypnotisch, techno-artig
- **Rhythmus:** ca. 125–137 BPM; Techno-Groove
- **Bass:** Techno-Bass statt rollender Psy-Bassline
- **Sounds:** psychedelische Effekte und Synths über einem Techno-Beat, von deep und minimal bis hart
- **Herkunft:** späte 2000er und 2010er, als sich Techno- und Psy-Szene mischten (auch „Psytech“)
- **Schlüsselnamen:** Ectima, Allaby, Hedustma, Trilingo
- **Verwechslungsgefahr:** Progressive Psy (auch langsamer, aber mit rollendem Psy-Bass), Offbeat
- **Erkennungstipp:** Klingt nach Techno, aber mit psychedelischen Effekten obendrauf → Psy-Techno.

---

# Level 3

## Forest Psy *(Level 3)*
- [x] fachlich geprüft

- **Kurzprofil:** düster, organisch, unheimlich
- **Rhythmus:** ca. 145–155 BPM (korrigiert nach Prüfer B, 07.12.2026)
- **Bass:** schnell, gleichmäßig rollend
- **Sounds:** Naturgeräusche (Tiere, Wald, Wasser), unheimliche Wald-Atmosphäre, weniger robotisch als Dark Psy; geradlinig, wenige Breakdowns
- **Herkunft:** Ableger des Dark Psy
- **Schlüsselnamen:** Egon's Embrace, Distorted Goblin, Helan & Halvan
- **Verwechslungsgefahr:** Dark Psy (auch dunkel, aber robotisch statt organisch), Suomi
- **Erkennungstipp:** Düster wie ein Wald bei Nacht, mit Tier- und Naturgeräuschen → Forest Psy.

## Night Full-on *(Level 3)*
- [x] fachlich geprüft

- **Kurzprofil:** düster, treibend, synthetisch
- **Rhythmus:** ca. 145–150 BPM
- **Bass:** springend wie bei Full-on
- **Sounds:** schnelle Bass- und Lead-Linien wie bei Full-on, aber verdrehte, synthetische und düstere Klänge
- **Herkunft:** das dunkle Gegenstück zum Full-on, auf Festivals meist nachts gespielt
- **Schlüsselnamen:** Absolum, Alienn, Azax Syndrom, CPU
- **Verwechslungsgefahr:** Full-on (gleicher Aufbau, aber fröhlich), Dark Psy (auch düster, aber chaotischer und weniger melodisch)
- **Erkennungstipp:** Aufgebaut wie Full-on, klingt aber dunkel und verdreht → Night Full-on.

## Tribal *(Level 3)*
- [x] fachlich geprüft

- **Kurzprofil:** stampfend, rituell, ethnisch
- **Rhythmus:** ca. 136–140 BPM
- **Bass:** in Triolen statt in den üblichen Achteln – der Bass „galoppiert“
- **Sounds:** ethnische Trommeln, Gesänge und Vocal-Samples, oft große Festival-Melodien
- **Herkunft:** geprägt von Juno Reactor in den 1990ern, populär geworden durch Vini Vici in den 2010ern
- **Schlüsselnamen:** Juno Reactor, Vini Vici, Omiki, Space Hypnose
- **Verwechslungsgefahr:** Full-on (auch Festival-Sound, aber Bass in Achteln), Goa Trance (auch ethnisch, aber melodischer)
- **Erkennungstipp:** Ein galoppierender Bass in Triolen, dazu Stammestrommeln → Tribal.

---

# Level 4

## Psycore *(Level 4)*
- [x] fachlich geprüft

- **Kurzprofil:** brutal, chaotisch, aggressiv
- **Rhythmus:** ca. 190–250 BPM; darüber wird es sehr experimentell (z. B. Extratone-Psycore) (korrigiert nach Prüfer B, 07.12.2026)
- **Bass:** extrem schnell, verzerrt
- **Sounds:** glitchige Effekte, harte Brüche, aggressive Samples; der Groove ist oft kaum noch zu hören
- **Herkunft:** 2000er, der „Hardcore“ des Psytrance *(prüfen)*
- **Schlüsselnamen:** Xianzai, Mother Of Datura, Neberius, Spákum Hupákum
- **Verwechslungsgefahr:** Hi-Tech (auch extrem schnell, aber verspielt), Dark Psy (langsamer)
- **Erkennungstipp:** So schnell und brutal, dass es fast nach Lärm klingt → Psycore.

## Suomi *(Level 4)*
- [x] fachlich geprüft

- **Kurzprofil:** schräg, verspielt, humorvoll
- **Rhythmus:** ca. 135–145 BPM; oft ungewöhnliche Beats
- **Bass:** wechselhaft, manchmal funky
- **Sounds:** experimentell und melodisch: frühe Goa- und Acid-Sounds, Tribal-Beats, funkige Gitarren- und Keyboard-Loops, 80er-Sounds, oft absurde Samples
- **Herkunft:** Finnland, Mitte der 1990er (Suomisaundi = „finnischer Sound“, auch „Freeform Psy“)
- **Schlüsselnamen:** Salakavala, Puoskari, James Reipas, Aavepyörä
- **Verwechslungsgefahr:** Goa Trance (auch retro und melodisch, aber ernster), Forest Psy
- **Erkennungstipp:** Klingt schräg, als hätte jemand alles gemischt, was er gerade fand – Gitarre, Orgel, Quatsch-Samples → Suomi.

---

# Level 5

## Nitzhonot *(Level 5)*
- [x] fachlich geprüft

- **Kurzprofil:** schnell, hart, orientalisch
- **Rhythmus:** ca. 145–155 BPM; hoch klingende, harte Kicks
- **Bass:** hart und treibend
- **Sounds:** sehr schnelle orientalische Melodien, oft Hymnen-artige Leads
- **Herkunft:** Israel, Mitte bis Ende der 1990er, als Weiterentwicklung des Goa. Der Name bedeutet „Siege“
- **Schlüsselnamen:** Goalien, Cyan, Agneton, Nova Fractal
- **Verwechslungsgefahr:** Goa Trance (auch orientalisch, aber langsamer und mit mehr Ebenen), Full-on
- **Erkennungstipp:** Orientalische Melodien wie bei Goa, aber schneller und mit harter, heller Kick → Nitzhonot.

## Offbeat *(Level 5)*
- [x] fachlich geprüft

- **Kurzprofil:** hüpfend, minimalistisch, eingängig
- **Rhythmus:** ca. 134–140 BPM
- **Bass:** pro Schlag nur ein einzelner Basston, genau zwischen den Kicks
- **Sounds:** gegatete oder pumpende Sprach-Samples, klare, eingängige Leads; auch „Hamburg Psy“ genannt
- **Herkunft:** Hamburg, Ende der 2000er
- **Schlüsselnamen:** Neelix, Interactive Noise, Symphonix, Vaishiyas
- **Verwechslungsgefahr:** Progressive Psy (auch langsamer, aber mit rollendem Bass), Full-on, Psy-Techno
- **Erkennungstipp:** Kick – Bass – Kick – Bass: Ein einzelner Basston hüpft genau zwischen die Kicks → Offbeat.

---

## Mögliche Verwechslungspaare für Level 6

- Full-on ↔ Night Full-on, Tribal, Nitzhonot
- Dark Psy ↔ Forest Psy, Night Full-on, Psycore
- Goa Trance ↔ Nitzhonot, Suomi
- Hi-Tech ↔ Psycore
- Progressive Psy ↔ Offbeat, Psy-Techno, Psychill
- Forest Psy ↔ Suomi

---

# Schritt 2: Inhalte fürs Spiel (Entwurf, 28.11.2026)

Abgeleitet aus den freigegebenen Steckbriefen, nach dem Muster von Drum & Bass und Techno. Nur auf Deutsch zum Prüfen; die englischen Texte schreibt Claude beim Einbauen. Alles bitte prüfen, erst danach kommt es ins Spiel.

**Wo das im Spiel auftaucht**
- **Hör-Merkmal:** Antwortknopf bei „Was hörst du hier?“ (ab Level 3). Muss kurz sein und sich von den anderen klar unterscheiden.
- **Hör-Tipp:** steht unter „Deine Fehler“, wenn man das Subgenre verwechselt hat.
- **Verwechselbar mit:** Partner für Level 6 (Meister, nur ähnlich klingende Paare).

## Hör-Merkmale, Hör-Tipps, Verwechslungspaare

| Subgenre | Hör-Merkmal | Hör-Tipp | Verwechselbar mit | ✓ |
|---|---|---|---|---|
| Psychill | Langsamer, schwebender Beat mit weiten Flächen | Achte aufs Tempo: Psychedelische Sounds, aber so langsam und weich, dass man eher liegt als tanzt. Das ist Psychill. | Progressive Psy | ✅ |
| Goa Trance | Mehrere orientalische Melodien übereinander | Achte auf die Melodien: Mehrere orientalisch klingende Linien schlängeln sich gleichzeitig durch den Track. Das ist Goa Trance. | Nitzhonot, Suomi | ✅ |
| Full-on | Hüpfende Bassline über mehrere Töne, fröhliche Leads | Achte auf den Bass: Er springt über verschiedene Töne und Oktaven, dazu fröhliche, energiegeladene Melodien. Das ist Full-on. | Night Full-on, Tribal, Nitzhonot | ✅ |
| Dark Psy | Kalte Roboter- und Alien-Sounds, gruselig | Achte auf die Klänge: Laser, Alien-Geräusche und kalte, robotische Effekte wie in einem Horrorfilm im Weltall. Das ist Dark Psy. | Forest Psy, Night Full-on, Psycore | ✅ |
| Progressive Psy | Tiefer, fließender Groove ohne großen Drop | Achte auf den Verlauf: Der Groove ist tief und ruhig und fließt lange weiter, statt auf einen Drop hinzuarbeiten. Das ist Progressive Psy. | Offbeat, Psy-Techno, Psychill | ✅ |
| Hi-Tech | Extrem schnell und verspielt, fast lustig | Achte aufs Tempo: extrem schnell und voller winziger Details – aber verspielt, oft mit albernen Samples. Das ist Hi-Tech. | Psycore, Dark Psy | ✅ |
| Psy-Techno | Techno-Beat mit psychedelischen Effekten | Achte auf den Beat: Er groovt wie Techno, ohne rollende Psy-Bassline – darüber psychedelische Effekte. Das ist Psy-Techno. | Progressive Psy, Offbeat | ✅ |
| Forest Psy | Düster, mit Tier- und Naturgeräuschen | Achte auf die Atmosphäre: düster wie ein Wald bei Nacht, mit Tier- und Naturgeräuschen statt Roboter-Sounds. Das ist Forest Psy. | Dark Psy, Suomi | ✅ |
| Night Full-on | Springende Bassline, aber düster und verdreht | Achte auf die Stimmung: Aufgebaut wie Full-on mit springendem Bass, aber die Sounds klingen dunkel und verdreht. Das ist Night Full-on. | Full-on, Dark Psy | ✅ |
| Tribal | Galoppierender Bass in Triolen mit Trommeln | Achte auf den Bass: Er galoppiert in Dreiergruppen statt gleichmäßig, dazu Stammestrommeln. Das ist Tribal. | Full-on, Goa Trance | ✅ |
| Psycore | Brutal schnell und chaotisch, fast Lärm | Achte auf die Härte: so schnell und brutal, dass der Groove fast im Lärm verschwindet. Das ist Psycore. | Hi-Tech, Dark Psy | ✅ |
| Suomi | Schräger Mix aus Gitarre, Orgel und Quatsch-Samples | Achte auf die Zutaten: funkige Gitarren, Orgel, 80er-Sounds und absurde Samples – schräg und humorvoll. Das ist Suomi. | Goa Trance, Forest Psy | ✅ |
| Nitzhonot | Schnelle orientalische Melodien über harter, heller Kick | Achte auf die Kick: hell und hart, darüber sehr schnelle orientalische Melodien. Das ist Nitzhonot. | Goa Trance, Full-on | ✅ |
| Offbeat | Ein einzelner Basston hüpft zwischen die Kicks | Achte auf den Bass: Kick – Bass – Kick – Bass, pro Schlag nur ein einzelner Ton genau dazwischen. Das ist Offbeat. | Progressive Psy, Full-on, Psy-Techno | ✅ |

## Wissensfragen (15 Entwürfe)

Wie bei DnB und Techno: 2 Antworten, die erste ist richtig (im Spiel gemischt), nur Fragen zum Sound (keine Künstler- oder Song-Fragen). Sie kommen ab Level 4; Fragen zu Subgenres, die erst in Level 5 dazukommen (Nitzhonot, Offbeat), auch erst ab Level 5.

1. [x] **Was ist typisch für Goa Trance?**
   ✓ Mehrere orientalische Melodien schlängeln sich übereinander · ✗ Ein einzelner Basston genau zwischen den Kicks
   *Erklärung:* Goa Trance entstand Ende der 1980er in Goa (Indien) und ist der Vorfahre des Psytrance: viele melodische Ebenen, oft orientalisch. Der einzelne Basston zwischen den Kicks ist typisch für Offbeat.
2. [x] **In welchem Subgenre liegt das Tempo bei etwa 90–120 BPM?**
   ✓ Psychill · ✗ Progressive Psy
   *Erklärung:* Psychill ist Downtempo-Psy zum Entspannen. Progressive Psy ist zwar ruhiger als andere Psy-Stile, liegt aber bei etwa 130–140 BPM.
3. [x] **Was macht die Bassline im Full-on?**
   ✓ Sie springt über verschiedene Töne und Oktaven · ✗ Sie läuft in Triolen
   *Erklärung:* Im Full-on hüpft der Bass zwischen mehreren Tönen, statt nur einen zu wiederholen – das macht ihn so verspielt. Ein Bass in Triolen ist typisch für Tribal.
4. [x] **Was ist typisch für Dark Psy?**
   ✓ Kalte, robotische Effekte wie Laser und Alien-Geräusche · ✗ Fröhliche, energiegeladene Melodien
   *Erklärung:* Dark Psy ist dunkel und gruselig, mit vielen künstlichen Effekten; viele Produzenten kommen aus Deutschland und Russland. Fröhliche Melodien gehören zu Full-on.
5. [x] **Was unterscheidet Forest Psy von Dark Psy?**
   ✓ Naturgeräusche statt robotischer Sounds · ✗ Ein viel langsameres Tempo
   *Erklärung:* Forest Psy ist ein Ableger des Dark Psy: genauso düster, aber organischer, mit Tier- und Waldgeräuschen. Das Tempo ist ähnlich (etwa 145–155 BPM).
6. [x] **Was ist typisch für Progressive Psy?**
   ✓ Ein tiefer, fließender Groove, der sich lange entwickelt · ✗ Extrem schnelle, glitchige Sounds
   *Erklärung:* Progressive Psy setzt auf Groove und Flow statt auf große Drops, bei etwa 130–140 BPM. Extrem schnelle, glitchige Sounds sind typisch für Hi-Tech.
7. [x] **Welches Subgenre ist extrem schnell (etwa 170–200 BPM) und oft verspielt, fast albern?**
   ✓ Hi-Tech · ✗ Dark Psy
   *Erklärung:* Hi-Tech ist voller winziger, schneller Details und hat oft einen schrägen Humor. Dark Psy ist langsamer und vor allem gruselig.
8. [x] **Was ist typisch für Psy-Techno?**
   ✓ Ein Techno-Groove statt rollender Psy-Bassline · ✗ Orientalische Melodien in mehreren Ebenen
   *Erklärung:* Psy-Techno mischt Techno-Beats mit psychedelischen Effekten, meist bei 125–137 BPM. Orientalische Melodien in mehreren Ebenen sind typisch für Goa Trance.
9. [x] **Was ist Night Full-on?**
   ✓ Full-on-Aufbau mit düsteren, verdrehten Sounds · ✗ Full-on im halben Tempo
   *Erklärung:* Night Full-on hat die schnellen, springenden Bass- und Lead-Linien des Full-on, klingt aber dunkel – auf Festivals läuft es meist nachts. Das Tempo ist ähnlich, nicht halbiert.
10. [x] **Woran erkennst du Tribal?**
    ✓ Der Bass galoppiert in Triolen, dazu Trommeln · ✗ Der Bass springt über mehrere Oktaven
    *Erklärung:* Tribal wurde von Juno Reactor geprägt: Bass in Dreiergruppen, ethnische Trommeln und Gesänge. Der Bass, der über Oktaven springt, ist typisch für Full-on.
11. [x] **Was ist typisch für Psycore?**
    ✓ Brutal schnell und chaotisch, mit glitchigen Effekten · ✗ Schwebende Flächen zum Entspannen
    *Erklärung:* Psycore ist der „Hardcore“ des Psytrance, meist 190–250 BPM – der Groove ist kaum noch zu hören. Schwebende Flächen zum Entspannen gehören zu Psychill.
12. [x] **Was ist typisch für Suomi?**
    ✓ Ein schräger Mix aus Gitarren-, Orgel- und Quatsch-Samples · ✗ Kalte, robotische Effekte
    *Erklärung:* Suomi (Suomisaundi, „finnischer Sound“) entstand Mitte der 1990er in Finnland: experimentell, melodisch und oft humorvoll. Kalte, robotische Effekte sind typisch für Dark Psy.
13. [x] **Was unterscheidet Hi-Tech von Psycore?**
    ✓ Hi-Tech ist verspielt, Psycore brutal · ✗ Hi-Tech ist viel langsamer
    *Erklärung:* Beide sind extrem schnell. Hi-Tech wirkt dabei verspielt und detailreich, Psycore aggressiv und chaotisch.
14. [x] **In welchem Subgenre treffen schnelle orientalische Melodien auf eine harte, helle Kick?** *(ab Level 5)*
    ✓ Nitzhonot · ✗ Goa Trance
    *Erklärung:* Nitzhonot entstand Mitte der 1990er in Israel als schnellere, härtere Weiterentwicklung des Goa; der Name bedeutet „Siege“. Goa ist langsamer und hat mehr melodische Ebenen.
15. [x] **Was ist typisch für Offbeat?** *(ab Level 5)*
    ✓ Pro Schlag ein einzelner Basston genau zwischen den Kicks · ✗ Ein rollender Bass mit mehreren Tönen pro Schlag
    *Erklärung:* Offbeat entstand Ende der 2000er in Hamburg (Neelix): Kick – Bass – Kick – Bass. Ein rollender Bass mit mehreren Tönen pro Schlag ist typisch für Progressive Psy und Full-on.
