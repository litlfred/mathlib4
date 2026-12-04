import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:prim-iff",
  "uses": [
    "thm:prim-iff"
  ],
  "lean": {
    "ref": "mathlib:Nat.Primrec'.prim_iff",
    "validation": "external"
  },
  "of": "thm:prim-iff"
});
