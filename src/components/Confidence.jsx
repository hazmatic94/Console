import { Flex, Progress, Text } from "@radix-ui/themes";

export function Confidence({ value }) {
  const color = value >= 70 ? "green" : value >= 50 ? "amber" : "gray";

  return (
    <Flex align="center" gap="2" className="confidence">
      <Progress value={value} color={color} size="1" />
      <Text size="1" color="gray">
        {value}%
      </Text>
    </Flex>
  );
}
