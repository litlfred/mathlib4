import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:rat-denumerable",
  "uses": [
    "thm:rat-denumerable"
  ],
  "lean": {
    "ref": "mathlib:Rat.instDenumerable",
    "validation": "external"
  },
  "of": "thm:rat-denumerable"
});
