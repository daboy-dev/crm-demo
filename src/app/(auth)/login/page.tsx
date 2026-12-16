import type { Metadata } from "next";
import { ResetOnHide } from "@/components/reset-on-hide";
import { LoginForm, type DemoCredentials } from "./login-form";

export const metadata: Metadata = { title: "Iniciar sesión · crm-demo" };

/**
 * With PUBLIC_DEMO_LOGIN=1 the page shows the demo credentials, as the
 * crm-agents panel does (D51 there): reviewers open previews from it.
 */
function demoCredentials(): DemoCredentials | null {
  const user = process.env.DEMO_USER;
  const password = process.env.DEMO_PASSWORD;
  if (process.env.PUBLIC_DEMO_LOGIN !== "1" || !user || !password) return null;
  return { user, password };
}

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="mb-1 text-xl font-semibold">crm-demo</h1>
        <p className="mb-6 text-sm text-slate-600">
          Inicia sesión con el usuario de demo.
        </p>
        <ResetOnHide>
          <LoginForm demo={demoCredentials()} />
        </ResetOnHide>
      </div>
    </main>
  );
}
