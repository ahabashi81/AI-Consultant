/** @type {import('next').NextConfig} */
const nextConfig = {
  // Don't write AGENTS.md / upgrade notes into the project folder.
  agentRules: false,
  experimental: { agentUpgrade: false },
};
export default nextConfig;
