import type { Schema, Struct } from '@strapi/strapi';

export interface BlogBlogList extends Struct.ComponentSchema {
  collectionName: 'components_blog_blog_lists';
  info: {
    displayName: 'blog list';
  };
  attributes: {
    desc: Schema.Attribute.Blocks;
    title: Schema.Attribute.Text;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'blog.blog-list': BlogBlogList;
    }
  }
}
