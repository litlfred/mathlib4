import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:chain-rule",
  "title": "The chain rule",
  "uses": [
    "def:fderiv"
  ],
  "lean": {
    "ref": "mathlib:HasFDerivAt.comp",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
