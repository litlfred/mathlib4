import { definition } from "../../schema/builders";

export default definition({
  "label": "def:legendre-symbol",
  "title": "Legendre symbol",
  "defines": [
    "legendre-symbol"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:legendreSym",
    "validation": "external"
  }
});
