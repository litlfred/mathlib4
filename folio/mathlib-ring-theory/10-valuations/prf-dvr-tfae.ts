import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:dvr-tfae",
  "uses": [
    "thm:dvr-tfae"
  ],
  "lean": {
    "ref": "mathlib:IsDiscreteValuationRing.TFAE",
    "validation": "external"
  },
  "of": "thm:dvr-tfae"
});
