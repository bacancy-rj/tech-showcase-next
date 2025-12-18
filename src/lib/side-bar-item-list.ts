export type Item = {
  name: string;
  slug: string;
  description?: string;
};

export const sideBarItemList: { name: string; items: Item[] }[] = [
  {
    name: 'Layouts',
    items: [
      {
        name: 'Multiple Types',
        slug: 'layouts',
        description: 'Organize routes without affecting URL paths',
      },
      {
        name: 'Dynamic Routes (SSR)',
        slug: 'users',
        description: 'Dynamic routes with user profiles page',
      },
    ],
  },
  {
    name: 'Advanced Patterns',
    items: [
      {
        name: 'Custom Hooks & Optimization',
        slug: 'examples',
        description: 'Performance patterns, custom hooks, error boundaries',
      },
      {
        name: 'Form Handling',
        slug: 'forms',
        description: 'React Hook Form + Zod validation',
      },
    ],
  },
];
