import { eoIconCss } from "@/components/eo-style";
import { Layout } from "@/components/layout";
import { FamilyGatheringGarut } from "@/components/travel/family-gathering-garut";

export default function FamilyGatheringPage() {
  return (
    <Layout>
      <main className="bg-background text-foreground">
        <style>{eoIconCss}</style>
        <FamilyGatheringGarut />
      </main>
    </Layout>
  );
}
