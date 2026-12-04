import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:light-epi",
  "uses": [
    "thm:light-epi"
  ],
  "lean": {
    "ref": "mathlib:LightCondSet.epi_iff_locallySurjective_on_lightProfinite",
    "validation": "external"
  },
  "of": "thm:light-epi"
});
