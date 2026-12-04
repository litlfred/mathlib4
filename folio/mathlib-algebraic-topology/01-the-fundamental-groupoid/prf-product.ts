import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:product",
  "uses": [
    "thm:product"
  ],
  "lean": {
    "ref": "mathlib:FundamentalGroupoidFunctor.prodIso",
    "validation": "external"
  },
  "of": "thm:product"
});
