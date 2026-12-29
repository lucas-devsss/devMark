import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { getLetterSvg } from "./svgLetter";

const links = [
  {
    id: 1n,
    title: "React",
    photo: "https://picsum.photos/300/300",
    link: "https://react.dev/",
    description: "The library for web and native user interfaces.",
    link_tags: [
      { id: 1n, link_id: 1n, tag_id: 1n, tags: { id: 1n, title: "react" } },
      {
        id: 2n,
        link_id: 1n,
        tag_id: 2n,
        tags: { id: 2n, title: "javascript" },
      },
    ],
  },
  {
    id: 2n,
    title: "Next.js",
    photo: "https://picsum.photos/300/300",
    link: "https://nextjs.org/docs",
    description: "The React framework for building full-stack web apps.",
    link_tags: [
      { id: 3n, link_id: 2n, tag_id: 1n, tags: { id: 1n, title: "react" } },
      { id: 4n, link_id: 2n, tag_id: 3n, tags: { id: 3n, title: "nextjs" } },
    ],
  },
  {
    id: 3n,
    title: "TypeScript",
    photo: "https://picsum.photos/300/300",
    link: "https://www.typescriptlang.org/docs/",
    description: "Typed JavaScript that scales with your application.",
    link_tags: [
      {
        id: 5n,
        link_id: 3n,
        tag_id: 4n,
        tags: { id: 4n, title: "typescript" },
      },
      {
        id: 6n,
        link_id: 3n,
        tag_id: 2n,
        tags: { id: 2n, title: "javascript" },
      },
    ],
  },
  {
    id: 4n,
    title: "MDN Web Docs",
    photo: "https://picsum.photos/300/300",
    link: "https://developer.mozilla.org/",
    description: "Documentation and learning resources for the open web.",
    link_tags: [
      {
        id: 7n,
        link_id: 4n,
        tag_id: 2n,
        tags: { id: 2n, title: "javascript" },
      },
      { id: 8n, link_id: 4n, tag_id: 9n, tags: { id: 9n, title: "web" } },
      { id: 9n, link_id: 4n, tag_id: 10n, tags: { id: 10n, title: "html" } },
    ],
  },
  {
    id: 5n,
    title: "Tailwind CSS",
    photo: null,
    link: "https://tailwindcss.com/docs",
    description: "A utility-first CSS framework for building custom designs.",
    link_tags: [
      {
        id: 10n,
        link_id: 5n,
        tag_id: 5n,
        tags: { id: 5n, title: "tailwindcss" },
      },
      { id: 11n, link_id: 5n, tag_id: 6n, tags: { id: 6n, title: "css" } },
      { id: 12n, link_id: 5n, tag_id: 7n, tags: { id: 7n, title: "ui" } },
    ],
  },
  {
    id: 6n,
    title: "shadcn/ui",
    photo: "https://picsum.photos/300/300",
    link: "https://ui.shadcn.com/",
    description: null,
    link_tags: [
      { id: 13n, link_id: 6n, tag_id: 1n, tags: { id: 1n, title: "react" } },
      { id: 14n, link_id: 6n, tag_id: 7n, tags: { id: 7n, title: "ui" } },
      {
        id: 15n,
        link_id: 6n,
        tag_id: 20n,
        tags: { id: 20n, title: "design" },
      },
    ],
  },
  {
    id: 7n,
    title: "Web Accessibility Initiative",
    photo: null,
    link: "https://www.w3.org/WAI/",
    description:
      "The W3C Web Accessibility Initiative develops standards and resources " +
      "to help make the web accessible to people with disabilities.",
    link_tags: [
      {
        id: 16n,
        link_id: 7n,
        tag_id: 8n,
        tags: { id: 8n, title: "accessibility" },
      },
      { id: 17n, link_id: 7n, tag_id: 9n, tags: { id: 9n, title: "web" } },
      { id: 18n, link_id: 7n, tag_id: 10n, tags: { id: 10n, title: "html" } },
    ],
  },
  {
    id: 8n,
    title: "CSS-Tricks",
    photo: "https://picsum.photos/300/300",
    link: "https://css-tricks.com/",
    description: "Articles and guides about modern front-end development.",
    link_tags: [
      { id: 19n, link_id: 8n, tag_id: 6n, tags: { id: 6n, title: "css" } },
      { id: 20n, link_id: 8n, tag_id: 9n, tags: { id: 9n, title: "web" } },
      { id: 21n, link_id: 8n, tag_id: 20n, tags: { id: 20n, title: "design" } },
      {
        id: 22n,
        link_id: 8n,
        tag_id: 8n,
        tags: { id: 8n, title: "accessibility" },
      },
      {
        id: 23n,
        link_id: 8n,
        tag_id: 18n,
        tags: { id: 18n, title: "performance" },
      },
      { id: 24n, link_id: 8n, tag_id: 21n, tags: { id: 21n, title: "tools" } },
      { id: 25n, link_id: 8n, tag_id: 10n, tags: { id: 10n, title: "html" } },
      {
        id: 26n,
        link_id: 8n,
        tag_id: 2n,
        tags: { id: 2n, title: "javascript" },
      },
    ],
  },
  {
    id: 9n,
    title: "GitHub Docs",
    photo: null,
    link: "https://docs.github.com/",
    description: null,
    link_tags: [],
  },
  {
    id: 10n,
    title: "PostgreSQL Documentation",
    photo: null,
    link: "https://www.postgresql.org/docs/",
    description: "Official documentation for the PostgreSQL database.",
    link_tags: [
      {
        id: 27n,
        link_id: 10n,
        tag_id: 13n,
        tags: { id: 13n, title: "database" },
      },
      {
        id: 28n,
        link_id: 10n,
        tag_id: 14n,
        tags: { id: 14n, title: "postgresql" },
      },
      { id: 29n, link_id: 10n, tag_id: 15n, tags: { id: 15n, title: "sql" } },
      {
        id: 30n,
        link_id: 10n,
        tag_id: 19n,
        tags: { id: 19n, title: "security" },
      },
    ],
  },
  {
    id: 11n,
    title: "Prisma Docs",
    photo: "https://picsum.photos/300/300",
    link: "https://www.prisma.io/docs",
    description: "Guides for Prisma ORM, Client, and database workflows.",
    link_tags: [
      {
        id: 31n,
        link_id: 11n,
        tag_id: 16n,
        tags: { id: 16n, title: "prisma" },
      },
      {
        id: 32n,
        link_id: 11n,
        tag_id: 4n,
        tags: { id: 4n, title: "typescript" },
      },
      {
        id: 33n,
        link_id: 11n,
        tag_id: 13n,
        tags: { id: 13n, title: "database" },
      },
      { id: 34n, link_id: 11n, tag_id: 17n, tags: { id: 17n, title: "orm" } },
    ],
  },
  {
    id: 12n,
    title: "MDN: HTML",
    photo: "https://picsum.photos/300/300",
    link: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    description: "A reference for HTML elements and web document structure.",
    link_tags: [
      { id: 35n, link_id: 12n, tag_id: 10n, tags: { id: 10n, title: "html" } },
      { id: 36n, link_id: 12n, tag_id: 9n, tags: { id: 9n, title: "web" } },
      {
        id: 37n,
        link_id: 12n,
        tag_id: 8n,
        tags: { id: 8n, title: "accessibility" },
      },
    ],
  },
  {
    id: 13n,
    title: "web.dev",
    photo: null,
    link: "https://web.dev/",
    description: "Guidance for building fast, secure, accessible websites.",
    link_tags: [
      {
        id: 38n,
        link_id: 13n,
        tag_id: 18n,
        tags: { id: 18n, title: "performance" },
      },
      {
        id: 39n,
        link_id: 13n,
        tag_id: 19n,
        tags: { id: 19n, title: "security" },
      },
      {
        id: 40n,
        link_id: 13n,
        tag_id: 8n,
        tags: { id: 8n, title: "accessibility" },
      },
      { id: 41n, link_id: 13n, tag_id: 9n, tags: { id: 9n, title: "web" } },
    ],
  },
];

export default function LinkContainer() {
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
              {link.link_tags.length > 0 && (
                <div className="flex mt-2 gap-1.5 flex-wrap">
                  {link.link_tags.map(({ id, tags }) =>
                    tags ? (
                      <Badge key={id.toString()}>{tags.title}</Badge>
                    ) : null,
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}
