import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:galois-sup",
  "uses": [
    "thm:galois-sup"
  ],
  "lean": {
    "ref": "mathlib:GaloisConnection.l_sSup",
    "validation": "external"
  },
  "of": "thm:galois-sup"
});
