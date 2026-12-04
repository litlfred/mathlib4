import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:order-dvd-card",
  "title": "The order of an element divides the order of the group",
  "uses": [
    "def:subgroup"
  ],
  "lean": {
    "ref": "mathlib:orderOf_dvd_card",
    "validation": "external"
  },
  "proofs": [
    "prf:order-dvd-card"
  ],
  "tags": [
    "key-result"
  ]
});
