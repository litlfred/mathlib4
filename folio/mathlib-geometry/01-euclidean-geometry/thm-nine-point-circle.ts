import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:nine-point-circle",
  "title": "The nine-point circle",
  "uses": [
    "thm:euler-line"
  ],
  "lean": {
    "ref": "mathlib:Affine.Triangle.altitudeFoot_mem_ninePointCircle",
    "validation": "external"
  },
  "proofs": [
    "prf:nine-point-circle"
  ],
  "tags": [
    "key-result"
  ]
});
