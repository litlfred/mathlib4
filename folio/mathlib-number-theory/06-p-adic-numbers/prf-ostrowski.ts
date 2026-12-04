import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ostrowski",
  "uses": [
    "thm:ostrowski"
  ],
  "lean": {
    "ref": "mathlib:Rat.AbsoluteValue.equiv_real_or_padic",
    "validation": "external"
  },
  "of": "thm:ostrowski"
});
