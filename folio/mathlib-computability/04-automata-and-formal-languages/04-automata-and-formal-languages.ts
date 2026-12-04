import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Automata and formal languages",
  label: "chap:04-automata-and-formal-languages",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-automata-and-formal-languages-overview", "blocks": ["04-automata-and-formal-languages-overview"]}),
    section({"title": "Languages", "label": "sec:04-automata-and-formal-languages-languages", "blocks": ["nar-languages-1", "guide-languages"]}),
    section({"title": "Finite automata", "label": "sec:04-automata-and-formal-languages-dfa-nfa", "blocks": ["nar-dfa-nfa-1", "def-dfa", "nar-dfa-nfa-2", "thm-subset-construction", "nar-dfa-nfa-3", "thm-pumping", "nar-dfa-nfa-4", "ex-anbn", "nar-dfa-nfa-5", "thm-regular-compl", "nar-dfa-nfa-6", "ex-even-a", "nar-dfa-nfa-7", "guide-dfa-nfa"]}),
    section({"title": "Regular expressions", "label": "sec:04-automata-and-formal-languages-regex", "blocks": ["nar-regex-1", "thm-rmatch", "nar-regex-2", "ex-derivative", "nar-regex-3", "guide-regex"]}),
    section({"title": "The Myhill–Nerode theorem", "label": "sec:04-automata-and-formal-languages-myhill", "blocks": ["nar-myhill-1", "thm-myhill-nerode", "nar-myhill-2", "guide-myhill"]}),
    section({"title": "Context-free grammars", "label": "sec:04-automata-and-formal-languages-cfg", "blocks": ["nar-cfg-1", "thm-cfl-reverse", "nar-cfg-2", "guide-cfg"]}),
    section({"title": "Modules", "label": "sec:04-automata-and-formal-languages-modules", "blocks": ["04-automata-and-formal-languages-modules"]}),
  ],
});
