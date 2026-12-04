import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:bijective-inverse",
  "title": "Bijections are invertible functions",
  "uses": [
    "def:injective",
    "def:surjective"
  ],
  "lean": {
    "ref": "mathlib:Function.bijective_iff_has_inverse",
    "validation": "external"
  },
  "proofs": [
    "prf:bijective-inverse"
  ],
  "tags": [
    "key-result"
  ]
});
