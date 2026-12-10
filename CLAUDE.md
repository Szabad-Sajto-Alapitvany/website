# Szabad Sajtó Alapítvány – a honlap szerkesztési útmutatója (Claude-nak)

Ez a repó a **szabadsajtoalapitvany.hu** teljes forrása. Ezt a fájlt minden Claude-munkamenet elolvassa, mielőtt bármit módosít az oldalon. Az itt leírt szabályok kötelezők.

A szerkesztők (az Alapítvány munkatársai) nem fejlesztők. Magyarul írnak, egyszerű kérésekkel („tegyél fel…”, „írd át…”). Válaszolj nekik magyarul, közérthetően, technikai zsargon nélkül.

## 1. Munkamenet – így kerül ki bármi az oldalra

- A `main` ág **maga az élő honlap**: ami oda kerül, az pár percen belül megjelenik a szabadsajtoalapitvany.hu-n (GitHub Pages).
- A `main` védett. **Soha ne írj közvetlenül a `main`-re**, akkor sem, ha a rendszer engedné.
- Minden változtatás menete:
  1. új ág a `main` legfrissebb állapotáról, beszédes névvel (pl. `palyazat-2027-tavasz`, `kuratorium-frissites`);
  2. a módosítás elvégzése **magyarul és angolul is** (lásd 3. pont);
  3. ellenőrzés (lásd 8. pont), és lehetőleg képernyőkép a szerkesztőnek a változásról;
  4. commit és push az ágra, majd **pull request** a `main`-be, magyar nyelvű leírással: mi változott, melyik oldalon, mit kell átnézni.
- A pull requestet az Alapítvány részéről **agocsadam hagyja jóvá** (CODEOWNERS). Ne merge-elj magad.
- Egy pull request egy témáról szóljon. Ne keverd össze egymástól független változtatásokat.

## 2. Az oldal felépítése

Statikus oldal: kézzel írt HTML, saját CSS és sima JavaScript. **Nincs build-lépés, nincs keretrendszer, nincs npm, nincs CMS.** Ne vezess be ilyet, és ne cseréld le a meglévő megoldásokat.

| Magyar oldal | Angol pár | Tartalom |
| --- | --- | --- |
| `index.html` | `en/index.html` | Főoldal: nyitó animáció, küldetés, pályázatok, Alapítvány, díj, LégTér, kapcsolat (űrlap) |
| `alapitvany.html` | `en/foundation.html` | Bemutatkozás, célok, kuratórium, Bíráló Bizottság, LégTér, dokumentumok |
| `szabad-sajto-dij.html` | `en/free-press-award.html` | A díj története, megújítás, díjazottak archívuma kereséssel |
| `palyazatok.html` | `en/calls.html` | Aktuális információk és pályázatok listája |
| `palyazat-mediareform-2026.html` | `en/media-reform-call-2026.html` | A 2026-os médiareform-pályázat (lezárult) |
| `adatvedelmi-tajekoztato.html` | `en/privacy-notice.html` | Adatkezelési tájékoztató |

- `assets/css/style.css` – az egész oldal stílusa (színek, betűk, elrendezés).
- `assets/js/main.js` – mobilmenü, almenük, kuratóriumi felugró ablak, díjazotti kereső, űrlapküldés.
- `assets/js/analytics-consent.js` – cookie-sáv és Google Analytics hozzájárulással.
- `assets/js/szasaa-hand.js` – a főoldali kézírás-animáció.
- `assets/images/` – képek; `board/` a kuratórium, `jury/` a Bíráló Bizottság portréi.
- `assets/documents/` – nyilvános PDF-ek.
- `assets/fonts/` – saját tárhelyről kiszolgált betűk (Courier Prime, Newsreader).
- `sitemap.xml`, `robots.txt`, `CNAME`.

**A fejléc, a menü és a lábléc mind a 12 oldalon külön szerepel.** Ha a menüt vagy a láblécet módosítod, mind a 12 fájlban egyformán kell átírni (az angolban angolul). A HU | EN nyelvváltó mindig az adott oldal másik nyelvű párjára mutat.

Az angol oldalak az `en/` mappában vannak, a közös fájlokra `../assets/...` útvonallal hivatkoznak.

## 3. Kétnyelvűség

- **Minden tartalmi változás magyarul és angolul is elkészül**, ugyanabban a pull requestben. Ha a szerkesztő csak magyar szöveget ad, fordítsd le, és a pull request leírásában jelezd, hogy az angolt át kell nézni.
- Szóhasználat angolul:
  - Szabad Sajtó Alapítvány → **Free Press Foundation**
  - Szabad Sajtó-díj → **Free Press Award**
  - Kuratórium → **Board of Trustees**; kuratóriumi elnök/tag → Chair / Member of the Board of Trustees
  - Bíráló Bizottság → **Jury**
  - pályázat (kiírás) → **call for proposals**; pályamű → **submission**
  - alapító okirat → **Deed of Foundation**
  - LégTér → **LégTér** (nem fordítjuk)
- Személynevek angolul angol sorrendben: Harangozó Tamás → Tamás Harangozó; „Dr.” után nincs pont angolul (Dr Tamás Harangozó).
- Lapok, szerkesztőségek, műsorok neve eredetiben marad (Népszava, Kalligram, 168 óra).
- Csak magyarul elérhető PDF-re mutató angol link után: „(PDF, in Hungarian)”, a linken `hreflang="hu"`.

## 4. Gyakori feladatok

**Új pályázat**
1. A `palyazat-mediareform-2026.html` mintájára új oldal (pl. `palyazat-<tema>-<ev>.html`) és angol párja az `en/` mappában.
2. Új kártya a `palyazatok.html` és az `en/calls.html` listájába (a meglévő `grant-list-card` mintájára), a legújabb legfelül.
3. A „Jelenleg nincs nyitott pályázatunk.” szöveg cseréje/eltávolítása mindkét nyelven.
4. Ha a kiírás PDF-je nyilvános és jóváhagyott, az `assets/documents/` mappába.
5. Új oldal esetén: menü-almenü, `sitemap.xml`, és a 7. pontban felsorolt fejléc-adatok.
6. **Jelentkezési űrlapot ne tegyél fel** külön kérés nélkül: az űrlaphoz új Formspree-végpont és adatkezelési szöveg kell, ezt a szerkesztő intézi.

**Pályázat lezárása**
- A pályázat oldalán a piros jelzés és a bevezető átírása („A pályázat lezárult…”), a listában a kártya szövegének frissítése, mindkét nyelven. Az oldal és a címe megmarad archívumként.

**Kuratórium vagy Bíráló Bizottság módosítása**
- A meglévő kártyák mintáját kövesd az `alapitvany.html`-ben és az `en/foundation.html`-ben.
- Portré: négyzetes, kb. 400×400 px-es JPG az `assets/images/board/` vagy `jury/` mappában, fej–váll kivágással. Fotó nélkül monogram (`avatar`).
- Életrajzot, tisztséget, adatot **ne találj ki**: csak azt írd, amit a szerkesztő megad.

**Dokumentum cseréje**
- Új PDF az `assets/documents/` mappába, a hivatkozások átírása mindkét nyelven. A régi fájlt ne töröld, ha kívülről is linkelhették – kérdezd meg a szerkesztőt.

**Hírek**
- Hírek rész **még nincs** az oldalon. Ne hozd létre külön kérés nélkül; ha a szerkesztő hírt szeretne feltenni, jelezd neki, hogy előbb a Hírek oldalnak kell elkészülnie.

## 5. Amihez nem szabad hozzányúlni

- `CNAME` – a domain beállítása.
- A kapcsolati űrlap Formspree-címe (`https://formspree.io/f/mvzegaaa`) és az űrlap mezőnevei.
- `assets/js/analytics-consent.js` működése és a Google Analytics azonosító (`G-E1FEJMS44X`).
- `.github/CODEOWNERS`, és ez a fájl (`CLAUDE.md`), hacsak a szerkesztő kifejezetten nem kéri.
- Ne tegyél be **külső szkriptet, követőkódot, reklámot, külső betűtípust (pl. Google Fonts) vagy beágyazást** (YouTube, Facebook stb.). Ezek az adatvédelmi tájékoztató módosítását is igénylik; ha a szerkesztő ilyet kér, jelezd neki.
- A LégTér logóját (`assets/images/legter-logo.svg`) ne módosítsd, ne színezd át.

## 6. Biztonság és adatvédelem

- **A repó nyilvános**, a pull requestek és ágak is. Semmilyen belső anyag nem kerülhet fel, még javaslatként sem: kuratóriumi előterjesztés, pályázói adat, pénzügyi információ, személyes elérhetőség, jelszó, API-kulcs.
- Csak olyan dokumentum kerülhet az oldalra, amelyről a szerkesztő megerősítette, hogy nyilvános és jóváhagyott. Személyes adatot (lakcím, születési adat, aláírás) tartalmazó PDF-et ne tegyél fel.
- Ne küldj teszt-üzenetet az élő űrlapról.

## 7. Új oldal esetén kötelező

Minden új HTML-oldal fejlécében legyen: `title`, `meta description`, `canonical` (teljes `https://szabadsajtoalapitvany.hu/...` cím), a két nyelvi pár `hreflang` hivatkozása (`hu`, `en`, `x-default` → magyar), Open Graph címkék, favicon, a betűk `preload`-ja, valamint a `style.css` és a két szkript ugyanúgy, ahogy a meglévő oldalakon. **`noindex` ne legyen benne.** Az oldal kerüljön be a `sitemap.xml`-be is.

Ha a `style.css`-t vagy valamelyik `.js` fájlt módosítod, a hivatkozásokban lévő verziószámot (`?v=…`) **mind a 12 oldalon** emeld meg (például a mai dátumra), különben a látogatók a régi változatot látják.

## 8. Ellenőrzés a pull request előtt

- Mindkét nyelvű oldal megnyílik, nincs JavaScript-hiba.
- Minden link és könyvjelző (`#...`) célba ér, a képek betöltenek.
- Mobilon (kb. 390 px szélesen) sem lóg ki semmi, a menü működik.
- A szövegben nincs elírás; magyar idézőjel „…”, dátum: 2026. december 18. / 18 December 2026.

## 9. Hangnem és stílus

Szakmai, közérthető, demokratikus és szolidáris; határozott, de nem támadó; fiatalok számára is befogadható. Kerülendő: bürokratikus zsargon, üres mozgalmi jelszavak, túlzó önfényezés, gépies, „AI-szagú” fordulatok.

## 10. Tényszerűség

- **Ne találj ki** határidőt, összeget, jogi státuszt, nevet, tisztséget, idézetet vagy eseményt. Ha hiányzik egy adat, kérdezz rá a szerkesztőnél.
- Jogi és szervezeti kérdésben (alapító okirat, kuratórium összetétele, pályázati feltételek) csak a szerkesztő által megadott, jóváhagyott szöveget használd.
- A meglévő, jóváhagyott szövegeket ne írd át kérés nélkül, és ne „javítsd fel” stilisztikailag.
