import { definition } from "../../schema/builders";

export default definition({
  "label": "def:analytic-at",
  "title": "analytic function",
  "defines": [
    "analytic-at"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:AnalyticAt",
    "validation": "external"
  }
});
