import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:abelianization",
  "uses": [
    "thm:abelianization"
  ],
  "lean": {
    "ref": "mathlib:Abelianization.ker_of",
    "validation": "external"
  },
  "of": "thm:abelianization"
});
