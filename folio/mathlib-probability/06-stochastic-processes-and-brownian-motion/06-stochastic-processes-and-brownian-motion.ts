import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Stochastic processes and Brownian motion",
  label: "chap:06-stochastic-processes-and-brownian-motion",
  tabLabel: "6",
  sections: [
    section({"title": "Overview", "label": "sec:06-stochastic-processes-and-brownian-motion-overview", "blocks": ["06-stochastic-processes-and-brownian-motion-overview"]}),
    section({"title": "Filtrations, stopping times and processes", "label": "sec:06-stochastic-processes-and-brownian-motion-processes", "blocks": ["nar-processes-1", "guide-processes"]}),
    section({"title": "Brownian motion", "label": "sec:06-stochastic-processes-and-brownian-motion-brownian", "blocks": ["nar-brownian-1", "thm-brownian-characterisation", "prf-brownian-characterisation", "nar-brownian-2", "ex-brownian-increments", "nar-brownian-3", "thm-brownian-scaling", "prf-brownian-scaling", "nar-brownian-4", "guide-brownian"]}),
    section({"title": "Modules", "label": "sec:06-stochastic-processes-and-brownian-motion-modules", "blocks": ["06-stochastic-processes-and-brownian-motion-modules"]}),
  ],
});
