import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:fernique",
  "title": "Fernique's theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.IsGaussian.exists_integrable_exp_sq",
    "validation": "external"
  }
});
