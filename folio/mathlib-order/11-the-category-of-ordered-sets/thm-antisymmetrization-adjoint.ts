import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:antisymmetrization-adjoint",
  "title": "Antisymmetrization is left adjoint to the forgetful functor",
  "uses": [],
  "lean": {
    "ref": "mathlib:preordToPartOrdForgetAdjunction",
    "validation": "external"
  },
  "proofs": [
    "prf:antisymmetrization-adjoint"
  ],
  "tags": [
    "key-result"
  ]
});
