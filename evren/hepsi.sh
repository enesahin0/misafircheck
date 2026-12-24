#!/bin/bash
# 4 parça paralel: ./hepsi.sh <ada> <gün>
cd "$(dirname "$0")"; N=$(( ${1:-200} / 4 )); T=$(mktemp -d)
for i in 0 1 2 3; do HAM=1 node dene.js toplu $N ${2:-280} $(( i * N + 1 )) > $T/$i & done; wait
node -e '
const fs=require("fs"),P=[0,1,2,3].map(i=>JSON.parse(fs.readFileSync(process.argv[1]+"/"+i,"utf8").trim().split("\n").pop())),R=P.flatMap(p=>p.R),T={},C={};for(const p of P){for(const k in p.T)T[k]=(T[k]||0)+p.T[k];for(const k in p.C)C[k]=(C[k]||0)+p.C[k]}
const o=k=>(R.reduce((s,r)=>s+r[k],0)/R.length).toFixed(2),q=(k,p)=>R.map(r=>r[k]).sort((a,b)=>a-b)[Math.floor(p*(R.length-1))];
console.log(R.length+" ada, hata "+P.reduce((s,p)=>s+p.hata,0),"| nüfus ort",o("ort"),"en az %5:",q("min",.05),"en çok %95:",q("max",.95),"| 2 altına düşen",R.filter(r=>r.min<2).length);
console.log("küçük/hafta",o("l1"),"orta/hafta",o("l2"),"büyük/ay",o("l3"),"sessiz gün",o("sus"),"aynı cümle",o("tek"),"| doğum",o("dog"),"çocuk ölümü",o("coc"),"cinayet olan ada %"+(R.filter(r=>r.cin).length/R.length*100).toFixed(1));
console.log("bozuk",R.filter(r=>r.bos).slice(0,4).map(r=>r.i+": "+r.bos));
console.log(Object.entries(T).sort((a,b)=>b[1]-a[1]).map(([k,v])=>k+" "+(v/R.length).toFixed(1)+" %"+Math.round(C[k]/R.length*100)).join(", "));' $T; rm -r $T
