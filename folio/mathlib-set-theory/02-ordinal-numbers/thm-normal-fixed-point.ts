import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:normal-fixed-point",
  "title": "Normal functions have fixed points",
  "uses": [
    "def:ordinal"
  ],
  "lean": {
    "ref": "mathlib:Ordinal.nfp_fp",
    "validation": "external"
  },
  "proofs": [
    "prf:normal-fixed-point"
  ],
  "tags": [
    "key-result"
  ]
});
