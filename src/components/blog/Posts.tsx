import { getPosts } from '@/app/utils/utils';
import { mediumPosts, sameTitle } from '@/lib/medium';
import { Grid } from '@/once-ui/components';
import Post from './Post';

interface PostsProps {
    range?: [number] | [number, number];
    columns?: '1' | '2' | '3';
    thumbnail?: boolean;
    direction?: 'row' | 'column';
}

/** Posts written for this site, together with the newest ones from Medium */
export async function Posts({
    range,
    columns = '1',
    thumbnail = false,
    direction
}: PostsProps) {
    const own = getPosts(['src', 'app', 'blog', 'posts']).map(({ slug, metadata }) => ({ href: `/blog/${slug}`, onMedium: false, metadata }));
    // Posts and case studies that are on both sites show only once, from this site
    const here = [...own, ...getPosts(['src', 'app', 'work', 'projects'])].map((post) => post.metadata.title);
    const stories = (await mediumPosts())
        .filter((story) => !here.some((title) => sameTitle(title, story.title)))
        .map(({ link, ...metadata }) => ({ href: link, onMedium: true, metadata }));
    const allBlogs = [...own, ...stories];

    const sortedBlogs = allBlogs.sort((a, b) => {
        return new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
    });

    const displayedBlogs = range
        ? sortedBlogs.slice(
              range[0] - 1,
              range.length === 2 ? range[1] : sortedBlogs.length 
          )
        : sortedBlogs;

    return (
        <>
            {displayedBlogs.length > 0 && (
                <Grid
                    columns={columns} mobileColumns="1"
                    fillWidth marginBottom="40" gap="12">
                    {displayedBlogs.map((post) => (
                        <Post
                            key={post.href}
                            post={post}
                            thumbnail={thumbnail}
                            direction={direction}
                        />
                    ))}
                </Grid>
            )}
        </>
    );
}