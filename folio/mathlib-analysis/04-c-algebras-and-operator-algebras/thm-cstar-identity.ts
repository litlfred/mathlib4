import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:cstar-identity",
  "title": "The C*-identity",
  "uses": [],
  "lean": {
    "ref": "mathlib:CStarRing.norm_star_mul_self",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
