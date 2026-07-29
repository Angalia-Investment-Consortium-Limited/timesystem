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
import { Plus, Search, Edit2, Eye, FolderKanban } from "lucide-react";

import { useProjects } from "../../hooks/useProjects";
import { Project } from "../../types/project";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ProjectForm } from "./ProjectForm";

export const ProjectDirectory = () => {
  const navigate = useNavigate();
  const { projects, isLoading, error } = useProjects();
  
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const columns = useMemo<ColumnDef<Project>[]>(
    () => [
      {
        accessorKey: "projectName",
        header: "Project",
        cell: ({ row }) => (
          <div className="flex items-center gap-2 font-medium">
            <FolderKanban className="h-4 w-4 text-slate-400" />
            <Link to={`/admin/projects/${row.original.id}`} className="hover:underline text-primary">
              {row.getValue("projectName")}
            </Link>
          </div>
        ),
      },
      {
        accessorKey: "investorName",
        header: "Investor",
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
        accessorKey: "investmentCommitment",
        header: "Commitment",
        cell: ({ row }) => {
          const val = row.getValue("investmentCommitment") as number;
          return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact" }).format(val);
        },
      },
      {
        accessorKey: "completionPercentage",
        header: "Progress",
        cell: ({ row }) => {
          const val = row.getValue("completionPercentage") as number;
          return (
            <div className="flex items-center gap-2">
              <Progress value={val} className="w-[60px]" />
              <span className="text-xs text-slate-500">{val}%</span>
            </div>
          );
        },
      },
      {
        accessorKey: "currentStatusName",
        header: "Status",
        cell: ({ row }) => {
          const status = row.getValue("currentStatusName") as string;
          return (
            <Badge variant="outline" className="bg-slate-50 text-slate-700">
              {status || "Unknown"}
            </Badge>
          );
        },
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const project = row.original;
          return (
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate(`/admin/projects/${project.id}`)}
              >
                <Eye className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  setEditingProject(project);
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
    data: projects || [],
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

  if (isLoading) return <div className="p-8 text-center text-slate-500">Loading projects...</div>;
  if (error) return <div className="p-8 text-center text-red-500">Error loading projects.</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Project Directory</h1>
          <p className="text-slate-500 mt-2">Manage and monitor all investment projects.</p>
        </div>
        <Button onClick={() => {
          setEditingProject(null);
          setIsFormOpen(true);
        }}>
          <Plus className="mr-2 h-4 w-4" /> Add Project
        </Button>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center space-x-2">
          <Search className="h-5 w-5 text-slate-400" />
          <Input
            placeholder="Search projects..."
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
                    No projects found.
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

      <ProjectForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        initialData={editingProject}
      />
    </div>
  );
};
