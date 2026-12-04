import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:minkowski",
  "title": "Minkowski's convex body theorem",
  "uses": [
    "thm:haar-invariance"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.exists_ne_zero_mem_lattice_of_measure_mul_two_pow_lt_measure",
    "validation": "external"
  },
  "proofs": [
    "prf:minkowski"
  ],
  "tags": [
    "key-result"
  ]
});
