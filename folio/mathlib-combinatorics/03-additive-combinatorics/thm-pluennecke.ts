import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:pluennecke",
  "title": "The Plünnecke–Ruzsa inequality",
  "uses": [
    "thm:ruzsa-triangle"
  ],
  "lean": {
    "ref": "mathlib:Finset.pluennecke_ruzsa_inequality_pow_div_pow_div",
    "validation": "external"
  },
  "proofs": [
    "prf:pluennecke"
  ],
  "tags": [
    "key-result"
  ]
});
