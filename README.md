# ByteFix – servis računalnikov

**Objavljena stran:** <https://ledocarmedo.github.io/ByteFix-Servis-ra-unalnikov/>

## Opis projekta

ByteFix je spletna stran servisa računalnikov, prenosnikov in gaming opreme s trgovino računalniških komponent. Obiskovalec lahko na enem mestu brska po komponentah in jih kupi, naroči servis s terminom oddaje naprave ter s številko zahtevka spremlja stanje popravila.

Stran je statična (HTML, CSS in JavaScript) in nima strežniškega dela. Podatki o košarici, prijavi in oddanih zahtevkih se shranjujejo samo v brskalniku (`localStorage`).

## Namestitev in zagon

Za zagon ne potrebujete nobenih dodatnih programov, samo sodoben brskalnik (Chrome, Edge ali Firefox).

### Možnost 1: objavljena stran

Odprite <https://ledocarmedo.github.io/ByteFix-Servis-ra-unalnikov/>.

### Možnost 2: lokalno na svojem računalniku

1. Prenesite repozitorij:
   - **z Gitom:**
     ```bash
     git clone https://github.com/ledocarmedo/ByteFix-Servis-ra-unalnikov.git
     ```
   - **brez Gita:** na GitHubu kliknite **Code → Download ZIP** in arhiv razširite.
2. Odprite mapo `ByteFix-Servis-ra-unalnikov`.
3. Dvakrat kliknite datoteko `index.html`. Stran se odpre v brskalniku.

## Struktura projekta

| Pot | Namen |
|---|---|
| `index.html` | Domača stran (akcije, priporočeni izdelki, potek servisa, sledenje, o nas) |
| `trgovina.html` | Trgovina s komponentami, filtri in razvrščanjem |
| `storitve.html` | Cenik storitev, naročilo servisa in sledenje popravilu |
| `style.css` | Skupno oblikovanje vseh strani |
| `js/main.js` | Interaktivnost (košarica, prijava, filtri, naročilo servisa, sledenje) |
| `img/` | Ikone in logotip |
| `dokumentacija/` | Dokumentacija spletne strani v LaTeXu (`.tex`, `.pdf`) in posnetki zaslona |
| `testni-scenariji/` | Testni scenariji |
| `klm/` | Ocene uporabnosti z metodo KLM |
| `Seznam_funkcionalnosti.md` | Seznam načrtovanih funkcionalnosti s prioritetami |

## Glavne funkcionalnosti

- **Navigacija** med tremi stranmi (Domov, Trgovina, Storitve) z mobilnim menijem in iskalnikom.
- **Drsnik z akcijami** na domači strani.
- **Trgovina:** katalog komponent (procesorji, grafične kartice, pomnilnik, diski, napajalniki, matične plošče) s filtri po kategoriji, proizvajalcu, ceni, zmogljivostnem razredu (Full HD, 1440p, 4K) in zalogi ter z razvrščanjem po ceni ali imenu.
- **Košarica:** dodajanje in odstranjevanje izdelkov, spreminjanje količine, izbira načina prevzema in plačila, izračun dostave (brezplačno nad 100 €) in oddaja naročila.
- **Prijava in registracija** uporabnika.
- **Cenik storitev** servisa.
- **Naročilo servisa:** obrazec z izbiro naprave, storitve, datuma in prostega termina. Po oddaji uporabnik dobi številko zahtevka (npr. `BF-2026-1234`).
- **Sledenje popravilu:** po vpisu številke zahtevka se prikažejo faza popravila, opomba serviserja in cena. Za preizkus sta pripravljeni številki `BF-2026-1042` in `BF-2026-0987`.

## Znane pomanjkljivosti

- **Ni strežniškega dela.** Naročila in zahtevki za servis se nikamor ne pošljejo, potrditvena e-pošta se ne pošlje.
- **Prijava je samo simulirana.** Gesla se ne preverjajo, zato prijava uspe s katerimkoli e-poštnim naslovom in geslom. Povezava »Pozabljeno geslo?« ne deluje.
- **Podatki ostanejo samo v brskalniku.** Košarica, prijava in oddani zahtevki se ob brisanju podatkov brskalnika izgubijo in niso vidni na drugih napravah.
- **Sledenje deluje samo za preizkusni številki** (`BF-2026-1042`, `BF-2026-0987`) in za zahtevke, oddane v istem brskalniku. Novi zahtevki so vedno v fazi »Sprejeto«.
- **Zasedenost terminov je izmišljena.** Prosti in zasedeni termini so določeni iz datuma in se ne zapisujejo.
- **Plačilo ni izvedeno.** Izbira načina plačila je samo prikazna.
- **Nekatere funkcionalnosti iz [seznama funkcionalnosti](Seznam_funkcionalnosti.md) še niso narejene:** upravljanje zahtevkov za serviserja (F05), konfigurator računalnika (F09, F10), pripravljene gaming konfiguracije (F11), zgodovina nakupov (F12), e-poštna obvestila (F13), odkup opreme (F14) in upravljanje kataloga za administratorja (F15).

## Testiranje

- [Testni scenariji](testni-scenariji/): navodila po korakih za ročno preizkušanje posameznih funkcionalnosti.
- [Ocene KLM](klm/): ocene uporabnosti testnih scenarijev z metodo Keystroke-Level Model.

## Člani skupine

| Ime in priimek | GitHub | Vloga |
|---|---|---|
| Val Ledinek | [@ledocarmedo](https://github.com/ledocarmedo) | **vodja skupine** |
| Jan Biberović | [@JanBuba21](https://github.com/JanBuba21) | član |
| Svit Podovsovnik | [@tivS](https://github.com/tivS) | član |
