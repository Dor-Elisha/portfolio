import type { Course } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { getUi, type UiText } from "@/lib/ui";
import { Section } from "./ui/Section";

type CoursesProps = { courses: Course[]; average?: number; locale: Locale };

type CourseRowProps = { course: Course; creditsUnit: string };

const cell = "border-line px-3 py-2.5 align-top sm:px-4";
// Phones show these details as a second line under the course name.
const wideCell = `${cell} hidden sm:table-cell`;

const columnClasses: Record<keyof UiText["studies"]["columns"], string> = {
  number: wideCell,
  name: `${cell} sm:border-s`,
  semester: `${wideCell} border-s`,
  year: `${wideCell} border-s`,
  level: `${wideCell} border-s`,
  credits: `${wideCell} border-s text-end`,
  grade: `${cell} border-s text-end`,
};

function CourseRow({ course, creditsUnit }: CourseRowProps) {
  const { number, name, semester, year, level, credits, grade } = course;

  return (
    <tr className="border-t border-line">
      <td className={`${columnClasses.number} tabular-nums`}>{number}</td>
      <td className={columnClasses.name}>
        {name}
        <span className="mt-0.5 block text-sm text-muted sm:hidden">
          {number}, {semester} {year}, {credits} {creditsUnit}
        </span>
      </td>
      <td className={columnClasses.semester}>{semester}</td>
      <td className={`${columnClasses.year} whitespace-nowrap`}>{year}</td>
      <td className={columnClasses.level}>{level}</td>
      <td className={`${columnClasses.credits} tabular-nums`}>{credits}</td>
      <td className={`${columnClasses.grade} font-semibold tabular-nums`}>
        {grade ?? "–"}
      </td>
    </tr>
  );
}

/** The transcript, laid out like the university's own grade sheet. */
export function Courses({ courses, average, locale }: CoursesProps) {
  if (courses.length === 0) return null;
  const ui = getUi(locale).studies;
  const columns = Object.keys(ui.columns) as (keyof typeof ui.columns)[];
  const completed = courses.filter((course) => course.grade !== null);
  const inProgress = courses.filter((course) => course.grade === null);

  return (
    <Section title={ui.courses}>
      <div className="overflow-hidden rounded-lg border border-line">
        <table aria-label={ui.courses} className="w-full">
          <thead className="bg-surface text-sm">
            <tr>
              {columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className={`text-start font-medium ${columnClasses[column]}`}
                >
                  {ui.columns[column]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {completed.map((course) => (
              <CourseRow
                key={course.number}
                course={course}
                creditsUnit={ui.creditsUnit}
              />
            ))}
          </tbody>
          {inProgress.length > 0 && (
            <tbody>
              <tr className="border-t border-line bg-surface">
                <th
                  scope="rowgroup"
                  colSpan={columns.length}
                  className="px-3 py-2.5 text-start text-sm font-medium sm:px-4"
                >
                  {ui.inProgress}
                </th>
              </tr>
              {inProgress.map((course) => (
                <CourseRow
                  key={course.number}
                  course={course}
                  creditsUnit={ui.creditsUnit}
                />
              ))}
            </tbody>
          )}
        </table>
        {average !== undefined && (
          <p className="flex justify-between border-t border-line bg-surface px-3 py-3 font-semibold sm:px-4">
            <span>{ui.average}</span>
            <span className="tabular-nums">{average}</span>
          </p>
        )}
      </div>
    </Section>
  );
}
