import { definition } from "../../schema/builders";

export default definition({
  "label": "def:kl-div",
  "title": "Kullback–Leibler divergence",
  "uses": [
    "def:kl-fun"
  ],
  "lean": {
    "ref": "mathlib:InformationTheory.klDiv",
    "validation": "external"
  }
});
