import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:hopkins-levitzki",
  "uses": [
    "thm:hopkins-levitzki"
  ],
  "lean": {
    "ref": "mathlib:isArtinianRing_iff_krullDimLE_zero",
    "validation": "external"
  },
  "of": "thm:hopkins-levitzki"
});
