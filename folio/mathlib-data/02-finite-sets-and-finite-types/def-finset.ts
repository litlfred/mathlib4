import { definition } from "../../schema/builders";

export default definition({
  "label": "def:finset",
  "title": "finite set",
  "defines": [
    "finset"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Finset",
    "validation": "external"
  }
});
