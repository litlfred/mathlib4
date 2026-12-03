import { definition } from "../../schema/builders";

export default definition({
  "label": "def:integral-element",
  "title": "integral element",
  "defines": [
    "integral-element"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:IsIntegral",
    "validation": "external"
  }
});
