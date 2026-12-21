# KLM ocena: Spletno naročilo servisa z izbiro termina (TC-03)

| Polje | Vrednost |
|---|---|
| **Testni scenarij** | [Scenarij3NarociloServisa.md](../testni-scenariji/Scenarij3NarociloServisa.md) |
| **Avtor** | Svit Podovsovnik |
| **Datum** | 21. 12. 2026 |

## Predpostavke

- Uporabnik je izkušen (brez napak), brskalnik je odprt, roka je na tipkovnici. Datume iz 3. predpogoja je poiskal že pred testom.
- Vsak vpisan znak = 1 × **K** (tipke Shift/AltGr ne štejemo posebej).
- Klik = **BB** (0,2 s). Izbira v spustnem seznamu ali koledarju = klik za odprtje + klik na možnost.
- Pomik navzdol (korak 2) modeliramo kot premik roke na miško + premik miške na razdelek (H + P); vrtenje kolesca ni posebej ocenjeno.
- Branje/preverjanje izpisa na zaslonu = **M**.
- **R** je izmerjen v brskalniku (Performance API): nalaganje `storitve.html` = **0,36 s**. Prikaz terminov, oddaja zahtevka in sledenje tečejo v JavaScriptu brez strežnika (R ≈ 0 s).

## Tabela

| Korak | Opis | Operatorji | Čas (s) |
|---|---|---|---|
| 1 | Vpis URL-ja (71 znakov) + Enter, nalaganje strani | M + 72K + R | 1,35 + 20,16 + 0,36 = **21,87** |
| 2 | Pomik do razdelka »Naroči servis« | H + M + P | **2,85** |
| 3 | Ime in priimek (16 znakov) | M + P + BB + H + 16K | 1,35 + 1,3 + 0,4 + 4,48 = **7,53** |
| 4 | E-pošta (15 znakov) | H + M + P + BB + H + 15K | 0,4 + 1,35 + 1,3 + 0,4 + 4,2 = **7,65** |
| 5 | Telefon (11 znakov) | H + M + P + BB + H + 11K | **6,53** |
| 6 | Vrsta naprave → »Prenosnik« | H + M + P + BB + P + BB | **4,35** |
| 7 | Storitev → »Čiščenje in termalna pasta« | M + P + BB + P + BB | **3,95** |
| 8 | Opis težave (45 znakov) | M + P + BB + H + 45K | 1,35 + 1,3 + 0,4 + 12,6 = **15,65** |
| 9 | Odpri koledar in izberi nedeljo | H + M + P + BB + M + P + BB | **5,70** |
| 10 | Branje sporočila pod »Prosti termini« | M | **1,35** |
| 11 | Odpri koledar in izberi delovni dan | M + P + BB + M + P + BB | **5,30** |
| 12 | Klik prve proste ure | M + P + BB | **2,65** |
| 13 | Klik »Oddaj zahtevek« | M + P + BB | **2,65** |
| 14 | Branje potrditve in številke zahtevka | M | **1,35** |
| 15 | Klik »Spremljaj stanje« | M + P + BB | **2,65** |
| 16 | Branje podatkov v »Kje je moja naprava?« | M | **1,35** |

## Skupni predvideni čas

**≈ 93,4 s**

(od tega K: 159 × 0,28 = 44,52 s; M: 18 × 1,35 = 24,30 s; P: 16 × 1,1 = 17,60 s; BB: 15 × 0,2 = 3,00 s; H: 9 × 0,4 = 3,60 s; R: 0,36 s)

## Komentar

**Največ časa vzame tipkanje** – skupaj ≈ 44,5 s (48 % časa). Najdaljša posamezna dela sta vpis URL-ja (≈ 21,9 s) in opis težave (≈ 15,7 s). Pri samem obrazcu pa veliko časa izgubimo tudi z **menjavanjem med miško in tipkovnico (H)** in klikanjem v vsako polje posebej (koraki 3–8): pri vsakem polju se ponovi M + P + BB + H.

**Predlog izboljšave:**
- Polja obrazca naj bodo v pravilnem vrstnem redu za tipko **Tab** in naj imajo `autocomplete` atribute (`name`, `email`, `tel`), da brskalnik ime, e-pošto in telefon izpolni sam. Tako odpadejo trije P + BB + H in večina tipkanja v korakih 3–5 (prihranek ≈ 15 s).
- Gumb »Naroči →« na kartici storitve naj samodejno izbere to storitev v spustnem seznamu »Storitev« in pomakne stran na obrazec (odpadeta koraka 2 in 7, ≈ 6,8 s).
- Koledar naj nedelje že vnaprej onemogoči (posivi), namesto da napako pokaže šele po izbiri – uporabnik tako ne izbere napačnega dne in ne potrebuje dodatnega izbiranja datuma.
