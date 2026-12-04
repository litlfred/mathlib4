import { definition } from "../../schema/builders";

export default definition({
  "label": "def:nnreal",
  "title": "Nonnegative reals",
  "defines": [
    "nnreal"
  ],
  "uses": [
    "def:real"
  ],
  "lean": {
    "ref": "mathlib:NNReal",
    "validation": "external"
  }
});
