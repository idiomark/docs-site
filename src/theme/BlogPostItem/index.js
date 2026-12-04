import React from 'react';
import OriginalBlogPostItem from '@theme-original/BlogPostItem';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';

/* Signed Edition: render frontmatter cover art on blog list cards.
   The post page shows the image in-body already, so skip it there
   (stock Docusaurus only emits `image:` as metadata, never draws it). */
export default function BlogPostItemWrapper(props) {
  const {frontMatter, isBlogPostPage} = useBlogPost();
  const cover = frontMatter?.image;
  return (
    <>
      {!isBlogPostPage && cover && (
        <img src={cover} alt="" className="ik-blog-cover" loading="lazy" />
      )}
      <OriginalBlogPostItem {...props} />
    </>
  );
}
