import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:lagrange",
  "uses": [
    "thm:lagrange"
  ],
  "lean": {
    "ref": "mathlib:Subgroup.card_subgroup_dvd_card",
    "validation": "external"
  },
  "of": "thm:lagrange"
});
