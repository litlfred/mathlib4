import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:epi-stonean",
  "title": "Epimorphisms are surjective on extremally disconnected spaces",
  "uses": [
    "thm:stonean-equivalence"
  ],
  "lean": {
    "ref": "mathlib:CondensedSet.epi_iff_surjective_on_stonean",
    "validation": "external"
  },
  "proofs": [
    "prf:epi-stonean"
  ],
  "tags": [
    "key-result"
  ]
});
