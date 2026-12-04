import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:compact-closed",
  "uses": [
    "thm:compact-closed"
  ],
  "lean": {
    "ref": "mathlib:IsCompact.isClosed",
    "validation": "external"
  },
  "of": "thm:compact-closed"
});
