import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:perfect-separable",
  "title": "Over a perfect field every irreducible polynomial is separable",
  "uses": [
    "thm:separable-iff-derivative"
  ],
  "lean": {
    "ref": "mathlib:PerfectField.separable_of_irreducible",
    "validation": "external"
  },
  "proofs": [
    "prf:perfect-separable"
  ],
  "tags": [
    "key-result"
  ]
});
