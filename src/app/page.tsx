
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
import { AppSidebarClient } from "@/app/_AppSidebarClient"
export default function Home() {
  return (
    <div>
      <SidebarProvider className="overflow-y-hidden">
        <AppSidebarClient>
          <Sidebar collapsible="icon" className="overflow-y-hidden">
            <SidebarHeader className="flex-row">
              <SidebarTrigger />
              <span className="text-base font-bold text-nowrap">Test App</span>
            </SidebarHeader>
            <SidebarContent>
              Hello
            </SidebarContent>
            <SidebarFooter>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>Button</SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarFooter>
          </Sidebar>
          <main className="flex-1">
            <TabDemo/>
          </main>
        </AppSidebarClient>
      </SidebarProvider>
    </div>
  )
}
