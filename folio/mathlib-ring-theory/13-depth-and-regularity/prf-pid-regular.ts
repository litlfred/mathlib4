import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pid-regular",
  "uses": [
    "thm:pid-regular"
  ],
  "lean": {
    "ref": "mathlib:IsRegularLocalRing.of_ringEquiv",
    "validation": "external"
  },
  "of": "thm:pid-regular"
});
