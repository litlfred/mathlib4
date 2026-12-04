import { example } from "../../schema/builders";

export default example({
  "label": "ex:block-triangular",
  "title": "Block triangular matrices",
  "interprets": "thm:block-mul",
  "uses": [
    "thm:block-mul"
  ]
});
