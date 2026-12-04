import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:block-mul",
  "uses": [
    "thm:block-mul"
  ],
  "lean": {
    "ref": "mathlib:Matrix.fromBlocks_multiply",
    "validation": "external"
  },
  "of": "thm:block-mul"
});
