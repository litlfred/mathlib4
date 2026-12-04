import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:singular-adjunction",
  "uses": [
    "thm:singular-adjunction"
  ],
  "lean": {
    "ref": "mathlib:sSetTopAdj",
    "validation": "external"
  },
  "of": "thm:singular-adjunction"
});
