import type { ContactItemProps } from "../components/ContactItem";

export type ProjectCategory = "project" | "experience";

export interface ExperienceMeta {
    company: string;
    role: string;
    period: string;
}

export interface ProjectsInterface {
    id: number;
    title: string;
    tecnologies: string[];
    img: string[];
    git?: string;
    /** URL de Google Play; activa el badge y el botón destacado. */
    playStoreUrl?: string;
    link?: { name: string, url: string }[] | null;
    description: string;
    category: ProjectCategory;
    experience?: ExperienceMeta;
}

export type SkillCategory =
    | "frontend"
    | "backend"
    | "mobile"
    | "database"
    | "data"
    | "architecture"
    | "tools";

export interface SkillsInterface {
    item: React.ReactNode;
    nombre: string;
    color: string;
    category: SkillCategory;
    description: string;
    featured?: boolean;
    projectIds?: number[];
}

export interface EducationItem {
    title: string;
    institution: string;
    date: string;
}

export interface DataBlock {
    type: string;
    items: EducationItem[];
}

export interface ContextoPrincipal {
    projects: ProjectsInterface[];
    skills: SkillsInterface[];
    data: DataBlock[];
    contactItems: ContactItemProps[];
}

export interface ContextoProveedorProps {
    children: React.ReactNode;
}
