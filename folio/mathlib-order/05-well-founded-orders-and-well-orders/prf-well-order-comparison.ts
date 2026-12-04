import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:well-order-comparison",
  "uses": [
    "thm:well-order-comparison"
  ],
  "lean": {
    "ref": "mathlib:InitialSeg.total",
    "validation": "external"
  },
  "of": "thm:well-order-comparison"
});
