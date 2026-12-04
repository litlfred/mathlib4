import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Encodable and countable types",
  label: "chap:04-encodable-and-countable-types",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-encodable-and-countable-types-overview", "blocks": ["04-encodable-and-countable-types-overview"]}),
    section({"title": "Encodings and countability", "label": "sec:04-encodable-and-countable-types-encodings", "blocks": ["nar-encodings-1", "def-countable", "nar-encodings-2", "thm-encode-injective", "nar-encodings-3", "ex-option-encoding", "nar-encodings-4", "thm-of-countable", "nar-encodings-5", "thm-sum-encoding", "nar-encodings-6", "thm-union-decode", "nar-encodings-7", "ex-measure-union", "nar-encodings-8", "guide-encodings"]}),
    section({"title": "Modules", "label": "sec:04-encodable-and-countable-types-modules", "blocks": ["04-encodable-and-countable-types-modules"]}),
  ],
});
