import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:krull-maximal",
  "uses": [
    "thm:krull-maximal"
  ],
  "lean": {
    "ref": "mathlib:Ideal.exists_le_maximal",
    "validation": "external"
  },
  "of": "thm:krull-maximal"
});
