import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:tychonoff",
  "uses": [
    "thm:tychonoff"
  ],
  "lean": {
    "ref": "mathlib:isCompact_univ_pi",
    "validation": "external"
  },
  "of": "thm:tychonoff"
});
