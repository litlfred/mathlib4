import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:algebraic-closure-unique",
  "uses": [
    "thm:algebraic-closure-unique"
  ],
  "lean": {
    "ref": "mathlib:IsAlgClosure.equiv",
    "validation": "external"
  },
  "of": "thm:algebraic-closure-unique"
});
