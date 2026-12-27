# Rekam semua naskah yang belum punya suara, coba lagi tiap 10 menit sampai selesai. Mesin per naskah: docs/mesin-suara.txt
# Pakai: INFRON_KEY=... bash tools/tunggu-rekam.sh
sisa(){ grep -E "^$1 " docs/mesin-suara.txt | tr -d '\r' | cut -d' ' -f2 | while read n; do [ -s reels/$n/out/r.txt ] || echo $n; done; }
buntu=0; lalu=""
while :; do
  A=$(sisa infron); B=$(sisa infron-turbo); [ -z "$A$B" ] && { echo "SEMUA SELESAI"; break; }
  h=""; maju=0
  for m in infron infron-turbo; do
    S=$(sisa $m); [ -z "$S" ] && continue; a=$(echo "$S" | head -1); x=$(MESIN=$m bash tools/massal.sh $a); h="$h $x"
    if [ -s reels/$a/out/r.txt ]; then maju=1; R=$(sisa $m); [ -n "$R" ] && MESIN=$m bash tools/massal.sh $R | cut -c1-200; fi
  done
  [ $maju = 1 ] && { echo "$(date +%d/%H:%M) sisa v4 $(sisa infron | wc -l), turbo $(sisa infron-turbo | wc -l)"; buntu=0; sleep 60; continue; }
  k=$(echo "$h" | cut -c1-160); [ "$k" != "$lalu" ] && { echo "$(date +%d/%H:%M) $h" | cut -c1-500; lalu="$k"; }
  # kunci mati atau saldo habis 6x berturut-turut: percuma diulang, berhenti supaya ketahuan
  if echo "$h" | grep -qiE "invalid.{0,12}(api.?key|token)|insufficient|disabled" && ! echo "$h" | grep -q quota_exceeded; then buntu=$((buntu+1)); [ $buntu -ge 6 ] && { echo "BERHENTI: kunci atau saldo bermasalah"; break; }; else buntu=0; fi
  sleep 600
done
