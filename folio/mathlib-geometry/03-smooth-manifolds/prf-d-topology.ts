import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:d-topology",
  "uses": [
    "thm:d-topology"
  ],
  "lean": {
    "ref": "mathlib:Diffeology.isOpen_iff_preimages_plots",
    "validation": "external"
  },
  "of": "thm:d-topology"
});
