import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:regular-sequence-permutation",
  "title": "Regular sequences in a local ring can be permuted",
  "uses": [
    "thm:nakayama"
  ],
  "lean": {
    "ref": "mathlib:RingTheory.Sequence.IsWeaklyRegular.of_perm_of_subset_jacobson_annihilator",
    "validation": "external"
  },
  "proofs": [
    "prf:regular-sequence-permutation"
  ],
  "tags": [
    "key-result"
  ]
});
