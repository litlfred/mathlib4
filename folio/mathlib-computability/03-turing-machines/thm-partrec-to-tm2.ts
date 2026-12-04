import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:partrec-to-tm2",
  "title": "Two-stack machines compute every partial recursive function",
  "uses": [
    "thm:topartrec-code"
  ],
  "lean": {
    "ref": "mathlib:Turing.PartrecToTM2.tr_eval",
    "validation": "external"
  },
  "proofs": [
    "prf:partrec-to-tm2"
  ],
  "tags": [
    "key-result"
  ]
});
