# Testni scenarij: Sledenje stanju popravila s številko zahtevka

| Polje | Vrednost |
|---|---|
| **ID testa** | TC-01 |
| **Avtor** | Jan Biberović |
| **Funkcionalnost** | F04 – Spremljanje stanja popravila |
| **Datum** | 20. 12. 2026 |

## Namen

Preverjamo, ali uporabnik z vpisom številke zahtevka na domači strani pride do strani *Storitve* in tam vidi pravilno stanje popravila svoje naprave (naprava, storitev, trenutna faza popravila, opomba serviserja in cena).

## Predpogoji

1. Računalnik z internetno povezavo in sodobnim brskalnikom (Google Chrome, Microsoft Edge ali Mozilla Firefox).
2. Spletna stran je dosegljiva na naslovu: <https://ledocarmedo.github.io/ByteFix-Servis-ra-unalnikov/>
   *(Lokalno: v mapi projekta dvakrat kliknite datoteko `index.html`.)*
3. Testni podatki: številka zahtevka **`BF-2026-1042`**. To je vnaprej pripravljen preizkusni zahtevek, zato registracija ali prijava ni potrebna.

## Koraki izvedbe

1. Odprite brskalnik in v naslovno vrstico vpišite `https://ledocarmedo.github.io/ByteFix-Servis-ra-unalnikov/`, nato pritisnite tipko **Enter**.
2. Počakajte, da se naloži domača stran z logotipom **ByteFix** v zgornjem levem kotu.
3. Pomaknite se navzdol do razdelka z naslovom **»Ste napravo že oddali?«**.
4. Kliknite v vnosno polje, v katerem je siv napis **»npr. BF-2026-1042«**.
5. Vpišite številko zahtevka `BF-2026-1042` (velike črke, z vezaji, brez presledkov).
6. Kliknite gumb **»Preveri stanje«** desno od vnosnega polja.
7. Počakajte, da se odpre stran **»Servis in storitve«** in se samodejno pomakne do razdelka **»Kje je moja naprava?«**.
8. Preberite podatke, ki se izpišejo pod vnosnim poljem.

## Pričakovani rezultat

- Po 6. koraku se odpre stran `storitve.html` (v naslovni vrstici je `storitve.html?zahtevek=BF-2026-1042#sledenje`).
- V vnosnem polju razdelka **»Kje je moja naprava?«** je vpisano `BF-2026-1042`.
- Pod poljem se izpiše rezultat:
  - naslov **BF-2026-1042**,
  - naprava in storitev: **Prenosnik Lenovo Legion 5 · Čiščenje in termalna pasta**,
  - časovnica s petimi fazami: *Sprejeto*, *Diagnostika*, *Čaka na del*, *Popravljeno*, *Pripravljeno za prevzem*. Prvi dve fazi sta označeni kot opravljeni, pri fazi **»Čaka na del«** pa piše **»Trenutno stanje«**,
  - **Opomba serviserja:** okvarjen ventilator, nov del je naročen in bo prispel 11. 12. 2026,
  - **Cena popravila:** **75,00 €**.
- Na strani se ne pojavi sporočilo o napaki »Zahtevka … nismo našli«.
