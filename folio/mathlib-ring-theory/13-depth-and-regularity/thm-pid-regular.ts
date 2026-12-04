import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:pid-regular",
  "title": "Local principal ideal domains are regular",
  "uses": [
    "thm:pid-dimension-one",
    "thm:dvr-tfae"
  ],
  "lean": {
    "ref": "mathlib:IsRegularLocalRing.of_ringEquiv",
    "validation": "external"
  },
  "proofs": [
    "prf:pid-regular"
  ],
  "tags": [
    "key-result"
  ]
});
