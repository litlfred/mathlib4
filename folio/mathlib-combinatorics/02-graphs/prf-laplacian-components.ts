import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:laplacian-components",
  "uses": [
    "thm:laplacian-components"
  ],
  "lean": {
    "ref": "mathlib:SimpleGraph.card_connectedComponent_eq_finrank_ker_toLin'_lapMatrix",
    "validation": "external"
  },
  "of": "thm:laplacian-components"
});
