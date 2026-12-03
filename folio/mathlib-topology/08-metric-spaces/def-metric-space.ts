import { definition } from "../../schema/builders";

export default definition({
  "label": "def:metric-space",
  "title": "metric space",
  "defines": [
    "metric-space"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:MetricSpace",
    "validation": "external"
  }
});
