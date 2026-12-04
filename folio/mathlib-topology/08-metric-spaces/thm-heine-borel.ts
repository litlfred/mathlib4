import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:heine-borel",
  "title": "The Heine–Borel theorem",
  "uses": [
    "def:metric-space",
    "def:compact-set"
  ],
  "lean": {
    "ref": "mathlib:Metric.isCompact_iff_isClosed_bounded",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
