import { definition } from "../../schema/builders";

export default definition({
  "label": "def:nat-prime",
  "title": "prime number",
  "defines": [
    "nat-prime"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Nat.Prime",
    "validation": "external"
  }
});
