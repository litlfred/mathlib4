import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:countable-injective",
  "title": "Countability passes along injections",
  "uses": [
    "def:countable"
  ],
  "lean": {
    "ref": "mathlib:Function.Injective.countable",
    "validation": "external"
  },
  "proofs": [
    "prf:countable-injective"
  ],
  "tags": [
    "key-result"
  ]
});
