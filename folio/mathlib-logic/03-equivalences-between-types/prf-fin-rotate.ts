import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:fin-rotate",
  "uses": [
    "thm:fin-rotate"
  ],
  "lean": {
    "ref": "mathlib:finRotate_of_lt",
    "validation": "external"
  },
  "of": "thm:fin-rotate"
});
