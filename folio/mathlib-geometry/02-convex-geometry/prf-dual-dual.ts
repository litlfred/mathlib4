import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:dual-dual",
  "uses": [
    "thm:dual-dual"
  ],
  "lean": {
    "ref": "mathlib:PointedCone.subset_dual_dual",
    "validation": "external"
  },
  "of": "thm:dual-dual"
});
