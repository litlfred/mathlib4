import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:cayley-hamilton",
  "uses": [
    "thm:cayley-hamilton"
  ],
  "lean": {
    "ref": "mathlib:Matrix.aeval_self_charpoly",
    "validation": "external"
  },
  "of": "thm:cayley-hamilton"
});
