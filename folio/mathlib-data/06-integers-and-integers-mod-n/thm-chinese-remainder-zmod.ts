import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:chinese-remainder-zmod",
  "title": "The Chinese remainder theorem for rings",
  "uses": [
    "thm:bezout",
    "thm:zmod-zero-iff"
  ],
  "lean": {
    "ref": "mathlib:ZMod.chineseRemainder",
    "validation": "external"
  },
  "proofs": [
    "prf:chinese-remainder-zmod"
  ],
  "tags": [
    "key-result"
  ]
});
