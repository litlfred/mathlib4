import { definition } from "../../schema/builders";

export default definition({
  "label": "def:kernel",
  "title": "Markov kernel",
  "defines": [
    "kernel"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.IsMarkovKernel",
    "validation": "external"
  }
});
