import { example } from "../../schema/builders";

export default example({
  "label": "ex:kl-scaled",
  "title": "A rescaled measure, and why the correction term is there",
  "interprets": "prop:kl-as-f-div",
  "uses": [
    "def:kl-div",
    "prop:kl-as-f-div",
    "def:kl-fun"
  ]
});
