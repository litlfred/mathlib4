import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:real-ring-hom",
  "uses": [
    "thm:real-ring-hom"
  ],
  "lean": {
    "ref": "mathlib:Real.RingHom.unique",
    "validation": "external"
  },
  "of": "thm:real-ring-hom"
});
