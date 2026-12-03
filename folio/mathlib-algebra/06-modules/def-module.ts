import { definition } from "../../schema/builders";

export default definition({
  "label": "def:module",
  "title": "module",
  "defines": [
    "module"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Module",
    "validation": "external"
  }
});
