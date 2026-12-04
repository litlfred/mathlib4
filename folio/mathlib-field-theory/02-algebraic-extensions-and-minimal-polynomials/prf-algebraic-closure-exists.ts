import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:algebraic-closure-exists",
  "uses": [
    "thm:algebraic-closure-exists"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicClosure.isAlgClosed",
    "validation": "external"
  },
  "of": "thm:algebraic-closure-exists"
});
