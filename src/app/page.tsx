import {
  SidebarContent,
  SidebarProvider,
  SidebarTrigger,
  Sidebar,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"

import TabDemo from "@/components/tab-demo"

export default function Home() {
  return (
    <div className="flex min-h-screen">
      <SidebarProvider>
        <Sidebar collapsible="icon" className="overflow-y-hidden">
          <SidebarHeader className="flex-row">
            <SidebarTrigger />
            <span className="text-base font-bold text-nowrap">Test App</span>
          </SidebarHeader>
          <SidebarContent></SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>Sdfsdf</SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
      </SidebarProvider>
      <main className="flex flex-col gap-[32px] row-start-2 items-center justify-center w-full p-4">
        <TabDemo></TabDemo>
      </main>
    </div>
  )
}
