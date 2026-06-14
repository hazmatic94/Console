import { Badge, Box, Button, Flex, Heading, Text } from "@radix-ui/themes";
import { DownloadIcon } from "@radix-ui/react-icons";
import { ShieldCheck } from "lucide-react";

export function AppHeader({ canExport, onExport }) {
  return (
    <Flex align="start" justify="between" gap="4" className="topbar">
      <Box>
        <Text size="2" color="gray">
          Search {"->"} evaluate {"->"} save {"->"} outreach
        </Text>
        <Heading size="7" mt="1">
          Local business intelligence
        </Heading>
      </Box>
      <Flex gap="2" align="center">
        <Badge color="gray" variant="surface" radius="small">
          <ShieldCheck size={13} /> confidence-aware
        </Badge>
        <Button variant="soft" onClick={onExport} disabled={!canExport}>
          <DownloadIcon /> Export results
        </Button>
      </Flex>
    </Flex>
  );
}
