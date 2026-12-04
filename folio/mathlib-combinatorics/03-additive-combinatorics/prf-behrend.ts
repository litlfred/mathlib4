import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:behrend",
  "uses": [
    "thm:behrend"
  ],
  "lean": {
    "ref": "mathlib:Behrend.roth_lower_bound",
    "validation": "external"
  },
  "of": "thm:behrend"
});
