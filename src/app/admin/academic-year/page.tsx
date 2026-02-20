"use client";
import React, { useEffect, useState } from "react";
import { useAcademicYears } from "@/hooks/academicYearHooks";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const AcademicYearAdmin = () => {
  const [data, setData] = useState<any[]>([]);
  const [pagination, setPagination] = useState({
    count: 0,
    next: null as string | null,
    previous: null as string | null,
    currentPage: 1,
  });
  const { getAcademicYears } = useAcademicYears();

  const fetchAcademicYears = async (page: number = 1) => {
    const response = await getAcademicYears(page);
    setData(response.results);
    setPagination({
      count: response.count,
      next: response.next,
      previous: response.previous,
      currentPage: page,
    });
  };

  useEffect(() => {
    fetchAcademicYears(1);
  }, []);

  if (data.length === 0) {
    return <div>No academic year added till now</div>;
  }

  return (
    <div className="w-full">
      <Table>
        <TableCaption>Academic Years</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Current</TableHead>
            <TableHead>Start Date</TableHead>
            <TableHead>End Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item) => (
            <TableRow key={item.id}>
              <TableCell className="font-medium">{item.name}</TableCell>
              <TableCell>
                <span
                  className={`px-2 py-1 rounded text-sm ${
                    item.status === "active"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {item.status}
                </span>
              </TableCell>
              <TableCell>{item.is_current ? "✓" : "-"}</TableCell>
              <TableCell>
                {new Date(item.year_start_date).toLocaleDateString()}
              </TableCell>
              <TableCell>
                {new Date(item.year_end_date).toLocaleDateString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Pagination */}
      <div className="mt-6 flex justify-center">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={() => {
                  if (pagination.previous) {
                    fetchAcademicYears(pagination.currentPage - 1);
                  }
                }}
                className={
                  !pagination.previous ? "opacity-50 cursor-not-allowed" : ""
                }
              />
            </PaginationItem>

            <PaginationItem>
              <span className="px-3 py-2 text-sm">
                Page {pagination.currentPage}
              </span>
            </PaginationItem>

            <PaginationItem>
              <PaginationNext
                onClick={() => {
                  if (pagination.next) {
                    fetchAcademicYears(pagination.currentPage + 1);
                  }
                }}
                className={
                  !pagination.next ? "opacity-50 cursor-not-allowed" : ""
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>

      {/* Results Counter */}
      <div className="mt-4 text-center text-sm text-gray-600">
        Total: {pagination.count} academic years
      </div>
    </div>
  );
};

export default AcademicYearAdmin;
