import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:harris-kleitman",
  "uses": [
    "thm:harris-kleitman"
  ],
  "lean": {
    "ref": "mathlib:IsLowerSet.le_card_inter_finset",
    "validation": "external"
  },
  "of": "thm:harris-kleitman"
});
