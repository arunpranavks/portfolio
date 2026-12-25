"use client";

import { Column, Flex, Heading, SmartImage, SmartLink, Text } from '@/once-ui/components';
import { PiArticleFill } from 'react-icons/pi';
import styles from './Posts.module.scss';
import { formatDate } from '@/app/utils/formatDate';

interface PostProps {
    post: any;
    thumbnail: boolean;
    direction?: "row" | "column";
}

export default function Post({ post, thumbnail, direction }: PostProps) {
    return (
        <SmartLink
            fillWidth
            unstyled
            style={{ borderRadius: 28 }}
            key={post.slug}
            href={`/blog/${post.slug}`}>
            <Flex
                position="relative"
                transition="micro-medium"
                direction={direction}
                data-tone={thumbnail && direction === "column" ? "violet" : "teal"}
                className={`${styles.card} vivid vivid-lift vivid-reveal`}
                mobileDirection="column"
                fillWidth>
                {post.metadata.image && thumbnail && (
                    <SmartImage
                        priority
                        className={styles.image}
                        sizes="(max-width: 768px) 100vw, 640px"
                        border="neutral-alpha-weak"
                        cursor="interactive"
                        radius="l"
                        src={post.metadata.image}
                        alt={'Thumbnail of ' + post.metadata.title}
                        aspectRatio="16 / 9"
                    />
                )}
                <PiArticleFill className="vivid-art" aria-hidden="true" />
                <Column
                    position="relative"
                    fillWidth gap="4"
                    padding="24"
                    vertical="center">
                    <Heading
                        as="h2"
                        variant="heading-strong-l"
                        wrap="balance">
                        {post.metadata.title}
                    </Heading>
                    <Text
                        variant="label-default-s"
                        onBackground="neutral-weak">
                        {formatDate(post.metadata.publishedAt, false)}
                    </Text>
                    { post.metadata.tag &&
                        <span className="vivid-pill mt-12">{post.metadata.tag}</span>
                    }
                </Column>
            </Flex>
        </SmartLink>
    );
}