# Supabase Setup Instructions

## Krok 1: Utwórz projekt na Supabase

1. Idź do [supabase.com](https://supabase.com) i zaloguj się przez GitHub lub Google
2. Kliknij "New Project"
3. Wypełnij formularz:
   - **Name**: `hello-world-forum`
   - **Database Password**: Wymyśl silne hasło (zapisz!)
   - **Region**: Wybliżej Ciebie (np. `EU (Frankfurt)`)
4. Poczekaj aż projekt się stworzy (~2 min)

## Krok 2: Pobierz dane dostępowe

Po utworzeniu projektu:
1. Idź do **Settings → API**
2. Skopiuj:
   - **Project URL** → `SUPABASE_URL`
   - **anon public** key → `SUPABASE_KEY` (lub `SUPABASE_ANON_KEY`)
   - **service_role** key → `SUPABASE_SERVICE_KEY` (tylko do migracji!)

## Krok 3: Skonfiguruj zmienne środowiskowe

```bash
# W katalogu projektu:
cp .env.example .env

# Edytuj .env i wklej swoje wartości:
DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres"
SUPABASE_URL="https://[YOUR-PROJECT-REF].supabase.co"
SUPABASE_KEY="[YOUR-ANON-KEY]"
```

## Krok 4: Uruchom migrację bazy danych

```bash
# Najpierw zainstaluj zależności:
npm install

# Uruchom migrację przez Supabase CLI:
supabase db push
```

Lub przez psql:
```bash
psql $DATABASE_URL -f schema.sql
```

## Krok 5: Zweryfikuj

```bash
# Sprawdź tabele:
supabase db query "SELECT tablename FROM pg_tables WHERE schemaname = 'public';"
```

---

**Ważne**: Nigdy nie commituj pliku `.env` do repozytorium!
