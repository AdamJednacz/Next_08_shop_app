"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { signIn, signUp } from "@/actions/auth";
import type { ActionResult } from "@/types";
import styles from "./AuthForm.module.scss";
import type { AuthFormProps, FieldConfig } from "@/types/auth";

const initialState: ActionResult = { ok: false };

const NAME_FIELDS: FieldConfig[] = [
  { name: "name", label: "Imię", type: "text", autoComplete: "given-name" },
  { name: "surname", label: "Nazwisko", type: "text", autoComplete: "family-name" },
];
const EMAIL_FIELD: FieldConfig = { name: "email", label: "E-mail", type: "email", autoComplete: "username" };

const REQUIRED_MESSAGES: Record<string, string> = {
  name: "Podaj imię.",
  surname: "Podaj nazwisko.",
  email: "Podaj adres e-mail.",
  password: "Podaj hasło.",
};

function messageFor(input: HTMLInputElement) {
  if (input.validity.valueMissing) return REQUIRED_MESSAGES[input.name];
  if (input.name === "email") return "Podaj adres e-mail w formacie jan@przyklad.pl.";
  return "Hasło musi mieć co najmniej 8 znaków.";
}

const AuthForm = ({
  mode,
  next,
}: AuthFormProps) => {
  const [state, formAction, pending] = useActionState(mode === "signin" ? signIn : signUp, initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [announcement, setAnnouncement] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const isSignup = mode === "signup";

  useEffect(() => {
    if (state === initialState) return;
    const serverErrors = state.fieldErrors ?? {};
    setErrors(serverErrors);
    const target = Object.keys(serverErrors)[0] ?? "password";
    formRef.current?.querySelector<HTMLInputElement>(`[name="${target}"]`)?.focus();
  }, [state]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const clearError = (name: string) => {
    clearTimeout(timer.current);
    setAnnouncement("");
    setErrors((prev) => Object.fromEntries(Object.entries(prev).filter(([key]) => key !== name)));
  };

  const handleBlur = (input: HTMLInputElement, label: string) => {
    if (!input.matches(":user-invalid")) return;
    const message = messageFor(input);
    if (errors[input.name] === message) return;
    setErrors((prev) => ({ ...prev, [input.name]: message }));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAnnouncement(`${label}: ${message}`), 500);
  };

  const fields: FieldConfig[] = [
    ...(isSignup ? NAME_FIELDS : []),
    EMAIL_FIELD,
    {
      name: "password",
      label: "Hasło",
      type: "password",
      autoComplete: isSignup ? "new-password" : "current-password",
      hint: isSignup ? "Co najmniej 8 znaków." : undefined,
    },
  ];

  const renderField = ({ name, label, type, autoComplete, hint }: FieldConfig, index: number) => {
    const isPassword = type === "password";
    const error = errors[name];
    const describedBy = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ") || undefined;

    return (
      <div className="field" key={name}>
        <label htmlFor={name}>{label}</label>
        {hint && (
          <p id={`${name}-hint`} className="field-hint">
            {hint}
          </p>
        )}
        <div className={styles.control}>
          <input
            id={name}
            name={name}
            type={isPassword && showPassword ? "text" : type}
            autoComplete={autoComplete}
            autoCapitalize={isPassword ? "none" : undefined}
            spellCheck={type === "text" ? undefined : false}
            enterKeyHint={index === fields.length - 1 ? "done" : "next"}
            required
            minLength={isPassword && isSignup ? 8 : undefined}
            pattern={type === "email" ? "[^\\s@]+@[^\\s@]+\\.[^\\s@]+" : undefined}
            defaultValue={isPassword ? undefined : state.values?.[name]}
            key={isPassword ? undefined : state.values?.[name]}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            onBlur={(e) => handleBlur(e.currentTarget, label)}
            onInput={(e) => {
              if (error && e.currentTarget.validity.valid) clearError(name);
            }}
            onInvalid={(e) => {
              const message = messageFor(e.currentTarget);
              setErrors((prev) => ({ ...prev, [name]: message }));
            }}
          />
          {isPassword && (
            <button
              type="button"
              className={styles.reveal}
              aria-label={showPassword ? "Ukryj hasło" : "Pokaż hasło"}
              onClick={() => setShowPassword((v) => !v)}
            >
              {showPassword ? "Ukryj" : "Pokaż"}
            </button>
          )}
        </div>
        {error && (
          <p id={`${name}-error`} className="field-error">
            {error}
          </p>
        )}
      </div>
    );
  };

  return (
    <section className={`container page ${styles.wrapper}`}>
      <div className={styles.card}>
        <h1 className={styles.title}>{isSignup ? "Załóż konto" : "Witaj ponownie"}</h1>
        <p className={styles.subtitle}>
          {isSignup ? "Śledź zamówienia i kupuj szybciej." : "Zaloguj się, aby złożyć zamówienie."}
        </p>

        {state.message && (
          <p className="alert alert--error" role="alert">
            {state.message}
          </p>
        )}

        <form ref={formRef} action={formAction} onSubmit={() => setShowPassword(false)}>
          {next && <input type="hidden" name="next" value={next} />}
          {fields.map(renderField)}

          <button type="submit" className="btn btn--block" disabled={pending}>
            {pending ? "Proszę czekać…" : isSignup ? "Załóż konto" : "Zaloguj się"}
          </button>
        </form>

        <p className="visually-hidden" aria-live="polite">
          {announcement}
        </p>

        <p className={styles.switch}>
          {isSignup ? "Masz już konto? " : "Nie masz konta? "}
          <Link href={`${isSignup ? "/login" : "/register"}${next ? `?next=${encodeURIComponent(next)}` : ""}`}>
            {isSignup ? "Zaloguj się" : "Zarejestruj się"}
          </Link>
        </p>
      </div>
    </section>
  );
};

export default AuthForm;
