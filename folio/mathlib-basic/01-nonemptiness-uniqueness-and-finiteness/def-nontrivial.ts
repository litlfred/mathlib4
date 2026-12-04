import { definition } from "../../schema/builders";

export default definition({
  "label": "def:nontrivial",
  "title": "Nontrivial types",
  "defines": [
    "nontrivial"
  ],
  "uses": [
    "def:subsingleton"
  ],
  "lean": {
    "ref": "mathlib:Nontrivial",
    "validation": "external"
  }
});
