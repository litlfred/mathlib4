import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:antisymmetrization-adjoint",
  "uses": [
    "thm:antisymmetrization-adjoint"
  ],
  "lean": {
    "ref": "mathlib:preordToPartOrdForgetAdjunction",
    "validation": "external"
  },
  "of": "thm:antisymmetrization-adjoint"
});
