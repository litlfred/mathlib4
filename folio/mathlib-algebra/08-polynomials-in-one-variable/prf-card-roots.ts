import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:card-roots",
  "uses": [
    "thm:card-roots"
  ],
  "lean": {
    "ref": "mathlib:Polynomial.card_roots'",
    "validation": "external"
  },
  "of": "thm:card-roots"
});
