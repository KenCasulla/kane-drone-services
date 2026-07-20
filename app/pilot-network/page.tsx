import Navbar from "@/components/Navbar";
import PilotHero from "@/components/PilotHero";
import PilotBenefits from "@/components/PilotBenefits";
import PilotRequirements from "@/components/PilotRequirements";
import PilotProcess from "@/components/PilotProcess";
import PilotApplication from "@/components/PilotApplication";
import PilotCTA from "../../components/PilotCTA";

export default function PilotNetworkPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#050B14]">
        <PilotHero />
        <PilotBenefits />
        <PilotRequirements />
        <PilotProcess />
        <PilotApplication />
        { <PilotCTA /> }
      </main>
    </>
  );
}