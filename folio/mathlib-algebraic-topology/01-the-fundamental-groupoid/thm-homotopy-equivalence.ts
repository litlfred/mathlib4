import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:homotopy-equivalence",
  "title": "Homotopy invariance of the fundamental groupoid",
  "uses": [
    "thm:homotopic-maps"
  ],
  "lean": {
    "ref": "mathlib:FundamentalGroupoidFunctor.equivOfHomotopyEquiv",
    "validation": "external"
  },
  "proofs": [
    "prf:homotopy-equivalence"
  ],
  "tags": [
    "key-result"
  ]
});
