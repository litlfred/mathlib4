import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:dvr-tfae",
  "title": "Characterisations of discrete valuation rings",
  "uses": [
    "thm:valuation-ring-total",
    "thm:nakayama",
    "def:integral-element"
  ],
  "lean": {
    "ref": "mathlib:IsDiscreteValuationRing.TFAE",
    "validation": "external"
  },
  "proofs": [
    "prf:dvr-tfae"
  ],
  "tags": [
    "key-result"
  ]
});
