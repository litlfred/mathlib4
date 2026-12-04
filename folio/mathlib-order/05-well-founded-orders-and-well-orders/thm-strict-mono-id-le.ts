import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:strict-mono-id-le",
  "title": "A strictly increasing self-map of a well-order is inflationary",
  "uses": [],
  "lean": {
    "ref": "mathlib:StrictMono.id_le",
    "validation": "external"
  },
  "proofs": [
    "prf:strict-mono-id-le"
  ],
  "tags": [
    "key-result"
  ]
});
