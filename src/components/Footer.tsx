import { Flex, IconButton, SmartLink, Text } from "@/once-ui/components";
import { person, social } from "@/app/resources/content";
import { ThemeToggle } from "./ThemeToggle";
import { display } from "@/app/resources";
import styles from "./Footer.module.scss";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Flex
      as="footer"
      fillWidth
      padding="8"
      horizontal="center"
      mobileDirection="column"
    >
      <Flex
        className={styles.mobile}
        maxWidth="m"
        paddingY="8"
        paddingX="16"
        gap="16"
        horizontal="space-between"
        vertical="center" 
      >
        <Text variant="body-default-s" onBackground="neutral-strong">
          <Text onBackground="neutral-weak">© {currentYear} </Text>
          <Text paddingX="4"><span className="signature">ARUNPRANAV KS</span></Text>
          <Text onBackground="neutral-weak">
            {/* Usage of this template requires attribution. Please don't remove the link to Once UI. */}
            — Stay Connected {}
            <SmartLink
              className="touch-link"
              href="https://www.linkedin.com/in/arunpranavks/"
            >
              LinkedIn
            </SmartLink>
          </Text>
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
          {display.themeSwitcher && (
            <Flex show="s">
              <ThemeToggle />
            </Flex>
          )}
        </Flex>
      </Flex>
      <Flex height="80" show="s"></Flex>
    </Flex>
  );
};
