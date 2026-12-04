import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:sum-encoding",
  "title": "Encoding a sum",
  "uses": [
    "thm:encode-injective",
    "thm:nat-sum-nat"
  ],
  "lean": {
    "ref": "mathlib:Encodable.encode_inl",
    "validation": "external"
  },
  "proofs": [
    "prf:sum-encoding"
  ],
  "tags": [
    "key-result"
  ]
});
