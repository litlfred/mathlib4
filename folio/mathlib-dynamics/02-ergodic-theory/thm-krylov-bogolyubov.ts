import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:krylov-bogolyubov",
  "title": "The Krylov–Bogolyubov theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:MeasureTheory.exists_measurePreserving_probabilityMeasure_of_compact_forwardInvariant",
    "validation": "external"
  },
  "proofs": [
    "prf:krylov-bogolyubov"
  ],
  "tags": [
    "key-result"
  ]
});
