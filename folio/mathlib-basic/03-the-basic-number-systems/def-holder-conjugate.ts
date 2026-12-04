import { definition } from "../../schema/builders";

export default definition({
  "label": "def:holder-conjugate",
  "title": "Conjugate exponents",
  "defines": [
    "holder-conjugate"
  ],
  "uses": [
    "def:real"
  ],
  "lean": {
    "ref": "mathlib:Real.HolderConjugate",
    "validation": "external"
  }
});
