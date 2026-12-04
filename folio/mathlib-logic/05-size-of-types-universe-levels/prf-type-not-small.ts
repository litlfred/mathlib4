import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:type-not-small",
  "uses": [
    "thm:type-not-small"
  ],
  "lean": {
    "ref": "mathlib:not_small_type",
    "validation": "external"
  },
  "of": "thm:type-not-small"
});
