import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:dlo-categorical",
  "title": "Countable dense linear orders are isomorphic",
  "uses": [
    "thm:fraisse-unique",
    "thm:los-vaught"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.aleph0_categorical_dlo",
    "validation": "external"
  },
  "proofs": [
    "prf:dlo-categorical"
  ],
  "tags": [
    "key-result"
  ]
});
