import { Box, Card, Flex, Heading, Text } from "@radix-ui/themes";

export function EmptyState({ icon: Icon, title, body, action }) {
  return (
    <Card className="empty-state">
      <Flex direction="column" align="center" gap="3">
        <span className="empty-icon">
          <Icon size={20} />
        </span>
        <Box>
          <Heading size="3" align="center">
            {title}
          </Heading>
          <Text as="p" size="2" color="gray" align="center" mt="1">
            {body}
          </Text>
        </Box>
        {action}
      </Flex>
    </Card>
  );
}
