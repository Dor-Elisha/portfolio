import type { Studies } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { Section } from "./ui/Section";

type CoursesProps = { courses: Studies["courses"]; locale: Locale };

export function Courses({ courses, locale }: CoursesProps) {
  if (courses.length === 0) return null;
  const ui = getUi(locale).studies;

  return (
    <Section title={ui.courses}>
      <table className="w-full max-w-2xl">
        <thead className="text-sm text-muted">
          <tr>
            <th scope="col" className="py-2 text-start font-normal">
              {ui.course}
            </th>
            <th scope="col" className="py-2 text-end font-normal">
              {ui.grade}
            </th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.name} className="border-t border-line">
              <td className="py-3">{course.name}</td>
              <td className="py-3 text-end tabular-nums">{course.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}
