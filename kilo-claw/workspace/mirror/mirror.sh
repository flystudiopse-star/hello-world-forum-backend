#!/bin/bash
# Mirror backup dla biometan.orlen.pl
# Uruchamiaj z crona codziennie

SITE="biometan.orlen.pl"
DIR="/root/.openclaw/workspace/mirror"

# Tworzenie katalogu
mkdir -p "$DIR"

# Pobieranie strony z wszystkimi assetami
wget --mirror \
     --convert-links \
     --adjust-extension \
     --no-clobber \
     --page-requisites \
     --spaning-hosts \
     --domains="$SITE" \
     --execute robots=off \
     --no-parent \
     -e robots=off \
     -U "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" \
     -P "$DIR" \
     "https://biometan.orlen.pl/pl"

echo "Mirror zaktualizowany: $(date)" >> /root/.openclaw/workspace/mirror/mirror.log