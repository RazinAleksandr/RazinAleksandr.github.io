/** Short, dated, newest first. `YYYY.MM`; link whatever has somewhere to go. */
export type NewsItem = { date: string; body: string };

export const news: NewsItem[] = [
  { date: "2026.12", body: "Released [**Real**](https://real-agents.dev/), an open-source Mac app for running many coding agents at once, and wrote up [how I use it](https://real-agents.dev/blog/many-coding-agents/)." },
  { date: "2026.09", body: "Joined [**INSAIT**](https://insait.ai/) as a Research Scientist, in the **visual cognition and intelligence** group with [Dr. Jinjin Gu](https://insait.ai/dr-jinjin-gu/)." },
  { date: "2026.09", body: "[**LUA**](https://razinaleksandr.github.io/latent-upscaling-adapter/) presented at [**ECCV 2026**](https://eccv.ecva.net/) in Malmö." },
  { date: "2026.09", body: "[**AI Copilot**](https://www.tradingview.com/blog/en/ai-copilot-now-on-tradingview-61231/) launched inside TradingView." },
  { date: "2026.03", body: "Offered a place in the [**ELLIS PhD programme**](https://ellis.eu/research/phd-postdoc)." },
  { date: "2025.11", body: "[**LUA**](https://arxiv.org/abs/2511.10629) preprint became the [**#1 Hugging Face Daily Paper**](https://huggingface.co/papers/2511.10629)." },
  { date: "2025.09", body: "Joined [**TradingView**](https://www.tradingview.com/) as a Senior ML Engineer." },
  { date: "2025.09", body: "The startup I founded was **acquired**." },
];
