import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:embedding-injective",
  "uses": [
    "thm:embedding-injective"
  ],
  "lean": {
    "ref": "mathlib:EmbeddingLike.injective",
    "validation": "external"
  },
  "of": "thm:embedding-injective"
});
