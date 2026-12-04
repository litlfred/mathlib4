import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:hensel",
  "uses": [
    "thm:hensel"
  ],
  "lean": {
    "ref": "mathlib:hensels_lemma",
    "validation": "external"
  },
  "of": "thm:hensel"
});
