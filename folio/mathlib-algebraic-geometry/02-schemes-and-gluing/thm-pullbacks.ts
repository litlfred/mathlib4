import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:pullbacks",
  "title": "Fibre products of schemes",
  "uses": [
    "def:glue-data",
    "thm:affine-equivalence"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.pullbackSpecIso",
    "validation": "external"
  },
  "proofs": [
    "prf:pullbacks"
  ],
  "tags": [
    "key-result"
  ]
});
