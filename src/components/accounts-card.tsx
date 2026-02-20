import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { studentCardDataType } from "@/types/common.types";
import Link from "next/link";

interface AccountCardProps {
  data: studentCardDataType;
}

export default function AccountCard({ data }: AccountCardProps) {
  console.log(data);
  return (
    <div className="hover-3d perspective-distant hover:cursor-pointer   ">
      <Link href={"#"}>
        <Card className="mx-auto h-full w-full max-w-xs bg-base-100 shadow-lg transition-transform duration-300">
          <CardHeader>
            <CardTitle className="tracking-wider uppercase flex justify-center items-center gap-3">
              {data.icon && (
                <span className="material-symbols-outlined">{data.icon}</span>
              )}
              {data.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {data.details ? (
              <table className="w-full text-left border-collapse">
                <tbody>
                  {data.details.map((detail, idx) => (
                    <tr
                      key={idx}
                      className={idx % 2 === 0 ? "bg-gray-50" : "bg-white"}
                    >
                      <td className="px-4 py-2 font-medium">{detail.title}</td>
                      <td className="px-4 py-2">{detail.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : null}
          </CardContent>
        </Card>
      </Link>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
    </div>
  );
}
