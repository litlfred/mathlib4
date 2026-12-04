import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:tower-law",
  "uses": [
    "thm:tower-law"
  ],
  "lean": {
    "ref": "mathlib:Module.finrank_mul_finrank",
    "validation": "external"
  },
  "of": "thm:tower-law"
});
