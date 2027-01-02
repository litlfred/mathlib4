import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sm-prod-mem",
  "uses": [
    "thm:sm-prod-mem"
  ],
  "lean": {
    "ref": "mathlib:Submonoid.prod_mem",
    "validation": "external"
  },
  "of": "thm:sm-prod-mem"
});
