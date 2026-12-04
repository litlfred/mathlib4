import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:card-perm",
  "uses": [
    "thm:card-perm"
  ],
  "lean": {
    "ref": "mathlib:Fintype.card_perm",
    "validation": "external"
  },
  "of": "thm:card-perm"
});
