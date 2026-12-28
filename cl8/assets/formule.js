/* Din fiecare formulă se poate exprima orice mărime care intră în ea (constantele universale nu se exprimă). Aici sunt formele care lipseau din casete.
   Notația: [k] = mărime din IX.Q, {a¦b} = fracție, «a» = radical, %p.1% = simbol cu indice, ~max~ = indice, ^2 = putere. */
(() => {
  const FO = {
 "1-2": {
  "0": {
   "g": "[g] = {[Ep]¦[m] · [h]}"
  },
  "3": {
   "g": "[g] = {[v]~max~^2¦2 · [h]~max~}"
  }
 },
 "2-1": {
  "0": {
   "dtc": "[dtc] = [dTk]"
  },
  "1": {
   "%U.2%": "%U.2% = %U.1% + [Qc]",
   "%U.1%": "%U.1% = %U.2% − [Qc]"
  }
 },
 "2-2": {
  "1": {
   "Qc": "[Qc] = [Cc] · [dtc]",
   "dtc": "[dtc] = {[Qc]¦[Cc]}",
   "cs": "[cs] = {[Cc]¦[mc]}",
   "mc": "[mc] = {[Cc]¦[cs]}"
  }
 },
 "2-3": {
  "0": {
   "lt": "[lt] = {[Qc]¦[mc]}"
  },
  "1": {
   "lv": "[lv] = {[Qc]¦[mc]}"
  }
 },
 "2-4": {
  "0": {
   "Qc": "[Qc] = [qc] · [mc]"
  }
 },
 "2-5": {
  "0": {
   "Qt": "[Qt] = {[Lm]¦[eta]} = {[Qu]¦[eta]}",
   "qc": "[qc] = {[Lm]¦[eta] · [mc]}",
   "Qu": "[Qu] = [eta] · [Qt]"
  }
 },
 "3-4": {
  "1": {
   "%R.1%": "%R.1% = {[Re] · %R.2%¦%R.2% − [Re]}",
   "%R.2%": "%R.2% = {[Re] · %R.1%¦%R.1% − [Re]}"
  }
 },
 "3-5": {
  "0": {
   "Ue": "[Ue] = {[Le]¦[Ie] · [te]}",
   "Ie": "[Ie] = {[Le]¦[Ue] · [te]}"
  },
  "2": {
   "Ie": "[Ie] = «{[Qj]¦[Re] · [te]}»"
  }
 },
 "3-6": {
  "0": {
   "%L.sec%": "%L.sec% = [eps] · [qe]",
   "qe": "[qe] = {%L.sec%¦[eps]}"
  }
 },
 "4-2": {
  "0": {
   "g": "[g] = {[Gw]¦[mc]}"
  }
 }
};
  const EN = window.I18N && window.I18N.limba === "en";
  const citeste = (s) => {
    if (EN) s = s.replace("273,15", "273.15");
    s = s.replace(/⟮/g, "(").replace(/⟯/g, ")").replace(/%([A-Za-zη])\.(\w+)%/g, "<i>$1</i><sub>$2</sub>").replace(/\[(\w+)\]/g, (_, k) => IX.q(k)).replace(/~(\w+)~/g, "<sub>$1</sub>");
    let a;
    do { a = s; s = s.replace(/\{([^{}¦]*)¦([^{}¦]*)\}/g, (_, x, y) => IX.fr(x, y)); } while (s !== a);
    return "<span class=\"fbl\">" + s.replace(/«([^«»]*)»/g, (_, x) => IX.rad(x)).replace(/\^2/g, "<sup>2</sup>") + "</span>";
  };
  Object.entries(FO).forEach(([t, c]) => {
    const fb = window.MANUAL.teme[t].invata.filter((b) => b.t === "fbox");
    Object.entries(c).forEach(([i, f]) => {
      const b = fb[i], vechi = b.forme || {}, noi = {};
      b.semn = {}; Object.keys(f).forEach((k) => { noi[k] = citeste(f[k]); });
      /* ordinea din formulă: întâi mărimile din legendă, apoi simbolurile cu indice */
      b.forme = {}; [...b.q, ...Object.keys(vechi), ...Object.keys(noi)].forEach((k) => { const x = noi[k] || vechi[k]; if (x) b.forme[k] = x; });
      Object.keys(b.forme).forEach((k) => { b.semn[k] = IX.Q[k] ? IX.Q[k].s : citeste(k).replace(/<\/?span class="fbl">/, "").replace(/ (data-q|tabindex)="[^"]*"/g, ""); });
    });
  });
})();
