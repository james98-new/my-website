
export interface NavLink {
  id: string;
  title: string;
  description: string;
  url: string;
  icon: string;
  tags?: string[];
}

export interface NavSubCategory {
  id: string;
  title: string;
  links: NavLink[];
}

export interface NavCategory {
  id: string;
  title: string;
  icon: string;
  subCategories?: NavSubCategory[];
  links?: NavLink[];
}

export interface SearchEngine {
  id: string;
  name: string;
  placeholder: string;
  url: string;
}

export interface SearchGroup {
  id: string;
  name: string;
  engines: SearchEngine[];
}
