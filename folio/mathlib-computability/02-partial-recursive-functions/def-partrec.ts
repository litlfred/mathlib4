import { definition } from "../../schema/builders";

export default definition({
  "label": "def:partrec",
  "title": "partial recursive function",
  "defines": [
    "partrec"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Nat.Partrec",
    "validation": "external"
  }
});
