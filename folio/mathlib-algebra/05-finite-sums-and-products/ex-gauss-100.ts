import { example } from "../../schema/builders";

export default example({
  "label": "ex:gauss-100",
  "title": "The sum of the first hundred integers",
  "interprets": "thm:gauss-sum",
  "uses": [
    "thm:gauss-sum"
  ]
});
