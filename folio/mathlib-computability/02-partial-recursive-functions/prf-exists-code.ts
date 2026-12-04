import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:exists-code",
  "uses": [
    "thm:exists-code"
  ],
  "lean": {
    "ref": "mathlib:Nat.Partrec.Code.exists_code",
    "validation": "external"
  },
  "of": "thm:exists-code"
});
