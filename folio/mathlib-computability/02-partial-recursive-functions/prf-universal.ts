import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:universal",
  "uses": [
    "thm:universal"
  ],
  "lean": {
    "ref": "mathlib:Nat.Partrec.Code.eval_part",
    "validation": "external"
  },
  "of": "thm:universal"
});
