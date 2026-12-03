import { proposition } from "../../schema/builders";

export default proposition({
  "label": "prop:kl-fun",
  "title": "Properties of klFun",
  "uses": [
    "def:kl-fun"
  ],
  "lean": {
    "ref": "mathlib:InformationTheory.strictConvexOn_klFun",
    "validation": "external"
  }
});
