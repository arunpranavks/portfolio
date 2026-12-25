import { Flex, IconButton, Text } from "@/once-ui/components";
import { person, social } from "@/app/resources/content";
import styles from "./Footer.module.scss";
import { Subscribe } from "./Subscribe";
import { Year } from "./Year";

export const Footer = () => {
  return (
    <Flex
      as="footer"
      fillWidth
      padding="8"
      direction="column"
      horizontal="center"
    >
      <Subscribe />
      <Flex
        className={styles.mobile}
        maxWidth="m"
        paddingY="8"
        paddingX="16"
        gap="16"
        horizontal="space-between"
        vertical="center" 
      >
        {/* Usage of this template requires attribution to Once UI (see LICENSE). */}
        <Text variant="body-default-s" onBackground="neutral-weak">
          © <Year built={new Date().getFullYear()} /> <span className="signature">ARUNPRANAV KS</span>. All rights reserved.
        </Text>
        <Flex gap="8" wrap horizontal="center">
          {social.map(
            (item) =>
              item.link && (
                <IconButton
                  key={item.name}
                  href={item.link}
                  icon={item.icon}
                  tooltip={item.name}
                  size="s"
                  className="to-color"
                  variant="ghost"
                />
              ),
          )}
        </Flex>
      </Flex>
      {/* Room for the bottom menu and the WhatsApp button */}
      <Flex height="160" show="s"></Flex>
    </Flex>
  );
};
