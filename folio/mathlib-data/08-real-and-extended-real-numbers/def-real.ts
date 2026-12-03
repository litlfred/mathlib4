import { definition } from "../../schema/builders";

export default definition({
  "label": "def:real",
  "title": "real numbers",
  "defines": [
    "real"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Real",
    "validation": "external"
  }
});
