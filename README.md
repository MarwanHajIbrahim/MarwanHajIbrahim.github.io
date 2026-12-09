# living-smart.pl

Nowoczesna strona firmowa dla Living Smart zbudowana w Next.js, React, TypeScript, Tailwind CSS i Framer Motion.

## Lokalnie

```bash
npm install
npm run dev
```

Strona działa lokalnie pod adresem `http://localhost:3000`.

## Build pod hosting Apache

```bash
npm run build
```

Gotowe pliki do wdrożenia znajdują się w katalogu `out`. Na hostingu home.pl wgraj zawartość katalogu `out` do katalogu strony, np. `public_html` lub katalogu domeny `living-smart.pl`.

## Formularz kontaktowy

Formularz nie wymaga bazy danych. Plik `public/api/contact.php` jest kopiowany do `out/api/contact.php` i na hostingu Apache/PHP wysyła wiadomości na `info@living-smart.pl`.

Baza danych będzie potrzebna dopiero dla funkcji typu panel administracyjny, blog, CRM leadów, historia zapytań lub newsletter przechowujący subskrybentów lokalnie.
