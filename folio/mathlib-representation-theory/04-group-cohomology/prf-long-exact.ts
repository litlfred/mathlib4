import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:long-exact",
  "uses": [
    "thm:long-exact"
  ],
  "lean": {
    "ref": "mathlib:groupCohomology.mapShortComplex₂_exact",
    "validation": "external"
  },
  "of": "thm:long-exact"
});
