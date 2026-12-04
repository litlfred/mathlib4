import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:epi-stonean",
  "uses": [
    "thm:epi-stonean"
  ],
  "lean": {
    "ref": "mathlib:CondensedSet.epi_iff_surjective_on_stonean",
    "validation": "external"
  },
  "of": "thm:epi-stonean"
});
