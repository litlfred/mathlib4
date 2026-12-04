import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:coind-adjoint",
  "title": "Restriction is left adjoint to coinduction",
  "uses": [
    "def:representation"
  ],
  "lean": {
    "ref": "mathlib:Rep.resCoindHomEquiv",
    "validation": "external"
  },
  "proofs": [
    "prf:coind-adjoint"
  ],
  "tags": [
    "key-result"
  ]
});
