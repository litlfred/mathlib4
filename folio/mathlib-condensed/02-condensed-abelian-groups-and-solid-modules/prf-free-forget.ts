import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:free-forget",
  "uses": [
    "thm:free-forget"
  ],
  "lean": {
    "ref": "mathlib:Condensed.freeForgetAdjunction",
    "validation": "external"
  },
  "of": "thm:free-forget"
});
