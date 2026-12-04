import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:fin-rotate",
  "title": "The rotation of $\\mathrm{Fin}\\, n$",
  "uses": [
    "def:equiv"
  ],
  "lean": {
    "ref": "mathlib:finRotate_of_lt",
    "validation": "external"
  },
  "proofs": [
    "prf:fin-rotate"
  ],
  "tags": [
    "key-result"
  ]
});
