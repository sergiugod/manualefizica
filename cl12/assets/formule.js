/* Clasa a XII-a: din fiecare formulă se poate exprima orice mărime care intră în ea (constantele universale nu se exprimă).
   Notația: [k] = mărime din IX.Q, {a¦b} = fracție, «a» = radical, %p.1% = simbol cu indice, ^2 sau ^(…) = putere, #n = număr, @ser@ = cuvânt în limba paginii. */
(() => {
  const FO = {
 "1-2": {
  "0": {
   "Fmax": "[Fmax] = [I] · [lcd] · [B]",
   "I": "[I] = {[Fmax]¦[lcd] · [B]}",
   "lcd": "[lcd] = {[Fmax]¦[I] · [B]}"
  },
  "1": {
   "I": "[I] = {[Fem]¦[lcd] · [B] · sin [alfa]}",
   "lcd": "[lcd] = {[Fem]¦[I] · [B] · sin [alfa]}",
   "B": "[B] = {[Fem]¦[I] · [lcd] · sin [alfa]}",
   "alfa": "sin [alfa] = {[Fem]¦[I] · [lcd] · [B]}"
  }
 },
 "1-3": {
  "0": {
   "qp": "|[qp]| = {[FLz]¦[vp] · [B] · sin [alfa]}",
   "vp": "[vp] = {[FLz]¦|[qp]| · [B] · sin [alfa]}",
   "B": "[B] = {[FLz]¦|[qp]| · [vp] · sin [alfa]}",
   "alfa": "sin [alfa] = {[FLz]¦|[qp]| · [vp] · [B]}"
  }
 },
 "1-4": {
  "0": {
   "m": "[m] = {|[qp]| · [B] · [rT]¦[vp]}",
   "vp": "[vp] = {|[qp]| · [B] · [rT]¦[m]}",
   "qp": "|[qp]| = {[m] · [vp]¦[B] · [rT]}",
   "B": "[B] = {[m] · [vp]¦|[qp]| · [rT]}"
  },
  "1": {
   "m": "[m] = {|[qp]| · [B] · [Trot]¦2π}",
   "qp": "|[qp]| = {2π · [m]¦[B] · [Trot]}",
   "B": "[B] = {2π · [m]¦|[qp]| · [Trot]}",
   "nuRot": "[nuRot] = {1¦[Trot]} = {|[qp]| · [B]¦2π · [m]}"
  },
  "2": {
   "E0f": "[E0f] = [vp] · [B0f]",
   "B0f": "[B0f] = {[E0f]¦[vp]}"
  }
 },
 "1-5": {
  "0": {
   "mur": "[mur] = {[B]¦[B0v]}",
   "B0v": "[B0v] = {[B]¦[mur]}"
  }
 },
 "1-6": {
  "0": {
   "B": "[B] = {[Phi]¦[Ssp] · cos α}",
   "Ssp": "[Ssp] = {[Phi]¦[B] · cos α}",
   "<i>α</i>": "cos α = {[Phi]¦[B] · [Ssp]}"
  },
  "1": {
   "DPhi": "|[DPhi]| = |[emfi]| · [Dt]",
   "Dt": "[Dt] = {|[DPhi]|¦|[emfi]|}",
   "Ii": "[Ii] = {|[emfi]|¦[Rcirc]}"
  },
  "2": {
   "B": "[B] = {[emfi]¦[lcd] · [vp] · sin α}",
   "lcd": "[lcd] = {[emfi]¦[B] · [vp] · sin α}",
   "vp": "[vp] = {[emfi]¦[B] · [lcd] · sin α}",
   "<i>α</i>": "sin α = {[emfi]¦[B] · [lcd] · [vp]}"
  }
 },
 "1-7": {
  "0": {
   "Lind": "[Lind] = {[Phi]¦[I]}",
   "I": "[I] = {[Phi]¦[Lind]}"
  },
  "1": {
   "Lind": "[Lind] = {|[emfa]| · [Dt]¦|[DI]|}",
   "DI": "|[DI]| = {|[emfa]| · [Dt]¦[Lind]}",
   "Dt": "[Dt] = {[Lind] · |[DI]|¦|[emfa]|}"
  }
 },
 "1-8": {
  "0": {
   "Lind": "[Lind] = {2[Wmag]¦[I]^2}",
   "I": "[I] = «{2[Wmag]¦[Lind]}»"
  }
 },
 "2-1": {
  "0": {
   "Ns": "[Ns] = {[Phi]¦[B] · [Ssp] · cos [omg][tt]}",
   "B": "[B] = {[Phi]¦[Ns] · [Ssp] · cos [omg][tt]}",
   "Ssp": "[Ssp] = {[Phi]¦[Ns] · [B] · cos [omg][tt]}",
   "omg": "cos [omg][tt] = {[Phi]¦[Ns] · [B] · [Ssp]}",
   "tt": "cos [omg][tt] = {[Phi]¦[Ns] · [B] · [Ssp]}"
  },
  "1": {
   "Ns": "[Ns] = {[emx]¦[B] · [Ssp] · [omg]}",
   "B": "[B] = {[emx]¦[Ns] · [Ssp] · [omg]}",
   "Ssp": "[Ssp] = {[emx]¦[Ns] · [B] · [omg]}",
   "omg": "[omg] = {[emx]¦[Ns] · [B] · [Ssp]}"
  },
  "2": {
   "emx": "[emx] = {[ei]¦sin [omg][tt]}",
   "omg": "sin [omg][tt] = {[ei]¦[emx]}",
   "tt": "sin [omg][tt] = {[ei]¦[emx]}"
  },
  "3": {
   "nuA": "[nuA] = {[omg]¦2π} = {1¦[Tca]}",
   "Tca": "[Tca] = {2π¦[omg]} = {1¦[nuA]}"
  },
  "4": {
   "emx": "[emx] = [Imx] · [Rtt]",
   "Rtt": "[Rtt] = {[emx]¦[Imx]}"
  },
  "5": {
   "ppl": "[ppl] = {[nuA]¦[nrt]}",
   "nrt": "[nrt] = {[nuA]¦[ppl]}"
  }
 },
 "2-2": {
  "0": {
   "Imx": "[Imx] = «2» · [Ief]"
  },
  "1": {
   "Umx": "[Umx] = «2» · [Uef]"
  },
  "2": {
   "Uef": "[Uef] = [Ief] · [Rca]",
   "Rca": "[Rca] = {[Uef]¦[Ief]}"
  },
  "3": {
   "Ief": "[Ief] = «{[Qca]¦[Rca] · [Dtc]}»",
   "Rca": "[Rca] = {[Qca]¦[Ief]^2 · [Dtc]}",
   "Dtc": "[Dtc] = {[Qca]¦[Ief]^2 · [Rca]}"
  }
 },
 "2-3": {
  "0": {
   "omg": "[omg] = {[XLa]¦[Lind]}",
   "Lind": "[Lind] = {[XLa]¦[omg]} = {[XLa]¦2π · [nuA]}",
   "nuA": "[nuA] = {[XLa]¦2π · [Lind]}"
  },
  "1": {
   "omg": "[omg] = {1¦[XCa] · [C]}",
   "C": "[C] = {1¦[omg] · [XCa]} = {1¦2π · [nuA] · [XCa]}",
   "nuA": "[nuA] = {1¦2π · [XCa] · [C]}"
  },
  "2": {
   "Rca": "[Rca] = «[Zim]^2 − ⟮[XLa] − [XCa]⟯^2»",
   "XLa": "[XLa] = [XCa] ± «[Zim]^2 − [Rca]^2»",
   "XCa": "[XCa] = [XLa] ± «[Zim]^2 − [Rca]^2»"
  },
  "3": {
   "Uef": "[Uef] = [Ief] · [Zim]",
   "Zim": "[Zim] = {[Uef]¦[Ief]}"
  },
  "4": {
   "Rca": "[Rca] = {[XLa] − [XCa]¦@tg@ [phz]}",
   "XLa": "[XLa] = [XCa] + [Rca] · @tg@ [phz]",
   "XCa": "[XCa] = [XLa] − [Rca] · @tg@ [phz]"
  },
  "5": {
   "Lind": "[Lind] = {1¦4π^2 · [nur]^2 · [C]}",
   "C": "[C] = {1¦4π^2 · [nur]^2 · [Lind]}"
  },
  "6": {
   "Rca": "[Rca] = {1¦[Qfc]} «{[Lind]¦[C]}»",
   "Lind": "[Lind] = [Qfc]^2 · [Rca]^2 · [C]",
   "C": "[C] = {[Lind]¦[Qfc]^2 · [Rca]^2}"
  }
 },
 "2-4": {
  "0": {
   "Uef": "[Uef] = {[Pac]¦[Ief] · cos [phz]}",
   "Ief": "[Ief] = {[Pac]¦[Uef] · cos [phz]}",
   "phz": "cos [phz] = {[Pac]¦[Uef] · [Ief]}"
  },
  "1": {
   "Ief": "[Ief] = «{[Pac]¦[Rca]}»",
   "Rca": "[Rca] = {[Pac]¦[Ief]^2}"
  },
  "2": {
   "Uef": "[Uef] = {[Prr]¦[Ief] · sin [phz]}",
   "Ief": "[Ief] = {[Prr]¦[Uef] · sin [phz]}",
   "phz": "sin [phz] = {[Prr]¦[Uef] · [Ief]}"
  },
  "3": {
   "Uef": "[Uef] = {[Pap]¦[Ief]}",
   "Ief": "[Ief] = {[Pap]¦[Uef]}"
  },
  "4": {
   "Pac": "[Pac] = «[Pap]^2 − [Prr]^2»",
   "Prr": "[Prr] = «[Pap]^2 − [Pac]^2»"
  },
  "5": {
   "Pac": "[Pac] = [Pap] · cos [phz]",
   "Pap": "[Pap] = {[Pac]¦cos [phz]}",
   "Rca": "[Rca] = [Zim] · cos [phz]",
   "Zim": "[Zim] = {[Rca]¦cos [phz]}"
  }
 },
 "2-5": {
  "0": {
   "Ptr": "[Ptr] = [Uef] · [Ief]",
   "Uef": "[Uef] = {[Ptr]¦[Ief]}"
  },
  "1": {
   "rln": "[rln] = {[Rln] · [Sln]¦2[lln]}",
   "lln": "[lln] = {[Rln] · [Sln]¦2[rln]}",
   "Sln": "[Sln] = {2[rln] · [lln]¦[Rln]}"
  },
  "2": {
   "Rln": "[Rln] = {[dPl]¦[Ief]^2}",
   "Ief": "[Ief] = «{[dPl]¦[Rln]}»",
   "Ptr": "[Ptr] = [Uef] · «{[dPl]¦[Rln]}»",
   "Uef": "[Uef] = [Ptr] · «{[Rln]¦[dPl]}»"
  },
  "3": {
   "Ua1": "[Ua1] = [Ua2] · {[Ns1]¦[Ns2]} = [Ktr] · [Ua2]",
   "Ua2": "[Ua2] = [Ua1] · {[Ns2]¦[Ns1]} = {[Ua1]¦[Ktr]}",
   "Ns1": "[Ns1] = [Ns2] · {[Ua1]¦[Ua2]} = [Ktr] · [Ns2]",
   "Ns2": "[Ns2] = [Ns1] · {[Ua2]¦[Ua1]} = {[Ns1]¦[Ktr]}",
   "Ktr": "[Ktr] = {[Ua1]¦[Ua2]} = {[Ns1]¦[Ns2]}"
  },
  "4": {
   "Ia1": "[Ia1] = {[Ua2] · [Ia2]¦[Ua1]}",
   "Ia2": "[Ia2] = {[Ua1] · [Ia1]¦[Ua2]}",
   "Ua1": "[Ua1] = {[Ua2] · [Ia2]¦[Ia1]}",
   "Ua2": "[Ua2] = {[Ua1] · [Ia1]¦[Ia2]}"
  },
  "5": {
   "Pp2": "[Pp2] = [etr] · [Pp1] = [Pp1] − [dPl]",
   "Pp1": "[Pp1] = {[Pp2]¦[etr]} = [Pp2] + [dPl]",
   "dPl": "[dPl] = [Pp1] − [Pp2] = ⟮1 − [etr]⟯ · [Pp1]"
  }
 },
 "3-1": {
  "0": {
   "qos": "[qos] = «2[Cos] · ⟮[Wto] − {[Los] · [ios]^2¦2}⟯»",
   "ios": "[ios] = «{2[Wto]¦[Los]} − {[qos]^2¦[Los] · [Cos]}»",
   "Cos": "[Cos] = {[qos]^2¦2[Wto] − [Los] · [ios]^2}",
   "Los": "[Los] = {2[Wto]¦[ios]^2} − {[qos]^2¦[Cos] · [ios]^2}"
  },
  "1": {
   "qom": "[qom] = [iom] · «[Los] · [Cos]»",
   "iom": "[iom] = {[qom]¦«[Los] · [Cos]»}",
   "Los": "[Los] = {[qom]^2¦[Cos] · [iom]^2}",
   "Cos": "[Cos] = {[qom]^2¦[Los] · [iom]^2}"
  },
  "2": {
   "Los": "[Los] = {[Tos]^2¦4π^2 · [Cos]}",
   "Cos": "[Cos] = {[Tos]^2¦4π^2 · [Los]}"
  },
  "3": {
   "Tos": "[Tos] = {1¦[nos]} = 2π · «[Los] · [Cos]»",
   "Los": "[Los] = {1¦4π^2 · [nos]^2 · [Cos]}",
   "Cos": "[Cos] = {1¦4π^2 · [nos]^2 · [Los]}"
  }
 },
 "3-3": {
  "0": {
   "epv": "[epv] = {[cvd]^2¦[vun]^2 · [muv]}",
   "muv": "[muv] = {[cvd]^2¦[vun]^2 · [epv]}"
  },
  "1": {
   "vun": "[vun] = {[lmb]¦[Tos]} = [lmb] · [nos]",
   "Tos": "[Tos] = {[lmb]¦[vun]}",
   "nos": "[nos] = {[vun]¦[lmb]}"
  },
  "2": {
   "nos": "[nos] = {[cvd]¦[lmb]}"
  }
 },
 "3-4": {
  "0": {
   "lmb": "[lmb] = {[cvd]¦[nos]}"
  }
 },
 "3-5": {
  "0": {
   "tec": "[tec] = {2[drd]¦[cvd]}"
  },
  "1": {
   "Los": "[Los] = {1¦4π^2 · [nos]^2 · [Cos]}",
   "Cos": "[Cos] = {1¦4π^2 · [nos]^2 · [Los]}"
  }
 },
 "3-6": {
  "0": {
   "vun": "[vun] = {[cvd]¦[nab]}"
  }
 },
 "3-7": {
  "0": {
   "nab": "[nab] = {[dop]¦[dge]}",
   "dge": "[dge] = {[dop]¦[nab]}"
  },
  "1": {
   "mod": "[mod] = {[dif]¦[lmb]}",
   "lmb": "[lmb] = {[dif]¦[mod]}"
  },
  "2": {
   "mod": "[mod] = {[dif]¦[lmb]} − {1¦2}",
   "lmb": "[lmb] = {2[dif]¦2[mod] + 1}"
  },
  "3": {
   "mod": "[mod] = {[ymx] · [dfa]¦[lmb] · [Dec]}",
   "lmb": "[lmb] = {[ymx] · [dfa]¦[mod] · [Dec]}",
   "Dec": "[Dec] = {[ymx] · [dfa]¦[mod] · [lmb]}",
   "dfa": "[dfa] = {[mod] · [lmb] · [Dec]¦[ymx]}"
  },
  "4": {
   "lmb": "[lmb] = {[ifr] · [dfa]¦[Dec]}",
   "Dec": "[Dec] = {[ifr] · [dfa]¦[lmb]}",
   "dfa": "[dfa] = {[lmb] · [Dec]¦[ifr]}"
  },
  "5": {
   "nab": "[nab] = {2[dif] − [lmb]¦4[gpl]}",
   "gpl": "[gpl] = {2[dif] − [lmb]¦4[nab]}",
   "lmb": "[lmb] = 2[dif] − 4[nab] · [gpl]"
  },
  "6": {
   "mod": "[mod] = {[rNw]^2¦[Rcl] · [lmb]} + {1¦2}",
   "Rcl": "[Rcl] = {2[rNw]^2¦⟮2[mod] − 1⟯ · [lmb]}",
   "lmb": "[lmb] = {2[rNw]^2¦⟮2[mod] − 1⟯ · [Rcl]}"
  },
  "7": {
   "mod": "[mod] = {[rNw]^2¦[Rcl] · [lmb]}",
   "Rcl": "[Rcl] = {[rNw]^2¦[mod] · [lmb]}",
   "lmb": "[lmb] = {[rNw]^2¦[mod] · [Rcl]}"
  }
 },
 "3-8": {
  "0": {
   "nzg": "[nzg] = {1¦[dre]}"
  },
  "1": {
   "dre": "[dre] = {[mod] · [lmb]¦sin [phd]}",
   "phd": "sin [phd] = {[mod] · [lmb]¦[dre]}",
   "mod": "[mod] = {[dre] · sin [phd]¦[lmb]}",
   "lmb": "[lmb] = {[dre] · sin [phd]¦[mod]}"
  },
  "2": {
   "dre": "[dre] = {[mod] · [lmb] · [Dec]¦[ldi]}",
   "ldi": "[ldi] = {[mod] · [lmb] · [Dec]¦[dre]}",
   "mod": "[mod] = {[dre] · [ldi]¦[lmb] · [Dec]}",
   "Dec": "[Dec] = {[dre] · [ldi]¦[mod] · [lmb]}"
  }
 },
 "3-9": {
  "0": {
   "Ip0": "[Ip0] = {[Ipt]¦cos^2 [phm]}",
   "phm": "cos [phm] = «{[Ipt]¦[Ip0]}»"
  },
  "1": {
   "Ixa": "[Ixa] = [Ina] · {1 + [Pgr]¦1 − [Pgr]}",
   "Ina": "[Ina] = [Ixa] · {1 − [Pgr]¦1 + [Pgr]}"
  },
  "2": {
   "n2r": "[n2r] = [n1r] · @tg@ [ibr]",
   "n1r": "[n1r] = {[n2r]¦@tg@ [ibr]}"
  }
 },
 "3-10": {
  "0": {
   "I1r": "[I1r] = [I2r] · {[l2r]^(4)¦[l1r]^(4)}",
   "I2r": "[I2r] = [I1r] · {[l1r]^(4)¦[l2r]^(4)}",
   "l1r": "[l1r] = [l2r] · ⟮{[I2r]¦[I1r]}⟯^(1/4)",
   "l2r": "[l2r] = [l1r] · ⟮{[I1r]¦[I2r]}⟯^(1/4)"
  }
 },
 "4-1": {
  "0": {
   "xSp": "[xSp] = [xSs] − [uSS] · [tSs]",
   "uSS": "[uSS] = {[xSs] − [xSp]¦[tSs]}",
   "tSs": "[tSs] = {[xSs] − [xSp]¦[uSS]}"
  },
  "1": {
   "vxP": "[vxP] = [vxS] − [uSS]",
   "uSS": "[uSS] = [vxS] − [vxP]"
  }
 },
 "4-2": {
  "0": {
   "tap": "[tap] = [tau] · «1 − {[uSS]^2¦[cvd]^2}»",
   "uSS": "[uSS] = [cvd] · «1 − {[tap]^2¦[tau]^2}»",
   "cvd": "[cvd] = {[uSS]¦«1 − {[tap]^2¦[tau]^2}»}"
  },
  "1": {
   "lSp": "[lSp] = {[lSs]¦«1 − {[uSS]^2¦[cvd]^2}»}",
   "uSS": "[uSS] = [cvd] · «1 − {[lSs]^2¦[lSp]^2}»",
   "cvd": "[cvd] = {[uSS]¦«1 − {[lSs]^2¦[lSp]^2}»}"
  }
 },
 "4-3": {
  "0": {
   "xSp": "[xSp] = [xSs] · «1 − {[uSS]^2¦[cvd]^2}» − [uSS] · [tSp]",
   "tSp": "[tSp] = {[xSs] · «1 − {[uSS]^2¦[cvd]^2}» − [xSp]¦[uSS]}",
   "uSS": "[uSS] = {[xSs] · «[tSp]^2 + {[xSs]^2 − [xSp]^2¦[cvd]^2}» − [xSp] · [tSp]¦[tSp]^2 + {[xSs]^2¦[cvd]^2}}"
  },
  "1": {
   "tSp": "[tSp] = [tSs] · «1 − {[uSS]^2¦[cvd]^2}» − {[uSS] · [xSp]¦[cvd]^2}",
   "xSp": "[xSp] = {[cvd]^2¦[uSS]} · ⟮[tSs] · «1 − {[uSS]^2¦[cvd]^2}» − [tSp]⟯",
   "uSS": "[uSS] = [cvd]^2 · {[tSs] · «[xSp]^2 + [cvd]^2 · ⟮[tSs]^2 − [tSp]^2⟯» − [tSp] · [xSp]¦[xSp]^2 + [cvd]^2 · [tSs]^2}"
  },
  "2": {
   "vxP": "[vxP] = {[vxS] − [uSS]¦1 − {[uSS] · [vxS]¦[cvd]^2}}",
   "uSS": "[uSS] = {[vxS] − [vxP]¦1 − {[vxP] · [vxS]¦[cvd]^2}}",
   "cvd": "[cvd] = «{[uSS] · [vxP] · [vxS]¦[uSS] + [vxP] − [vxS]}»"
  }
 },
 "4-4": {
  "0": {
   "m0r": "[m0r] = [mrl] · «1 − {[vpr]^2¦[cvd]^2}»",
   "vpr": "[vpr] = [cvd] · «1 − {[m0r]^2¦[mrl]^2}»",
   "cvd": "[cvd] = {[vpr]¦«1 − {[m0r]^2¦[mrl]^2}»}"
  },
  "1": {
   "m0r": "[m0r] = {[prl]¦[vpr]} · «1 − {[vpr]^2¦[cvd]^2}»",
   "vpr": "[vpr] = {[prl] · [cvd]¦«[prl]^2 + [m0r]^2 · [cvd]^2»}",
   "cvd": "[cvd] = {[vpr]¦«1 − {[m0r]^2 · [vpr]^2¦[prl]^2}»}"
  },
  "2": {
   "mrl": "[mrl] = {[Etr]¦[cvd]^2}",
   "cvd": "[cvd] = «{[Etr]¦[mrl]}»"
  },
  "3": {
   "dMr": "[dMr] = {[dEr]¦[cvd]^2}",
   "cvd": "[cvd] = «{[dEr]¦[dMr]}»"
  },
  "4": {
   "Etr": "[Etr] = [E0r] + [Ekr]",
   "E0r": "[E0r] = [Etr] − [Ekr]"
  },
  "5": {
   "m0r": "[m0r] = {[Ekr]¦[cvd]^2 · ⟮{1¦«1 − {[vpr]^2¦[cvd]^2}»} − 1⟯}",
   "vpr": "[vpr] = [cvd] · «1 − {1¦⟮1 + {[Ekr]¦[m0r] · [cvd]^2}⟯^2}»"
  },
  "6": {
   "E0r": "[E0r] = «[Etr]^2 − [prl]^2 · [cvd]^2»",
   "prl": "[prl] = {«[Etr]^2 − [E0r]^2»¦[cvd]}",
   "cvd": "[cvd] = {«[Etr]^2 − [E0r]^2»¦[prl]}"
  }
 },
 "5-1": {
  "0": {
   "hpl": "[hpl] = {[eqv]¦[nos]}",
   "nos": "[nos] = {[eqv]¦[hpl]}"
  },
  "1": {
   "hpl": "[hpl] = {[eqv] · [lmb]¦[cvd]}",
   "cvd": "[cvd] = {[eqv] · [lmb]¦[hpl]}",
   "lmb": "[lmb] = {[hpl] · [cvd]¦[eqv]}"
  }
 },
 "5-2": {
  "0": {
   "Nte": "[Nte] = {[Isa]¦[esr]}",
   "esr": "[esr] = {[Isa]¦[Nte]}"
  },
  "1": {
   "esr": "[esr] = {[Ekm]¦[Ufr]}",
   "Ufr": "[Ufr] = {[Ekm]¦[esr]}"
  },
  "2": {
   "hpl": "[hpl] = [pf5] · [lmb]",
   "lmb": "[lmb] = {[hpl]¦[pf5]}"
  },
  "3": {
   "hpl": "[hpl] = {[mf5] · [cvd]^2¦[nos]}",
   "nos": "[nos] = {[mf5] · [cvd]^2¦[hpl]}",
   "cvd": "[cvd] = «{[hpl] · [nos]¦[mf5]}»"
  },
  "4": {
   "Lex": "[Lex] = [hpl] · [nos] − [Ekm]",
   "nos": "[nos] = {[Ekm] + [Lex]¦[hpl]}",
   "hpl": "[hpl] = {[Ekm] + [Lex]¦[nos]}"
  },
  "5": {
   "Lex": "[Lex] = [hpl] · [nu0]",
   "hpl": "[hpl] = {[Lex]¦[nu0]}"
  }
 },
 "5-3": {
  "0": {
   "Rrf": "[Rrf] = {[prL]¦[wEn]} − 1",
   "wEn": "[wEn] = {[prL]¦1 + [Rrf]}"
  },
  "1": {
   "Ilu": "[Ilu] = [wEn] · [cvd]",
   "cvd": "[cvd] = {[Ilu]¦[wEn]}"
  }
 },
 "5-4": {
  "0": {
   "hpl": "[hpl] = [lBr] · [mpr] · [vmp]",
   "mpr": "[mpr] = {[hpl]¦[lBr] · [vmp]}",
   "vmp": "[vmp] = {[hpl]¦[lBr] · [mpr]}"
  },
  "1": {
   "hpl": "[hpl] = [lBr] · «2 · [mel] · [esr] · [Uac]»",
   "Uac": "[Uac] = {[hpl]^2¦2 · [mel] · [esr] · [lBr]^2}",
   "mel": "[mel] = {[hpl]^2¦2 · [esr] · [Uac] · [lBr]^2}",
   "esr": "[esr] = {[hpl]^2¦2 · [mel] · [Uac] · [lBr]^2}"
  },
  "2": {
   "thB": "sin [thB] = {[mod] · [lBr]¦2 · [dcr]}",
   "dcr": "[dcr] = {[mod] · [lBr]¦2 · sin [thB]}",
   "lBr": "[lBr] = {2 · [dcr] · sin [thB]¦[mod]}",
   "mod": "[mod] = {2 · [dcr] · sin [thB]¦[lBr]}"
  }
 },
 "6-1": {
  "0": {
   "Eel": "[Eel] = [vfl] · [Bm6]",
   "Bm6": "[Bm6] = {[Eel]¦[vfl]}"
  }
 },
 "6-2": {
  "0": {
   "Zat": "[Zat] = {[qnu]¦[esr]}",
   "esr": "[esr] = {[qnu]¦[Zat]}"
  },
  "1": {
   "Eal": "[Eal] = {2 · [kC6] · [Zat] · [esr]^2¦[rmn]}",
   "Zat": "[Zat] = {[rmn] · [Eal]¦2 · [kC6] · [esr]^2}",
   "esr": "[esr] = «{[rmn] · [Eal]¦2 · [kC6] · [Zat]}»",
   "kC6": "[kC6] = {[rmn] · [Eal]¦2 · [Zat] · [esr]^2}"
  }
 },
 "6-3": {
  "0": {
   "Enn": "[Enn] = [Emm] + [hpl] · [nos]",
   "Emm": "[Emm] = [Enn] − [hpl] · [nos]",
   "hpl": "[hpl] = {[Enn] − [Emm]¦[nos]}"
  },
  "1": {
   "E1b": "[E1b] = [Enn] · [nqn]^2",
   "nqn": "[nqn] = «{[E1b]¦[Enn]}»"
  },
  "2": {
   "vqe": "[vqe] = {[nqn] · [hpl]¦2 · π · [mel] · [rqo]}",
   "rqo": "[rqo] = {[nqn] · [hpl]¦2 · π · [mel] · [vqe]}",
   "nqn": "[nqn] = {2 · π · [mel] · [vqe] · [rqo]¦[hpl]}",
   "mel": "[mel] = {[nqn] · [hpl]¦2 · π · [vqe] · [rqo]}",
   "hpl": "[hpl] = {2 · π · [mel] · [vqe] · [rqo]¦[nqn]}"
  },
  "3": {
   "rqo": "[rqo] = {[nqn] · [lBr]¦2 · π}",
   "nqn": "[nqn] = {2 · π · [rqo]¦[lBr]}",
   "lBr": "[lBr] = {2 · π · [rqo]¦[nqn]}"
  },
  "4": {
   "r1b": "[r1b] = {[rnn]¦[nqn]^2}",
   "nqn": "[nqn] = «{[rnn]¦[r1b]}»"
  },
  "5": {
   "Ryd": "[Ryd] = {[nos]¦{1¦[mqn]^2} − {1¦[nqn]^2}}",
   "nqn": "[nqn] = {1¦«{1¦[mqn]^2} − {[nos]¦[Ryd]}»}",
   "mqn": "[mqn] = {1¦«{1¦[nqn]^2} + {[nos]¦[Ryd]}»}"
  }
 },
 "6-4": {
  "0": {
   "E2l": "[E2l] = [E1l] + [hpl] · [nos]",
   "E1l": "[E1l] = [E2l] − [hpl] · [nos]",
   "hpl": "[hpl] = {[E2l] − [E1l]¦[nos]}"
  },
  "1": {
   "Wim": "[Wim] = [Pim] · [tim]",
   "tim": "[tim] = {[Wim]¦[Pim]}"
  }
 },
 "7-1": {
  "0": {
   "Zat": "[Zat] = {[qnu]¦[esr]}",
   "esr": "[esr] = {[qnu]¦[Zat]}"
  },
  "1": {
   "Anm": "[Anm] = [Zat] + [Nnt]",
   "Zat": "[Zat] = [Anm] − [Nnt]"
  },
  "2": {
   "arp": "[arp] = {[rnc]¦[Anm]^(1/3)}",
   "Anm": "[Anm] = ⟮{[rnc]¦[arp]}⟯^(3)"
  }
 },
 "7-2": {
  "0": {
   "mat": "[mat] = [Zat][mHa] + ([Anm] − [Zat])[mno] − [dmn]",
   "mHa": "[mHa] = {[dmn] + [mat] − ([Anm] − [Zat])[mno]¦[Zat]}",
   "mno": "[mno] = {[dmn] + [mat] − [Zat][mHa]¦[Anm] − [Zat]}",
   "Anm": "[Anm] = [Zat] + {[dmn] + [mat] − [Zat][mHa]¦[mno]}"
  },
  "1": {
   "dmn": "[dmn] = {[Elg]¦[cvd]^2}"
  },
  "2": {
   "Elg": "[Elg] = [Eln] · [Anm]",
   "Anm": "[Anm] = {[Elg]¦[Eln]}"
  }
 },
 "7-3": {
  "0": {
   "A1s": "[A1s] = [A2s] + 4[nal]",
   "A2s": "[A2s] = [A1s] − 4[nal]"
  },
  "1": {
   "nal": "[nal] = {[nbe] + [Z1s] − [Z2s]¦2}",
   "Z1s": "[Z1s] = [Z2s] + 2[nal] − [nbe]",
   "Z2s": "[Z2s] = [Z1s] − 2[nal] + [nbe]"
  },
  "2": {
   "N0r": "[N0r] = [Nrd] · 2^([trd]/[Thm])",
   "trd": "[trd] = [Thm] · {lg([N0r]/[Nrd])¦lg(2)}",
   "Thm": "[Thm] = [trd] · {lg(2)¦lg([N0r]/[Nrd])}"
  },
  "3": {
   "Thm": "[Thm] = {ln 2¦[lmr]}"
  }
 },
 "7-4": {
  "0": {
   "min7": "[min7] = [mfi7] + {[Qre]¦[cvd]^2}",
   "mfi7": "[mfi7] = [min7] − {[Qre]¦[cvd]^2}"
  },
  "1": {
   "mco": "[mco] = {[Efi] · [Anm] · [uam]¦[Qre]}",
   "Qre": "[Qre] = {[Efi] · [Anm] · [uam]¦[mco]}",
   "Anm": "[Anm] = {[mco] · [Qre]¦[Efi] · [uam]}"
  }
 },
 "7-5": {
  "0": {
   "vpa": "[vpa] = {[qsp] · [Bcw] · [rcu]¦[mpa]}",
   "mpa": "[mpa] = {[qsp] · [Bcw] · [rcu]¦[vpa]}",
   "qsp": "[qsp] = {[mpa] · [vpa]¦[Bcw] · [rcu]}",
   "Bcw": "[Bcw] = {[mpa] · [vpa]¦[qsp] · [rcu]}"
  },
  "1": {
   "rcu": "[rcu] = {«2 · [mpa] · [Ecp]»¦[qsp] · [Bcw]}",
   "Bcw": "[Bcw] = {«2 · [mpa] · [Ecp]»¦[qsp] · [rcu]}",
   "qsp": "[qsp] = {«2 · [mpa] · [Ecp]»¦[Bcw] · [rcu]}",
   "mpa": "[mpa] = {[qsp]^2 · [Bcw]^2 · [rcu]^2¦2 · [Ecp]}"
  }
 },
 "7-6": {
  "0": {
   "Eab": "[Eab] = [Ddo] · [mcp]",
   "mcp": "[mcp] = {[Eab]¦[Ddo]}"
  }
 },
 "7-7": {
  "0": {
   "mpr": "[mpr] = {[Ean]¦2 · [cvd]^2}"
  }
 },
 "8-1": {
  "0": {
   "Fob": "[Fob] = [Gtl] · [foc]",
   "foc": "[foc] = {[Fob]¦[Gtl]}"
  },
  "1": {
   "Dob": "[Dob] = [dpu] · «[kli]»",
   "dpu": "[dpu] = {[Dob]¦«[kli]»}"
  }
 },
 "8-2": {
  "0": {
   "hal": "[hal] = 90° − [zzn]"
  },
  "1": {
   "fiL": "[fiL] = 90° − [hSo] + [deS]",
   "deS": "[deS] = [hSo] + [fiL] − 90°"
  },
  "2": {
   "Tsd": "[Tsd] = {[Ssi] · [Tte]¦[Ssi] + [Tte]}",
   "Tte": "[Tte] = {[Ssi] · [Tsd]¦[Ssi] − [Tsd]}"
  },
  "3": {
   "T0u": "[T0u] = [Tla] − [laG]",
   "laG": "[laG] = [Tla] − [T0u]"
  },
  "4": {
   "T0u": "[T0u] = [Tnf] − [nfu]",
   "nfu": "[nfu] = [Tnf] − [T0u]"
  }
 },
 "8-3": {
  "0": {
   "Mpl": "[Mpl] = {4π[Rpl]^(3)[rh8]¦3}",
   "Rpl": "[Rpl] = ⟮{3[Mpl]¦4π[rh8]}⟯^(1/3)"
  },
  "1": {
   "Mpl": "[Mpl] = {[gpl] · [Rpl]^2¦[Ggr]}",
   "Rpl": "[Rpl] = «{[Ggr] · [Mpl]¦[gpl]}»"
  }
 },
 "8-4": {
  "0": {
   "Ssi": "[Ssi] = {[Tsd] · [Tte]¦[Tte] − [Tsd]}",
   "Tsd": "[Tsd] = {[Ssi] · [Tte]¦[Ssi] + [Tte]}",
   "Tte": "[Tte] = {[Ssi] · [Tsd]¦[Ssi] − [Tsd]}"
  },
  "1": {
   "Ssi": "[Ssi] = {[Tsd] · [Tte]¦[Tsd] − [Tte]}",
   "Tsd": "[Tsd] = {[Ssi] · [Tte]¦[Ssi] − [Tte]}",
   "Tte": "[Tte] = {[Ssi] · [Tsd]¦[Ssi] + [Tsd]}"
  },
  "2": {
   "Tk1": "[Tk1] = [Tk2] · «{[ak1]^(3)¦[ak2]^(3)}»",
   "Tk2": "[Tk2] = [Tk1] · «{[ak2]^(3)¦[ak1]^(3)}»",
   "ak1": "[ak1] = [ak2] · ⟮{[Tk1]¦[Tk2]}⟯^(2/3)",
   "ak2": "[ak2] = [ak1] · ⟮{[Tk2]¦[Tk1]}⟯^(2/3)"
  },
  "3": {
   "axm": "[axm] = {[rpe]¦1 − [exc]}",
   "exc": "[exc] = 1 − {[rpe]¦[axm]}"
  },
  "4": {
   "axm": "[axm] = {[raf]¦1 + [exc]}",
   "exc": "[exc] = {[raf]¦[axm]} − 1"
  },
  "5": {
   "asa": "[asa] = ⟮{[Ggr] · [Mce] · [Tsa]^2¦4π^2}⟯^(1/3)",
   "Tsa": "[Tsa] = 2π · «{[asa]^(3)¦[Ggr] · [Mce]}»"
  }
 },
 "8-5": {
  "0": {
   "qso": "[qso] = {[Lum]¦4π[dso]^2}",
   "dso": "[dso] = «{[Lum]¦4π[qso]}»"
  },
  "1": {
   "Lum": "[Lum] = {[dMs] · [cvd]^2¦[tso]}",
   "tso": "[tso] = {[dMs] · [cvd]^2¦[Lum]}"
  }
 },
 "8-6": {
  "0": {
   "mg2": "[mg2] = [mg1] + {5¦2} · lg([kst])",
   "mg1": "[mg1] = [mg2] − {5¦2} · lg([kst])"
  },
  "1": {
   "pax": "[pax] = {1¦[dpc]}"
  },
  "2": {
   "Rst": "[Rst] = «{[Lum]¦4π[sSB][Tst]^(4)}»",
   "Tst": "[Tst] = ⟮{[Lum]¦4π[Rst]^2[sSB]}⟯^(1/4)"
  },
  "3": {
   "Mst": "[Mst] = {[Rgr] · [cvd]^2¦2[Ggr]}"
  }
 },
 "8-7": {
  "0": {
   "Hub": "[Hub] = {[Vgx]¦[rgx]}",
   "rgx": "[rgx] = {[Vgx]¦[Hub]}"
  },
  "1": {
   "dLb": "[dLb] = {[vra] · [la0]¦[cvd]}",
   "la0": "[la0] = {[cvd] · [dLb]¦[vra]}"
  }
 },
 "9-1": {
  "0": {
   "M19": "[M19] = {[Fg9] · [rg9]^2¦[Gg9] · [M29]}",
   "M29": "[M29] = {[Fg9] · [rg9]^2¦[Gg9] · [M19]}",
   "rg9": "[rg9] = «{[Gg9] · [M19] · [M29]¦[Fg9]}»"
  },
  "1": {
   "nu9": "[nu9] = {[ef9]¦[hp9]}"
  },
  "2": {
   "mr9": "[mr9] = {[Er9]¦[cvd]^2}"
  }
 },
 "9-2": {
  "0": {
   "tl9": "[tl9] = {[dl9]¦[cvd]}"
  }
 }
};
  const LG = { ro: 0, ru: 1, en: 2 }[window.I18N ? window.I18N.limba : "ro"] || 0;
  const CV = { tg: ["tg", "tg", "tan"], ser: ["(serie)", "(последовательно)", "(series)"], par: ["(paralel)", "(параллельно)", "(parallel)"], "2c": ["pentru două condensatoare:", "для двух конденсаторов:", "for two capacitors:"] };
  const citeste = (s) => {
    s = s.replace(/@tg@/g, CV.tg[LG]).replace(/; &nbsp; /g, "<br>").replace(/@2c@ /g, "@2c@<br>").replace(/\((p|V) = const\)/g, "<small>(<i>$1</i> = const)</small>").replace(/⟮/g, '<span class="par">(</span>').replace(/⟯/g, '<span class="par">)</span>').replace(/%([A-Za-zη])\.(\w+)%/g, "<i>$1</i><sub>$2</sub>").replace(/%([A-Za-z])%/g, "<i>$1</i>").replace(/#(\w)/g, "$1").replace(/@(\w+)@/g, (_, k) => `<small>${CV[k][LG]}</small>`).replace(/\[(\w+)\]/g, (_, k) => IX.q(k));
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
