import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:etale-field",
  "title": "Étale algebras over a field are separable",
  "uses": [
    "thm:etale-smooth-unramified"
  ],
  "lean": {
    "ref": "mathlib:Algebra.FormallyEtale.iff_isSeparable",
    "validation": "external"
  },
  "proofs": [
    "prf:etale-field"
  ],
  "tags": [
    "key-result"
  ]
});
