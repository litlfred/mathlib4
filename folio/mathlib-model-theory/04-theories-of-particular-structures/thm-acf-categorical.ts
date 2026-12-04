import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:acf-categorical",
  "title": "Algebraically closed fields are uncountably categorical",
  "uses": [
    "thm:los-vaught"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Field.ACF_categorical",
    "validation": "external"
  },
  "proofs": [
    "prf:acf-categorical"
  ],
  "tags": [
    "key-result"
  ]
});
