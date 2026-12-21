# KLM ocena: Filtriranje trgovine, košarica in oddaja naročila (TC-02)

| Polje | Vrednost |
|---|---|
| **Testni scenarij** | [scenarij-2-kosarica-in-narocilo.md](../testni-scenariji/scenarij-2-kosarica-in-narocilo.md) |
| **Avtor** | Val Ledinek |
| **Datum** | 21. 12. 2026 |

## Predpostavke

- Uporabnik je izkušen (brez napak), zasebno okno je že odprto, roka je na tipkovnici.
- Vsak vpisan znak = 1 × **K** (tipke Shift ne štejemo posebej).
- Klik = **BB** (pritisk + spust, 0,2 s). Izbira v spustnem seznamu = klik na seznam + klik na možnost.
- Branje/preverjanje izpisa na zaslonu = **M**.
- **R** (odziv sistema) je izmerjen v brskalniku (Performance API): nalaganje `trgovina.html` = **1,06 s**. Filtriranje, košarica in oddaja naročila tečejo v JavaScriptu brez strežnika, zato je njihov odziv takojšen (R ≈ 0 s).

## Tabela

| Korak | Opis | Operatorji | Čas (s) |
|---|---|---|---|
| 1 | Vpis URL-ja (71 znakov) + Enter, nalaganje strani | M + 72K + R | 1,35 + 20,16 + 1,06 = **22,57** |
| 2 | Preverjanje, da je na košarici 0 | M | **1,35** |
| 3 | Klik gumba »Diski« | H + M + P + BB | 0,4 + 1,35 + 1,1 + 0,2 = **3,05** |
| 4 | Branje števila prikazanih izdelkov | M | **1,35** |
| 5 | Klik gumba z vozičkom pri Kingston NV3 1 TB | M + P + BB | **2,65** |
| 6 | Klik ikone košarice | M + P + BB | **2,65** |
| 7 | Branje vrstic Izdelki, Dostava, Skupaj | M | **1,35** |
| 8 | Klik gumba »+« | M + P + BB | **2,65** |
| 9 | Ponovno branje zneskov | M | **1,35** |
| 10 | Način prevzema → »Osebni prevzem v trgovini« | M + P + BB + P + BB | **3,95** |
| 11 | Način plačila → »Plačilo po povzetju« | M + P + BB + P + BB | **3,95** |
| 12 | Klik »Oddaj naročilo« | M + P + BB | **2,65** |
| 13 | Branje obvestila in števila na košarici | M | **1,35** |

## Skupni predvideni čas

**≈ 50,9 s**

(od tega K: 72 × 0,28 = 20,16 s; M: 13 × 1,35 = 17,55 s; P: 9 × 1,1 = 9,90 s; BB: 9 × 0,2 = 1,80 s; H: 0,4 s; R: 1,06 s)

## Komentar

**Največ časa vzame vpis naslova strani** (korak 1, ≈ 21,5 s oz. 42 % celotnega časa), ker je URL dolg 71 znakov. Sam nakup v trgovini (koraki 3–13) traja le ≈ 27 s, kar je za filter + košarico + oddajo naročila dobro. Drugi največji strošek so miselne priprave (M), predvsem pri obeh spustnih seznamih na koncu (koraka 10 in 11 skupaj ≈ 7,9 s).

**Predlog izboljšave:** uporabnik v praksi ne vpisuje celega URL-ja, zato naj domača stran in glavna navigacija vodita neposredno v trgovino (povezava »Trgovina« že obstaja), stran pa naj ima krajšo domeno (npr. lastna domena `bytefix.si`). V košarici bi lahko spustna seznama za prevzem in plačilo zamenjali z izbirnimi gumbi (radio), ki so vidni brez odpiranja – s tem prihranimo en P + BB na seznam (≈ 2,6 s skupaj), privzeta vrednost pa naj bo najpogostejša izbira, da je korak pogosto mogoče preskočiti.
