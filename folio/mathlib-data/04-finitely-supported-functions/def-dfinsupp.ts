import { definition } from "../../schema/builders";

export default definition({
  "label": "def:dfinsupp",
  "title": "Dependent finitely supported functions",
  "defines": [
    "dfinsupp"
  ],
  "uses": [
    "def:finsupp"
  ],
  "lean": {
    "ref": "mathlib:DFinsupp",
    "validation": "external"
  }
});
