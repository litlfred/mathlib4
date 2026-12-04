import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:liouville",
  "title": "Liouville numbers are transcendental",
  "uses": [],
  "lean": {
    "ref": "mathlib:Liouville.transcendental",
    "validation": "external"
  },
  "proofs": [
    "prf:liouville"
  ],
  "tags": [
    "key-result"
  ]
});
