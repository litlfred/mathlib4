import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:parseval",
  "title": "Parseval's identity",
  "uses": [],
  "lean": {
    "ref": "mathlib:AddCircle.tsum_sq_fourierCoeff",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
