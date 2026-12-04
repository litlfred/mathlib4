import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:independent-le-span",
  "uses": [
    "thm:independent-le-span"
  ],
  "lean": {
    "ref": "mathlib:linearIndependent_le_span",
    "validation": "external"
  },
  "of": "thm:independent-le-span"
});
