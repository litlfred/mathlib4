import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:dickson",
  "uses": [
    "thm:dickson"
  ],
  "lean": {
    "ref": "mathlib:WellQuasiOrdered.prod",
    "validation": "external"
  },
  "of": "thm:dickson"
});
