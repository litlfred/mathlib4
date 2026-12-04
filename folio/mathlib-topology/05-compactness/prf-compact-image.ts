import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:compact-image",
  "uses": [
    "thm:compact-image"
  ],
  "lean": {
    "ref": "mathlib:IsCompact.image",
    "validation": "external"
  },
  "of": "thm:compact-image"
});
