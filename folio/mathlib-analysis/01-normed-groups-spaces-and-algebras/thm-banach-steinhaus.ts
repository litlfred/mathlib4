import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:banach-steinhaus",
  "title": "The uniform boundedness principle",
  "uses": [
    "def:normed-space"
  ],
  "lean": {
    "ref": "mathlib:WithSeminorms.banach_steinhaus",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
