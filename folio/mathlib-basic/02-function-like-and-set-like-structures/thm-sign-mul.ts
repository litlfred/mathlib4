import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:sign-mul",
  "title": "Sign is multiplicative",
  "uses": [
    "def:sign-type"
  ],
  "lean": {
    "ref": "mathlib:sign_mul",
    "validation": "external"
  },
  "proofs": [
    "prf:sign-mul"
  ],
  "tags": [
    "key-result"
  ]
});
