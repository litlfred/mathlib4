import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:zeta-two",
  "uses": [
    "thm:zeta-two"
  ],
  "lean": {
    "ref": "mathlib:riemannZeta_two",
    "validation": "external"
  },
  "of": "thm:zeta-two"
});
