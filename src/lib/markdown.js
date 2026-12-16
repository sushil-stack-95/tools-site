import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';

export async function loadMarkdown(lang, slug, type = 'tools') {
  const baseDir = path.join(process.cwd(), 'src', 'content', lang, type === 'tools' ? '' : 'pages');
  const filePath = path.join(baseDir, `${slug}.md`);
  
  if (!fs.existsSync(filePath)) {
    throw new Error(`Markdown file not found: ${filePath}`);
  }
  
  const content = fs.readFileSync(filePath, 'utf-8');
  const { data, content: markdownContent } = matter(content);
  const html = marked.parse(markdownContent);
  
  return {
    frontmatter: data,
    html,
  };
}