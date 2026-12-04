import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:char-integral",
  "uses": [
    "thm:char-integral"
  ],
  "lean": {
    "ref": "mathlib:Representation.isIntegral_character",
    "validation": "external"
  },
  "of": "thm:char-integral"
});
