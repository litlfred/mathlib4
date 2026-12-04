import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Hamming spaces",
  label: "chap:hamming",
  tabLabel: "3",
  sections: [
    section({"title": "The Hamming distance", "label": "sec:hamming-distance", "blocks": ["hamming-purpose", "def-hamming-dist", "prop-hamming-metric", "prf-hamming-metric", "prop-hamming-maps"]}),
    section({"title": "The Hamming weight", "label": "sec:hamming-weight", "blocks": ["def-hamming-norm", "prop-hamming-norm", "rem-hamming-synonym", "ex-hamming-binary"]}),
    section({"title": "Error correction", "label": "sec:error-correction", "blocks": ["ex-repetition-code"]}),
  ],
});
