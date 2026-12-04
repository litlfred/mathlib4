import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:wilson",
  "title": "Wilson theorem",
  "uses": [
    "thm:fermat-little"
  ],
  "lean": {
    "ref": "mathlib:ZMod.wilsons_lemma",
    "validation": "external"
  },
  "proofs": [
    "prf:wilson"
  ],
  "tags": [
    "key-result"
  ]
});
