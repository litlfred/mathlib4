import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:hermite",
  "uses": [
    "thm:hermite"
  ],
  "lean": {
    "ref": "mathlib:NumberField.finite_of_discr_bdd",
    "validation": "external"
  },
  "of": "thm:hermite"
});
