import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:first-iso",
  "uses": [
    "thm:first-iso"
  ],
  "lean": {
    "ref": "mathlib:QuotientGroup.quotientKerEquivRange",
    "validation": "external"
  },
  "of": "thm:first-iso"
});
