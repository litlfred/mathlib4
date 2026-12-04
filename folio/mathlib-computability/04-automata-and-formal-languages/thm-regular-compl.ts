import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:regular-compl",
  "title": "Regular languages are closed under complement and union",
  "uses": [
    "def:dfa"
  ],
  "lean": {
    "ref": "mathlib:Language.IsRegular.compl",
    "validation": "external"
  },
  "proofs": [
    "prf:regular-compl"
  ],
  "tags": [
    "key-result"
  ]
});
