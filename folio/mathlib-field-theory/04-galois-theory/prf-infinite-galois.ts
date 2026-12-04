import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:infinite-galois",
  "uses": [
    "thm:infinite-galois"
  ],
  "lean": {
    "ref": "mathlib:InfiniteGalois.IntermediateFieldEquivClosedSubgroup",
    "validation": "external"
  },
  "of": "thm:infinite-galois"
});
