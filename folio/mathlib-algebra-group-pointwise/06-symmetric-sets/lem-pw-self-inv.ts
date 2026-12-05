import { lemma } from "../../schema/builders";

export default lemma({
  "label": "lem:pw-self-inv",
  "title": "Symmetric sets",
  "uses": [],
  "lean": {
    "ref": "mathlib:Set.isSelfInv_iff_inv_subset",
    "validation": "external"
  }
});
