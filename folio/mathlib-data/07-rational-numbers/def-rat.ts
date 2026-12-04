import { definition } from "../../schema/builders";

export default definition({
  "label": "def:rat",
  "title": "Rational numbers",
  "defines": [
    "rat"
  ],
  "uses": [
    "thm:bezout"
  ],
  "lean": {
    "ref": "mathlib:Rat",
    "validation": "external"
  }
});
