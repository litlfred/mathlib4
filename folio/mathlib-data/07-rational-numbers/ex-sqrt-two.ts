import { example } from "../../schema/builders";

export default example({
  "label": "ex:sqrt-two",
  "title": "The square root of two is not rational",
  "interprets": "thm:rat-square",
  "uses": [
    "thm:rat-square"
  ]
});
