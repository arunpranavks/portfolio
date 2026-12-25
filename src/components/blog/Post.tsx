"use client";

import { Column, Flex, Heading, SmartImage, SmartLink, Text } from '@/once-ui/components';
import styles from './Posts.module.scss';
import { formatDate } from '@/app/utils/formatDate';

interface PostProps {
    post: {
        href: string;
        onMedium: boolean;
        metadata: { title: string; publishedAt: string; image?: string; tag?: string };
    };
    thumbnail: boolean;
    direction?: "row" | "column";
}

export default function Post({ post, thumbnail, direction }: PostProps) {
    return (
        <SmartLink
            fillWidth
            unstyled
            style={{ borderRadius: 28 }}
            href={post.href}>
            <Flex
                position="relative"
                transition="micro-medium"
                direction={direction}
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
                        alt={`${post.metadata.title} | Blog post by ARUNPRANAV KS`}
                        aspectRatio="16 / 9"
                    />
                )}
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
                    {(post.onMedium || post.metadata.tag) &&
                        <span className="vivid-pill mt-12">{post.onMedium ? 'Read on Medium' : post.metadata.tag}</span>
                    }
                </Column>
            </Flex>
        </SmartLink>
    );
}