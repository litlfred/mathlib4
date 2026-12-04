import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:euler-criterion",
  "uses": [
    "thm:euler-criterion"
  ],
  "lean": {
    "ref": "mathlib:ZMod.euler_criterion",
    "validation": "external"
  },
  "of": "thm:euler-criterion"
});
