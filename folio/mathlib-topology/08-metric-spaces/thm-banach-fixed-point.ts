import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:banach-fixed-point",
  "title": "Banach's fixed point theorem",
  "uses": [
    "def:metric-space"
  ],
  "lean": {
    "ref": "mathlib:ContractingWith.exists_fixedPoint",
    "validation": "external"
  },
  "proofs": [
    "prf:banach-fixed-point"
  ],
  "tags": [
    "key-result"
  ]
});
