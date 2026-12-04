import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:finite-induction",
  "uses": [
    "thm:finite-induction"
  ],
  "lean": {
    "ref": "mathlib:Set.Finite.induction_on",
    "validation": "external"
  },
  "of": "thm:finite-induction"
});
