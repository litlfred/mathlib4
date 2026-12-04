import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:padic-dense",
  "title": "The rationals are dense in $\\mathbb{Q}_p$",
  "uses": [
    "def:padic"
  ],
  "lean": {
    "ref": "mathlib:Padic.rat_dense",
    "validation": "external"
  },
  "proofs": [
    "prf:padic-dense"
  ],
  "tags": [
    "key-result"
  ]
});
