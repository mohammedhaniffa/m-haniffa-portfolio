
export type Project = {
  _id: string;
  title: string;
  slug: string;
  category: string;
  year?: string;
  location?: string;
  summary: string;
  featured?: boolean;

  // Sanity project display settings
  showInCarousel?: boolean;
  showInProjects?: boolean;

  coverImage?: {
    asset?: {
      url?: string;
    };
  };

  gallery?: {
    asset?: {
      url?: string;
    };
  }[];

  description?: any[];
};
