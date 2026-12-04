import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:singular-homotopy",
  "title": "Homotopy invariance of singular homology",
  "uses": [
    "thm:d-squared"
  ],
  "lean": {
    "ref": "mathlib:TopCat.Homotopy.congr_homologyMap_singularChainComplexFunctor",
    "validation": "external"
  },
  "proofs": [
    "prf:singular-homotopy"
  ],
  "tags": [
    "key-result"
  ]
});
