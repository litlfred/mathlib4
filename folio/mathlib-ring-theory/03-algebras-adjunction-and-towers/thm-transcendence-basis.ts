import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:transcendence-basis",
  "title": "Transcendence bases exist",
  "uses": [
    "thm:adjoin-singleton"
  ],
  "lean": {
    "ref": "mathlib:exists_isTranscendenceBasis",
    "validation": "external"
  },
  "proofs": [
    "prf:transcendence-basis"
  ],
  "tags": [
    "key-result"
  ]
});
