import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:galois-iff",
  "uses": [
    "thm:galois-iff"
  ],
  "lean": {
    "ref": "mathlib:isGalois_iff",
    "validation": "external"
  },
  "of": "thm:galois-iff"
});
