import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ruzsa-triangle",
  "uses": [
    "thm:ruzsa-triangle"
  ],
  "lean": {
    "ref": "mathlib:Finset.ruzsa_triangle_inequality_div_div_div",
    "validation": "external"
  },
  "of": "thm:ruzsa-triangle"
});
