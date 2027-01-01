import LinkContainer from "@/features/links/components/link-container";
import LinkHeader from "@/features/links/components/link-header";
import { getLinks } from "@/features/links/services/get-links";

export default async function Home() {
  const links = await getLinks();

  return (
    <>
      <LinkHeader links={links} />
      <LinkContainer links={links} />
    </>
  );
}
