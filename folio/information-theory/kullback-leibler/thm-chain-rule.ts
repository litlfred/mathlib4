import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:chain-rule",
  "title": "Chain rule",
  "uses": [
    "def:kl-div"
  ],
  "lean": {
    "ref": "mathlib:InformationTheory.klDiv_compProd_eq_add",
    "validation": "external"
  },
  "proofs": [
    "prf:chain-rule"
  ],
  "tags": [
    "key-result"
  ]
});
