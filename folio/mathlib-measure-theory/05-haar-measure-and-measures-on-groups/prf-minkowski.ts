import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:minkowski",
  "uses": [
    "thm:minkowski"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.exists_ne_zero_mem_lattice_of_measure_mul_two_pow_lt_measure",
    "validation": "external"
  },
  "of": "thm:minkowski"
});
