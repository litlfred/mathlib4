import { definition } from "../../schema/builders";

export default definition({
  "label": "def:finsupp",
  "title": "Finitely supported functions",
  "defines": [
    "finsupp"
  ],
  "uses": [
    "def:finset"
  ],
  "lean": {
    "ref": "mathlib:Finsupp",
    "validation": "external"
  }
});
