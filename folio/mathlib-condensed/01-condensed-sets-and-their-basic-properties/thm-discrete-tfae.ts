import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:discrete-tfae",
  "title": "Discrete condensed sets",
  "uses": [
    "def:condensed"
  ],
  "lean": {
    "ref": "mathlib:CondensedSet.isDiscrete_tfae",
    "validation": "external"
  },
  "proofs": [
    "prf:discrete-tfae"
  ],
  "tags": [
    "key-result"
  ]
});
