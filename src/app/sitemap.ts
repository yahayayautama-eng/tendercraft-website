import { windowsComparisons } from '@/lib/windows-comparisons';
import { MetadataRoute } from 'next';
import { getPublicProjects } from '@/lib/projects';
import { getSiteUrl } from '@/lib/site';
import { largePrintCrosswords } from '@/lib/large-print-crosswords';
import { visualScheduleBoard } from '@/lib/visual-schedule-board';
import { cutlistWorkshop } from '@/lib/cutlist-workshop';
import { quietScribe } from '@/lib/quietscribe';
import { recipeBox, recipeBoxGuides } from '@/lib/recipe-box';
import { dominoesClassic } from '@/lib/dominoes-classic';
import { voxHuawei, voxHuaweiGuides } from '@/lib/vox-huawei';

// Last content change to the Windows app pages, guides and comparisons. Update when their copy changes.
const windowsUpdated = new Date('2026-11-11T00:00:00Z');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const allProjects = await getPublicProjects();
  const projects = allProjects.filter((p) => p.published);

  const staticRoutes: MetadataRoute.Sitemap = [
    ...[voxHuawei.path, ...voxHuaweiGuides.map(g => `${voxHuawei.path}/${g.slug}`)].map(path => ({ url: `${baseUrl}${path}`, lastModified: new Date(`${voxHuawei.updatedAt}T00:00:00Z`), changeFrequency: 'monthly' as const, priority: path === voxHuawei.path ? 0.8 : 0.6 })),
    ...windowsComparisons.map(c => ({ url: `${baseUrl}${c.path}`, lastModified: windowsUpdated, changeFrequency: 'monthly' as const, priority: 0.7 })),
    {
      url: `${baseUrl}${largePrintCrosswords.path}`,
      lastModified: new Date(`${largePrintCrosswords.updatedAt}T00:00:00Z`),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}${largePrintCrosswords.path}/choosing-a-readable-crossword-app`,
      lastModified: new Date(`${largePrintCrosswords.updatedAt}T00:00:00Z`),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}${largePrintCrosswords.path}/offline-play-guide`,
      lastModified: new Date(`${largePrintCrosswords.updatedAt}T00:00:00Z`),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}${largePrintCrosswords.path}/crossword-app-for-seniors`,
      lastModified: new Date(`${largePrintCrosswords.updatedAt}T00:00:00Z`),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}${dominoesClassic.path}`,
      lastModified: new Date(`${dominoesClassic.updatedAt}T00:00:00Z`),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}${recipeBox.path}`,
      lastModified: new Date(`${recipeBox.updatedAt}T00:00:00Z`),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...recipeBoxGuides.map((g) => ({
      url: `${baseUrl}${recipeBox.path}/${g.slug}`,
      lastModified: new Date(`${recipeBox.updatedAt}T00:00:00Z`),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    {
      url: `${baseUrl}${cutlistWorkshop.path}`,
      lastModified: new Date(`${cutlistWorkshop.updatedAt}T00:00:00Z`),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}${quietScribe.path}`,
      lastModified: new Date(`${quietScribe.updatedAt}T00:00:00Z`),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}${visualScheduleBoard.path}`,
      lastModified: new Date(`${visualScheduleBoard.updatedAt}T00:00:00Z`),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...['printable-morning-routine-chart', 'first-then-board-guide', 'visual-schedule-for-classroom', 'bedtime-routine-pictures', 'visual-schedule-app-fire-tablet', 'visual-schedule-app-for-autism'].map((slug) => ({
      url: `${baseUrl}${visualScheduleBoard.path}/${slug}`,
      lastModified: new Date(`${visualScheduleBoard.updatedAt}T00:00:00Z`),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    {
      url: `${baseUrl}/apps`,
      lastModified: new Date('2026-12-22T00:00:00Z'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/apps/windows`,
      lastModified: windowsUpdated,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/apps/vox-reader`,
      lastModified: new Date('2026-11-15T00:00:00Z'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/apps/vox-reader/listen-to-books-offline-windows`,
      lastModified: new Date('2026-11-15T00:00:00Z'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/apps/cropmark`,
      lastModified: windowsUpdated,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/apps/cropmark/how-to-permanently-redact-screenshots`,
      lastModified: windowsUpdated,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/apps/still-lane`,
      lastModified: new Date('2026-11-15T00:00:00Z'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/apps/still-lane/private-screen-time-tracking-guide`,
      lastModified: new Date('2026-11-15T00:00:00Z'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/work`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/apps/template-delivery-kit`,
      lastModified: new Date('2026-11-13T00:00:00Z'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date('2026-11-15T00:00:00Z'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified: new Date(project.updatedAt || project.createdAt),
    changeFrequency: 'monthly',
    priority: project.featured ? 0.85 : 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
