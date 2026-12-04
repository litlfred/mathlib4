import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:kummer",
  "title": "Kummer extensions are cyclic",
  "uses": [
    "thm:card-aut"
  ],
  "lean": {
    "ref": "mathlib:autEquivZmod",
    "validation": "external"
  },
  "proofs": [
    "prf:kummer"
  ],
  "tags": [
    "key-result"
  ]
});
