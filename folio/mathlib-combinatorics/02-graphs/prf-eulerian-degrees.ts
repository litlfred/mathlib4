import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:eulerian-degrees",
  "uses": [
    "thm:eulerian-degrees"
  ],
  "lean": {
    "ref": "mathlib:SimpleGraph.Walk.IsEulerian.even_degree_iff",
    "validation": "external"
  },
  "of": "thm:eulerian-degrees"
});
