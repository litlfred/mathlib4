import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:open-mapping",
  "title": "The open mapping theorem",
  "uses": [
    "def:normed-space"
  ],
  "lean": {
    "ref": "mathlib:ContinuousLinearMap.isOpenMap",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
