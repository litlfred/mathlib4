import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:card-real",
  "uses": [
    "thm:card-real"
  ],
  "lean": {
    "ref": "mathlib:Cardinal.mk_real",
    "validation": "external"
  },
  "of": "thm:card-real"
});
