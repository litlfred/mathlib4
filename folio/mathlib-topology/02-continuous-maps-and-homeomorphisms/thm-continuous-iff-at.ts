import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:continuous-iff-at",
  "title": "Continuity is local",
  "uses": [
    "def:continuous"
  ],
  "lean": {
    "ref": "mathlib:continuous_iff_continuousAt",
    "validation": "external"
  }
});
