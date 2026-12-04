import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:dlo-categorical",
  "uses": [
    "thm:dlo-categorical"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.aleph0_categorical_dlo",
    "validation": "external"
  },
  "of": "thm:dlo-categorical"
});
