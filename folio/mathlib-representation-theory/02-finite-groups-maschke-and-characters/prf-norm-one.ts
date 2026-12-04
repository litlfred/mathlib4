import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:norm-one",
  "uses": [
    "thm:norm-one"
  ],
  "lean": {
    "ref": "mathlib:FDRep.simple_iff_char_is_norm_one",
    "validation": "external"
  },
  "of": "thm:norm-one"
});
