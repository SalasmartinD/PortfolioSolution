export type Project = {
  id: number;
  title: string;
  short_description: string;
  technologies: string;
  // El link de live_demo_url es el sitio real en uso, no una demo.
  in_production?: boolean;
  // Mi aporte, para productos que no son propios.
  contribution?: string;
  github_url: string;
  live_demo_url: string | null;
  image_url: string | null;
  // Solo los usa la tabla de Supabase.
  priority?: number;
  created_at?: string | null;
};
