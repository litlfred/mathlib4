import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:connected-image",
  "title": "Continuous images of connected sets are connected",
  "uses": [
    "def:connected-space",
    "def:continuous"
  ],
  "lean": {
    "ref": "mathlib:IsPreconnected.image",
    "validation": "external"
  }
});
