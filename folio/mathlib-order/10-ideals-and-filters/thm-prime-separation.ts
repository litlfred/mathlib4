import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:prime-separation",
  "title": "Separating filters from ideals by prime ideals",
  "uses": [],
  "lean": {
    "ref": "mathlib:DistribLattice.prime_ideal_of_disjoint_filter_ideal",
    "validation": "external"
  },
  "proofs": [
    "prf:prime-separation"
  ],
  "tags": [
    "key-result"
  ]
});
