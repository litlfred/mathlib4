import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:exponent-laws",
  "uses": [
    "thm:exponent-laws"
  ],
  "lean": {
    "ref": "mathlib:Equiv.sumArrowEquivProdArrow",
    "validation": "external"
  },
  "of": "thm:exponent-laws"
});
