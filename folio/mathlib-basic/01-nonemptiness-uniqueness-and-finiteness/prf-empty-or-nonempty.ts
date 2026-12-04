import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:empty-or-nonempty",
  "uses": [
    "thm:empty-or-nonempty"
  ],
  "lean": {
    "ref": "mathlib:isEmpty_or_nonempty",
    "validation": "external"
  },
  "of": "thm:empty-or-nonempty"
});
