import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:change-of-basepoint",
  "uses": [
    "thm:change-of-basepoint"
  ],
  "lean": {
    "ref": "mathlib:FundamentalGroup.fundamentalGroupMulEquivOfPath",
    "validation": "external"
  },
  "of": "thm:change-of-basepoint"
});
