import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:lucas-lehmer",
  "title": "The Lucas–Lehmer test",
  "uses": [],
  "lean": {
    "ref": "mathlib:lucas_lehmer_sufficiency",
    "validation": "external"
  },
  "proofs": [
    "prf:lucas-lehmer"
  ],
  "tags": [
    "key-result"
  ]
});
