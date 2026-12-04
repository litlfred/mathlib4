import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:identity",
  "title": "The identity theorem",
  "uses": [
    "def:analytic-at"
  ],
  "lean": {
    "ref": "mathlib:AnalyticOnNhd.eqOn_of_preconnected_of_eventuallyEq",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
