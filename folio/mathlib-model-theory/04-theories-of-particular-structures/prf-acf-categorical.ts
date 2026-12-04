import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:acf-categorical",
  "uses": [
    "thm:acf-categorical"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Field.ACF_categorical",
    "validation": "external"
  },
  "of": "thm:acf-categorical"
});
