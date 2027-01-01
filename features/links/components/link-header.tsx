import type { LinkWithTags } from "../services/get-links";
import { CreateLinkForm } from "./create-link-form";

export default function LinkHeader({ links }: { links: LinkWithTags[] }) {
  return (
    <header className="px-10 flex items-center justify-between bg-neutral-100 dark:bg-neutral-900">
      <h1 className="text-3xl">Link List</h1>
      {links.length > 0 ? <CreateLinkForm /> : null}
    </header>
  );
}
