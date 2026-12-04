import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:freyd-mitchell",
  "title": "The Freyd–Mitchell embedding theorem",
  "uses": [
    "def:abelian-category"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.Abelian.FreydMitchell.functor",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
