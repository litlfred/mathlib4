import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:third-iso",
  "uses": [
    "thm:third-iso"
  ],
  "lean": {
    "ref": "mathlib:QuotientGroup.quotientQuotientEquivQuotient",
    "validation": "external"
  },
  "of": "thm:third-iso"
});
