import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:mvt",
  "uses": [
    "thm:mvt"
  ],
  "lean": {
    "ref": "mathlib:exists_hasDerivAt_eq_slope",
    "validation": "external"
  },
  "of": "thm:mvt"
});
