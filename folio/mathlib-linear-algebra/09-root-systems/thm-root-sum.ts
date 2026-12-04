import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:root-sum",
  "title": "Roots at an obtuse angle add to a root",
  "uses": [
    "thm:coxeter-weight-le-four"
  ],
  "lean": {
    "ref": "mathlib:RootPairing.root_add_root_mem_of_pairingIn_neg",
    "validation": "external"
  },
  "proofs": [
    "prf:root-sum"
  ],
  "tags": [
    "key-result"
  ]
});
