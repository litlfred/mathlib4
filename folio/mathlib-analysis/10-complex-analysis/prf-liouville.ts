import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:liouville",
  "uses": [
    "thm:liouville"
  ],
  "lean": {
    "ref": "mathlib:Differentiable.apply_eq_apply_of_bounded",
    "validation": "external"
  },
  "of": "thm:liouville"
});
