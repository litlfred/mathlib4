import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:coind-adjoint",
  "uses": [
    "thm:coind-adjoint"
  ],
  "lean": {
    "ref": "mathlib:Rep.resCoindHomEquiv",
    "validation": "external"
  },
  "of": "thm:coind-adjoint"
});
