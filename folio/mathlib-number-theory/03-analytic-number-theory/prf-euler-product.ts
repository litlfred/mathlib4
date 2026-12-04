import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:euler-product",
  "uses": [
    "thm:euler-product"
  ],
  "lean": {
    "ref": "mathlib:riemannZeta_eulerProduct_tprod",
    "validation": "external"
  },
  "of": "thm:euler-product"
});
