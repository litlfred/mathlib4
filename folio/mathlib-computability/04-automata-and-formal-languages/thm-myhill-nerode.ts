import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:myhill-nerode",
  "title": "The Myhill–Nerode theorem",
  "uses": [
    "def:dfa",
    "thm:pumping"
  ],
  "lean": {
    "ref": "mathlib:Language.isRegular_iff_finite_range_leftQuotient",
    "validation": "external"
  },
  "proofs": [
    "prf:myhill-nerode"
  ],
  "tags": [
    "key-result"
  ]
});
