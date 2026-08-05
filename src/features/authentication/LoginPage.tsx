import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../lib/firebase";
import { useAuth } from "../../contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export const LoginPage = ({ type }: { type: "internal" | "investor" }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const { switchUser } = useAuth();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Prototype bypass for quick access
      if (email === "admin@tiseza.go.tz" || email === "investor@example.com") {
        switchUser(email, {
          uid: "mock-uid",
          email,
          firstName: email === "admin@tiseza.go.tz" ? "System" : "Investor",
          lastName: email === "admin@tiseza.go.tz" ? "Administrator" : "User",
          status: "active",
          roleIds: [],
          assignments: { regionIds: [], sectorIds: [], projectIds: [], investorIds: [] },
          isDeleted: false,
        }, [
          {
            name: email === "admin@tiseza.go.tz" ? "Administrator" : "Investor",
            permissions: [],
            isSystemDefault: true,
            isDeleted: false,
          }
        ]);
        navigate(type === "internal" ? "/admin/dashboard" : "/investor/dashboard");
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        navigate(type === "internal" ? "/admin/dashboard" : "/investor/dashboard");
      }
    } catch (err: any) {
      setError(err.message || "Failed to login");
    } finally {
      setLoading(false);
    }
  };

  const isInternal = type === "internal";

  return (
    <div className={`min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 ${isInternal ? "bg-slate-50" : "bg-teal-50/30"}`}>
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center">
          <img 
            src="/tanzania-coat-of-arms.svg" 
            alt="Tanzania Coat of Arms" 
            className="h-16 mx-auto mb-4 drop-shadow-sm"
          />
          <h2 className={`text-center text-3xl font-extrabold ${isInternal ? "text-primary" : "text-secondary"}`}>
            {isInternal ? "Internal Management Portal" : "Investor Portal"}
          </h2>
          <p className="mt-2 text-center text-sm text-slate-600">
            TISEZA Investment Monitoring & Evaluation System
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card className="border-slate-200 shadow-md">
          <CardHeader>
            <CardTitle>Sign in to your account</CardTitle>
            <CardDescription>
              {isInternal ? "Authorized personnel only" : "Access your investment projects"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              {error && (
                <div className="bg-red-50 border-l-4 border-red-400 p-4">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-red-700">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                    Email address
                  </label>
                  <div className="mt-1">
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="appearance-none block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                    Password
                  </label>
                  <div className="mt-1">
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="appearance-none block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-primary focus:ring-primary border-slate-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-900">
                    Remember me
                  </label>
                </div>

                <div className="text-sm">
                  <a href="#" className={`font-medium ${isInternal ? "text-primary hover:text-primary/80" : "text-secondary hover:text-secondary/80"}`}>
                    Forgot your password?
                  </a>
                </div>
              </div>

              <div>
                <Button
                  type="submit"
                  disabled={loading}
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${isInternal ? "bg-primary hover:bg-primary/90" : "bg-secondary hover:bg-secondary/90"} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary`}
                >
                  {loading ? "Signing in..." : "Sign in"}
                </Button>
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col items-center border-t border-slate-100 pt-6">
            <p className="text-xs text-slate-500 mb-2">Prototype Access Credentials:</p>
            <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded w-full">
              {isInternal ? (
                <>
                  <span className="font-semibold">Email:</span> admin@tiseza.go.tz<br/>
                  <span className="font-semibold">Pass:</span> password123
                </>
              ) : (
                <>
                  <span className="font-semibold">Email:</span> investor@example.com<br/>
                  <span className="font-semibold">Pass:</span> password123
                </>
              )}
            </div>
            <div className="mt-4 w-full">
              <Button variant="outline" className="w-full text-sm" onClick={() => navigate("/")}>
                Back to Portal Selection
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};
