import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:coxeter-weight-le-four",
  "uses": [
    "thm:coxeter-weight-le-four"
  ],
  "lean": {
    "ref": "mathlib:RootPairing.coxeterWeightIn_le_four",
    "validation": "external"
  },
  "of": "thm:coxeter-weight-le-four"
});
