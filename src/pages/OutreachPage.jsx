import { Box, Button, Card, Flex, Grid, Heading, Separator, Text } from "@radix-ui/themes";
import { CheckIcon, DownloadIcon } from "@radix-ui/react-icons";
import { ClipboardCheck, Mail } from "lucide-react";
import { Confidence } from "../components/Confidence";
import { EmptyState } from "../components/EmptyState";

export function OutreachPage({ rows, updateBusiness, exportCsv }) {
  return (
    <Grid columns={{ initial: "1", md: "1fr 340px" }} gap="4" mt="5">
      <Card className="panel">
        <Flex align="center" justify="between" mb="4">
          <Box>
            <Heading size="4">Outreach queue</Heading>
            <Text size="2" color="gray">
              Manage contact and qualification state.
            </Text>
          </Box>
          <Button variant="soft" disabled={!rows.length} onClick={() => exportCsv(rows)}>
            <DownloadIcon /> Export
          </Button>
        </Flex>
        {!rows.length ? (
          <EmptyState icon={Mail} title="Nothing queued" body="Saved leads appear here with contact and qualification controls." />
        ) : (
          <Flex direction="column" gap="3">
            {rows.map((business) => (
              <Card key={business.id}>
                <Flex align="start" justify="between" gap="3">
                  <Box>
                    <Heading size="3">{business.name}</Heading>
                    <Text size="2" color="gray">
                      {business.angle}
                    </Text>
                  </Box>
                  <Confidence value={business.confidence} />
                </Flex>
                <Flex gap="2" mt="3" wrap="wrap">
                  <Button
                    variant={business.contacted ? "solid" : "soft"}
                    color="gray"
                    onClick={() => updateBusiness(business.id, { contacted: !business.contacted })}
                  >
                    <ClipboardCheck size={16} /> Contacted
                  </Button>
                  <Button
                    variant={business.qualified ? "solid" : "soft"}
                    color="gray"
                    onClick={() => updateBusiness(business.id, { qualified: !business.qualified })}
                  >
                    <CheckIcon /> Qualified
                  </Button>
                </Flex>
              </Card>
            ))}
          </Flex>
        )}
      </Card>
      <Card className="panel">
        <Heading size="4" mb="3">
          Outreach brief
        </Heading>
        <Flex direction="column" gap="3">
          <BriefRow label="Saved" value={rows.length} />
          <BriefRow label="Contacted" value={rows.filter((row) => row.contacted).length} />
          <BriefRow label="Qualified" value={rows.filter((row) => row.qualified).length} />
        </Flex>
        <Separator size="4" my="4" />
        <Text size="2" color="gray">
          Keep messaging tied to verified gaps. Unknown fields should be checked manually before outreach.
        </Text>
      </Card>
    </Grid>
  );
}

function BriefRow({ label, value }) {
  return (
    <Flex align="center" justify="between">
      <Text size="2" color="gray">
        {label}
      </Text>
      <Heading size="4">{value}</Heading>
    </Flex>
  );
}
