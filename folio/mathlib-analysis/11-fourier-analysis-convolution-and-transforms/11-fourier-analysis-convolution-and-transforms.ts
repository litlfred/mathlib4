import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Fourier analysis, convolution and transforms",
  label: "chap:11-fourier-analysis-convolution-and-transforms",
  tabLabel: "11",
  sections: [
    section({"title": "Overview", "label": "sec:11-fourier-analysis-convolution-and-transforms-overview", "blocks": ["11-fourier-analysis-convolution-and-transforms-overview"]}),
    section({"title": "Key results", "label": "sec:11-fourier-analysis-convolution-and-transforms-key-results", "blocks": ["thm-parseval", "thm-riemann-lebesgue"]}),
    section({"title": "Examples", "label": "sec:11-fourier-analysis-convolution-and-transforms-examples", "blocks": ["ex-sawtooth", "rem-basel"]}),
    section({"title": "Modules", "label": "sec:11-fourier-analysis-convolution-and-transforms-modules", "blocks": ["11-fourier-analysis-convolution-and-transforms-modules"]}),
  ],
});
