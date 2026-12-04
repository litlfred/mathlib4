import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:krylov-bogolyubov",
  "uses": [
    "thm:krylov-bogolyubov"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.exists_measurePreserving_probabilityMeasure_of_compact_forwardInvariant",
    "validation": "external"
  },
  "of": "thm:krylov-bogolyubov"
});
