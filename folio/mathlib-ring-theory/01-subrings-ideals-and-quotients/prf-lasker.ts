import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:lasker",
  "uses": [
    "thm:lasker"
  ],
  "lean": {
    "ref": "mathlib:Submodule.isLasker",
    "validation": "external"
  },
  "of": "thm:lasker"
});
