import { defineDocs } from 'fumadocs-mdx/macro';
import { loader } from 'fumadocs-core/source';
import { pageSchema } from 'fumadocs-core/source/schema';
import { z } from 'zod';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema.extend({
      order: z.number(),
      category: z.enum([
        'introduction',
        'core-concepts',
        'guides',
        'examples',
        'integrations',
        'community',
        'reference',
      ]),
      source: z.string(),
      summary: z.array(z.string()).default([]),
    }),
  },
});

export const source = loader(docs.toFumadocsSource(), {
  baseUrl: '/docs',
});
