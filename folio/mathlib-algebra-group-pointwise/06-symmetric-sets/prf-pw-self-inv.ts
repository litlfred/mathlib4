import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pw-self-inv",
  "uses": [
    "lem:pw-self-inv"
  ],
  "lean": {
    "ref": "mathlib:Set.isSelfInv_iff_inv_subset",
    "validation": "external"
  },
  "of": "lem:pw-self-inv"
});
