import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:group-commutative",
  "title": "Proper group schemes are commutative",
  "uses": [
    "thm:valuative-proper"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.isCommMonObj_of_isProper_of_geometricallyIntegral",
    "validation": "external"
  },
  "proofs": [
    "prf:group-commutative"
  ],
  "tags": [
    "key-result"
  ]
});
