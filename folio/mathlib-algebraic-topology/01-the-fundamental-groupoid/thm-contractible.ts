import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:contractible",
  "title": "Contractible spaces are simply connected",
  "uses": [
    "thm:homotopy-equivalence",
    "def:simply-connected"
  ],
  "lean": {
    "ref": "mathlib:SimplyConnectedSpace.ofContractible",
    "validation": "external"
  },
  "proofs": [
    "prf:contractible"
  ],
  "tags": [
    "key-result"
  ]
});
