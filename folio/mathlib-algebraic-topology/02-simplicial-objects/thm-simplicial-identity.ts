import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:simplicial-identity",
  "title": "The simplicial identities",
  "uses": [
    "thm:epi-mono"
  ],
  "lean": {
    "ref": "mathlib:SimplexCategory.δ_comp_δ",
    "validation": "external"
  },
  "proofs": [
    "prf:simplicial-identity"
  ],
  "tags": [
    "key-result"
  ]
});
