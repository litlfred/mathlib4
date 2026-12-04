import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:wf-no-descending",
  "title": "Well-founded means no infinite descending chain",
  "uses": [],
  "lean": {
    "ref": "mathlib:RelEmbedding.wellFounded_iff_isEmpty",
    "validation": "external"
  },
  "proofs": [
    "prf:wf-no-descending"
  ],
  "tags": [
    "key-result"
  ]
});
