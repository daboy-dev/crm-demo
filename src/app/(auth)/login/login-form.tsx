"use client";

import { useActionState, useRef } from "react";
import { Button } from "@/components/button";
import { Field } from "@/components/field";
import { login, type LoginState } from "./actions";

export type DemoCredentials = { user: string; password: string };

const initialState: LoginState = { error: null, user: "" };

export function LoginForm({ demo }: { demo: DemoCredentials | null }) {
  const [state, action, pending] = useActionState(login, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  function fillDemo() {
    const form = formRef.current;
    if (!demo || !form) return;
    const user = form.elements.namedItem("user");
    const password = form.elements.namedItem("password");
    if (user instanceof HTMLInputElement) user.value = demo.user;
    if (password instanceof HTMLInputElement) {
      password.value = demo.password;
      password.focus();
    }
  }

  return (
    <>
      {demo && (
        <section
          className="mb-6 space-y-2 rounded-md border border-slate-200 bg-slate-50 p-3 text-sm"
          data-testid="demo-access"
        >
          <p className="font-medium">Acceso de prueba</p>
          <p className="text-slate-700">
            Usuario <code data-testid="demo-user">{demo.user}</code> ·
            Contraseña <code data-testid="demo-password">{demo.password}</code>
          </p>
          <Button
            type="button"
            variant="secondary"
            onClick={fillDemo}
            data-testid="demo-fill"
          >
            Rellenar credenciales
          </Button>
        </section>
      )}
      <form
        ref={formRef}
        action={action}
        className="space-y-4"
        data-testid="login-form"
      >
        <Field
          label="Usuario"
          name="user"
          autoComplete="username"
          defaultValue={state.user}
          required
        />
        <Field
          label="Contraseña"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
        {state.error && (
          <p
            role="alert"
            className="text-sm text-red-700"
            data-testid="login-error"
          >
            {state.error}
          </p>
        )}
        <Button
          type="submit"
          disabled={pending}
          className="w-full"
          data-testid="login-submit"
        >
          {pending ? "Entrando…" : "Entrar"}
        </Button>
      </form>
    </>
  );
}
