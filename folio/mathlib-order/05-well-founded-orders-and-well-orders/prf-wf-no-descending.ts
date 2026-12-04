import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:wf-no-descending",
  "uses": [
    "thm:wf-no-descending"
  ],
  "lean": {
    "ref": "mathlib:RelEmbedding.wellFounded_iff_isEmpty",
    "validation": "external"
  },
  "of": "thm:wf-no-descending"
});
