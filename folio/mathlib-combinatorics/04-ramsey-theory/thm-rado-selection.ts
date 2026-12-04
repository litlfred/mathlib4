import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:rado-selection",
  "title": "Rado’s selection principle",
  "uses": [],
  "lean": {
    "ref": "mathlib:Finset.rado_selection",
    "validation": "external"
  },
  "proofs": [
    "prf:rado-selection"
  ],
  "tags": [
    "key-result"
  ]
});
