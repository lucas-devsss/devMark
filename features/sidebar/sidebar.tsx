import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const links = [
  { id: 1, name: "react" },
  { id: 2, name: "nextjs" },
  { id: 3, name: "typescript" },
  { id: 4, name: "tailwindcss" },
  { id: 5, name: "prisma" },
];

export function AppSidebar() {
  return (
    <Sidebar className="border-neutral-200	dark:border-neutral-700">
      <SidebarHeader className="px-4">
        <h1>DevMark</h1>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton className="flex justify-between cursor-pointer hover:bg-stone-200	dark:hover:bg-neutral-700 text-neutral-900	dark:text-neutral-100">
                  <span>All links</span>
                  <span>5</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Tags</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {links.map((link) => (
                <SidebarMenuItem key={link.id}>
                  <SidebarMenuButton className="flex justify-between cursor-pointer hover:bg-stone-200	dark:hover:bg-neutral-700 text-neutral-900	dark:text-neutral-100">
                    <span># {link.name}</span>
                    <span>10</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <p>Fake user</p>
      </SidebarFooter>
    </Sidebar>
  );
}
