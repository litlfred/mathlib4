import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:card-powerset",
  "uses": [
    "thm:card-powerset"
  ],
  "lean": {
    "ref": "mathlib:Finset.card_powerset",
    "validation": "external"
  },
  "of": "thm:card-powerset"
});
