import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:h-zero",
  "uses": [
    "thm:h-zero"
  ],
  "lean": {
    "ref": "mathlib:TopCat.singularHomology₀Iso",
    "validation": "external"
  },
  "of": "thm:h-zero"
});
