import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:bijective-inverse",
  "uses": [
    "thm:bijective-inverse"
  ],
  "lean": {
    "ref": "mathlib:Function.bijective_iff_has_inverse",
    "validation": "external"
  },
  "of": "thm:bijective-inverse"
});
