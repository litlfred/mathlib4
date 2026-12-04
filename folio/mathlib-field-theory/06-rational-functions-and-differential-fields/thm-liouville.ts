import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:liouville",
  "title": "Liouville’s theorem on elementary integration",
  "uses": [
    "def:intermediate-field"
  ],
  "lean": {
    "ref": "mathlib:isLiouville_of_finiteDimensional",
    "validation": "external"
  },
  "proofs": [
    "prf:liouville"
  ],
  "tags": [
    "key-result"
  ]
});
