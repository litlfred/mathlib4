import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:stirling",
  "uses": [
    "thm:stirling"
  ],
  "lean": {
    "ref": "mathlib:Stirling.tendsto_stirlingSeq_sqrt_pi",
    "validation": "external"
  },
  "of": "thm:stirling"
});
