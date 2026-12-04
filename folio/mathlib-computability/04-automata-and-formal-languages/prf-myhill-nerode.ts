import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:myhill-nerode",
  "uses": [
    "thm:myhill-nerode"
  ],
  "lean": {
    "ref": "mathlib:Language.isRegular_iff_finite_range_leftQuotient",
    "validation": "external"
  },
  "of": "thm:myhill-nerode"
});
