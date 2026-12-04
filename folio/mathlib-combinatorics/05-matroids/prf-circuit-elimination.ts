import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:circuit-elimination",
  "uses": [
    "thm:circuit-elimination"
  ],
  "lean": {
    "ref": "mathlib:Matroid.IsCircuit.strong_elimination",
    "validation": "external"
  },
  "of": "thm:circuit-elimination"
});
