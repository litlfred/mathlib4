import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:fundamental-lemma",
  "title": "The fundamental lemma of homotopical algebra",
  "uses": [
    "thm:whitehead"
  ],
  "lean": {
    "ref": "mathlib:HomotopicalAlgebra.bijective_leftHomotopyClassToHom",
    "validation": "external"
  },
  "proofs": [
    "prf:fundamental-lemma"
  ],
  "tags": [
    "key-result"
  ]
});
