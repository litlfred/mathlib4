import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:los",
  "uses": [
    "thm:los"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.Ultraproduct.sentence_realize",
    "validation": "external"
  },
  "of": "thm:los"
});
