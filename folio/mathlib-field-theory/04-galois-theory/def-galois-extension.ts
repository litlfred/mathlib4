import { definition } from "../../schema/builders";

export default definition({
  "label": "def:galois-extension",
  "title": "Galois extension",
  "defines": [
    "galois-extension"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:IsGalois",
    "validation": "external"
  }
});
