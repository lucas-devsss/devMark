import "server-only";

import { prisma } from "@/lib/prisma";

export async function getLinks() {
  return prisma.links.findMany({
    include: { link_tags: { include: { tags: true } } },
  });
}

export type LinkWithTags = Awaited<ReturnType<typeof getLinks>>[number];
