import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:flat-mono",
  "title": "Flat monomorphisms are open immersions",
  "uses": [
    "thm:etale-smooth"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.IsOpenImmersion.of_flat_of_mono",
    "validation": "external"
  },
  "proofs": [
    "prf:flat-mono"
  ],
  "tags": [
    "key-result"
  ]
});
