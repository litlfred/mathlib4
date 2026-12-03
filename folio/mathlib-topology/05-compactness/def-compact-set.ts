import { definition } from "../../schema/builders";

export default definition({
  "label": "def:compact-set",
  "title": "compact set",
  "defines": [
    "compact-set"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:IsCompact",
    "validation": "external"
  }
});
