import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:euclidean-pid",
  "title": "Euclidean domains are principal ideal domains",
  "uses": [
    "def:ideal"
  ],
  "lean": {
    "ref": "mathlib:EuclideanDomain.instIsPrincipalIdealRing",
    "validation": "external"
  },
  "proofs": [
    "prf:euclidean-pid"
  ],
  "tags": [
    "key-result"
  ]
});
