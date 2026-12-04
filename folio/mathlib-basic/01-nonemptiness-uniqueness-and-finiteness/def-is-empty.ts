import { definition } from "../../schema/builders";

export default definition({
  "label": "def:is-empty",
  "title": "Empty types",
  "defines": [
    "is-empty"
  ],
  "uses": [
    "def:nonempty"
  ],
  "lean": {
    "ref": "mathlib:IsEmpty",
    "validation": "external"
  }
});
