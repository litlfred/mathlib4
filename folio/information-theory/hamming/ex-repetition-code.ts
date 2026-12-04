import { example } from "../../schema/builders";

export default example({
  "label": "ex:repetition-code",
  "title": "The repetition code corrects one error",
  "interprets": "prop:hamming-metric",
  "uses": [
    "def:hamming-dist",
    "prop:hamming-metric"
  ]
});
