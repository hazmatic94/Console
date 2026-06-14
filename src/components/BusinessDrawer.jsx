import { Badge, Button, Card, Dialog, Flex, Grid, Heading, Text, TextArea } from "@radix-ui/themes";
import { ArrowRightIcon, StarIcon } from "@radix-ui/react-icons";
import { FieldStatus } from "./StatusBadge";

export function BusinessDrawer({ business, open, setOpen, updateBusiness, toggleSaved }) {
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Content maxWidth="720px">
        <Dialog.Title>{business.name}</Dialog.Title>
        <Dialog.Description>
          {business.area} · {business.category} · last checked {business.lastChecked}
        </Dialog.Description>
        <Grid columns={{ initial: "1", md: "1.2fr .8fr" }} gap="4" mt="4">
          <Flex direction="column" gap="3">
            <Card>
              <Heading size="3" mb="3">
                Presence summary
              </Heading>
              <Grid columns="1fr" gap="3">
                <DetailField label="Phone" field={business.phone} />
                <DetailField label="Website" field={business.website} />
                <DetailField label="Instagram" field={business.instagram} />
                <DetailField label="Facebook" field={business.facebook} />
                <DetailField label="Google profile" field={business.google} />
                <DetailField label="Reviews" field={business.reviews} />
              </Grid>
            </Card>
            <Card>
              <Heading size="3" mb="2">
                Suggested outreach angle
              </Heading>
              <Text size="2" color="gray">
                {business.angle}
              </Text>
            </Card>
          </Flex>
          <Flex direction="column" gap="3">
            <Card>
              <Heading size="3" mb="3">
                Missing fields
              </Heading>
              <Flex gap="2" wrap="wrap">
                {business.missing.map((item) => (
                  <Badge color="gray" variant="surface" radius="small" className="status-badge" key={item}>
                    {item}
                  </Badge>
                ))}
              </Flex>
            </Card>
            <Card>
              <Heading size="3" mb="3">
                Source metadata
              </Heading>
              <Flex direction="column" gap="2">
                <MetaRow label="Primary source" value={business.source} />
                <MetaRow label="Confidence" value={`${business.confidence}%`} />
                <MetaRow label="Last checked" value={business.lastChecked} />
                <MetaRow label="Record status" value="sample, not verified" />
              </Flex>
            </Card>
            <Card>
              <Heading size="3" mb="3">
                Notes
              </Heading>
              <TextArea
                value={business.notes}
                onChange={(event) => updateBusiness(business.id, { notes: event.target.value })}
                placeholder="Add manual verification notes"
              />
            </Card>
          </Flex>
        </Grid>
        <Flex justify="between" align="center" mt="5">
          <Button variant="soft" onClick={() => toggleSaved(business)}>
            <StarIcon /> {business.saved ? "Remove from saved" : "Save lead"}
          </Button>
          <Dialog.Close>
            <Button>
              Done <ArrowRightIcon />
            </Button>
          </Dialog.Close>
        </Flex>
      </Dialog.Content>
    </Dialog.Root>
  );
}

function DetailField({ label, field }) {
  return (
    <Flex align="center" justify="between" gap="4" className="detail-row">
      <Text size="2" color="gray">
        {label}
      </Text>
      <FieldStatus field={field} />
    </Flex>
  );
}

function MetaRow({ label, value }) {
  return (
    <Flex align="center" justify="between" gap="3">
      <Text size="2" color="gray">
        {label}
      </Text>
      <Text size="2" align="right">
        {value}
      </Text>
    </Flex>
  );
}
