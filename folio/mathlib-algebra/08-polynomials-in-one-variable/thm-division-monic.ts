import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:division-monic",
  "title": "Division with remainder",
  "uses": [
    "def:polynomial"
  ],
  "lean": {
    "ref": "mathlib:Polynomial.modByMonic_add_div",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
