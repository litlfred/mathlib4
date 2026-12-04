import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:j-surjective",
  "uses": [
    "thm:j-surjective"
  ],
  "lean": {
    "ref": "mathlib:WeierstrassCurve.ofJ_j",
    "validation": "external"
  },
  "of": "thm:j-surjective"
});
