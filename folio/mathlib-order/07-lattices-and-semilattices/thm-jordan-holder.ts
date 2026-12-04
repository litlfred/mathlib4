import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:jordan-holder",
  "title": "The Jordan–Hölder theorem",
  "uses": [
    "def:lattice"
  ],
  "lean": {
    "ref": "mathlib:CompositionSeries.jordan_holder",
    "validation": "external"
  },
  "proofs": [
    "prf:jordan-holder"
  ],
  "tags": [
    "key-result"
  ]
});
