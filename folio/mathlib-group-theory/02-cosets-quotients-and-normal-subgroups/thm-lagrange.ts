import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:lagrange",
  "title": "Lagrange’s theorem",
  "uses": [
    "def:subgroup"
  ],
  "lean": {
    "ref": "mathlib:Subgroup.card_subgroup_dvd_card",
    "validation": "external"
  },
  "proofs": [
    "prf:lagrange"
  ],
  "tags": [
    "key-result"
  ]
});
