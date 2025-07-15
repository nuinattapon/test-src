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

import { Cpu, Crown, Diamond, MemoryStick, HardDrive } from "lucide-react"

import TabDemo from "@/components/tab-demo"
import { AppSidebarClient } from "@/app/_AppSidebarClient"
export default function Home() {
  return (
    <div>
      <SidebarProvider className="overflow-y-hidden">
        <AppSidebarClient>
          <Sidebar collapsible="icon" className="overflow-y-hidden">
            <SidebarHeader className="flex-row items-center">
              <SidebarTrigger />
              <span className="text-base font-bold text-nowrap">Test App</span>
            </SidebarHeader>
            <SidebarContent>
              <SidebarMenu className="px-2">
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <Cpu></Cpu> Processor
                  </SidebarMenuButton>
                  <SidebarMenuButton>
                    <MemoryStick></MemoryStick> Memory
                  </SidebarMenuButton>
                  <SidebarMenuButton>
                    <HardDrive></HardDrive> Storage
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <Cpu></Cpu> Processor
                  </SidebarMenuButton>
                  <SidebarMenuButton>
                    <MemoryStick></MemoryStick> Memory
                  </SidebarMenuButton>
                  <SidebarMenuButton>
                    <HardDrive></HardDrive> Storage
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarFooter>
          </Sidebar>
          <main className="flex-1">
            <TabDemo />
          </main>
        </AppSidebarClient>
      </SidebarProvider>
    </div>
  )
}
