import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:heyting-adjunction",
  "uses": [
    "thm:heyting-adjunction"
  ],
  "lean": {
    "ref": "mathlib:le_himp_iff",
    "validation": "external"
  },
  "of": "thm:heyting-adjunction"
});
