import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:tutte",
  "uses": [
    "thm:tutte"
  ],
  "lean": {
    "ref": "mathlib:SimpleGraph.tutte",
    "validation": "external"
  },
  "of": "thm:tutte"
});
