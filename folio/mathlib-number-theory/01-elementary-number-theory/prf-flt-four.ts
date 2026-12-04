import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:flt-four",
  "uses": [
    "thm:flt-four"
  ],
  "lean": {
    "ref": "mathlib:fermatLastTheoremFour",
    "validation": "external"
  },
  "of": "thm:flt-four"
});
