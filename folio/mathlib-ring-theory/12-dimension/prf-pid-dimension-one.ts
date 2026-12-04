import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pid-dimension-one",
  "uses": [
    "thm:pid-dimension-one"
  ],
  "lean": {
    "ref": "mathlib:IsPrincipalIdealRing.ringKrullDim_eq_one",
    "validation": "external"
  },
  "of": "thm:pid-dimension-one"
});
