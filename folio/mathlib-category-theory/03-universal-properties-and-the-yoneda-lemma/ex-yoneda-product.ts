import { example } from "../../schema/builders";

export default example({
  "label": "ex:yoneda-product",
  "title": "Products are determined by maps into them",
  "interprets": "thm:yoneda-lemma",
  "uses": [
    "thm:yoneda-lemma"
  ]
});
