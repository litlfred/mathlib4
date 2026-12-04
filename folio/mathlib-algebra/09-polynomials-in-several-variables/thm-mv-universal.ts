import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:mv-universal",
  "title": "Universal property of polynomial rings",
  "uses": [
    "def:mv-polynomial"
  ],
  "lean": {
    "ref": "mathlib:MvPolynomial.aeval_unique",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
