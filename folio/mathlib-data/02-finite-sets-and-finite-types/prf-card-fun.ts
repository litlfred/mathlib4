import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:card-fun",
  "uses": [
    "thm:card-fun"
  ],
  "lean": {
    "ref": "mathlib:Fintype.card_fun",
    "validation": "external"
  },
  "of": "thm:card-fun"
});
