import { studentCardDataType } from "@/types/common.types";
import { LinkToolTip } from "@/components/link-tooltip";

import AccountCard from "@/components/accounts-card";
export default function Home() {
  const studentCardData: studentCardDataType = {
    title: "Students",
    details: [
      {
        title: "Total Students",
        value: 209,
      },
      {
        title: "Male",
        value: 100,
      },
      {
        title: "Female",
        value: 109,
      },
      {
        title: "Enrolled Students",
        value: 200,
      },
    ],
  };

  const teacherCardData: studentCardDataType = {
    title: "Teachers",
    details: [
      {
        title: "Total Teachers",
        value: 25,
      },
      {
        title: "Male",
        value: 15,
      },
      {
        title: "Female",
        value: 10,
      },
      {
        title: "Active Teachers",
        value: 23,
      },
    ],
  };
  return (
    <div className="p-10">
      <div className=" min-w-50 min-h-25 flex justify-baseline items-center flex-wrap content-center gap-5">
        <LinkToolTip description="View and Edit Students data" side="top">
          <AccountCard data={studentCardData} />
        </LinkToolTip>
        <LinkToolTip description="View and Edit Teacher data" side="top">
          <AccountCard data={teacherCardData} />
        </LinkToolTip>
      </div>
    </div>
  );
}
