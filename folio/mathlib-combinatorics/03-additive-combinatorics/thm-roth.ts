import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:roth",
  "title": "Roth’s theorem on arithmetic progressions",
  "uses": [
    "def:three-ap-free",
    "thm:triangle-removal"
  ],
  "lean": {
    "ref": "mathlib:rothNumberNat_isLittleO_id",
    "validation": "external"
  },
  "proofs": [
    "prf:roth"
  ],
  "tags": [
    "key-result"
  ]
});
