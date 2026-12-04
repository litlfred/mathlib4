import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:fraisse-unique",
  "title": "Uniqueness of Fraïssé limits",
  "uses": [
    "def:structure"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.IsFraisseLimit.nonempty_equiv",
    "validation": "external"
  },
  "proofs": [
    "prf:fraisse-unique"
  ],
  "tags": [
    "key-result"
  ]
});
