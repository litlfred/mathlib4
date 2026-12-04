import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:post",
  "title": "Post’s theorem",
  "uses": [
    "thm:rfind"
  ],
  "lean": {
    "ref": "mathlib:ComputablePred.computable_iff_re_compl_re",
    "validation": "external"
  },
  "proofs": [
    "prf:post"
  ],
  "tags": [
    "key-result"
  ]
});
