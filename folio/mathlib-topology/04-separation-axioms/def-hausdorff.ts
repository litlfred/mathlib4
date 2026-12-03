import { definition } from "../../schema/builders";

export default definition({
  "label": "def:hausdorff",
  "title": "Hausdorff space",
  "defines": [
    "hausdorff"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:T2Space",
    "validation": "external"
  }
});
