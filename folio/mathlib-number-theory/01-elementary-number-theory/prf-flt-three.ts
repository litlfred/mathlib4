import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:flt-three",
  "uses": [
    "thm:flt-three"
  ],
  "lean": {
    "ref": "mathlib:fermatLastTheoremThree",
    "validation": "external"
  },
  "of": "thm:flt-three"
});
