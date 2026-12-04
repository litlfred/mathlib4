import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:urysohn-metrization",
  "title": "The Urysohn metrisation theorem",
  "uses": [
    "def:metric-space",
    "thm:urysohn"
  ],
  "lean": {
    "ref": "mathlib:TopologicalSpace.metrizableSpace_of_t3_secondCountable",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
