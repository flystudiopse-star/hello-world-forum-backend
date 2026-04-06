#!/bin/bash
# Codzienna aktualizacja mirroru biometan.orlen.pl

cd /root/.openclaw/workspace/mirror

# Usuń starą wersję (ale zachowaj katalogi)
rm -f biometan.orlen.pl/*.html
rm -rf biometan.orlen.pl/pl
rm -rf biometan.orlen.pl/etc.clientlibs
rm -rf biometan.orlen.pl/content

# Pobierz nową wersję
wget --user-agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36" \
     --header="Accept: text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8" \
     --header="Accept-Language: pl-PL,pl;q=0.9,en;q=0.8" \
     -r -l 5 -np --convert-links --adjust-extension --page-requisites \
     --domains=biometan.orlen.pl,orlen.pl \
     --no-parent "https://biometan.orlen.pl/pl" 2>&1 | tail -10

echo "Mirror zaktualizowany: $(date)" >> /root/.openclaw/workspace/mirror/update.log