import { example } from "../../schema/builders";

export default example({
  "label": "ex:monomial-order",
  "title": "Termination of division by monomials",
  "interprets": "thm:lex-well-founded",
  "uses": [
    "thm:lex-well-founded"
  ]
});
