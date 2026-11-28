import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:chain-rule",
  "uses": [
    "thm:chain-rule"
  ],
  "lean": {
    "ref": "mathlib:InformationTheory.klDiv_compProd_eq_add",
    "validation": "external"
  },
  "of": "thm:chain-rule"
});
