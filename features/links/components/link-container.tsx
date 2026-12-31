import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { getLetterSvg } from "./svgLetter";
import { prisma } from "@/lib/prisma";

export default async function LinkContainer() {
  const links = await prisma.links.findMany({
    include: { link_tags: { include: { tags: true } } },
  });

  if (links.length === 0) {
    return (
      <div>
        <p>you don&apos;t have links yet :(</p>
      </div>
    );
  }

  return (
    <ul className="flex gap-3 px-10 py-5 flex-col bg-neutral-100 dark:bg-neutral-900">
      {links.map((link) => (
        <li key={link.id.toString()}>
          <Card className="relative p-0 flex-row w-full bg-white	dark:bg-neutral-800 border-neutral-200	dark:border-neutral-700 hover:bg-neutral-200	dark:hover:bg-neutral-700 transition-colors duration-300">
            {link.photo ? (
              <Image
                src={link.photo}
                alt={`${link.title} preview`}
                className="relative z-20 max-w-50 aspect-video object-cover rounded-none hidden sm:block"
                width={150}
                height={150}
              />
            ) : (
              <Image
                src={getLetterSvg(link.title)}
                alt={`${link.title} placeholder`}
                className="relative z-20 max-w-50 aspect-video object-cover rounded-none hidden sm:block"
                width={150}
                height={150}
              />
            )}

            <CardContent className="w-full gap-0 p-0 py-6 px-6 sm:px-0 justify">
              <CardTitle>
                <a href={link.link} target="_blank" rel="noreferrer">
                  {link.title}
                </a>
              </CardTitle>
              {link.description && (
                <CardDescription className="line-clamp-3">
                  {link.description}
                </CardDescription>
              )}
              <div className="mt-2 flex flex-wrap gap-1.5">
                {link.link_tags.map(({ id, tags }) =>
                  tags ? <Badge key={id.toString()}>{tags.title}</Badge> : null,
                )}
              </div>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}
