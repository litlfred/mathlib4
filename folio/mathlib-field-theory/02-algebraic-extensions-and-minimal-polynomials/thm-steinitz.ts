import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:steinitz",
  "title": "Algebraically closed fields are classified by characteristic and cardinality",
  "uses": [
    "thm:algebraic-closure-unique"
  ],
  "lean": {
    "ref": "mathlib:IsAlgClosed.ringEquiv_of_equiv_of_char_eq",
    "validation": "external"
  },
  "proofs": [
    "prf:steinitz"
  ],
  "tags": [
    "key-result"
  ]
});
