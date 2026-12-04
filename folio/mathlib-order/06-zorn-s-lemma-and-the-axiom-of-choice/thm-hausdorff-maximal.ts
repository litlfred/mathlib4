import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:hausdorff-maximal",
  "title": "Hausdorff’s maximality principle",
  "uses": [
    "def:zorn"
  ],
  "lean": {
    "ref": "mathlib:IsChain.exists_maxChain",
    "validation": "external"
  },
  "proofs": [
    "prf:hausdorff-maximal"
  ],
  "tags": [
    "key-result"
  ]
});
