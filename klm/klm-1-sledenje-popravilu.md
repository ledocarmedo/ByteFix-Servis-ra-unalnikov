# KLM ocena: Sledenje stanju popravila (TC-01)

| Polje | Vrednost |
|---|---|
| **Avtor** | Jan Biberović |
| **Testni scenarij** | [TC-01 – Sledenje stanju popravila](../testni-scenariji/scenarij-1-sledenje-popravilu.md) |
| **Metoda** | Keystroke-Level Model (KLM) |

## Uporabljeni operatorji

| Operator | Pomen | Čas |
|---|---|---|
| K | pritisk tipke | 0,28 s |
| P | premik miške na cilj | 1,1 s |
| B | pritisk ali spust gumba miške (klik = BB) | 0,1 s (klik = 0,2 s) |
| H | premik roke med miško in tipkovnico | 0,4 s |
| M | miselna priprava | 1,35 s |
| R | odziv sistema | izmerjeno |

**Predpostavke:**
- Brskalnik je že odprt, roka uporabnika je na miški.
- Vsaka velika črka zahteva dodaten pritisk tipke Shift (+1 K).
- Časa R sta izmerjena na objavljeni strani (GitHub Pages) v brskalniku Chromium z orodjem Performance API (`loadEventEnd`), 20. 12. 2026.
- Drsanje s kolescem miške ni standardni operator KLM. Ocenjeno je na 2,0 s, saj je razdelek »Ste napravo že oddali?« približno 2000 px pod vrhom strani.

## Tabela

| Korak | Opis | Operatorji | Čas (s) |
|---|---|---|---|
| 1 | Klik v naslovno vrstico in vpis naslova strani (58 znakov + 3× Shift + Enter) | M + P + BB + H + 62K | 1,35 + 1,10 + 0,20 + 0,40 + 17,36 = **20,41** |
| 2 | Nalaganje domače strani | R | **0,89** |
| 3 | Iskanje in drsanje do razdelka »Ste napravo že oddali?« | H + M + drsanje | 0,40 + 1,35 + 2,00 = **3,75** |
| 4 | Klik v vnosno polje za številko zahtevka | M + P + BB | 1,35 + 1,10 + 0,20 = **2,65** |
| 5 | Vpis `BF-2026-1042` (12 znakov + 2× Shift) | H + M + 14K | 0,40 + 1,35 + 3,92 = **5,67** |
| 6 | Klik gumba »Preveri stanje« | H + M + P + BB | 0,40 + 1,35 + 1,10 + 0,20 = **3,05** |
| 7 | Nalaganje strani Storitve in prikaz rezultata | R | **0,36** |
| 8 | Pregled izpisanega stanja popravila | M | **1,35** |

## Skupni predvideni čas

| | Čas |
|---|---|
| **Celoten scenarij (koraki 1–8)** | **≈ 38,1 s** |
| Samo uporaba funkcionalnosti na strani (koraki 3–8, brez vpisa naslova) | ≈ 16,8 s |

## Komentar

**Kaj vzame največ časa:** Najdlje traja **vpis naslova strani** (korak 1, približno 20,4 s oziroma 54 % celotnega časa), ker je naslov dolg (58 znakov). To pa ni del naše aplikacije, saj obiskovalec stran običajno odpre s povezavo ali iz zaznamkov. Znotraj aplikacije največ časa vzameta **vpis številke zahtevka** (5,67 s) in **iskanje ter drsanje do polja za sledenje** (3,75 s), ker je polje skoraj na dnu domače strani.

**Predlog izboljšave:** Polje za sledenje (»Vpišite številko zahtevka«) premaknemo na **vrh domače strani** ali v **glavo strani**, da je vidno takoj ob odprtju. Tako odpade korak 3 (H + M + drsanje), kar prihrani **približno 3,75 s** oziroma 22 % časa uporabe funkcionalnosti. Dodatno lahko uporabnik po vpisu številke pritisne **Enter** namesto klika gumba »Preveri stanje«. Obrazec to že podpira, korak 6 pa se s tem skrajša s 3,05 s na 0,28 s (1 K).
