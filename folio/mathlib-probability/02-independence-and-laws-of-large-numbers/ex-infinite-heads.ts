import { example } from "../../schema/builders";

export default example({
  "label": "ex:infinite-heads",
  "title": "Infinitely many runs of heads",
  "interprets": "thm:borel-cantelli-two",
  "uses": [
    "thm:borel-cantelli-two"
  ]
});
