import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:hilbert-90",
  "uses": [
    "thm:hilbert-90"
  ],
  "lean": {
    "ref": "mathlib:groupCohomology.isMulCoboundary₁_of_isMulCocycle₁_of_aut_to_units",
    "validation": "external"
  },
  "of": "thm:hilbert-90"
});
