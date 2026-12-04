import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:urysohn",
  "uses": [
    "thm:urysohn"
  ],
  "lean": {
    "ref": "mathlib:exists_continuous_zero_one_of_isClosed",
    "validation": "external"
  },
  "of": "thm:urysohn"
});
