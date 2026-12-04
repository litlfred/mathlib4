import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:prenex-normal-form",
  "uses": [
    "thm:prenex-normal-form"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.BoundedFormula.realize_toPrenex",
    "validation": "external"
  },
  "of": "thm:prenex-normal-form"
});
