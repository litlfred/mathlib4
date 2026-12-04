import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:prime-avoidance",
  "title": "Prime avoidance",
  "uses": [
    "def:prime-ideal"
  ],
  "lean": {
    "ref": "mathlib:Ideal.subset_union_prime",
    "validation": "external"
  },
  "proofs": [
    "prf:prime-avoidance"
  ],
  "tags": [
    "key-result"
  ]
});
