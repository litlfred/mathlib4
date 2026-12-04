import { corollary } from "../../schema/builders";

export default corollary({
  "label": "cor:yoneda-embedding",
  "title": "The Yoneda embedding is fully faithful",
  "uses": [
    "thm:yoneda-lemma"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.Yoneda.fullyFaithful",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
