import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:matrix-mul-assoc",
  "uses": [
    "thm:matrix-mul-assoc"
  ],
  "lean": {
    "ref": "mathlib:Matrix.mul_assoc",
    "validation": "external"
  },
  "of": "thm:matrix-mul-assoc"
});
