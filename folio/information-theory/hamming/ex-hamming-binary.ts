import { example } from "../../schema/builders";

export default example({
  "label": "ex:hamming-binary",
  "title": "Two binary words",
  "interprets": "def:hamming-dist",
  "uses": [
    "def:hamming-dist",
    "def:hamming-norm",
    "prop:hamming-norm"
  ]
});
