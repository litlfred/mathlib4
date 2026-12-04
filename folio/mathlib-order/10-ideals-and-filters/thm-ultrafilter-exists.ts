import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ultrafilter-exists",
  "title": "The ultrafilter lemma",
  "uses": [],
  "lean": {
    "ref": "mathlib:Ultrafilter.exists_le",
    "validation": "external"
  },
  "proofs": [
    "prf:ultrafilter-exists"
  ],
  "tags": [
    "key-result"
  ]
});
