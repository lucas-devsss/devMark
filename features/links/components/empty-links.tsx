import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { CreateLinkForm } from "./create-link-form";
import Image from "next/image";

export function EmptyLinks() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="default">
          <Image
            className="dark:block hidden"
            src={"/ReadingGirlDark.png"}
            alt="sads"
            width={500}
            height={100}
          />
          <Image
            className="dark:hidden"
            src={"/ReadingGirlLight.png"}
            alt="sads"
            width={500}
            height={100}
          />
        </EmptyMedia>
        <EmptyTitle>No Links saved Yet</EmptyTitle>
        <EmptyDescription>
          Did you find something interesting? Save it here with a name,
          description, and tags so you can find it later.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent className="flex-row justify-center gap-2">
        <CreateLinkForm />
      </EmptyContent>
    </Empty>
  );
}
