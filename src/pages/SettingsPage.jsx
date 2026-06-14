import { Badge, Card, Flex, Grid, Heading, RadioCards, Text } from "@radix-ui/themes";
import { Tags } from "lucide-react";

export function SettingsPage() {
  return (
    <Grid columns={{ initial: "1", md: "1fr 1fr" }} gap="4" mt="5">
      <Card className="panel">
        <Heading size="4" mb="3">
          Data policy
        </Heading>
        <RadioCards.Root defaultValue="strict" columns="1">
          <RadioCards.Item value="strict">
            <Flex direction="column" width="100%">
              <Text weight="medium">Strict confidence mode</Text>
              <Text size="2" color="gray">
                Unknown data remains unknown, and sample data remains labelled.
              </Text>
            </Flex>
          </RadioCards.Item>
          <RadioCards.Item value="manual">
            <Flex direction="column" width="100%">
              <Text weight="medium">Manual verification mode</Text>
              <Text size="2" color="gray">
                Use notes and saved lead states to track human-checked records.
              </Text>
            </Flex>
          </RadioCards.Item>
        </RadioCards.Root>
      </Card>
      <Card className="panel">
        <Heading size="4" mb="3">
          Integration slots
        </Heading>
        <Flex direction="column" gap="3">
          <IntegrationRow label="Places provider" status="not connected" />
          <IntegrationRow label="Website checker" status="not connected" />
          <IntegrationRow label="Social discovery" status="not connected" />
          <IntegrationRow label="CSV importer" status="local export ready" />
        </Flex>
      </Card>
    </Grid>
  );
}

function IntegrationRow({ label, status }) {
  return (
    <Flex align="center" justify="between" className="detail-row">
      <Flex align="center" gap="2">
        <Tags size={15} />
        <Text size="2">{label}</Text>
      </Flex>
      <Badge color="gray" variant="surface" radius="small" className="status-badge">
        {status}
      </Badge>
    </Flex>
  );
}
