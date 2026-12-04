import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:pi-gt-three",
  "title": "$\\pi > 3$",
  "uses": [],
  "lean": {
    "ref": "mathlib:Real.pi_gt_three",
    "validation": "external"
  }
});
