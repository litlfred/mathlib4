import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:levy-upward",
  "title": "Lévy's upward theorem",
  "uses": [
    "thm:martingale-convergence"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.Integrable.tendsto_ae_condExp",
    "validation": "external"
  }
});
