import { example } from "../../schema/builders";

export default example({
  "label": "ex:anbn",
  "title": "The language $a^n b^n$ is not regular",
  "interprets": "thm:pumping",
  "uses": [
    "thm:pumping"
  ]
});
