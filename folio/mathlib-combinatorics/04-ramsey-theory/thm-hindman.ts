import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:hindman",
  "title": "Hindman’s theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:Hindman.FP_partition_regular",
    "validation": "external"
  },
  "proofs": [
    "prf:hindman"
  ],
  "tags": [
    "key-result"
  ]
});
