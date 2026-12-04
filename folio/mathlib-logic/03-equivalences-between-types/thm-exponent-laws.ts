import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:exponent-laws",
  "title": "The exponent laws for types",
  "uses": [
    "def:equiv"
  ],
  "lean": {
    "ref": "mathlib:Equiv.sumArrowEquivProdArrow",
    "validation": "external"
  },
  "proofs": [
    "prf:exponent-laws"
  ],
  "tags": [
    "key-result"
  ]
});
