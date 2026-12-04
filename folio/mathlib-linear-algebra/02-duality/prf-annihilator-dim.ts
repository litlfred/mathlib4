import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:annihilator-dim",
  "uses": [
    "thm:annihilator-dim"
  ],
  "lean": {
    "ref": "mathlib:Subspace.finrank_add_finrank_dualAnnihilator_eq",
    "validation": "external"
  },
  "of": "thm:annihilator-dim"
});
