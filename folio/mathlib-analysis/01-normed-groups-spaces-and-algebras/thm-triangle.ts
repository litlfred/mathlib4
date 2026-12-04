import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:triangle",
  "title": "The triangle inequality",
  "uses": [
    "def:normed-space"
  ],
  "lean": {
    "ref": "mathlib:norm_add_le",
    "validation": "external"
  }
});
