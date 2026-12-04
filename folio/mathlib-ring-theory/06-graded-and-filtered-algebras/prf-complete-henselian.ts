import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:complete-henselian",
  "uses": [
    "thm:complete-henselian"
  ],
  "lean": {
    "ref": "mathlib:IsAdicComplete.henselianRing",
    "validation": "external"
  },
  "of": "thm:complete-henselian"
});
