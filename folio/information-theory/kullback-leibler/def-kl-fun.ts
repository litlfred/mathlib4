import { definition } from "../../schema/builders";

export default definition({
  "label": "def:kl-fun",
  "title": "The function klFun",
  "uses": [
    "prose:kl-purpose"
  ],
  "lean": {
    "ref": "mathlib:InformationTheory.klFun",
    "validation": "external"
  }
});
