import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:h-zero",
  "title": "Singular homology in degree zero",
  "uses": [
    "thm:d-squared"
  ],
  "lean": {
    "ref": "mathlib:TopCat.singularHomology₀Iso",
    "validation": "external"
  },
  "proofs": [
    "prf:h-zero"
  ],
  "tags": [
    "key-result"
  ]
});
