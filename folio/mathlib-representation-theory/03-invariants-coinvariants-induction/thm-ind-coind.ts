import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ind-coind",
  "title": "Induction equals coinduction for finite index",
  "uses": [
    "thm:frobenius",
    "thm:coind-adjoint"
  ],
  "lean": {
    "ref": "mathlib:Rep.indCoindIso",
    "validation": "external"
  },
  "proofs": [
    "prf:ind-coind"
  ],
  "tags": [
    "key-result"
  ]
});
