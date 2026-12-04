import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ergodic-extreme",
  "uses": [
    "thm:ergodic-extreme"
  ],
  "lean": {
    "ref": "mathlib:Ergodic.iff_mem_extremePoints",
    "validation": "external"
  },
  "of": "thm:ergodic-extreme"
});
