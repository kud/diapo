import type { MermaidOptions } from "@slidev/types"

export default (): Partial<MermaidOptions> => ({
  theme: "base",
  themeVariables: {
    fontFamily: "Inter, system-ui, sans-serif",
    primaryColor: "#e6eefe",
    primaryBorderColor: "#2f6fed",
    primaryTextColor: "#1c1f26",
    lineColor: "#5d6573",
  },
})
