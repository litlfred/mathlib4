import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:luroth",
  "uses": [
    "thm:luroth"
  ],
  "lean": {
    "ref": "mathlib:RatFunc.Luroth.eq_adjoin_generator",
    "validation": "external"
  },
  "of": "thm:luroth"
});
