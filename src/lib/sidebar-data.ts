export interface MenuItem {
  title: string;
  icon?: string;
  href?: string;
  isActive?: boolean;
  children?: MenuItem[];
}

export const menuData: MenuItem[] = [
  {
    title: "Administration",
    icon: "menu", // Material Symbol name
    children: [
      {
        title: "Academic Year",
        icon: "history_edu",
        href: "#",
      },
      {
        title: "Student",
        icon: "person_play",
        children: [
          {
            title: "Profiles",
            href: "/admin/students/profiles",
          },
          {
            title: "Enrollment",
            href: "/admin/students/enrollment",
          },
        ],
      },
      {
        title: "Teacher",
        icon: "clinical_notes",
        children: [
          {
            title: "Profiles",
            href: "/admin/teachers/profiles",
          },
          {
            title: "Subject Assignment",
            href: "/admin/teachers/subject",
          },
        ],
      },
      {
        title: "Classes / Grades",
        icon: "garage_door",
        href: "/admin/classes",
      },
      {
        title: "Subjects",
        icon: "subject",
        href: "/admin/subjects",
      },
      {
        title: "Examination",
        icon: "quiz",
        children: [
          {
            title: "Exam Setup",
            href: "/admin/exams/setup",
          },
          {
            title: "Subject Mapping",
            href: "/admin/exams/mapping",
          },
          {
            title: "Data Entry (Override)",
            href: "/admin/exams/manual-entry",
          },
          {
            title: "Verification & Audit",
            href: "/admin/exams/verify",
          },
          {
            title: "Publishing",
            href: "/admin/exams/publish",
          },
        ],
      },
    ],
  },
  {
    title: "Teacher Portal",
    icon: "school",
    children: [
      {
        title: "My Classes",
        icon: "format_list_bulleted",
        href: "/teacher/classes",
      },
      {
        title: "Attendance",
        icon: "how_to_reg",
        href: "/teacher/attendance",
      },
      {
        title: "Examinations",
        icon: "edit_calendar",
        children: [
          {
            title: "Mark Entry",
            icon: "app_registration",
            href: "/teacher/exams/entry",
          },
          {
            title: "My Submissions",
            icon: "task_alt",
            href: "/teacher/exams/submissions",
          },
          {
            title: "Grade Analysis",
            icon: "monitoring",
            href: "/teacher/exams/analysis",
          },
        ],
      },
      {
        title: "Students",
        icon: "group",
        children: [
          {
            title: "My Students",
            href: "/teacher/students/list",
          },
          {
            title: "Behavior/Remarks",
            href: "/teacher/students/remarks",
          },
        ],
      },
      {
        title: "Schedule",
        icon: "calendar_month",
        href: "/teacher/timetable",
      },
    ],
  },
  {
    title: "Parent Portal",
    icon: "family_restroom",
    children: [
      {
        title: "Student Progress",
        href: "/parent/progress",
      },
      {
        title: "Attendance",
        href: "/parent/attendance",
      },
    ],
  },
];
