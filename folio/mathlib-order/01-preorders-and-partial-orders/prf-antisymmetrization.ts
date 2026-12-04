import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:antisymmetrization",
  "uses": [
    "thm:antisymmetrization"
  ],
  "lean": {
    "ref": "mathlib:instPartialOrderAntisymmetrization",
    "validation": "external"
  },
  "of": "thm:antisymmetrization"
});
