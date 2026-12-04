import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:second-iso",
  "uses": [
    "thm:second-iso"
  ],
  "lean": {
    "ref": "mathlib:QuotientGroup.quotientInfEquivProdNormalQuotient",
    "validation": "external"
  },
  "of": "thm:second-iso"
});
