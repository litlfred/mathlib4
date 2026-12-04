import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:zmod-card",
  "title": "The size of the integers modulo n",
  "uses": [
    "def:zmod"
  ],
  "lean": {
    "ref": "mathlib:ZMod.card",
    "validation": "external"
  },
  "proofs": [
    "prf:zmod-card"
  ],
  "tags": [
    "key-result"
  ]
});
