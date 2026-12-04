import { example } from "../../schema/builders";

export default example({
  "label": "ex:ackermann-values",
  "title": "The first rows of Ackermann’s function",
  "interprets": "thm:ack-not-primrec",
  "uses": [
    "thm:ack-not-primrec"
  ]
});
