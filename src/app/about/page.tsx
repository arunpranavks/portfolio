import { Skills } from "@/components/portfolio/Skills";
import {
  Avatar,
  Button,
  Column,
  Flex,
  Heading,
  Icon,
  IconButton,
  SmartImage,
  Tag,
  Text,
} from "@/once-ui/components";
import { baseURL } from "@/app/resources";
import TableOfContents from "@/components/about/TableOfContents";
import styles from "@/components/about/about.module.scss";
import { person, about, social } from "@/app/resources/content";
import React from "react";
import { PiBriefcaseFill, PiCertificateFill, PiCompassFill, PiGraduationCapFill, PiMedalFill } from "react-icons/pi";
import { Meta, Schema } from "@/once-ui/modules";

export async function generateMetadata() {
  return Meta.generate({
    title: about.title,
    description: about.description,
    baseURL: baseURL,
    image: `${baseURL}/og?v=4&title=${encodeURIComponent(about.title)}`,
    path: about.path,
  });
}

export default function About() {
  const structure = [
    {
      title: about.intro.title,
      display: about.intro.display,
      items: [],
    },
    {
      title: about.work.title,
      display: about.work.display,
      items: about.work.experiences.map((experience) => `${experience.company} ${experience.role}`),
    },
    {
      title: about.studies.title,
      display: about.studies.display,
      items: about.studies.institutions.map((institution) => institution.name),
    },
    ...[about.certifications, about.badges, about.exploring].map(({ title, display, items }) => ({
      title,
      display,
      items: items.map((item) => item.title),
    })),
    {
      title: about.technical.title,
      display: about.technical.display,
      items: about.technical.skills.map((skill) => skill.title),
    },
  ];
  return (
    <Column maxWidth="m">
      <Schema
        as="profilePage"
        baseURL={baseURL}
        title={about.title}
        description={about.description}
        path={about.path}
        image={`${baseURL}/og?v=4&title=${encodeURIComponent(about.title)}`}
        author={{
          name: person.name,
          url: baseURL,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      {about.tableOfContent.display && (
        <Column
          className={styles.toc}
          left="0"
          style={{ top: "50%", transform: "translateY(-50%)" }}
          position="fixed"
          paddingLeft="24"
          gap="32"
          hide="s"
        >
          <TableOfContents structure={structure} about={about} />
        </Column>
      )}
      <Flex fillWidth mobileDirection="column" horizontal="center">
        {about.avatar.display && (
          <Column
            className={styles.avatar}
            position="sticky"
            minWidth="160"
            paddingX="l"
            paddingBottom="xl"
            gap="m"
            flex={3}
            horizontal="center"
          >
            <Avatar src={person.avatar} size="xl" />
            <Flex gap="8" vertical="center">
              <Icon onBackground="accent-weak" name="globe" />
              {person.city}
            </Flex>
            {person.languages.length > 0 && (
              <Flex wrap gap="8">
                {person.languages.map((language, index) => (
                  <Tag key={language} size="l">
                    {language}
                  </Tag>
                ))}
              </Flex>
            )}
          </Column>
        )}
        <Column className={styles.blockAlign} flex={9} maxWidth={40}>
          <Column
            id={about.intro.title}
            fillWidth
            minHeight="160"
            vertical="center"
            marginBottom="32"
          >
            {about.getInTouch.display && (
              <Button
                className={styles.blockAlign}
                href={about.getInTouch.link}
                prefixIcon={about.getInTouch.icon}
                data-border="rounded"
                size="l"
                style={{ marginBottom: "var(--static-space-24)" }}
              >
                {about.getInTouch.label}
              </Button>
            )}
            <Heading className={`${styles.textAlign} signature-fit`} variant="display-strong-xl">
              <span className="signature">{person.name}</span>
            </Heading>
            <Text
              className={styles.textAlign}
              variant="display-default-xs"
              onBackground="neutral-weak"
            >
              {person.role}
            </Text>
            {social.length > 0 && (
              <Flex className={`${styles.blockAlign} ${styles.links}`} paddingTop="20" paddingBottom="8" gap="8" wrap horizontal="center" fitWidth data-border="rounded">
                {/* "Get in touch" above already opens an email */}
                {social.filter((item) => !(about.getInTouch.display && item.icon === "email")).map(
                  (item) =>
                    item.link && (
                        <React.Fragment key={item.name}>
                            <Button
                                className="s-flex-hide to-color"
                                key={item.name}
                                href={item.link}
                                prefixIcon={item.icon}
                                label={item.name}
                                size="s"
                                variant="secondary"
                            />
                            <IconButton
                                className="s-flex-show to-color"
                                size="l"
                                key={`${item.name}-icon`}
                                href={item.link}
                                icon={item.icon}
                                variant="secondary"
                            />
                        </React.Fragment>
                    ),
                )}
              </Flex>
            )}
          </Column>

          {about.intro.display && (
            <Column textVariant="body-default-l" fillWidth gap="m" marginBottom="xl">
              {about.intro.description}
            </Column>
          )}

          {about.work.display && (
            <>
              <Heading as="h2" id={about.work.title} variant="display-strong-s" marginBottom="m">
                <span className="vivid-text">{about.work.title}</span>
              </Heading>
              <Column fillWidth gap="l" marginBottom="40">
                {about.work.experiences.map((experience, index) => (
                  <article key={`${experience.company}-${experience.role}-${index}`} className={`${styles.job} vivid-panel vivid-reveal`}>
                    <div className={`${styles.jobTop} vivid`}>
                      <PiBriefcaseFill className="vivid-art" aria-hidden="true" />
                      <span className="vivid-tile" aria-hidden="true"><PiBriefcaseFill /></span>
                      <div>
                        <h3 id={`${experience.company} ${experience.role}`}>{experience.role}</h3>
                        <p>{experience.company}</p>
                        <span className="vivid-pill">{experience.timeframe}</span>
                      </div>
                    </div>
                    <Column as="ul" gap="16" className={styles.jobList}>
                      {experience.achievements.map((achievement: JSX.Element, index: number) => (
                        <Text
                          as="li"
                          variant="body-default-m"
                          key={`${experience.company}-${index}`}
                        >
                          {achievement}
                        </Text>
                      ))}
                    </Column>
                    {experience.images.length > 0 && (
                      <Flex fillWidth paddingTop="m" paddingLeft="40" wrap>
                        {experience.images.map((image, index) => (
                          <Flex
                            key={index}
                            border="neutral-medium"
                            radius="m"
                            //@ts-ignore
                            minWidth={image.width}
                            //@ts-ignore
                            height={image.height}
                          >
                            <SmartImage
                              enlarge
                              radius="m"
                              //@ts-ignore
                              sizes={image.width.toString()}
                              //@ts-ignore
                              alt={image.alt}
                              //@ts-ignore
                              src={image.src}
                            />
                          </Flex>
                        ))}
                      </Flex>
                    )}
                  </article>
                ))}
              </Column>
            </>
          )}

          {about.studies.display && (
            <>
              <Heading as="h2" id={about.studies.title} variant="display-strong-s" marginBottom="m">
                <span className="vivid-text">{about.studies.title}</span>
              </Heading>
              <Column fillWidth gap="l" marginBottom="40">
                {about.studies.institutions.map((institution, index) => (
                  <div key={`${institution.name}-${index}`} className={`${styles.card} vivid vivid-lift vivid-reveal`}>
                    <PiGraduationCapFill className="vivid-art" aria-hidden="true" />
                    <span className="vivid-tile" aria-hidden="true"><PiGraduationCapFill /></span>
                    <h3 id={institution.name}>{institution.name}</h3>
                    <p>{institution.description}</p>
                  </div>
                ))}
              </Column>
            </>
          )}

          {[
            { ...about.certifications, icon: PiCertificateFill, link: null },
            { ...about.badges, icon: PiMedalFill },
            { ...about.exploring, icon: PiCompassFill, link: null },
          ]
            .filter((section) => section.display)
            .map(({ icon: SectionIcon, ...section }) => (
              <React.Fragment key={section.title}>
                <Heading as="h2" id={section.title} variant="display-strong-s" marginBottom="m">
                  <span className="vivid-text">{section.title}</span>
                </Heading>
                <div className={styles.cards}>
                  {section.items.map((item) => (
                    <div key={item.title} className={`${styles.card} vivid vivid-lift vivid-reveal`}>
                      <SectionIcon className="vivid-art" aria-hidden="true" />
                      <span className="vivid-tile" aria-hidden="true"><SectionIcon /></span>
                      <h3 id={item.title}>{item.title}</h3>
                      {item.description && <p>{item.description}</p>}
                    </div>
                  ))}
                </div>
                {section.link && (
                  <a className={`${styles.sectionLink} vivid-pill`} href={section.link.href} target="_blank" rel="noopener noreferrer">
                    {section.link.label}
                  </a>
                )}
              </React.Fragment>
            ))}

          {about.technical.display && (
            <>
              <Heading
                as="h2"
                id={about.technical.title}
                variant="display-strong-s"
                marginBottom="40"
              >
                <span className="vivid-text">{about.technical.title}</span>
              </Heading>
              <Column fillWidth gap="l">
                <Skills />
              </Column>
            </>
          )}
        </Column>
      </Flex>
    </Column>
  );
}
