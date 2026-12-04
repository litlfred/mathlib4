import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Factorisation",
  label: "chap:02-factorisation",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-factorisation-overview", "blocks": ["02-factorisation-overview"]}),
    section({"title": "Euclidean and principal ideal domains", "label": "sec:02-factorisation-pids", "blocks": ["nar-pids-1", "thm-euclidean-pid", "prf-euclidean-pid", "nar-pids-2", "ex-gaussian-integers", "nar-pids-3", "def-noetherian-ring", "nar-pids-4", "thm-pid-noetherian", "prf-pid-noetherian", "nar-pids-5", "guide-pids"]}),
    section({"title": "Unique factorisation", "label": "sec:02-factorisation-ufds", "blocks": ["nar-ufds-1", "thm-pid-ufd", "prf-pid-ufd", "nar-ufds-2", "ex-sqrt-minus-five", "nar-ufds-3", "guide-ufds"]}),
    section({"title": "Modules", "label": "sec:02-factorisation-modules", "blocks": ["02-factorisation-modules"]}),
  ],
});
