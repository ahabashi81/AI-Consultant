/** @type {import('next').NextConfig} */
const nextConfig = {
  // Don't write AGENTS.md / upgrade notes into the project folder.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // Removed pages (Dec 14, 2026): send old links to the market study.
  async redirects() {
    return ["/summary", "/market", "/market1", "/services", "/go-to-market", "/team", "/financials", "/risks", "/recommendation", "/sources", "/ai-market-study", "/cco-study"]
      .map((source) => ({ source, destination: "/ai-market-study2", permanent: false }))
      .concat([{ source: "/entities", destination: "/settings/entities", permanent: false }]);
  },
};
export default nextConfig;
