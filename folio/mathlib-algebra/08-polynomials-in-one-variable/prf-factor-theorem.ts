import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:factor-theorem",
  "uses": [
    "thm:factor-theorem"
  ],
  "lean": {
    "ref": "mathlib:Polynomial.dvd_iff_isRoot",
    "validation": "external"
  },
  "of": "thm:factor-theorem"
});
