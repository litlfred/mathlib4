import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:omega-nonempty",
  "title": "$\\omega$-limit sets in compact spaces are nonempty",
  "uses": [],
  "lean": {
    "ref": "mathlib:nonempty_omegaLimit",
    "validation": "external"
  },
  "proofs": [
    "prf:omega-nonempty"
  ],
  "tags": [
    "key-result"
  ]
});
