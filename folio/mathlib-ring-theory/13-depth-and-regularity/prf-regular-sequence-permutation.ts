import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:regular-sequence-permutation",
  "uses": [
    "thm:regular-sequence-permutation"
  ],
  "lean": {
    "ref": "mathlib:RingTheory.Sequence.IsWeaklyRegular.of_perm_of_subset_jacobson_annihilator",
    "validation": "external"
  },
  "of": "thm:regular-sequence-permutation"
});
