/* Din fiecare formulă se poate exprima orice mărime care intră în ea (constantele universale nu se exprimă). Aici sunt formele care lipseau din casete.
   Notația: [k] = mărime din IX.Q, {a¦b} = fracție, «a» = radical, %p.1% = simbol cu indice, ~max~ = indice, ^2 = putere. */
(() => {
  const FO = {
 "1-2": {
  "0": {
   "%n.2%": "%n.2% = [n21] · %n.1%",
   "%n.1%": "%n.1% = {%n.2%¦[n21]}",
   "[v]~1~": "[v]~1~ = [n21] · [v]~2~",
   "[v]~2~": "[v]~2~ = {[v]~1~¦[n21]}"
  }
 },
 "1-4": {
  "1": {
   "hob": "[hob] = {[Him]¦[bmr]} = {[Him] · [dob]¦[fim]}",
   "dob": "[dob] = {[fim]¦[bmr]} = {[hob] · [fim]¦[Him]}"
  }
 },
 "2-1": {
  "0": {
   "m2": "[m2] = {[F] · [r]^2¦[gam] · [m1]}"
  }
 },
 "2-3": {
  "2": {
   "M": "[M] = {[Gam] · ⟮[R] + [h]⟯^2¦[gam]}",
   "R": "[R] = «{[gam] · [M]¦[Gam]}» − [h]",
   "h": "[h] = «{[gam] · [M]¦[Gam]}» − [R]"
  }
 },
 "2-4": {
  "0": {
   "q2": "|[q2]| = {[F] · [r]^2¦[kc] · |[q1]|}"
  },
  "1": {
   "q1": "|[q1]| = {[F] · [epsr] · [r]^2¦[kc] · |[q2]|}",
   "q2": "|[q2]| = {[F] · [epsr] · [r]^2¦[kc] · |[q1]|}",
   "epsr": "[epsr] = {[kc] · |[q1]| · |[q2]|¦[F] · [r]^2}",
   "r": "[r] = «{[kc] · |[q1]| · |[q2]|¦[F] · [epsr]}»"
  }
 },
 "2-6": {
  "1": {
   "l": "[l] = {[F]¦[B] · [I]}"
  },
  "2": {
   "I1": "[I1] = {2π · [r] · [F]¦[mu0] · [I2] · [l]}",
   "I2": "[I2] = {2π · [r] · [F]¦[mu0] · [I1] · [l]}",
   "l": "[l] = {2π · [r] · [F]¦[mu0] · [I1] · [I2]}",
   "r": "[r] = {[mu0] · [I1] · [I2] · [l]¦2π · [F]}"
  }
 },
 "2-7": {
  "0": {
   "q": "[q] = {[FL]¦[v] · [B]}"
  }
 },
 "3-2": {
  "0": {
   "l": "[l] = {[c] · [t]¦2} = {[c]¦16 · [nrot]}",
   "t": "[t] = {2[l]¦[c]}"
  }
 },
 "3-10": {
  "1": {
   "kf": "[kf] = {[Ab]¦[D]}"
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
