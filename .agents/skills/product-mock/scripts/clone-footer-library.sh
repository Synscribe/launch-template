#!/usr/bin/env bash
S="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
export FOOTER_LIBRARY_DIR="${FOOTER_LIBRARY_DIR:-$S/../../../../artifacts/footer-library}"
while IFS='|' read -r url slug brand <&3; do
  [ -z "$url" ] && continue
  printf '%-18s ' "$slug"
  "$S/clone-footer.sh" "$url" "$slug" "$brand" </dev/null 2>&1 | grep -E '^VERDICT' || echo "FAIL"
done 3<<'LIST'
https://getfernand.com|getfernand-com|Fernand
https://cooldock.app/|cooldock-app|Cooldock
https://39-bc.com/|39bc-com|39BC
https://good-fella.com/|good-fella-com|Good Fella
https://ref.digital/|ref-digital|Ref
https://allierho.com/|allierho-com|Allier
https://leedlime.com/|leedlime-com|Leedlime
https://pengon.dev/|pengon-dev|Pengon
https://getnudge.info/|getnudge-info|Nudge
https://www.baba.com/|baba-com|Baba
https://deta.surf/|deta-surf|Surf
https://useportal.net/|useportal-net|Portal
https://luffu.com/|luffu-com|Luffu
https://www.joinarlo.com/|joinarlo-com|Arlo
https://vansita.design/|vansita-design|Vansita
https://www.baseten.co/|baseten-co|Baseten
https://trove.quest/|trove-quest|Trove
https://www.decimals.co/|decimals-co|Decimals
https://cronicle.me/|cronicle-me|Cronicle
https://www.getmitra.com/|getmitra-com|Mitra
https://withotter.com/|withotter-com|Otter
LIST
echo "done"
