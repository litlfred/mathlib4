import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:whitehead",
  "title": "Whitehead’s theorem",
  "uses": [
    "thm:left-right-homotopy"
  ],
  "lean": {
    "ref": "mathlib:HomotopicalAlgebra.RightHomotopyClass.whitehead",
    "validation": "external"
  },
  "proofs": [
    "prf:whitehead"
  ],
  "tags": [
    "key-result"
  ]
});
