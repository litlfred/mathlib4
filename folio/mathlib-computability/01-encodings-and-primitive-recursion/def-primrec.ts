import { definition } from "../../schema/builders";

export default definition({
  "label": "def:primrec",
  "title": "primitive recursive function",
  "defines": [
    "primrec"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Nat.Primrec",
    "validation": "external"
  }
});
