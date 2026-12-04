import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:tree-edges",
  "uses": [
    "thm:tree-edges"
  ],
  "lean": {
    "ref": "mathlib:SimpleGraph.IsTree.card_edgeFinset",
    "validation": "external"
  },
  "of": "thm:tree-edges"
});
