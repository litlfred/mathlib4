import { example } from "../../schema/builders";

export default example({
  "label": "ex:equilateral",
  "title": "The equilateral triangle",
  "interprets": "thm:isosceles",
  "uses": [
    "thm:isosceles"
  ]
});
