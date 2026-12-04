import { example } from "../../schema/builders";

export default example({
  "label": "ex:quine",
  "title": "A program that prints its own code",
  "interprets": "thm:fixed-point",
  "uses": [
    "thm:fixed-point"
  ]
});
