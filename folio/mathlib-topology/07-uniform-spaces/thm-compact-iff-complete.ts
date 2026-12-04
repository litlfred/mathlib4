import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:compact-iff-complete",
  "title": "Compact means complete and totally bounded",
  "uses": [
    "def:uniform-space",
    "def:compact-set"
  ],
  "lean": {
    "ref": "mathlib:isCompact_iff_totallyBounded_isComplete",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
