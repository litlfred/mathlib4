import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ftc",
  "title": "The fundamental theorem of calculus",
  "uses": [
    "def:bochner-integral"
  ],
  "lean": {
    "ref": "mathlib:intervalIntegral.integral_eq_sub_of_hasDerivAt",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
