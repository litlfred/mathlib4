import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:d-topology",
  "title": "The D-topology",
  "uses": [
    "def:diffeological-space"
  ],
  "lean": {
    "ref": "mathlib:Diffeology.isOpen_iff_preimages_plots",
    "validation": "external"
  },
  "proofs": [
    "prf:d-topology"
  ],
  "tags": [
    "key-result"
  ]
});
