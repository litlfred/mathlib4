import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Monads",
  label: "chap:06-monads",
  tabLabel: "6",
  sections: [
    section({"title": "Overview", "label": "sec:06-monads-overview", "blocks": ["06-monads-overview"]}),
    section({"title": "Monads and their algebras", "label": "sec:06-monads-monads", "blocks": ["nar-monads-1", "def-monad", "nar-monads-2", "prop-adjunction-monad", "nar-monads-3", "ex-list-monad", "nar-monads-4", "guide-monads"]}),
    section({"title": "Modules", "label": "sec:06-monads-modules", "blocks": ["06-monads-modules"]}),
  ],
});
