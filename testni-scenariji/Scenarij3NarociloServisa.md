# Testni scenarij: Spletno naročilo servisa z izbiro termina

| Polje | Vrednost |
|---|---|
| **ID testa** | TC-03 |
| **Avtor** | Svit Podovsovnik |
| **Funkcionalnost** | F02 – Spletno naročilo servisa, F03 – Izbira termina oddaje naprave |
| **Datum** | 21. 12. 2026 |

## Namen

Preverjamo, ali uporabnik na strani *Storitve* izpolni obrazec za naročilo servisa, izbere prost termin oddaje naprave in po oddaji prejme številko zahtevka. Preverjamo tudi, da sistem ob nedeljah ne ponudi terminov in da se novi zahtevek takoj pokaže v sledenju popravilu v fazi *Sprejeto*.

## Predpogoji

1. Računalnik z internetno povezavo in sodobnim brskalnikom (Google Chrome, Microsoft Edge ali Mozilla Firefox).
2. Spletna stran je dosegljiva na naslovu: <https://ledocarmedo.github.io/ByteFix-Servis-ra-unalnikov/>
   *(Lokalno: v mapi projekta dvakrat kliknite datoteko `storitve.html`.)*
3. Pred začetkom v koledarju poiščite:
   - **prvo nedeljo** po današnjem dnevu (za preverjanje zaprtega dne),
   - **prvi delovni dan (ponedeljek–petek)** po današnjem dnevu, ki ni praznik (datum oddaje naprave).
4. Testni podatki za obrazec:

   | Polje | Vrednost |
   |---|---|
   | Ime in priimek | `Testni Uporabnik` |
   | E-pošta | `test@bytefix.si` |
   | Telefon | `041 123 456` |
   | Vrsta naprave | `Prenosnik` |
   | Storitev | `Čiščenje in termalna pasta` |
   | Opis težave | `Prenosnik se med igranjem pregreva in ugasne.` |

   Prijava ni potrebna.

## Koraki izvedbe

1. Odprite brskalnik in v naslovno vrstico vpišite `https://ledocarmedo.github.io/ByteFix-Servis-ra-unalnikov/storitve.html`, nato pritisnite tipko **Enter**.
2. Pomaknite se navzdol do razdelka z naslovom **»Naroči servis«** (na levi strani; desno od njega je razdelek *»Kje je moja naprava?«*).
3. Kliknite v polje **»Ime in priimek«** in vpišite `Testni Uporabnik`.
4. Kliknite v polje **»E-pošta«** in vpišite `test@bytefix.si`.
5. Kliknite v polje **»Telefon«** in vpišite `041 123 456`.
6. Kliknite spustni seznam **»Vrsta naprave«** in izberite **»Prenosnik«**.
7. Kliknite spustni seznam **»Storitev«** in izberite **»Čiščenje in termalna pasta«**.
8. Kliknite v polje **»Opis težave«** in vpišite `Prenosnik se med igranjem pregreva in ugasne.`
9. Kliknite polje **»Datum oddaje naprave«** (oziroma ikono koledarja v njem) in izberite **nedeljo** iz 3. predpogoja.
10. Preberite besedilo pod naslovom **»Prosti termini«** desno od polja za datum.
11. V polju **»Datum oddaje naprave«** zdaj izberite **delovni dan** iz 3. predpogoja.
12. Pod **»Prosti termini«** se prikažejo gumbi z urami. Kliknite **prvo uro, ki ni posivljena** (posivljene ure so zasedene; če se z miško postavite nanje, se izpiše »Zasedeno«). Zapišite si izbrano uro.
13. Kliknite modri gumb **»Oddaj zahtevek«** na dnu obrazca.
14. Preberite besedilo, ki se prikaže namesto obrazca, in si zapišite številko zahtevka.
15. Kliknite gumb **»Spremljaj stanje«**.
16. Preberite podatke, ki se izpišejo v razdelku **»Kje je moja naprava?«**.

## Pričakovani rezultat

- Po 10. koraku (nedelja) se pod **»Prosti termini«** izpiše **»Ob nedeljah je servis zaprt. Izberite drug dan.«** in ni mogoče izbrati nobene ure.
- Po 11. koraku se prikaže **8 ur**: 9.00, 10.00, 11.00, 12.00, 14.00, 15.00, 16.00 in 17.00. Vsaj ena ura je prosta (ni posivljena). Zasedene ure ni mogoče izbrati.
- Po 12. koraku je izbrana ura označena.
- Po 13. koraku se obrazec skrije in prikaže se sporočilo:
  - naslov **»Zahtevek je oddan!«**,
  - besedilo **»Vaša številka zahtevka je:«** in pod njim številka oblike **`BF-2026-XXXX`** (namesto `XXXX` so štiri števke),
  - besedilo **»Napravo pričakujemo *[dan v tednu]*, *[datum]*, ob *[ura]*. Potrditev smo poslali na test@bytefix.si.«**, kjer se dan, datum in ura ujemajo z izbranimi v 11. in 12. koraku (npr. *»Napravo pričakujemo torek, 22. 12. 2026, ob 9.00.«*),
  - gumba **»Spremljaj stanje«** in **»Nov zahtevek«**.
- Po 15. koraku se stran pomakne do razdelka **»Kje je moja naprava?«**, v vnosnem polju je vpisana številka zahtevka iz 14. koraka, pod njim pa se izpiše:
  - naslov s številko zahtevka,
  - **Prenosnik · Čiščenje in termalna pasta**,
  - časovnica s petimi fazami (*Sprejeto*, *Diagnostika*, *Čaka na del*, *Popravljeno*, *Pripravljeno za prevzem*), pri fazi **»Sprejeto«** pa piše **»Trenutno stanje«**,
  - **Opomba serviserja:** zahtevek je sprejet, napravo pričakujemo na izbrani datum ob izbrani uri,
  - **Cena popravila:** **po diagnostiki**.
- Na strani se ne pojavi sporočilo »Zahtevka … nismo našli« niti obvestilo »Izberite prost termin za oddajo naprave.«

> **Opomba:** Stran nima strežniškega dela, zato potrditvena e-pošta ne prispe, zasedenost terminov pa je za predstavitev izračunana iz datuma (glej *Znane pomanjkljivosti* v `README.md`).
