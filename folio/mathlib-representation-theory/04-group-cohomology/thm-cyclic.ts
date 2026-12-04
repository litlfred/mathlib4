import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:cyclic",
  "title": "Cohomology of cyclic groups is periodic",
  "uses": [
    "def:group-cohomology"
  ],
  "lean": {
    "ref": "mathlib:Rep.FiniteCyclicGroup.groupCohomologyIsoEven",
    "validation": "external"
  },
  "proofs": [
    "prf:cyclic"
  ],
  "tags": [
    "key-result"
  ]
});
