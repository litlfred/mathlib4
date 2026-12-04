import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:noetherian-space",
  "title": "Noetherian schemes have Noetherian spaces",
  "uses": [
    "thm:affine-basis"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.IsNoetherian.noetherianSpace",
    "validation": "external"
  },
  "proofs": [
    "prf:noetherian-space"
  ],
  "tags": [
    "key-result"
  ]
});
