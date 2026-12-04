import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:rfind",
  "title": "Unbounded search is computable",
  "uses": [
    "def:partrec"
  ],
  "lean": {
    "ref": "mathlib:Partrec.rfind",
    "validation": "external"
  },
  "proofs": [
    "prf:rfind"
  ],
  "tags": [
    "key-result"
  ]
});
