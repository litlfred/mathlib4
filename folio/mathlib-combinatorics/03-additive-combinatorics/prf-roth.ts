import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:roth",
  "uses": [
    "thm:roth"
  ],
  "lean": {
    "ref": "mathlib:rothNumberNat_isLittleO_id",
    "validation": "external"
  },
  "of": "thm:roth"
});
