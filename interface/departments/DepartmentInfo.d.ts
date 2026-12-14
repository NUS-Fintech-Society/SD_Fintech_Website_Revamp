export interface DepartmentInfoProps {
    name: string;
    notice?: string;
    logo: {
        src: string;
        alt: string;
    }
    purpose: string;
    vision: string;
    directors: {
        src: string;
        alt: string;
        directorName: string;
        linkedin?: string;
    }[]
    roles: string[];
}