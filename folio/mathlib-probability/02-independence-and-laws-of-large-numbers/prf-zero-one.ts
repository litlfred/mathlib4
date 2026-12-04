import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:zero-one",
  "uses": [
    "thm:zero-one"
  ],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.measure_zero_or_one_of_measurableSet_limsup_atTop",
    "validation": "external"
  },
  "of": "thm:zero-one"
});
