import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:topartrec-code",
  "title": "Partial recursion as a language of list programs",
  "uses": [
    "def:partrec",
    "thm:prim-iff"
  ],
  "lean": {
    "ref": "mathlib:Turing.ToPartrec.Code.exists_code",
    "validation": "external"
  },
  "proofs": [
    "prf:topartrec-code"
  ],
  "tags": [
    "key-result"
  ]
});
