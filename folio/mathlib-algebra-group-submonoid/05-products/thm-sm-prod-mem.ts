import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:sm-prod-mem",
  "title": "Finite products in a submonoid",
  "uses": [
    "def:sm-submonoid"
  ],
  "lean": {
    "ref": "mathlib:Submonoid.prod_mem",
    "validation": "external"
  }
});
