import { definition } from "../../schema/builders";

export default definition({
  "label": "def:ereal",
  "title": "The extended real numbers",
  "defines": [
    "ereal"
  ],
  "uses": [
    "def:real"
  ],
  "lean": {
    "ref": "mathlib:EReal",
    "validation": "external"
  }
});
