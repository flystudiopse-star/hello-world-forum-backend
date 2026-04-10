# Konfiguracja Supabase dla hello-world-forum-backend

## Krok 1: Utwórz projekt na Supabase

1. Przejdź do https://supabase.com i zaloguj się
2. Kliknij "New Project"
3. Wypełnij formularz:
   - **Name**: `hello-world-forum`
   - **Database Password**: wprawdź hasło (zapamiętaj je!)
   - **Region**: wybierz najbliższą
4. Kliknij "Create new project"
5. Poczekaj na utworzenie bazy (1-2 minuty)

## Krok 2: Skonfiguruj zmienne środowiskowe

Otwórz plik `.env` i wprowadź wartości z dashboardu Supabase:

```bash
# Z dashboardu Supabase: Settings > Database > Connection string
DATABASE_URL=postgresql://postgres:[HASŁO]@db.[REF].supabase.co:5432/postgres

# Z dashboardu Supabase: Settings > API > Project URL
SUPABASE_URL=https://[REF].supabase.co

# Z dashboardu Supabase: Settings > API > Project API keys > anon key
SUPABASE_KEY=eyJ...
```

Gdzie `[REF]` to Twój project reference (np. `abc123def456`).

## Krok 3: Uruchom migrację schematu

### Opcja A: Przez Supabase Dashboard (SQL Editor)

1. Otwórz dashboard Supabase
2. Przejdź do **SQL Editor**
3. Kliknij **New query**
4. Wklej zawartość pliku `schema.sql`
5. Kliknij **Run**

### Opcja B: Przez CLI

```bash
# Zainstaluj Supabase CLI
npm install -g supabase

# Połącz z projektem
supabase link --project-ref [REF]

# Wykonaj migrację
supabase db push
```

### Opcja C: Przez psql

```bash
psql $DATABASE_URL -f schema.sql
```

## Weryfikacja

Po uruchomieniu migracji sprawdź w dashboardzie Supabase:
- **Table Editor** - powinieneś widzieć 3 tabele: `users`, `posts`, `comments`

##Uwaga

Schemat został zaktualizowany z SQLite (AUTOINCREMENT) do PostgreSQL (BIGSERIAL) dla kompatybilności z Supabase.