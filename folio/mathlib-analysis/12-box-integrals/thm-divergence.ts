import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:divergence",
  "title": "The divergence theorem for boxes",
  "uses": [],
  "lean": {
    "ref": "mathlib:BoxIntegral.hasIntegral_GP_divergence_of_forall_hasDerivWithinAt",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
