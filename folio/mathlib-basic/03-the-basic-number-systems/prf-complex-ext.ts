import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:complex-ext",
  "uses": [
    "thm:complex-ext"
  ],
  "lean": {
    "ref": "mathlib:Complex.ext",
    "validation": "external"
  },
  "of": "thm:complex-ext"
});
