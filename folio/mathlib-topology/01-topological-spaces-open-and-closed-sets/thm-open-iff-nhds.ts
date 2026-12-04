import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:open-iff-nhds",
  "title": "Open sets are the neighbourhoods of each of their points",
  "uses": [
    "def:topological-space"
  ],
  "lean": {
    "ref": "mathlib:isOpen_iff_mem_nhds",
    "validation": "external"
  },
  "proofs": [
    "prf:open-iff-nhds"
  ]
});
