import { Badge, Flex, Text } from "@radix-ui/themes";
import { statusColor, presenceLabel } from "../utils/business";

export function StatusBadge({ status, children }) {
  return (
    <Badge color={statusColor[status] || "gray"} variant="surface" radius="small" className="status-badge">
      {children || status}
    </Badge>
  );
}

export function FieldStatus({ field }) {
  return (
    <Flex align="center" gap="2" wrap="wrap">
      <StatusBadge status={field.status}>{presenceLabel(field)}</StatusBadge>
      <Text size="1" color="gray">
        {field.source}
      </Text>
    </Flex>
  );
}
