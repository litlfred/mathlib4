import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:homotopic-maps",
  "uses": [
    "thm:homotopic-maps"
  ],
  "lean": {
    "ref": "mathlib:FundamentalGroupoidFunctor.homotopicMapsNatIso",
    "validation": "external"
  },
  "of": "thm:homotopic-maps"
});
