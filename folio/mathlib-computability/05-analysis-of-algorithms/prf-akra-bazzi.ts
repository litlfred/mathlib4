import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:akra-bazzi",
  "uses": [
    "thm:akra-bazzi"
  ],
  "lean": {
    "ref": "mathlib:AkraBazziRecurrence.isTheta_asympBound",
    "validation": "external"
  },
  "of": "thm:akra-bazzi"
});
