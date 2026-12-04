import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:pequiv-mem",
  "title": "Partial equivalences are symmetric",
  "uses": [
    "def:pequiv"
  ],
  "lean": {
    "ref": "mathlib:PEquiv.mem_iff_mem",
    "validation": "external"
  },
  "proofs": [
    "prf:pequiv-mem"
  ],
  "tags": [
    "key-result"
  ]
});
