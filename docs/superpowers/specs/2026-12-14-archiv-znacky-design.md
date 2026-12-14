# Extroworld: z eshopu archiv značky

Schváleno 14. 12. 2026. Prodej skončil. Web má říct, že se neprodává, a dál ukazovat značku.

## Přístupy
- **Archiv značky (vybráno):** zůstanou fotky, komunita, účty a faktury.
- Jedna stránka s rozloučením: jednodušší, ale zákazníci přijdou o faktury a web o fotky.

## Co platí
- Archiv běží z dat v `lib/archive.ts` a fotek v `public/media`, bez Stripe, cen a velikostí.
- Pryč: košík, pokladna, wishlist, věrnostní body, slevové kódy, newsletter, zámek webu, všechny API routy.
- `/products`, `/product/*`, `/checkout`, `/wishlist`, `/lock` přesměrují (dočasně, 307).
- Zůstává: O nás, Komunita, Kontakt, účet s objednávkami a fakturami, právní stránky s oznámením o konci prodeje.
- Admin se přihlašuje účtem z Firebase. Oprávnění dává dokument `admins/{uid}`, který jde vytvořit jen ve Firebase konzoli.
- Pravidla Firestore: objednávku čte majitel nebo admin, stav mění jen admin, nové objednávky a odběry nejdou vytvořit.
- Data ve Firestore se nemažou.

## Plán
1. Archiv (`lib/archive.ts`, `components/ArchiveGrid.tsx`, `app/archiv`), úvod, navigace, patička.
2. Smazání prodejních částí, závislostí a API, přesměrování.
3. Admin (`components/AdminGate.tsx`), pravidla Firestore a Storage.
4. Objednávka, faktura a účet (`lib/orders.ts`, `lib/useOrder.ts`), kontakt, právní texty.
5. Ověření: tsc, eslint, build, průchod webem na počítači i mobilu.
