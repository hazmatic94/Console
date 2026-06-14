import { Badge, Box, Button, Card, Flex, Heading, Table, Text } from "@radix-ui/themes";
import { ExternalLinkIcon, StarIcon } from "@radix-ui/react-icons";
import { FileDown } from "lucide-react";
import { EmptyState } from "../components/EmptyState";

export function SavedLeadsPage({ rows, setSelected, setDetailOpen, exportCsv }) {
  return (
    <Card className="panel" mt="5">
      <Flex align="center" justify="between" gap="3" mb="4">
        <Box>
          <Heading size="4">Saved leads</Heading>
          <Text size="2" color="gray">
            Qualify prospects before export.
          </Text>
        </Box>
        <Button variant="soft" disabled={!rows.length} onClick={() => exportCsv(rows)}>
          <FileDown size={16} /> Export CSV
        </Button>
      </Flex>
      {!rows.length ? (
        <EmptyState icon={StarIcon} title="No saved leads" body="Save records from search results to build an outreach list." />
      ) : (
        <Table.Root variant="surface">
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeaderCell>Business</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell>Missing</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell>Status</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell>Tags</Table.ColumnHeaderCell>
              <Table.ColumnHeaderCell />
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {rows.map((business) => (
              <Table.Row key={business.id}>
                <Table.RowHeaderCell>
                  <Text weight="medium">{business.name}</Text>
                  <Text as="div" size="1" color="gray">
                    {business.area}
                  </Text>
                </Table.RowHeaderCell>
                <Table.Cell>{business.missing.slice(0, 3).join(", ")}</Table.Cell>
                <Table.Cell>
                  <Flex gap="2" wrap="wrap">
                    <Badge color="gray" variant="surface" className="status-badge">
                      {business.contacted ? "contacted" : "not contacted"}
                    </Badge>
                    <Badge color="gray" variant="surface" className="status-badge">
                      {business.qualified ? "qualified" : "review"}
                    </Badge>
                  </Flex>
                </Table.Cell>
                <Table.Cell>{business.tags.join(", ")}</Table.Cell>
                <Table.Cell>
                  <Button
                    size="1"
                    variant="soft"
                    onClick={() => {
                      setSelected(business);
                      setDetailOpen(true);
                    }}
                  >
                    Review <ExternalLinkIcon />
                  </Button>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      )}
    </Card>
  );
}
