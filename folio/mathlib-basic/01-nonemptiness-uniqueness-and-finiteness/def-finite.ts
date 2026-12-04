import { definition } from "../../schema/builders";

export default definition({
  "label": "def:finite",
  "title": "Finite types",
  "defines": [
    "finite"
  ],
  "uses": [
    "def:nonempty"
  ],
  "lean": {
    "ref": "mathlib:Finite",
    "validation": "external"
  }
});
