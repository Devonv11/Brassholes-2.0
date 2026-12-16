// The Brassholes – optredens en fotoalbums
//
// Nieuw optreden toevoegen:
//   1. Maak een map in img/, bv. img/2027_koningsdag (jaartal eerst, dan staan de mappen op volgorde)
//   2. Zet daarin de foto's als 1.jpg, 2.jpg, 3.jpg, ... en kleinere versies in een submap thumbs/ (zelfde namen)
//   3. Voeg hieronder BOVENAAN een regel toe (nieuwste optreden altijd bovenaan)
//
// id    = unieke naam voor de link (bv. optredens.html#album/koningsdag-2027)
// dir   = mapnaam in img/
// count = aantal foto's
// cover = nummer van de foto die als omslag wordt getoond
// prize = (optioneel) tekst voor het bekerlabel, bv. 'Kampioen' of '1e prijs'
//
// De bovenste HOME_ALBUMS optredens verschijnen ook op de homepage.

const HOME_ALBUMS = 3;

const ALBUMS = [
  { id: 'kap-nah-2026', dir: '2026_kapnah', count: 4, cover: 1, year: 2026,
    title: 'Kap Nah', desc: 'Feest tussen de ballonnen en vlaggetjes' },
  { id: 'soundbrass-2026', dir: '2026_soundbrass', count: 3, cover: 2, year: 2026,
    title: 'SoundBrass', desc: 'In de zon op het buitenpodium van SoundBrass' },
  { id: 'frankrijk-2025', dir: '2025_frankrijk', count: 6, cover: 3, year: 2025,
    title: 'Frankrijk', desc: 'Op tournee in Frankrijk: spelen op het dorpsplein en in de feesttent' },
  { id: 'groenlo-2025', dir: '2025_groenlo', count: 12, cover: 8, year: 2025,
    title: 'Groenlo', desc: 'In het geel door de straten van Groenlo, met heel veel publiek' },
  { id: 'night-fever-2025', dir: '2025_nightfever', count: 14, cover: 11, year: 2025,
    title: 'Night Fever', desc: 'Een avond vol disco, pruiken en gele pakken' },
  { id: 'maxikoraal-2024', dir: '2024_maxikoraal', count: 20, cover: 8, year: 2024,
    title: 'Maxikoraal', desc: 'Op het grote podium van Maxikoraal' },
  { id: 'bemmel-2024', dir: '2024_bemmel', count: 14, cover: 6, year: 2024, prize: 'Kampioen',
    title: 'Bemmelse Dweildag', desc: 'Kampioen op de Bemmelse Dweildag, de beker mocht mee naar Leiden' },
  { id: 'bemmel-2023', dir: '2023_bemmel', count: 16, cover: 1, year: 2023, prize: 'Kampioen',
    title: 'Bemmelse Dweildag', desc: 'Een zonovergoten dag op de 35e Bemmelse Dweildag' },
  { id: 'minerva-2023', dir: '2023_minerva', count: 6, cover: 6, year: 2023,
    title: 'Minerva', desc: 'Een volle zaal en een kolkend feest bij Minerva' },
  { id: 'groenlo-2023', dir: '2023_groenlo', count: 14, cover: 13, year: 2023, prize: 'Kampioen',
    title: 'Grolse Dweilorkestendag', desc: 'Winnaars van de Grolse Dweilorkestendag in Groenlo' },
  { id: 'brassholerfest-2023', dir: '2023_brassholerfest', count: 8, cover: 3, year: 2023,
    title: 'Brassholerfest', desc: 'Ons eigen feest, in lederhosen en met gele hoedjes' },
  { id: 'scheltema-2023', dir: '2023_scheltema', count: 4, cover: 2, year: 2023,
    title: 'Scheltema', desc: 'Spelen tussen de discolampen in Scheltema' },
  { id: 'rijen-2022', dir: '2022_rijen', count: 6, cover: 2, year: 2022,
    title: 'Rijen', desc: 'Een feestavond in Rijen, tussen de ballonnen' },
  { id: 'delfzijl-2022', dir: '2022_delfzijl', count: 4, cover: 2, year: 2022, prize: 'Kampioen',
    title: 'Delfzielster Dweildag', desc: 'Met een eerste prijs terug uit Delfzijl' },
  { id: 'floriade-2022', dir: '2022_floriade', count: 5, cover: 4, year: 2022,
    title: 'Floriade', desc: 'In het zonnetje op de Floriade, en spelen in de kabelbaan' },
  { id: 'bruiloft-2022', dir: '2022_bruiloft', count: 5, cover: 5, year: 2022,
    title: 'Bruiloft', desc: 'De dansvloer vol op een bruiloft' },
  { id: 'helmond-2021', dir: '2021_helmond', count: 10, cover: 6, year: 2021, prize: 'Kampioen',
    title: 'Blaasfestijn Helmond', desc: 'Op het Blaasfestijn in het centrum van Helmond' },
  { id: 'nobel-2021', dir: '2021_nobel', count: 4, cover: 1, year: 2021,
    title: 'Gebr. De Nobel', desc: 'Op het podium van Gebr. De Nobel in Leiden' },
  { id: 'gamma-2020', dir: '2020_gamma', count: 3, cover: 2, year: 2020,
    title: 'Winkelopening', desc: 'Muziek tussen de schappen bij een winkelopening' },
  { id: 'nieuwjaarsconcert-2020', dir: '2020_nieuwjaarsconcert', count: 12, cover: 6, year: 2020,
    title: 'Nieuwjaarsconcert', desc: 'Spelen tijdens de afterparty van het K&G3 nieuwjaarsconcert' },
  { id: 'kakofonie-2020', dir: '2020_kakofonie', count: 7, cover: 1, year: 2020,
    title: 'Kapellenfestival Kakofonie', desc: 'Het kapellenfestival Kakofonie was een feest!' },
  { id: 'bruiloft-2019', dir: '2019_bruiloft', count: 8, cover: 7, year: 2019,
    title: 'Bruiloft aan het strand', desc: 'Op het laatste moment nog spelen bij een bruiloft? Geen probleem!' },
  { id: 'bedrijfsfeest-2019', dir: '2019_bedrijfsfeest', count: 9, cover: 1, year: 2019,
    title: 'Bedrijfsfeest', desc: 'Spelen bij een bedrijfsborrel in Leiden' },
];
