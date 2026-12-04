import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:extreme-value",
  "title": "The extreme value theorem",
  "uses": [
    "thm:compact-image"
  ],
  "lean": {
    "ref": "mathlib:IsCompact.exists_isMinOn",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
