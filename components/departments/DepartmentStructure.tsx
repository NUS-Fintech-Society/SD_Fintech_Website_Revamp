// type
import { Branch } from '@data/interface/departmentsData';

// code
import SectionHeader from '@components/layout/SectionHeader';

const DepartmentStructure = ({ branches }: { branches: Branch[] }) => {
  const columns = branches.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2';

  return (
    <div className="sm:section-my mt-10">
      <SectionHeader
        color="blue"
        title="Department Structure"
        subtitle="AY26/27"
      />
      <div className={`mt-6 grid gap-4 sm:mt-10 sm:gap-8 ${columns}`}>
        {branches.map(({ name, description, teams }) => (
          <section
            key={name}
            className="rounded-[20px] p-6 shadow-[0_2px_30px_3px_rgba(0,0,0,0.1)] sm:p-8"
          >
            <h3 className="text-lg font-bold text-[#002750] sm:text-2xl">
              {name}
            </h3>
            <p className="mt-2 text-sm text-[#303030] sm:text-base">
              {description}
            </p>
            {teams.length > 0 && (
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {teams.map((team) => (
                  <li
                    key={team.name}
                    className="rounded-xl bg-[#004C98]/10 p-4 text-[#002750]"
                  >
                    <p className="text-sm font-semibold sm:text-base">
                      {team.name}
                    </p>
                    {team.leads.length > 0 && (
                      <p className="mt-1 text-xs text-[#303030] sm:text-sm">
                        {team.leads.length > 1 ? 'Leads' : 'Lead'}:{' '}
                        {team.leads.join(', ')}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </div>
  );
};

export default DepartmentStructure;
