import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Rational functions and differential fields",
  label: "chap:06-rational-functions-and-differential-fields",
  tabLabel: "6",
  sections: [
    section({"title": "Overview", "label": "sec:06-rational-functions-and-differential-fields-overview", "blocks": ["06-rational-functions-and-differential-fields-overview"]}),
    section({"title": "Rational function fields", "label": "sec:06-rational-functions-and-differential-fields-ratfunc", "blocks": ["nar-ratfunc-1", "thm-luroth", "prf-luroth", "nar-ratfunc-2", "ex-luroth", "nar-ratfunc-3", "guide-ratfunc"]}),
    section({"title": "Differential fields", "label": "sec:06-rational-functions-and-differential-fields-differential", "blocks": ["nar-differential-1", "thm-liouville", "prf-liouville", "nar-differential-2", "ex-gaussian", "nar-differential-3", "guide-differential"]}),
    section({"title": "Modules", "label": "sec:06-rational-functions-and-differential-fields-modules", "blocks": ["06-rational-functions-and-differential-fields-modules"]}),
  ],
});
