#!/bin/bash
# pubblica.sh "messaggio" cartella [cartella...]   manda online le cartelle indicate e dice i link
set -u; m="${1:?serve il messaggio}"; shift; [ $# -gt 0 ] || { echo "Quale cartella?"; exit 1; }
d="$PWD"; while [ "$d" != / ] && [ ! -f "$d/lead/lib/u2.js" ]; do d=$(dirname "$d"); done; [ -f "$d/lead/lib/u2.js" ] || d=/home/claude/umbra-agency.github.io; cd "$d" || exit 1
for p in "$@"; do r="${p%%/*}"; [ -e "$p" ] || { echo "Non esiste: $p"; exit 1; }
  case "$r" in .claude|CLAUDE.md) continue;; esac      # istruzioni: vanno nel repo, non online
  grep -q "if \[ -d $r \]" .github/workflows/pages.yml || { echo "FERMO: la cartella «$r» non è tra quelle pubblicate (.github/workflows/pages.yml). Il link darebbe 404: sposta la pagina in lead/."; exit 1; }
  if [ -f "$p/index.html" ]; then grep -q noindex "$p/index.html" || echo "ATTENZIONE: $p senza noindex"; grep -q 'intro3d.js' "$p/index.html" || echo "ATTENZIONE: $p senza intro 3D Umbra (va bene solo per gli strumenti interni)"; [ -f "$p/og.jpg" ] || echo "ATTENZIONE: $p senza og.jpg"
    grep -q "u2.js" "$p/index.html" && ! grep -q "data-umbra=" "$p/index.html" && echo "ATTENZIONE: $p si apre con scritto «anteprima riservata» (nelle prove non si vede, usano ?nointro): se è per tutti serve data-umbra sul body"; fi; done
G=(git -c user.name="Umbra" -c user.email="umbra.studio.web@gmail.com")
git add -A -- "$@" && { git diff --cached --quiet || "${G[@]}" commit -qm "$m"; }
ok=0; for i in 1 2 3; do git push -q origin HEAD:main 2>/dev/null && { ok=1; break; }; git fetch -q origin main && "${G[@]}" rebase -q origin/main || { git rebase --abort 2>/dev/null; echo "Conflitto con un'altra chat: guarda git status"; exit 1; }; done
[ $ok = 1 ] || { echo "Push NON riuscito"; exit 1; }
git log --oneline -1; for p in "$@"; do [ -d "$p" ] && [ "${p#.claude}" = "$p" ] && echo "https://umbra-agency.github.io/$p/"; done; echo "Online tra circa 5 minuti: aprila prima di dare il link."
