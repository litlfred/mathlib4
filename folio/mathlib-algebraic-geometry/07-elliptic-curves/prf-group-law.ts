import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:group-law",
  "uses": [
    "thm:group-law"
  ],
  "lean": {
    "ref": "mathlib:WeierstrassCurve.Affine.Point.toClass_injective",
    "validation": "external"
  },
  "of": "thm:group-law"
});
