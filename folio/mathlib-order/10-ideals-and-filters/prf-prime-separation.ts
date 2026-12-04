import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:prime-separation",
  "uses": [
    "thm:prime-separation"
  ],
  "lean": {
    "ref": "mathlib:DistribLattice.prime_ideal_of_disjoint_filter_ideal",
    "validation": "external"
  },
  "of": "thm:prime-separation"
});
