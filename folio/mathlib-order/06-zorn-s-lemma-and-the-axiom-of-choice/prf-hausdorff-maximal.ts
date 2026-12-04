import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:hausdorff-maximal",
  "uses": [
    "thm:hausdorff-maximal"
  ],
  "lean": {
    "ref": "mathlib:IsChain.exists_maxChain",
    "validation": "external"
  },
  "of": "thm:hausdorff-maximal"
});
