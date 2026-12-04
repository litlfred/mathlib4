import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:dold-kan",
  "title": "The Dold–Kan correspondence",
  "uses": [
    "thm:normalised"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.Abelian.DoldKan.equivalence",
    "validation": "external"
  },
  "proofs": [
    "prf:dold-kan"
  ],
  "tags": [
    "key-result"
  ]
});
