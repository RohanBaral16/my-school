export interface MenuItem {
  title: string;
  icon?: string;
  href?: string;
  isActive?: boolean;
  children?: MenuItem[];
  description?: string; // new field for tooltip
}

export const menuData: MenuItem[] = [
  {
    title: "Administration",
    icon: "menu",
    description: "Administrative settings and management",
    children: [
      {
        title: "Academic Year",
        icon: "history_edu",
        href: "/admin/academic-year",
        description: "Manage the academic year configuration",
      },
      {
        title: "Student",
        icon: "person_play",
        description: "Manage student profiles and enrollments",
        children: [
          {
            title: "Profiles",
            href: "/admin/students/profiles",
            description: "View and edit student personal profiles",
          },
          {
            title: "Enrollment",
            href: "/admin/students/enrollment",
            description: "Enroll students in classes and track history",
          },
        ],
      },
      {
        title: "Teacher",
        icon: "clinical_notes",
        description: "Manage teacher profiles and subject assignments",
        children: [
          {
            title: "Profiles",
            href: "/admin/teachers/profiles",
            description: "View and edit teacher profiles",
          },
          {
            title: "Subject Assignment",
            href: "/admin/teachers/subject-assignment",
            description: "Assign subjects to teachers",
          },
        ],
      },
      {
        title: "Classes / Grades",
        icon: "garage_door",
        href: "/admin/classes",
        description: "Manage classes, grades, and sections",
      },
      {
        title: "Subjects",
        icon: "subject",
        href: "/admin/subjects",
        description: "Manage subject list and details",
      },
      {
        title: "Examination",
        icon: "quiz",
        description: "Exam setup, mapping, and results",
        children: [
          {
            title: "Exam Setup",
            href: "/admin/exams/setup",
            description: "Create and configure exams",
          },
          {
            title: "Subject Mapping",
            href: "/admin/exams/mapping",
            description: "Map subjects to exams",
          },
          {
            title: "Data Entry (Override)",
            href: "/admin/exams/manual-entry",
            description: "Manually enter or override exam marks",
          },
          {
            title: "Verification & Audit",
            href: "/admin/exams/verify",
            description: "Verify and audit entered exam data",
          },
          {
            title: "Publishing",
            href: "/admin/exams/publish",
            description: "Publish final exam results",
          },
        ],
      },
    ],
  },
  {
    title: "Teacher Portal",
    icon: "school",
    description: "Teacher-facing features and tools",
    children: [
      {
        title: "My Classes",
        icon: "format_list_bulleted",
        href: "/teacher/classes",
        description: "View your assigned classes",
      },
      {
        title: "Attendance",
        icon: "how_to_reg",
        href: "/teacher/attendance",
        description: "Manage class attendance",
      },
      {
        title: "Examinations",
        icon: "edit_calendar",
        description: "Teacher exam-related tasks",
        children: [
          {
            title: "Mark Entry",
            icon: "app_registration",
            href: "/teacher/exams/entry",
            description: "Enter student marks",
          },
          {
            title: "My Submissions",
            icon: "task_alt",
            href: "/teacher/exams/submissions",
            description: "View your submitted exam data",
          },
          {
            title: "Grade Analysis",
            icon: "monitoring",
            href: "/teacher/exams/analysis",
            description: "Analyze student grades",
          },
        ],
      },
      {
        title: "Students",
        icon: "group",
        description: "Access your students",
        children: [
          {
            title: "My Students",
            href: "/teacher/students/list",
            description: "View the list of students in your classes",
          },
          {
            title: "Behavior/Remarks",
            href: "/teacher/students/remarks",
            description: "Add or review student behavior notes",
          },
        ],
      },
      {
        title: "Schedule",
        icon: "calendar_month",
        href: "/teacher/timetable",
        description: "View your class schedule",
      },
    ],
  },
  {
    title: "Parent Portal",
    icon: "family_restroom",
    description: "Parent access for student information",
    children: [
      {
        title: "Student Progress",
        href: "/parent/progress",
        description: "Check your child's academic progress",
      },
      {
        title: "Attendance",
        href: "/parent/attendance",
        description: "View your child's attendance",
      },
    ],
  },
];
