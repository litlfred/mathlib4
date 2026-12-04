import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:lowenheim-skolem",
  "uses": [
    "thm:lowenheim-skolem"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.exists_elementaryEmbedding_card_eq",
    "validation": "external"
  },
  "of": "thm:lowenheim-skolem"
});
