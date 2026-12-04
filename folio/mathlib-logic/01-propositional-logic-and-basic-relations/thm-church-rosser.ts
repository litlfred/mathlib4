import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:church-rosser",
  "title": "The Church–Rosser theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:Relation.church_rosser",
    "validation": "external"
  },
  "proofs": [
    "prf:church-rosser"
  ],
  "tags": [
    "key-result"
  ]
});
