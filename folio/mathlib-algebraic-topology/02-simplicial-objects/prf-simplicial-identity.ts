import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:simplicial-identity",
  "uses": [
    "thm:simplicial-identity"
  ],
  "lean": {
    "ref": "mathlib:SimplexCategory.δ_comp_δ",
    "validation": "external"
  },
  "of": "thm:simplicial-identity"
});
