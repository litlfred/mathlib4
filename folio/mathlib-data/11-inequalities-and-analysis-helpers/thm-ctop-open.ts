import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ctop-open",
  "title": "Openness through a realizer",
  "uses": [
    "thm:realizer-mem"
  ],
  "lean": {
    "ref": "mathlib:Ctop.Realizer.isOpen_iff",
    "validation": "external"
  },
  "proofs": [
    "prf:ctop-open"
  ],
  "tags": [
    "key-result"
  ]
});
