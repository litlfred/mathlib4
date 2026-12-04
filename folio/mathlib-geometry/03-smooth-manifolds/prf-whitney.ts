import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:whitney",
  "uses": [
    "thm:whitney"
  ],
  "lean": {
    "ref": "mathlib:exists_embedding_euclidean_of_compact",
    "validation": "external"
  },
  "of": "thm:whitney"
});
