import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pell",
  "uses": [
    "thm:pell"
  ],
  "lean": {
    "ref": "mathlib:Pell.exists_of_not_isSquare",
    "validation": "external"
  },
  "of": "thm:pell"
});
