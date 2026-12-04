import { definition } from "../../schema/builders";

export default definition({
  "label": "def:pequiv",
  "title": "Partial equivalences",
  "defines": [
    "pequiv"
  ],
  "uses": [
    "def:equiv-like"
  ],
  "lean": {
    "ref": "mathlib:PEquiv",
    "validation": "external"
  }
});
