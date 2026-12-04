import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ergodic-extreme",
  "title": "Ergodic measures are extreme points",
  "uses": [
    "def:ergodic"
  ],
  "lean": {
    "ref": "mathlib:Ergodic.iff_mem_extremePoints",
    "validation": "external"
  },
  "proofs": [
    "prf:ergodic-extreme"
  ]
});
