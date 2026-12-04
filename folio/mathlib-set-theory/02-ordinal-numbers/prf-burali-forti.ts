import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:burali-forti",
  "uses": [
    "thm:burali-forti"
  ],
  "lean": {
    "ref": "mathlib:not_small_ordinal",
    "validation": "external"
  },
  "of": "thm:burali-forti"
});
