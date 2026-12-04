import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:riesz-markov-kakutani",
  "title": "The Riesz–Markov–Kakutani theorem",
  "uses": [
    "def:bochner-integral"
  ],
  "lean": {
    "ref": "mathlib:RealRMK.integral_rieszMeasure",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
