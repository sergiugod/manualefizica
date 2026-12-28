/* Din fiecare formulă se poate exprima orice mărime care intră în ea (constantele universale nu se exprimă). Aici sunt formele care lipseau din casete.
   Notația: [k] = mărime din IX.Q, {a¦b} = fracție, «a» = radical, %p.1% = simbol cu indice, ~max~ = indice, ^2 = putere. */
(() => {
  const FO = {
 "2-8": {
  "0": {
   "X": "%X.1% + %X.2% + … + %X.n% = [n] · [Xm]",
   "n": "[n] = {%X.1% + %X.2% + … + %X.n%¦[Xm]}"
  },
  "1": {
   "X": "%X.i% = [Xm] ± Δ%X.i%",
   "Xm": "[Xm] = %X.i% ± Δ%X.i%"
  },
  "2": {
   "dX": "Δ%X.1% + Δ%X.2% + … + Δ%X.n% = [n] · [dXm]",
   "n": "[n] = {Δ%X.1% + Δ%X.2% + … + Δ%X.n%¦[dXm]}"
  }
 },
 "3-2": {
  "0": {
   "g": "[g] = {[p]¦[rho] · [h]}"
  }
 },
 "3-3": {
  "0": {
   "rho": "[rho] = {[p0]¦[g] · [h]}",
   "g": "[g] = {[p0]¦[rho] · [h]}",
   "h": "[h] = {[p0]¦[rho] · [g]}"
  }
 },
 "3-6": {
  "1": {
   "g": "[g] = {[FA]¦[rhol] · [Vd]}"
  },
  "2": {
   "Vd": "[Vd] = [Vc] · {[rhoc]¦[rhol]}",
   "Vc": "[Vc] = [Vd] · {[rhol]¦[rhoc]}",
   "rhoc": "[rhoc] = [rhol] · {[Vd]¦[Vc]}",
   "rhol": "[rhol] = [rhoc] · {[Vc]¦[Vd]}"
  }
 },
 "4-3": {
  "1": {
   "g": "[g] = {[Ep]¦[m] · [h]}"
  }
 },
 "4-4": {
  "0": {
   "%E.c1%": "%E.c1% = %E.c2% + %E.p2% − %E.p1%",
   "%E.p1%": "%E.p1% = %E.c2% + %E.p2% − %E.c1%",
   "%E.c2%": "%E.c2% = %E.c1% + %E.p1% − %E.p2%",
   "%E.p2%": "%E.p2% = %E.c1% + %E.p1% − %E.c2%"
  }
 },
 "5-3": {
  "1": {
   "lp": "[lp] = [cf] · [h] = {[G] · [h]¦[F]}",
   "h": "[h] = {[lp]¦[cf]} = {[F] · [lp]¦[G]}"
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
