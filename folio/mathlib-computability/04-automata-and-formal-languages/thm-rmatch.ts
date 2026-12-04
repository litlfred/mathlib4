import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:rmatch",
  "title": "Matching regular expressions by derivatives",
  "uses": [],
  "lean": {
    "ref": "mathlib:RegularExpression.rmatch_iff_matches'",
    "validation": "external"
  },
  "proofs": [
    "prf:rmatch"
  ],
  "tags": [
    "key-result"
  ]
});
