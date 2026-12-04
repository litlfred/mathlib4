import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:left-inverse-invfun",
  "uses": [
    "thm:left-inverse-invfun"
  ],
  "lean": {
    "ref": "mathlib:Function.leftInverse_invFun",
    "validation": "external"
  },
  "of": "thm:left-inverse-invfun"
});
