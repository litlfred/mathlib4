import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:cantor",
  "title": "Cantor’s theorem",
  "uses": [
    "thm:lawvere"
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
