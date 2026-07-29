import { FolderTree, Code, Shield } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const DeveloperDocs = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Developer Documentation</h1>
        <p className="text-slate-400 dark:text-slate-500 dark:text-slate-400 mt-2">Architecture overview, patterns, and guidelines for the TIME system.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <FolderTree className="w-5 h-5 mr-2 text-yellow-400" />
              Architecture
            </CardTitle>
            <CardDescription>Feature-based folder structure.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-md border border-slate-200 dark:border-slate-800 font-mono text-sm text-slate-800 dark:text-slate-300">
              <pre className="leading-relaxed">
{`src/
├── components/   # Shared UI (buttons, layout)
├── contexts/     # React Context providers
├── features/     # Feature modules (Domain logic)
│   ├── admin/    # Admin portal pages
│   ├── investor/ # Investor portal pages
│   └── developer/# Developer console
├── hooks/        # Custom React hooks
├── lib/          # 3rd party config (Firebase)
└── utils/        # Helpers (logger, formatting)`}
              </pre>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Code className="w-5 h-5 mr-2 text-blue-400" />
              State Management
            </CardTitle>
            <CardDescription>How we handle data flow.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-slate-800 dark:text-slate-300 text-sm">
            <p>
              We avoid Redux in favor of a simpler, decoupled approach using React Context and Hooks.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-400 dark:text-slate-500 dark:text-slate-400">
              <li><strong className="text-cyan-700 dark:text-cyan-300">Local State:</strong> <code className="bg-slate-100 dark:bg-slate-800 px-1 rounded text-slate-800 dark:text-slate-300">useState</code> for component-level UI state (modals, forms).</li>
              <li><strong className="text-cyan-700 dark:text-cyan-300">Global State:</strong> Contexts for app-wide settings (<code className="bg-slate-100 dark:bg-slate-800 px-1 rounded text-slate-800 dark:text-slate-300">AuthContext</code>, <code className="bg-slate-100 dark:bg-slate-800 px-1 rounded text-slate-800 dark:text-slate-300">SettingsContext</code>).</li>
              <li><strong className="text-cyan-700 dark:text-cyan-300">Server State:</strong> Firebase hooks encapsulating Firestore snapshot listeners.</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 md:col-span-2">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Shield className="w-5 h-5 mr-2 text-green-400" />
              Security Guidelines
            </CardTitle>
            <CardDescription>Rules for keeping the app secure.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-800 dark:text-slate-300">
              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-md border border-slate-200 dark:border-slate-800">
                <h4 className="font-semibold text-slate-200 mb-2 border-b border-slate-200 dark:border-slate-800 pb-2">Frontend Routing</h4>
                <p className="text-slate-400 dark:text-slate-500 dark:text-slate-400">
                  Always use the <code className="bg-slate-100 dark:bg-slate-800 px-1 rounded text-slate-800 dark:text-slate-300">ProtectedRoute</code> wrapper for private routes. 
                  Pass the required <code className="bg-slate-100 dark:bg-slate-800 px-1 rounded text-slate-800 dark:text-slate-300">allowedRoles</code> array to ensure users cannot view unauthorized pages.
                </p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-md border border-slate-200 dark:border-slate-800">
                <h4 className="font-semibold text-slate-200 mb-2 border-b border-slate-200 dark:border-slate-800 pb-2">Firestore Rules</h4>
                <p className="text-slate-400 dark:text-slate-500 dark:text-slate-400">
                  Frontend checks are for UX only. True security happens in <code className="bg-slate-100 dark:bg-slate-800 px-1 rounded text-slate-800 dark:text-slate-300">firestore.rules</code>. 
                  Always write strict rules ensuring the <code className="bg-slate-100 dark:bg-slate-800 px-1 rounded text-slate-800 dark:text-slate-300">request.auth.uid</code> matches the resource owner, or they possess an admin claim.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
