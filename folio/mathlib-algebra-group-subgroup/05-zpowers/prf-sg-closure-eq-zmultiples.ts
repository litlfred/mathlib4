import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sg-closure-eq-zmultiples",
  "uses": [
    "thm:sg-closure-eq-zmultiples"
  ],
  "lean": {
    "ref": "mathlib:Int.closure_eq_zmultiples",
    "validation": "external"
  },
  "of": "thm:sg-closure-eq-zmultiples"
});
