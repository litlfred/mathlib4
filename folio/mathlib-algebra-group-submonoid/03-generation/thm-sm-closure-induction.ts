import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:sm-closure-induction",
  "title": "Induction on the generated submonoid",
  "uses": [
    "def:sm-closure"
  ],
  "lean": {
    "ref": "mathlib:Submonoid.closure_induction",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
