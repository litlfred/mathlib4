import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:euler-product",
  "title": "The Euler product",
  "uses": [],
  "lean": {
    "ref": "mathlib:riemannZeta_eulerProduct_tprod",
    "validation": "external"
  },
  "proofs": [
    "prf:euler-product"
  ],
  "tags": [
    "key-result"
  ]
});
