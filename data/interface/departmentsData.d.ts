export default interface DepartmentsData {
  departments: Department[];
}

interface Department {
  name: string;
  path: string;
  notice?: string;
  logo: {
    src: string;
    alt: string;
  };
  purpose: string;
  vision: string;
  directors: Director[];
  roles: string[];
  structure?: Branch[];
  projects: Project[];
}

interface Branch {
  name: string;
  description: string;
  teams: {
    name: string;
    leads: string[];
  }[];
}

interface Director {
  src: string;
  alt: string;
  linkedin?: string;
  directorName: string;
}

interface Project {
  projectName: string;
  year: string;
  summary: string;
  htmlContent: string;
  projectImage: {
    src: string;
    alt: string;
    height: string;
    width: string;
  }[];
  members: Member[];
  collaborations: Collaboration[];
  category: string;
}

interface Member {
  memberName: string;
  src: string;
  alt: string;
}

interface Collaboration {
  companyName: string;
  src: string;
  alt: string;
}
