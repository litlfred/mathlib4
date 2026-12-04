import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:change-of-basepoint",
  "title": "Change of base point",
  "uses": [
    "thm:path-assoc"
  ],
  "lean": {
    "ref": "mathlib:FundamentalGroup.fundamentalGroupMulEquivOfPath",
    "validation": "external"
  },
  "proofs": [
    "prf:change-of-basepoint"
  ],
  "tags": [
    "key-result"
  ]
});
