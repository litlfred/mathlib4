import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:countable-union",
  "uses": [
    "thm:countable-union"
  ],
  "lean": {
    "ref": "mathlib:Set.countable_iUnion",
    "validation": "external"
  },
  "of": "thm:countable-union"
});
