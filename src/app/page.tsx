import { redirect } from "next/navigation";

// The site now has two pages; the home address opens the market study.
export default function Home() {
  redirect("/ai-market-study2");
}
