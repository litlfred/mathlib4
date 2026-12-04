import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:baire",
  "title": "The Baire category theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:dense_iInter_of_isOpen",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
