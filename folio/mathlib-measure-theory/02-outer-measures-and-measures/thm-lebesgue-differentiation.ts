import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:lebesgue-differentiation",
  "title": "The Lebesgue differentiation theorem",
  "uses": [
    "thm:radon-nikodym"
  ],
  "lean": {
    "ref": "mathlib:Besicovitch.ae_tendsto_rnDeriv",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
