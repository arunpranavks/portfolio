import { Button, Column, Heading, Text } from "@/once-ui/components";
import { contact, person } from "@/app/resources/content";

export const ContactCard = () => (
  <Column
    as="section"
    fillWidth
    padding="xl"
    radius="l"
    marginBottom="m"
    gap="16"
    horizontal="center"
    align="center"
    background="surface"
    border="neutral-alpha-weak"
  >
    <Heading as="h2" variant="display-strong-xs">
      {contact.title}
    </Heading>
    <Text wrap="balance" onBackground="neutral-weak">
      {contact.description}
    </Text>
    <Button href={`mailto:${person.email}`} prefixIcon="email" size="l">
      {contact.button}
    </Button>
  </Column>
);
