/**
 * Short, dated, newest first. `YYYY.MM`; link whatever has somewhere to go.
 * Only what the page says nowhere else: jobs are in Experience, the ELLIS
 * offer is in Honours.
 */
export type NewsItem = { date: string; body: string };

export const news: NewsItem[] = [
  { date: "2026.12", body: "Released [Real](https://real-agents.dev/), an open-source Mac app for running many coding agents at once." },
  { date: "2026.09", body: "[LUA](https://razinaleksandr.github.io/latent-upscaling-adapter/) presented at [ECCV 2026](https://eccv.ecva.net/) in Malmö." },
  { date: "2026.09", body: "[AI Copilot](https://www.tradingview.com/blog/en/ai-copilot-now-on-tradingview-61231/) launched inside TradingView." },
  { date: "2025.11", body: "[LUA](https://arxiv.org/abs/2511.10629) preprint became the [#1 Hugging Face Daily Paper](https://huggingface.co/papers/2511.10629)." },
];
