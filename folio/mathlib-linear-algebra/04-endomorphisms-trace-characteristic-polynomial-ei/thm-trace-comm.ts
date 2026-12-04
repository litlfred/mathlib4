import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:trace-comm",
  "title": "The trace is invariant under cyclic permutation",
  "uses": [
    "def:char-poly"
  ],
  "lean": {
    "ref": "mathlib:Matrix.trace_mul_comm",
    "validation": "external"
  },
  "proofs": [
    "prf:trace-comm"
  ],
  "tags": [
    "key-result"
  ]
});
