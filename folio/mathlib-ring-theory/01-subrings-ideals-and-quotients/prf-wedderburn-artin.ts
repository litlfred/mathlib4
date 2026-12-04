import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:wedderburn-artin",
  "uses": [
    "thm:wedderburn-artin"
  ],
  "lean": {
    "ref": "mathlib:IsSemisimpleRing.exists_algEquiv_pi_matrix_divisionRing",
    "validation": "external"
  },
  "of": "thm:wedderburn-artin"
});
