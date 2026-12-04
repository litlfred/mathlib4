import { example } from "../../schema/builders";

export default example({
  "label": "ex:fifteen",
  "title": "The fifteen puzzle",
  "interprets": "thm:sign-swap",
  "uses": [
    "thm:sign-swap"
  ]
});
