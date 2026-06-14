import { Box, Flex, Heading, Tabs, Text, TextField } from "@radix-ui/themes";
import { MagnifyingGlassIcon } from "@radix-ui/react-icons";
import { Building2, FolderCheck, Send, SlidersHorizontal } from "lucide-react";

export function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="sidebar">
      <Flex align="center" gap="3" className="brand">
        <span className="brand-mark">
          <Building2 size={18} />
        </span>
        <Box>
          <Heading size="3">Local Intel</Heading>
          <Text size="1" color="gray">
            Business intelligence
          </Text>
        </Box>
      </Flex>
      <TextField.Root className="sidebar-search" placeholder="Search">
        <TextField.Slot>
          <MagnifyingGlassIcon />
        </TextField.Slot>
      </TextField.Root>
      <Tabs.Root value={activeTab} onValueChange={setActiveTab} orientation="vertical">
        <Tabs.List className="nav-list">
          <Tabs.Trigger value="search">
            <MagnifyingGlassIcon /> Search
          </Tabs.Trigger>
          <Tabs.Trigger value="saved">
            <FolderCheck size={15} /> Saved Leads
          </Tabs.Trigger>
          <Tabs.Trigger value="outreach">
            <Send size={15} /> Outreach
          </Tabs.Trigger>
          <Tabs.Trigger value="settings">
            <SlidersHorizontal size={15} /> Settings
          </Tabs.Trigger>
        </Tabs.List>
      </Tabs.Root>
      <Box className="sidebar-footer">
        <Text size="1" color="gray">
          Data is shown only with source labels, status badges, and confidence context.
        </Text>
      </Box>
    </aside>
  );
}
