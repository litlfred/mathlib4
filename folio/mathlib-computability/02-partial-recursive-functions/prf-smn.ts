import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:smn",
  "uses": [
    "thm:smn"
  ],
  "lean": {
    "ref": "mathlib:Nat.Partrec.Code.smn",
    "validation": "external"
  },
  "of": "thm:smn"
});
