import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:zmod-zero-iff",
  "uses": [
    "thm:zmod-zero-iff"
  ],
  "lean": {
    "ref": "mathlib:ZMod.intCast_zmod_eq_zero_iff_dvd",
    "validation": "external"
  },
  "of": "thm:zmod-zero-iff"
});
