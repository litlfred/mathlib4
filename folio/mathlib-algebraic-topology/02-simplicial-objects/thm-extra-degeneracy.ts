import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:extra-degeneracy",
  "title": "An extra degeneracy gives a contraction",
  "uses": [
    "def:simplicial-object"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.SimplicialObject.Augmented.ExtraDegeneracy.homotopyEquiv",
    "validation": "external"
  },
  "proofs": [
    "prf:extra-degeneracy"
  ],
  "tags": [
    "key-result"
  ]
});
