import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:nerve-quasicategory",
  "title": "The nerve of a category is a quasicategory",
  "uses": [
    "def:kan-complex"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.Nerve.quasicategory",
    "validation": "external"
  },
  "proofs": [
    "prf:nerve-quasicategory"
  ],
  "tags": [
    "key-result"
  ]
});
