import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:wedderburn-artin",
  "title": "The Wedderburn–Artin theorem",
  "uses": [
    "def:ideal"
  ],
  "lean": {
    "ref": "mathlib:IsSemisimpleRing.exists_algEquiv_pi_matrix_divisionRing",
    "validation": "external"
  },
  "proofs": [
    "prf:wedderburn-artin"
  ],
  "tags": [
    "key-result"
  ]
});
