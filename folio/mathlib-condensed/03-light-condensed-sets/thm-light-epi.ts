import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:light-epi",
  "title": "Epimorphisms of light condensed sets",
  "uses": [
    "def:condensed"
  ],
  "lean": {
    "ref": "mathlib:LightCondSet.epi_iff_locallySurjective_on_lightProfinite",
    "validation": "external"
  },
  "proofs": [
    "prf:light-epi"
  ],
  "tags": [
    "key-result"
  ]
});
