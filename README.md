# The Brassholes – website

Website van **The Brassholes**, een energieke brassband van 14 muzikanten uit Leiden. Op de site lees je wie we zijn, wat we spelen en hoe je ons boekt voor een bruiloft, bedrijfsfeest of evenement. Ook staan er foto's van onze optredens op.

De site is gemaakt met gewone HTML, CSS en JavaScript. Er is geen framework en geen build-stap nodig: open `index.html` in een browser en de site werkt.

## Pagina's

- **Homepage** (`index.html`): over ons, wat we bieden, de nieuwste optredens, boekingsinformatie en een kaart met onze locatie.
- **Optredens** (`optredens.html`): alle optredens met hun fotoalbum, het nieuwste bovenaan.
- **Tijdlijn** (`Timeline/index.html`): de geschiedenis van de band, te openen via het kleine linkje onderaan. Nieuwe momenten zet je bovenaan in `js/timeline-data.js`, de foto's staan in `img/timeline/`.

Als je op een optreden klikt, gaat een fotoviewer open. Je bladert met de pijltjes, het toetsenbord of door te swipen op je telefoon.

## Mappen

```
index.html        Homepage
optredens.html    Pagina met alle optredens
css/style.css     Opmaak van de hele site
js/albums.js      Lijst met alle optredens en albums
js/init.js        Zet een class als JavaScript aanstaat
js/main.js        Menu, fotoviewer en animaties
fonts/            Lettertypen (Inter en Bricolage Grotesque, met licentie)
img/              Logo en een map met foto's per optreden
```

De fotomappen in `img/` beginnen met het jaartal, bijvoorbeeld `2025_groenlo`. Zo staan ze op volgorde van oud naar nieuw.

## Een optreden toevoegen

1. Maak een nieuwe map in `img/`, met eerst het jaartal: bijvoorbeeld `img/2027_koningsdag`.
2. Zet de foto's in die map als `1.jpg`, `2.jpg`, `3.jpg`, enzovoort. Gebruik foto's van ongeveer 1600 pixels breed.
3. Maak in die map een submap `thumbs/` met kleinere versies van dezelfde foto's (ongeveer 600 pixels), met precies dezelfde namen.
4. Voeg in `js/albums.js` **bovenaan** de lijst een regel toe:

   ```js
   { id: 'koningsdag-2027', dir: '2027_koningsdag', count: 8, cover: 3, year: 2027,
     title: 'Koningsdag', desc: 'Een korte beschrijving van het optreden' },
   ```

   - `id`: unieke naam, wordt gebruikt in de link naar het album
   - `dir`: naam van de map in `img/`
   - `count`: aantal foto's
   - `cover`: nummer van de foto die als omslag wordt getoond
   - `prize` (optioneel): tekst voor het bekerlabel op het album, bv. `prize: 'Kampioen'`
   - `year`: jaartal
   - `title` en `desc`: titel en korte beschrijving

Het nieuwe optreden staat dan vanzelf op de optredens-pagina. De bovenste zes optredens uit de lijst komen ook op de homepage, het nieuwste groot: op een telefoon zie je er 2, op een middelgroot scherm 5 en op een groot scherm 6. De vijf prijzen in het gele kampioensblok staan los daarvan in `index.html`. Dat aantal pas je aan met `HOME_ALBUMS` in `js/albums.js`.

## Ereleden

Wie 5 jaar lid is, wordt erelid. Dat zet je op twee plekken in `js/timeline-data.js`:

1. Bovenin bij `TIMELINE`: een nieuw moment met `badge: 'Erelid'` voor het medaillelabel op de foto.
2. Onderin bij `HONORARY`: de naam op het podium, dat opent met de knop **Ereleden** op de tijdlijn. Zet een uitgeknipt hoofd met doorzichtige achtergrond (320 pixels hoog) in `img/ereleden/`. Zonder `photo` verschijnt een vraagteken.

## Gestopte leden

De knop met de grafsteen rechtsboven op de tijdlijn toont de gestopte leden. Die staan onderin `js/timeline-data.js` bij `FORMER`.

## Privacy en beveiliging

- De lettertypen staan in `fonts/`, dus daarvoor is geen verbinding met Google nodig.
- Bovenin elke pagina staat een Content Security Policy. Die blokkeert scripts, afbeeldingen en andere inhoud van buitenaf en ook inline `<script>`- en `style`-code. Voeg je een externe dienst toe, zet het adres dan in die regel, anders laadt hij niet.

## Statistieken

De bezoeken worden geteld met Umami op de eigen server, zonder cookies. De teller werkt alleen op brassholes.nl en www.brassholes.nl. Het overzicht staat op `brassholes.nl/statistieken`, achter een login.

## Contact

Wil je ons boeken? Mail naar [bholes.brass@gmail.com](mailto:bholes.brass@gmail.com).
