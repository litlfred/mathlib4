import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:sg-closure-induction",
  "title": "Induction on the generated subgroup",
  "uses": [
    "def:sg-closure"
  ],
  "lean": {
    "ref": "mathlib:Subgroup.closure_induction",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
