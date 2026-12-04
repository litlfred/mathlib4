import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:etale-smooth-unramified",
  "title": "Étale means smooth and unramified",
  "uses": [
    "thm:kaehler-universal"
  ],
  "lean": {
    "ref": "mathlib:RingHom.etale_iff_formallyUnramified_and_smooth",
    "validation": "external"
  },
  "proofs": [
    "prf:etale-smooth-unramified"
  ],
  "tags": [
    "key-result"
  ]
});
