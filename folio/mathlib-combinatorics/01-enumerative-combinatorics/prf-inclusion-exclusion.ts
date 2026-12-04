import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:inclusion-exclusion",
  "uses": [
    "thm:inclusion-exclusion"
  ],
  "lean": {
    "ref": "mathlib:Finset.inclusion_exclusion_card_biUnion",
    "validation": "external"
  },
  "of": "thm:inclusion-exclusion"
});
