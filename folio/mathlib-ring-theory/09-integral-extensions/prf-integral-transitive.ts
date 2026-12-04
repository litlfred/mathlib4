import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:integral-transitive",
  "uses": [
    "thm:integral-transitive"
  ],
  "lean": {
    "ref": "mathlib:isIntegral_trans",
    "validation": "external"
  },
  "of": "thm:integral-transitive"
});
