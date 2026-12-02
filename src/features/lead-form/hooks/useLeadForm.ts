"use client";

import { useState, type FormEvent } from "react";
import { submitToWeb3Forms } from "../services/web3forms";
import type { FormStatus } from "../types";

export function useLeadForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("submitting");
    setError(null);

    try {
      const data = await submitToWeb3Forms(new FormData(form));
      if (data.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setError(data.message || "Your request wasn't sent. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setError(
        "Your request wasn't sent. Check your connection and try again, or call us.",
      );
    }
  }

  function reset() {
    setStatus("idle");
    setError(null);
  }

  return { status, error, handleSubmit, reset };
}
