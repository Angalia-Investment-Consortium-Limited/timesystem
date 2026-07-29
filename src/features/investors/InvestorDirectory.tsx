import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  ColumnDef,
  flexRender,
  SortingState,
} from "@tanstack/react-table";
import { format } from "date-fns";
import { Plus, Search, Edit2, Eye, Building2 } from "lucide-react";

import { useInvestors } from "../../hooks/useInvestors";
import { Investor } from "../../types/investor";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { InvestorForm } from "./InvestorForm";

export const InvestorDirectory = () => {
  const navigate = useNavigate();
  const { investors, isLoading, error } = useInvestors();
  
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingInvestor, setEditingInvestor] = useState<Investor | null>(null);

  const columns = useMemo<ColumnDef<Investor>[]>(
    () => [
      {
        accessorKey: "investorName",
        header: "Investor Name",
        cell: ({ row }) => (
          <div className="flex items-center gap-2 font-medium">
            <Building2 className="h-4 w-4 text-slate-400" />
            <Link to={`/admin/investors/${row.original.id}`} className="hover:underline text-primary">
              {row.getValue("investorName")}
            </Link>
          </div>
        ),
      },
      {
        accessorKey: "companyName",
        header: "Company",
      },
      {
        accessorKey: "countryName",
        header: "Country",
      },
      {
        accessorKey: "sectorName",
        header: "Sector",
      },
      {
        accessorKey: "regionName",
        header: "Region",
      },
      {
        accessorKey: "investmentValue",
        header: "Investment Value",
        cell: ({ row }) => {
          const val = row.getValue("investmentValue") as number;
          return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact" }).format(val);
        },
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
          const status = row.getValue("status") as string;
          return (
            <Badge variant={status === "active" ? "default" : status === "pending" ? "secondary" : "destructive"}>
              {status}
            </Badge>
          );
        },
      },
      {
        accessorKey: "updatedAt",
        header: "Last Updated",
        cell: ({ row }) => {
          const val = row.getValue("updatedAt") as any;
          if (!val) return "-";
          const date = val.toDate ? val.toDate() : new Date(val);
          return format(date, "MMM d, yyyy");
        },
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const investor = row.original;
          return (
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate(`/admin/investors/${investor.id}`)}
              >
                <Eye className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  setEditingInvestor(investor);
                  setIsFormOpen(true);
                }}
              >
                <Edit2 className="h-4 w-4" />
              </Button>
            </div>
          );
        },
      },
    ],
    [navigate]
  );

  const table = useReactTable({
    data: investors || [],
    columns,
    state: {
      sorting,
      globalFilter,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  if (isLoading) return <div className="p-8 text-center text-slate-500">Loading investors...</div>;
  if (error) return <div className="p-8 text-center text-red-500">Error loading investors.</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Investor Directory</h1>
          <p className="text-slate-500 mt-2">Manage all registered investors and companies.</p>
        </div>
        <Button onClick={() => {
          setEditingInvestor(null);
          setIsFormOpen(true);
        }}>
          <Plus className="mr-2 h-4 w-4" /> Register Investor
        </Button>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center space-x-2">
          <Search className="h-5 w-5 text-slate-400" />
          <Input
            placeholder="Search investors..."
            value={globalFilter ?? ""}
            onChange={(e) => setGlobalFilter(e.target.value)}
            className="max-w-sm"
          />
        </div>

        <div className="rounded-md border">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && "selected"}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="h-24 text-center"
                  >
                    No investors found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-end space-x-2 py-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>

      <InvestorForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        initialData={editingInvestor}
      />
    </div>
  );
};
