import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:epi-mono",
  "uses": [
    "thm:epi-mono"
  ],
  "lean": {
    "ref": "mathlib:SimplexCategory.epi_iff_surjective",
    "validation": "external"
  },
  "of": "thm:epi-mono"
});
