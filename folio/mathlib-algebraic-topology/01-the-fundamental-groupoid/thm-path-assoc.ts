import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:path-assoc",
  "title": "Composition of path classes is associative",
  "uses": [
    "def:fundamental-groupoid"
  ],
  "lean": {
    "ref": "mathlib:Path.Homotopic.Quotient.trans_assoc",
    "validation": "external"
  },
  "proofs": [
    "prf:path-assoc"
  ],
  "tags": [
    "key-result"
  ]
});
