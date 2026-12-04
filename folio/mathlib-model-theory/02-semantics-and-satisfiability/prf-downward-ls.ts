import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:downward-ls",
  "uses": [
    "thm:downward-ls"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.exists_elementarySubstructure_card_eq",
    "validation": "external"
  },
  "of": "thm:downward-ls"
});
