import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:kan-fundamental-groupoid",
  "uses": [
    "thm:kan-fundamental-groupoid"
  ],
  "lean": {
    "ref": "mathlib:SSet.KanComplex.isoCatFundamentalGroupoid",
    "validation": "external"
  },
  "of": "thm:kan-fundamental-groupoid"
});
