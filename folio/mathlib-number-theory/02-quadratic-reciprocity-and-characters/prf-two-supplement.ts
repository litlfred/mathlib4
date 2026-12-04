import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:two-supplement",
  "uses": [
    "thm:two-supplement"
  ],
  "lean": {
    "ref": "mathlib:ZMod.exists_sq_eq_two_iff",
    "validation": "external"
  },
  "of": "thm:two-supplement"
});
