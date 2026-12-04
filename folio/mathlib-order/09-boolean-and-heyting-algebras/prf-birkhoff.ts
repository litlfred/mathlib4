import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:birkhoff",
  "uses": [
    "thm:birkhoff"
  ],
  "lean": {
    "ref": "mathlib:OrderIso.lowerSetSupIrred",
    "validation": "external"
  },
  "of": "thm:birkhoff"
});
