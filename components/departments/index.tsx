// type
import { DepartmentsProps } from '@interfaces/departments';

// code
import DepartmentInfo from '@components/departments/DepartmentInfo';
import DepartmentStructure from '@components/departments/DepartmentStructure';
import FeaturedProjects from '@components/departments/FeaturedProjects';
import MaxWidth from '@components/layout/MaxWidth';

const Departments = ({
  name,
  notice,
  logo,
  purpose,
  vision,
  directors,
  roles,
  structure,
  projects,
}: DepartmentsProps) => {
  return (
    <MaxWidth>
      <DepartmentInfo
        name={name}
        notice={notice}
        logo={logo}
        purpose={purpose}
        vision={vision}
        directors={directors}
        roles={roles}
      />
      {structure && <DepartmentStructure branches={structure} />}
      <FeaturedProjects key={name} projects={projects} />
    </MaxWidth>
  );
};

export default Departments;
