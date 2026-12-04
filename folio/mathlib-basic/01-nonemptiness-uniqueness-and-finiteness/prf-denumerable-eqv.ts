import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:denumerable-eqv",
  "uses": [
    "thm:denumerable-eqv"
  ],
  "lean": {
    "ref": "mathlib:Denumerable.eqv",
    "validation": "external"
  },
  "of": "thm:denumerable-eqv"
});
