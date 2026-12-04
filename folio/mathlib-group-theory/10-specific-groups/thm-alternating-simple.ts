import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:alternating-simple",
  "title": "The alternating groups are simple",
  "uses": [
    "thm:conj-cycle-type",
    "def:sign-of-permutation"
  ],
  "lean": {
    "ref": "mathlib:alternatingGroup.isSimpleGroup",
    "validation": "external"
  },
  "proofs": [
    "prf:alternating-simple"
  ],
  "tags": [
    "key-result"
  ]
});
