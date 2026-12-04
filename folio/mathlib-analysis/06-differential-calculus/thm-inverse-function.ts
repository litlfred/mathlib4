import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:inverse-function",
  "title": "The inverse function theorem",
  "uses": [
    "def:fderiv"
  ],
  "lean": {
    "ref": "mathlib:ContDiffAt.toOpenPartialHomeomorph",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
