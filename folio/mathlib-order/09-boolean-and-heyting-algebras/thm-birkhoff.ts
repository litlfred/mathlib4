import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:birkhoff",
  "title": "Birkhoff’s representation theorem",
  "uses": [
    "def:boolean-algebra"
  ],
  "lean": {
    "ref": "mathlib:OrderIso.lowerSetSupIrred",
    "validation": "external"
  },
  "proofs": [
    "prf:birkhoff"
  ],
  "tags": [
    "key-result"
  ]
});
