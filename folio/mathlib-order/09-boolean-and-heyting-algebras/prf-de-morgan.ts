import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:de-morgan",
  "uses": [
    "thm:de-morgan"
  ],
  "lean": {
    "ref": "mathlib:compl_sup",
    "validation": "external"
  },
  "of": "thm:de-morgan"
});
