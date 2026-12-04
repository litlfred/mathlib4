import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:first-isomorphism",
  "uses": [
    "thm:first-isomorphism"
  ],
  "lean": {
    "ref": "mathlib:Setoid.quotientKerEquivRange",
    "validation": "external"
  },
  "of": "thm:first-isomorphism"
});
