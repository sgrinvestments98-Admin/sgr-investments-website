// Explainer articles live in src/content/articles/<slug>.md.
// They are evergreen, so they carry no date. `order` sets their place on /insights.
export interface ArticleFrontmatter {
  title: string;
  tag: string;
  mins: number;
  summary: string;
  order: number;
}
type ArticleModule = { frontmatter: ArticleFrontmatter; Content: any };

const modules = import.meta.glob<ArticleModule>('../content/articles/*.md', { eager: true });

export const articles = Object.entries(modules)
  .map(([path, mod]) => ({
    slug: path.split('/').pop()!.replace(/\.md$/, ''),
    ...mod.frontmatter,
    Content: mod.Content,
  }))
  .sort((a, b) => a.order - b.order);
