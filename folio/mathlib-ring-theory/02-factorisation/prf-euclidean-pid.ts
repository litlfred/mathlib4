import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:euclidean-pid",
  "uses": [
    "thm:euclidean-pid"
  ],
  "lean": {
    "ref": "mathlib:EuclideanDomain.instIsPrincipalIdealRing",
    "validation": "external"
  },
  "of": "thm:euclidean-pid"
});
