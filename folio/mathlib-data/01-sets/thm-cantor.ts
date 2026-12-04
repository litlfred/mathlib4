import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:cantor",
  "title": "Cantor theorem",
  "uses": [
    "def:set"
  ],
  "lean": {
    "ref": "mathlib:Function.cantor_surjective",
    "validation": "external"
  },
  "proofs": [
    "prf:cantor"
  ],
  "tags": [
    "key-result"
  ]
});
