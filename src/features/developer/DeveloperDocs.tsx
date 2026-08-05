import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Book, Code, FileText, LayoutTemplate, Layers } from "lucide-react";

export const DeveloperDocs = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Documentation Center</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Architecture, standards, and release notes.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-3 space-y-2">
          <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 h-full">
            <CardHeader className="pb-3">
              <CardTitle className="text-slate-800 dark:text-slate-300 text-sm flex items-center">
                <Book className="w-4 h-4 mr-2" />
                Contents
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 p-2">
               <button className="w-full text-left px-3 py-2 bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-400 rounded text-sm font-medium">Architecture</button>
               <button className="w-full text-left px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 rounded text-sm">Coding Standards</button>
               <button className="w-full text-left px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 rounded text-sm">Component Guidelines</button>
               <button className="w-full text-left px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 rounded text-sm">Release Notes</button>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-9 space-y-6">
          <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
                <Layers className="w-5 h-5 mr-2 text-cyan-500" />
                System Architecture
              </CardTitle>
              <CardDescription>High-level overview of the TIME System Platform</CardDescription>
            </CardHeader>
            <CardContent className="prose prose-sm dark:prose-invert max-w-none">
              <h3 className="text-slate-800 dark:text-slate-200 font-bold mt-0">Frontend (React + Vite)</h3>
              <p className="text-slate-600 dark:text-slate-400">The platform is built on React 18 using Vite for fast bundling. We use Tailwind CSS for styling and shadcn/ui for core components. The application follows a feature-based folder structure.</p>
              
              <h3 className="text-slate-800 dark:text-slate-200 font-bold">State Management</h3>
              <p className="text-slate-600 dark:text-slate-400">We utilize React Context for global state (Auth, Settings, Theme) and local component state for UI interactions. Complex server state is handled via custom hooks wrapping Firebase SDK calls.</p>

              <h3 className="text-slate-800 dark:text-slate-200 font-bold">Backend (Firebase)</h3>
              <ul className="text-slate-600 dark:text-slate-400 space-y-1 list-disc pl-5">
                <li><strong>Authentication:</strong> Firebase Auth (Email/Password, Google).</li>
                <li><strong>Database:</strong> Cloud Firestore with security rules enforcing RBAC.</li>
                <li><strong>Storage:</strong> Cloud Storage for documents and media.</li>
                <li><strong>Functions:</strong> Cloud Functions (Node.js) for heavy processing and external integrations.</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
                <Code className="w-5 h-5 mr-2 text-purple-500" />
                Coding Standards
              </CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm dark:prose-invert max-w-none">
              <p className="text-slate-600 dark:text-slate-400">Adhere to the following conventions when contributing:</p>
              <ul className="text-slate-600 dark:text-slate-400 list-disc pl-5">
                <li>Use <strong>TypeScript</strong> strictly. Avoid <code>any</code>.</li>
                <li>Prefer <strong>Functional Components</strong> with Hooks.</li>
                <li>Extract reusable logic into custom hooks (e.g., <code>useProject</code>).</li>
                <li>Style exclusively with <strong>Tailwind CSS</strong> utility classes.</li>
                <li>Ensure all user-facing strings are localized (future-proofing).</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
