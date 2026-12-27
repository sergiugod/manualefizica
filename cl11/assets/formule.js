/* Clasa a XI-a: din fiecare formulă se poate exprima orice mărime care intră în ea (constantele universale nu se exprimă).
   Notația: [k] = mărime din IX.Q, {a¦b} = fracție, «a» = radical, %p.1% = simbol cu indice, ^2 sau ^(…) = putere, #n = număr, @ser@ = cuvânt în limba paginii. */
(() => {
  const FO = {
 "1-2": {
  "0": {
   "m": "[m] = [niu][Mm]",
   "Mm": "[Mm] = {[m]¦[niu]}",
   "Nm": "[Nm] = [niu][NA] = {[m]¦[Mm]}[NA]",
   "m0": "[m0] = {[Mm]¦[NA]} = {[m]¦[Nm]}"
  }
 },
 "1-4": {
  "0": {
   "nm": "[nm] = {3[pg]¦[m0][vT]^2} = {3[pg]¦2[etr]}",
   "m0": "[m0] = {3[pg]¦[nm][vT]^2}",
   "vT": "[vT] = «{3[pg]¦[nm][m0]}»",
   "etr": "[etr] = {3[pg]¦2[nm]}"
  }
 },
 "1-5": {
  "0": {
   "tg": "[tg] = [Tk] − 273"
  },
  "1": {
   "tg": "[tg] = {5¦9}([TF] − 32)"
  }
 },
 "1-6": {
  "0": {
   "m0": "[m0] = {2[etr]¦[vT]^2} = {3[kB][Tk]¦[vT]^2}",
   "vT": "[vT] = «{2[etr]¦[m0]}» = «{3[kB][Tk]¦[m0]}»",
   "Tk": "[Tk] = {2[etr]¦3[kB]} = {[m0][vT]^2¦3[kB]}"
  },
  "1": {
   "nm": "[nm] = {[pg]¦[kB][Tk]}",
   "Tk": "[Tk] = {[pg]¦[nm][kB]}"
  },
  "2": {
   "pg": "[pg] = {[m][Rg][Tk]¦[Mm][Vg]}",
   "Vg": "[Vg] = {[m][Rg][Tk]¦[Mm][pg]}",
   "m": "[m] = {[pg][Vg][Mm]¦[Rg][Tk]}",
   "Mm": "[Mm] = {[m][Rg][Tk]¦[pg][Vg]}",
   "Tk": "[Tk] = {[pg][Vg][Mm]¦[m][Rg]}",
   "rhoG": "[rhoG] = {[m]¦[Vg]} = {[pg][Mm]¦[Rg][Tk]}"
  },
  "3": {
   "Tk": "[Tk] = {[Mm][vT]^2¦3[Rg]}",
   "Mm": "[Mm] = {3[Rg][Tk]¦[vT]^2}"
  }
 },
 "1-7": {
  "0": {
   "%V.2%": "%V.2% = {%V.1%%T.2%¦%T.1%} (p = const)",
   "%p.2%": "%p.2% = {%p.1%%T.2%¦%T.1%} (V = const)",
   "%T.2%": "%T.2% = {%T.1%%V.2%¦%V.1%} (p = const); &nbsp; %T.2% = {%T.1%%p.2%¦%p.1%} (V = const)",
   "%V.1%": "%V.1% = {%T.1%%V.2%¦%T.2%} (p = const)",
   "%p.1%": "%p.1% = {%T.1%%p.2%¦%T.2%} (V = const)",
   "%T.1%": "%T.1% = {%V.1%%T.2%¦%V.2%} (p = const); &nbsp; %T.1% = {%p.1%%T.2%¦%p.2%} (V = const)"
  },
  "1": {
   "%p.1%": "%p.1% = {%p.2%%V.2%%T.1%¦%V.1%%T.2%}",
   "%V.1%": "%V.1% = {%p.2%%V.2%%T.1%¦%p.1%%T.2%}",
   "%T.1%": "%T.1% = {%p.1%%V.1%%T.2%¦%p.2%%V.2%}",
   "%p.2%": "%p.2% = {%p.1%%V.1%%T.2%¦%V.2%%T.1%}",
   "%V.2%": "%V.2% = {%p.1%%V.1%%T.2%¦%p.2%%T.1%}",
   "%T.2%": "%T.2% = {%p.2%%V.2%%T.1%¦%p.1%%V.1%}"
  }
 },
 "2-1": {
  "0": {
   "niu": "[niu] = {2[Ui]¦3[Rg][Tk]}",
   "Tk": "[Tk] = {2[Ui]¦3[niu][Rg]}",
   "m": "[m] = {2[Ui][Mm]¦3[Rg][Tk]}",
   "Mm": "[Mm] = {3[m][Rg][Tk]¦2[Ui]}"
  },
  "1": {
   "niu": "[niu] = {2Δ[Ui]¦3[Rg]Δ[Tk]}",
   "Δ[Tk]": "Δ[Tk] = {2Δ[Ui]¦3[niu][Rg]}"
  }
 },
 "2-2": {
  "0": {
   "pg": "[pg] = {Δ[Lgz]¦Δ[Vg]}",
   "Δ[Vg]": "Δ[Vg] = {Δ[Lgz]¦[pg]}"
  },
  "1": {
   "pg": "[pg] = {[Lgz]¦%V.2% − %V.1%}",
   "%V.1%": "%V.1% = %V.2% − {[Lgz]¦[pg]}",
   "%V.2%": "%V.2% = %V.1% + {[Lgz]¦[pg]}",
   "niu": "[niu] = {[Lgz]¦[Rg]Δ[Tk]}",
   "Δ[Tk]": "Δ[Tk] = {[Lgz]¦[niu][Rg]}"
  }
 },
 "2-3": {
  "0": {
   "Qc": "[Qc] = [m][cs]Δ[Tk]",
   "m": "[m] = {[Qc]¦[cs]Δ[Tk]}",
   "Δ[Tk]": "Δ[Tk] = {[Qc]¦[m][cs]}"
  },
  "1": {
   "Qc": "[Qc] = [niu][CM]Δ[Tk]",
   "niu": "[niu] = {[Qc]¦[CM]Δ[Tk]}",
   "Δ[Tk]": "Δ[Tk] = {[Qc]¦[niu][CM]}",
   "cs": "[cs] = {[CM]¦[Mm]}",
   "Mm": "[Mm] = {[CM]¦[cs]}"
  },
  "2": {
   "Qc": "[Qc] = [Cc]Δ[Tk]",
   "Δ[Tk]": "Δ[Tk] = {[Qc]¦[Cc]}",
   "m": "[m] = {[Cc]¦[cs]}",
   "cs": "[cs] = {[Cc]¦[m]}",
   "niu": "[niu] = {[Cc]¦[CM]}",
   "CM": "[CM] = {[Cc]¦[niu]}"
  }
 },
 "2-4": {
  "0": {
   "Δ[Ui]": "Δ[Ui] = [Qc] − [Lgz]",
   "Lgz": "[Lgz] = [Qc] − Δ[Ui]"
  },
  "1": {
   "CMV": "[CMV] = {Δ[Ui]¦[niu]Δ[Tk]}",
   "niu": "[niu] = {Δ[Ui]¦[CMV]Δ[Tk]}",
   "Δ[Tk]": "Δ[Tk] = {Δ[Ui]¦[niu][CMV]}"
  },
  "2": {
   "CMV": "[CMV] = [CMp] − [Rg]",
   "Rg": "[Rg] = [CMp] − [CMV]"
  }
 },
 "2-5": {
  "0": {
   "th": "[th] = {%m.1%%c.1%%t.1% + %m.2%%c.2%%t.2%¦%m.1%%c.1% + %m.2%%c.2%}",
   "%m.2%": "%m.2% = {%m.1%%c.1%(%t.1% − [th])¦%c.2%([th] − %t.2%)}",
   "%c.2%": "%c.2% = {%m.1%%c.1%(%t.1% − [th])¦%m.2%([th] − %t.2%)}",
   "%m.1%": "%m.1% = {%m.2%%c.2%([th] − %t.2%)¦%c.1%(%t.1% − [th])}",
   "%c.1%": "%c.1% = {%m.2%%c.2%([th] − %t.2%)¦%m.1%(%t.1% − [th])}",
   "%t.1%": "%t.1% = [th] + {%m.2%%c.2%([th] − %t.2%)¦%m.1%%c.1%}",
   "%t.2%": "%t.2% = [th] − {%m.1%%c.1%(%t.1% − [th])¦%m.2%%c.2%}"
  },
  "1": {
   "th": "[th] = {(%m.1%%c.1% + %C%)%t.1% + %m.2%%c.x%%t.2%¦%m.1%%c.1% + %C% + %m.2%%c.x%}",
   "%m.2%": "%m.2% = {(%m.1%%c.1% + %C%)([th] − %t.1%)¦%c.x%(%t.2% − [th])}",
   "%t.2%": "%t.2% = [th] + {(%m.1%%c.1% + %C%)([th] − %t.1%)¦%m.2%%c.x%}",
   "%C%": "%C% = {%m.2%%c.x%(%t.2% − [th])¦[th] − %t.1%} − %m.1%%c.1%",
   "%c.x%": "%c.x% = {(%m.1%%c.1% + %C%)([th] − %t.1%)¦%m.2%(%t.2% − [th])}",
   "%t.1%": "%t.1% = [th] − {%m.2%%c.x%(%t.2% − [th])¦%m.1%%c.1% + %C%}",
   "%m.1%": "%m.1% = {1¦%c.1%}⟮{%m.2%%c.x%(%t.2% − [th])¦[th] − %t.1%} − %C%⟯",
   "%c.1%": "%c.1% = {1¦%m.1%}⟮{%m.2%%c.x%(%t.2% − [th])¦[th] − %t.1%} − %C%⟯"
  }
 },
 "2-6": {
  "0": {
   "Lgz": "[Lgz] = [etm][Q1t] = [Q1t] − [Q2t]",
   "Q1t": "[Q1t] = {[Lgz]¦[etm]} = {[Q2t]¦1 − [etm]}",
   "Q2t": "[Q2t] = [Q1t](1 − [etm]) = [Q1t] − [Lgz]"
  }
 },
 "2-7": {
  "0": {
   "T1t": "[T1t] = {[T2t]¦1 − %η.max%}",
   "T2t": "[T2t] = [T1t](1 − %η.max%)"
  }
 },
 "2-9": {
  "0": {
   "%p.2%": "%p.2% = %p.1%⟮{%V.1%¦%V.2%}⟯^([gad])",
   "%V.2%": "%V.2% = %V.1%⟮{%p.1%¦%p.2%}⟯^(1/[gad])",
   "%T.2%": "%T.2% = %T.1%⟮{%V.1%¦%V.2%}⟯^([gad] − 1)",
   "gad": "[gad] = {lg(%p.1%/%p.2%)¦lg(%V.2%/%V.1%)}",
   "%p.1%": "%p.1% = %p.2%⟮{%V.2%¦%V.1%}⟯^([gad])",
   "%V.1%": "%V.1% = %V.2%⟮{%p.2%¦%p.1%}⟯^(1/[gad])",
   "%T.1%": "%T.1% = %T.2%⟮{%V.2%¦%V.1%}⟯^([gad] − 1)"
  }
 },
 "2-10": {
  "0": {
   "Lpr": "[Lpr] = {[Q2t]¦[epf]}",
   "Q2t": "[Q2t] = [epf][Lpr]",
   "Q1t": "[Q1t] = [Q2t] + [Lpr] = [Lpr](1 + [epf])"
  }
 },
 "3-2": {
  "0": {
   "Ls3": "|[Ls3]| = [sgs]|Δ[Ss]|",
   "Δ[Ss]": "|Δ[Ss]| = {|[Ls3]|¦[sgs]}"
  },
  "1": {
   "sgs": "[sgs] = {[Fs3]¦[lcn]}",
   "lcn": "[lcn] = {[Fs3]¦[sgs]}"
  },
  "2": {
   "sgs": "[sgs] = {[rhl][g][hc][rc]¦2}",
   "rc": "[rc] = {2[sgs]¦[rhl][g][hc]}",
   "rhl": "[rhl] = {2[sgs]¦[g][hc][rc]}"
  }
 },
 "3-4": {
  "0": {
   "dl": "[dl] = [epl][l0]",
   "l0": "[l0] = {[dl]¦[epl]}"
  },
  "1": {
   "Fd": "[Fd] = [smc][Sec]",
   "Sec": "[Sec] = {[Fd]¦[smc]}"
  },
  "2": {
   "Fd": "[Fd] = {[Ey][Sec]¦[l0]}[dl]",
   "dl": "[dl] = {[Fd][l0]¦[Ey][Sec]}",
   "Ey": "[Ey] = {[Fd][l0]¦[Sec][dl]}",
   "Sec": "[Sec] = {[Fd][l0]¦[Ey][dl]}",
   "l0": "[l0] = {[Ey][Sec][dl]¦[Fd]}"
  }
 },
 "3-5": {
  "0": {
   "V0d": "[V0d] = {%V%¦1 + [beV][tg]}",
   "beV": "[beV] = {%V% − [V0d]¦[V0d][tg]}",
   "tg": "[tg] = {%V% − [V0d]¦[V0d][beV]}"
  },
  "1": {
   "l0": "[l0] = {%l%¦1 + [alL][tg]}",
   "alL": "[alL] = {%l% − [l0]¦[l0][tg]}",
   "tg": "[tg] = {%l% − [l0]¦[l0][alL]}"
  }
 },
 "3-6": {
  "0": {
   "rha": "[rha] = {[phiu][rhs]¦100&nbsp;%}",
   "rhs": "[rhs] = {[rha]¦[phiu]} · 100&nbsp;%",
   "pv": "[pv] = {[phiu][psat]¦100&nbsp;%}",
   "psat": "[psat] = {[pv]¦[phiu]} · 100&nbsp;%"
  },
  "1": {
   "lamV": "[lamV] = {[Qc]¦[m]}",
   "m": "[m] = {[Qc]¦[lamV]}"
  }
 },
 "3-7": {
  "0": {
   "lamT": "[lamT] = {[Qc]¦[m]}",
   "m": "[m] = {[Qc]¦[lamT]}"
  }
 },
 "4-1": {
  "0": {
   "Ne": "[Ne] = {|[q]|¦[e]}"
  },
  "1": {
   "q1": "|[q1]| = {[F][epsr][r]^2¦[kc]|[q2]|}",
   "q2": "|[q2]| = {[F][epsr][r]^2¦[kc]|[q1]|}",
   "r": "[r] = «{[kc]|[q1]||[q2]|¦[epsr][F]}»",
   "epsr": "[epsr] = {[kc]|[q1]||[q2]|¦[F][r]^2}"
  }
 },
 "4-2": {
  "0": {
   "F": "[F] = [q0] · [E]",
   "q0": "[q0] = {[F]¦[E]}"
  },
  "1": {
   "Q": "|[Q]| = {[E][epsr][r]^2¦[kc]}",
   "r": "[r] = «{[kc]|[Q]|¦[epsr][E]}»",
   "epsr": "[epsr] = {[kc]|[Q]|¦[E][r]^2}"
  }
 },
 "4-3": {
  "0": {
   "Wp": "[Wp] = [q0] · [phi]",
   "q0": "[q0] = {[Wp]¦[phi]}"
  },
  "1": {
   "U": "[U] = {[L]¦[q0]} = [phi1] − [phi2]",
   "q0": "[q0] = {[L]¦[U]}",
   "phi1": "[phi1] = [phi2] + {[L]¦[q0]}",
   "phi2": "[phi2] = [phi1] − {[L]¦[q0]}"
  },
  "2": {
   "U": "[U] = [E] · [d]",
   "d": "[d] = {[U]¦[E]}"
  },
  "3": {
   "Q": "[Q] = {[phi][epsr][r]¦[kc]}",
   "r": "[r] = {[kc][Q]¦[epsr][phi]}",
   "epsr": "[epsr] = {[kc][Q]¦[phi][r]}"
  }
 },
 "4-5": {
  "0": {
   "E0": "[E0] = [epsr] · [E]",
   "epsr": "[epsr] = {[E0]¦[E]}"
  }
 },
 "4-6": {
  "0": {
   "q": "[q] = [C] · [U]",
   "U": "[U] = {[q]¦[C]}"
  },
  "1": {
   "S": "[S] = {[C][d]¦[eps0][epsr]}",
   "d": "[d] = {[eps0][epsr][S]¦[C]}",
   "epsr": "[epsr] = {[C][d]¦[eps0][S]}"
  },
  "2": {
   "C1": "@2c@ [C1] = [Cp] − [C2]",
   "C2": "@2c@ [C2] = [Cp] − [C1]"
  },
  "3": {
   "Cs": "@2c@ [Cs] = {[C1][C2]¦[C1] + [C2]}",
   "C1": "@2c@ [C1] = {[Cs][C2]¦[C2] − [Cs]}",
   "C2": "@2c@ [C2] = {[Cs][C1]¦[C1] − [Cs]}"
  }
 },
 "4-7": {
  "0": {
   "q": "[q] = {2[W]¦[U]} = «2[W][C]»",
   "U": "[U] = {2[W]¦[q]} = «{2[W]¦[C]}»",
   "C": "[C] = {2[W]¦[U]^2} = {[q]^2¦2[W]}"
  },
  "1": {
   "W": "[W] = [w] · [Vol]",
   "Vol": "[Vol] = {[W]¦[w]}",
   "E": "[E] = «{2[w]¦[eps0][epsr]}»",
   "epsr": "[epsr] = {2[w]¦[eps0][E]^2}"
  }
 },
 "4-9": {
  "0": {
   "Rs": "[Rs] = {[C]¦4π[eps0][epsr]}",
   "epsr": "[epsr] = {[C]¦4π[eps0][Rs]}"
  }
 },
 "4-10": {
  "0": {
   "q": "|[q]| = {[m][a]¦[E]}",
   "E": "[E] = {[m][a]¦|[q]|}",
   "m": "[m] = {|[q]|[E]¦[a]}"
  },
  "1": {
   "v0": "[v0] = «[v]^2 − {2[q][U]¦[m]}»",
   "U": "[U] = {[m]([v]^2 − [v0]^2)¦2[q]}",
   "q": "[q] = {[m]([v]^2 − [v0]^2)¦2[U]}",
   "m": "[m] = {2[q][U]¦[v]^2 − [v0]^2}"
  }
 },
 "5-1": {
  "0": {
   "Dq": "[Dq] = [I] · [Dt]",
   "Dt": "[Dt] = {[Dq]¦[I]}"
  },
  "1": {
   "Lsec": "[Lsec] = [emf] · [q]",
   "q": "[q] = {[Lsec]¦[emf]}"
  }
 },
 "5-2": {
  "0": {
   "U": "[U] = [I] · [Rr]",
   "Rr": "[Rr] = {[U]¦[I]}"
  },
  "1": {
   "rho": "[rho] = {[Rr] · [Sf]¦[lf]}",
   "lf": "[lf] = {[Rr] · [Sf]¦[rho]}",
   "Sf": "[Sf] = {[rho] · [lf]¦[Rr]}"
  },
  "2": {
   "R1": "[R1] = [Rsr] − [R2] − %R.3%",
   "R2": "[R2] = [Rsr] − [R1] − %R.3%",
   "%R.3%": "%R.3% = [Rsr] − [R1] − [R2]"
  },
  "3": {
   "Rpl": "[Rpl] = {[R1][R2]%R.3%¦[R1][R2] + [R1]%R.3% + [R2]%R.3%}",
   "R1": "[R1] = {1¦{1¦[Rpl]} − {1¦[R2]} − {1¦%R.3%}}",
   "R2": "[R2] = {1¦{1¦[Rpl]} − {1¦[R1]} − {1¦%R.3%}}",
   "%R.3%": "%R.3% = {1¦{1¦[Rpl]} − {1¦[R1]} − {1¦[R2]}}"
  },
  "4": {
   "I": "[I] = {[Lc]¦[U][t]}",
   "U": "[U] = {[Lc]¦[I][t]}",
   "t": "[t] = {[Lc]¦[I][U]}"
  },
  "5": {
   "I": "[I] = {[P]¦[U]}",
   "U": "[U] = {[P]¦[I]}",
   "Lc": "[Lc] = [P] · [t]",
   "t": "[t] = {[Lc]¦[P]}"
  },
  "6": {
   "I": "[I] = «{[Qj]¦[Rr][t]}»",
   "Rr": "[Rr] = {[Qj]¦[I]^2[t]}",
   "t": "[t] = {[Qj]¦[I]^2[Rr]}"
  },
  "7": {
   "emf": "[emf] = [I]([Rr] + [rin])",
   "Rr": "[Rr] = {[emf]¦[I]} − [rin]",
   "rin": "[rin] = {[emf]¦[I]} − [Rr]"
  }
 },
 "5-4": {
  "0": {
   "emf": "[emf] = {[I]([Rr] + #n[rin])¦#n} @ser@; &nbsp; [emf] = [I]⟮[Rr] + {[rin]¦#m}⟯ @par@",
   "Rr": "[Rr] = {#n[emf]¦[I]} − #n[rin] @ser@; &nbsp; [Rr] = {[emf]¦[I]} − {[rin]¦#m} @par@",
   "rin": "[rin] = {[emf]¦[I]} − {[Rr]¦#n} @ser@; &nbsp; [rin] = #m⟮{[emf]¦[I]} − [Rr]⟯ @par@",
   "#n": "#n = {[I][Rr]¦[emf] − [I][rin]} @ser@",
   "#m": "#m = {[I][rin]¦[emf] − [I][Rr]} @par@"
  }
 },
 "5-5": {
  "0": {
   "RA": "[RA] = [Rsh]([nf] − 1)",
   "nf": "[nf] = 1 + {[RA]¦[Rsh]}"
  },
  "1": {
   "RV": "[RV] = {[Rad]¦[nf] − 1}",
   "nf": "[nf] = 1 + {[Rad]¦[RV]}"
  }
 },
 "5-6": {
  "0": {
   "epsK": "[epsK] = {[DX]¦[Xm]}",
   "Xm": "[Xm] = {[DX]¦[epsK]}"
  }
 },
 "6-1": {
  "0": {
   "rho0": "[rho0] = {[rho]¦1 + [alT][tc]}",
   "alT": "[alT] = {[rho] − [rho0]¦[rho0][tc]}",
   "tc": "[tc] = {[rho] − [rho0]¦[alT][rho0]}"
  },
  "1": {
   "R0t": "[R0t] = {[Rr]¦1 + [alT][tc]}",
   "alT": "[alT] = {[Rr] − [R0t]¦[R0t][tc]}",
   "tc": "[tc] = {[Rr] − [R0t]¦[alT][R0t]}"
  }
 },
 "6-6": {
  "0": {
   "nc": "[nc] = {[I]¦[e][Sf][vdr]}",
   "Sf": "[Sf] = {[I]¦[nc][e][vdr]}",
   "vdr": "[vdr] = {[I]¦[nc][e][Sf]}"
  },
  "1": {
   "nc": "[nc] = {2[me]¦[rho][e]^2[tau]}",
   "tau": "[tau] = {2[me]¦[nc][e]^2[rho]}"
  }
 },
 "6-8": {
  "0": {
   "kel": "[kel] = {[mdep]¦[q]} = {[mdep]¦[I][t]}",
   "q": "[q] = {[mdep]¦[kel]} = [I][t]",
   "I": "[I] = {[mdep]¦[kel][t]}",
   "t": "[t] = {[mdep]¦[kel][I]}"
  },
  "1": {
   "Mm": "[Mm] = {[mdep][Fy][val]¦[I][t]}",
   "val": "[val] = {[Mm][I][t]¦[Fy][mdep]}",
   "I": "[I] = {[mdep][Fy][val]¦[Mm][t]}",
   "t": "[t] = {[mdep][Fy][val]¦[Mm][I]}"
  }
 },
 "6-9": {
  "0": {
   "E": "[E] = {[W0]¦[e][lmb]}",
   "lmb": "[lmb] = {[W0]¦[e][E]}"
  }
 }
};
  const LG = { ro: 0, ru: 1, en: 2 }[window.I18N ? window.I18N.limba : "ro"] || 0;
  const CV = { ser: ["(serie)", "(последовательно)", "(series)"], par: ["(paralel)", "(параллельно)", "(parallel)"], "2c": ["pentru două condensatoare:", "для двух конденсаторов:", "for two capacitors:"] };
  const citeste = (s) => {
    s = s.replace(/; &nbsp; /g, "<br>").replace(/@2c@ /g, "@2c@<br>").replace(/\((p|V) = const\)/g, "<small>(<i>$1</i> = const)</small>").replace(/⟮/g, '<span class="par">(</span>').replace(/⟯/g, '<span class="par">)</span>').replace(/%([A-Za-zη])\.(\w+)%/g, "<i>$1</i><sub>$2</sub>").replace(/%([A-Za-z])%/g, "<i>$1</i>").replace(/#(\w)/g, "$1").replace(/@(\w+)@/g, (_, k) => `<small>${CV[k][LG]}</small>`).replace(/\[(\w+)\]/g, (_, k) => IX.q(k));
    let a;
    do { a = s; s = s.replace(/\{([^{}¦]*)¦([^{}¦]*)\}/g, (_, x, y) => IX.fr(x, y)); } while (s !== a);
    s = s.replace(/«([^«»]*)»/g, (_, x) => IX.rad(x));
    return s.replace(/\^2/g, "<sup>2</sup>").replace(/\^\(((?:[^()]|\([^()]*\))*)\)/g, "<sup>$1</sup>");
  };
  const REF0 = window.REF;
  window.REF = () => {
    Object.entries(FO).forEach(([t, c]) => {
      const fb = MANUAL.teme[t].invata.filter((b) => b.t === "fbox");
      Object.entries(c).forEach(([i, f]) => {
        const b = fb[i]; b.forme = {}; b.semn = {}; b.f = `<span class="fbl fb0">${b.f.replace(/([;,]) (&nbsp;| ) /g, "$1 &nbsp;<br> ")}</span>`;
        Object.entries(f).forEach(([k, x]) => { b.forme[k] = `<span class="fbl">${citeste(x)}</span>`; b.semn[k] = IX.Q[k] ? IX.Q[k].s : citeste(k).replace(/ (data-q|tabindex)="[^"]*"/g, ""); });
      });
    });
    if (REF0) REF0();
  };
})();
