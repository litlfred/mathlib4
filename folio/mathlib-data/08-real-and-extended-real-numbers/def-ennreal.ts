import { definition } from "../../schema/builders";

export default definition({
  "label": "def:ennreal",
  "title": "The extended nonnegative real numbers",
  "defines": [
    "ennreal"
  ],
  "uses": [
    "def:real"
  ],
  "lean": {
    "ref": "mathlib:ENNReal",
    "validation": "external"
  }
});
