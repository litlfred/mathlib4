import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:zeta-nonvanishing",
  "title": "Non-vanishing of zeta on the line $\\mathrm{Re}\\, s = 1$",
  "uses": [],
  "lean": {
    "ref": "mathlib:riemannZeta_ne_zero_of_one_le_re",
    "validation": "external"
  },
  "proofs": [
    "prf:zeta-nonvanishing"
  ],
  "tags": [
    "key-result"
  ]
});
