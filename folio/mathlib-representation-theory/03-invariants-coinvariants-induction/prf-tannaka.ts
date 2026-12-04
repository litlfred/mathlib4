import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:tannaka",
  "uses": [
    "thm:tannaka"
  ],
  "lean": {
    "ref": "mathlib:TannakaDuality.FiniteGroup.equiv",
    "validation": "external"
  },
  "of": "thm:tannaka"
});
