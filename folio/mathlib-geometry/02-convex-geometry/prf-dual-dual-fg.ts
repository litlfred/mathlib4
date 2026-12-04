import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:dual-dual-fg",
  "uses": [
    "thm:dual-dual-fg"
  ],
  "lean": {
    "ref": "mathlib:PointedCone.DualFG.dual_dual_flip",
    "validation": "external"
  },
  "of": "thm:dual-dual-fg"
});
