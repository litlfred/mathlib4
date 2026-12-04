import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:yoneda-lemma",
  "title": "The Yoneda lemma",
  "uses": [
    "def:yoneda"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.yonedaEquiv",
    "validation": "external"
  },
  "proofs": [
    "prf:yoneda-lemma"
  ],
  "tags": [
    "key-result"
  ]
});
