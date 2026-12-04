import { definition } from "../../schema/builders";

export default definition({
  "label": "def:ennreal",
  "title": "Extended nonnegative reals",
  "defines": [
    "ennreal"
  ],
  "uses": [
    "def:nnreal"
  ],
  "lean": {
    "ref": "mathlib:ENNReal",
    "validation": "external"
  }
});
