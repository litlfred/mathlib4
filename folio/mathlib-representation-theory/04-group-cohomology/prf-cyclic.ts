import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:cyclic",
  "uses": [
    "thm:cyclic"
  ],
  "lean": {
    "ref": "mathlib:Rep.FiniteCyclicGroup.groupCohomologyIsoEven",
    "validation": "external"
  },
  "of": "thm:cyclic"
});
