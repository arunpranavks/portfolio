import { PiEnvelopeSimpleFill } from "react-icons/pi";
import { Column, Heading, Text } from "@/once-ui/components";
import { contact, person } from "@/app/resources/content";

export const ContactCard = () => (
  <Column
    as="section"
    fillWidth
    padding="xl"
    style={{ borderRadius: 28 }}
    marginBottom="m"
    gap="16"
    horizontal="center"
    align="center"
    className="vivid-hero vivid-reveal"
  >
    <Heading as="h2" variant="display-strong-xs">
      {contact.title}
    </Heading>
    <Text wrap="balance" onBackground="neutral-weak">
      {contact.description}
    </Text>
    <a className="vivid-button to-color" href={`mailto:${person.email}`}>
      <PiEnvelopeSimpleFill aria-hidden="true" size={20} /> {contact.button}
    </a>
  </Column>
);
