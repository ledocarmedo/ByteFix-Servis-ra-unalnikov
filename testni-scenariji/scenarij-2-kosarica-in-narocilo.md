# Testni scenarij: Filtriranje trgovine, košarica in oddaja naročila

| Polje | Vrednost |
|---|---|
| **ID testa** | TC-02 |
| **Avtor** | Val Ledinek |
| **Funkcionalnost** | F07 – Katalog komponent s filtri, F08 – Košarica in oddaja naročila |
| **Datum** | 21. 12. 2026 |

## Namen

Preverjamo, ali uporabnik v trgovini s filtrom kategorije prikaže samo diske SSD, izbrani disk doda v košarico, mu spremeni količino in odda naročilo. Pri tem preverjamo tudi, ali košarica pravilno izračuna ceno izdelkov, strošek dostave (4,90 € pod 100 €, brezplačno nad 100 €) in skupni znesek.

## Predpogoji

1. Računalnik z internetno povezavo in sodobnim brskalnikom (Google Chrome, Microsoft Edge ali Mozilla Firefox).
2. Spletna stran je dosegljiva na naslovu: <https://ledocarmedo.github.io/ByteFix-Servis-ra-unalnikov/>
   *(Lokalno: v mapi projekta dvakrat kliknite datoteko `trgovina.html`.)*
3. Košarica mora biti na začetku prazna. Zato test izvajajte v **zasebnem oknu** brskalnika:
   - Chrome / Edge: tipke **Ctrl + Shift + N**,
   - Firefox: tipke **Ctrl + Shift + P**.
4. Testni podatki: izdelek **Kingston NV3 1 TB** (cena **64,90 €**). Prijava ni potrebna.

## Koraki izvedbe

1. V zasebnem oknu brskalnika v naslovno vrstico vpišite `https://ledocarmedo.github.io/ByteFix-Servis-ra-unalnikov/trgovina.html` in pritisnite tipko **Enter**.
2. Počakajte, da se naloži stran z naslovom **»Trgovina s komponentami«**. Preverite, da je na ikoni košarice (zgoraj desno, levo od gumba **»Prijava«**) številka **0**.
3. Nad seznamom izdelkov je vrstica gumbov s kategorijami (*Vse, Procesorji, Grafične kartice, Pomnilnik, Diski …*). Kliknite gumb **»Diski«**.
4. Preberite besedilo nad izdelki, levo od izbire **»Razvrsti:«**, in preverite, kateri izdelki so prikazani.
5. Pri izdelku **»Kingston NV3 1 TB«** kliknite zeleni gumb z ikono vozička v spodnjem desnem kotu kartice izdelka (desno od cene 64,90 €).
6. Kliknite ikono košarice v zgornjem desnem kotu strani. Z desne strani se odpre okno **»Košarica«**.
7. Preberite vrstice **Izdelki**, **Dostava** in **Skupaj** na dnu okna košarice.
8. Pri izdelku **Kingston NV3 1 TB** v košarici kliknite gumb **»+«** (desno od številke 1), da povečate količino na 2.
9. Ponovno preberite vrstice **Izdelki**, **Dostava** in **Skupaj**.
10. V spustnem seznamu **»Način prevzema«** izberite **»Osebni prevzem v trgovini«**.
11. V spustnem seznamu **»Način plačila«** izberite **»Plačilo po povzetju«**.
12. Kliknite modri gumb **»Oddaj naročilo«** na dnu okna košarice.
13. Preberite obvestilo, ki se za nekaj sekund pokaže na dnu zaslona, in poglejte številko na ikoni košarice.

## Pričakovani rezultat

- Po 3. koraku je gumb **»Diski«** označen kot izbran, nad izdelki pa piše **»Prikazana 2 izdelka«**. Prikazana sta samo **Samsung 990 PRO 2 TB** in **Kingston NV3 1 TB**.
- Po 5. koraku se na dnu zaslona pokaže obvestilo **»Kingston NV3 1 TB je v košarici.«**, številka na ikoni košarice pa se spremeni iz 0 v **1**.
- Po 7. koraku košarica vsebuje en izdelek (Kingston NV3 1 TB, količina 1) in prikazuje:
  - Izdelki: **64,90 €**
  - Dostava: **4,90 €**
  - Skupaj: **69,80 €**
- Po 9. koraku je količina **2**, številka na ikoni košarice je **2**, košarica pa prikazuje:
  - Izdelki: **129,80 €**
  - Dostava: **brezplačno** (znesek je nad 100 €)
  - Skupaj: **129,80 €**
- Po 10. koraku dostava ostane **brezplačno**, skupaj ostane **129,80 €**.
- Po 12. koraku se okno košarice zapre, na dnu zaslona pa se pokaže obvestilo **»Hvala! Naročilo N-xxxxxx je oddano. Potrditev boste prejeli po e-pošti.«** (namesto `xxxxxx` je naključna šestmestna številka).
- Številka na ikoni košarice je spet **0**. Ob ponovnem kliku na ikono košarice se izpiše **»Košarica je prazna.«**

> **Opomba:** Stran nima strežniškega dela, zato se naročilo nikamor ne pošlje in potrditvena e-pošta ne prispe. To ni napaka tega testa (glej *Znane pomanjkljivosti* v `README.md`).
