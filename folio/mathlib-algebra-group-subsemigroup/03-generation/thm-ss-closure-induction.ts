import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ss-closure-induction",
  "title": "Induction on the generated subsemigroup",
  "uses": [
    "def:ss-closure"
  ],
  "lean": {
    "ref": "mathlib:Subsemigroup.closure_induction",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
