import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2, KeyRound, Loader2, Mail } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type Step = "email" | "otp" | "reset" | "done";

export function ForgotPasswordForm() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendIn, setResendIn] = useState(0);

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  function sendOtp(e?: React.FormEvent) {
    e?.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("otp");
      setResendIn(30);
      toast.success("OTP sent", { description: `Code emailed to ${email}` });
    }, 800);
  }

  function verifyOtp(e?: React.FormEvent) {
    e?.preventDefault();
    const code = otp.join("");
    if (code.length !== 6) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("reset");
    }, 700);
  }

  function resetPassword(e?: React.FormEvent) {
    e?.preventDefault();
    if (password.length < 8 || password !== confirm) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("done");
    }, 700);
  }

  return (
    <div className="flex flex-col gap-6">
      <Header step={step} />

      {step === "email" && (
        <form onSubmit={sendOtp} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="fp-email">Email</Label>
            <Input
              id="fp-email"
              type="email"
              autoFocus
              placeholder="advisor@equitywala.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <p className="text-xs text-muted-foreground">
              We'll send a 6-digit code to verify it's you.
            </p>
          </div>
          <Button type="submit" className="w-full" disabled={loading || !email}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {loading ? "Sending code…" : "Send code"}
          </Button>
        </form>
      )}

      {step === "otp" && (
        <form onSubmit={verifyOtp} className="grid gap-4">
          <div className="grid gap-3">
            <Label>Enter the 6-digit code</Label>
            <OtpInput value={otp} onChange={setOtp} />
            <p className="text-xs text-muted-foreground">
              Sent to <span className="font-medium text-foreground">{email}</span>.{" "}
              <button
                type="button"
                disabled={resendIn > 0}
                onClick={() => {
                  setOtp(["", "", "", "", "", ""]);
                  sendOtp();
                }}
                className="font-medium text-brand underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:text-muted-foreground disabled:no-underline"
              >
                {resendIn > 0 ? `Resend in ${resendIn}s` : "Resend code"}
              </button>
            </p>
          </div>
          <Button type="submit" className="w-full" disabled={loading || otp.join("").length !== 6}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {loading ? "Verifying…" : "Verify code"}
          </Button>
          <button
            type="button"
            onClick={() => setStep("email")}
            className="inline-flex items-center justify-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Use a different email
          </button>
        </form>
      )}

      {step === "reset" && (
        <form onSubmit={resetPassword} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="fp-pw">New password</Label>
            <Input
              id="fp-pw"
              type="password"
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <p className="text-xs text-muted-foreground">
              At least 8 characters. Use a mix of letters, numbers, and symbols.
            </p>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="fp-pw2">Confirm password</Label>
            <Input
              id="fp-pw2"
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
              className={cn(
                confirm && password !== confirm && "border-danger focus-visible:ring-danger",
              )}
            />
            {confirm && password !== confirm && (
              <p className="text-xs text-danger">Passwords don't match.</p>
            )}
          </div>
          <Button
            type="submit"
            className="w-full"
            disabled={loading || password.length < 8 || password !== confirm}
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {loading ? "Saving…" : "Reset password"}
          </Button>
        </form>
      )}

      {step === "done" && (
        <div className="grid gap-4 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50">
            <CheckCircle2 className="h-7 w-7 text-emerald-600" />
          </div>
          <div>
            <p className="text-lg font-semibold">Password updated</p>
            <p className="text-sm text-muted-foreground">
              You can now sign in with your new password.
            </p>
          </div>
          <Button onClick={() => navigate("/login")} className="w-full">
            Back to login
          </Button>
        </div>
      )}

      {step !== "done" && (
        <p className="text-center text-sm text-muted-foreground">
          Remember your password?{" "}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="font-medium text-foreground underline underline-offset-4"
          >
            Sign in
          </button>
        </p>
      )}
    </div>
  );
}

function Header({ step }: { step: Step }) {
  const config: Record<Step, { icon: React.ReactNode; title: string; subtitle: string }> = {
    email: {
      icon: <Mail className="h-6 w-6 text-brand" />,
      title: "Forgot your password?",
      subtitle: "Enter your email and we'll send you a verification code.",
    },
    otp: {
      icon: <KeyRound className="h-6 w-6 text-brand" />,
      title: "Check your email",
      subtitle: "Enter the 6-digit code we just sent you.",
    },
    reset: {
      icon: <KeyRound className="h-6 w-6 text-brand" />,
      title: "Set a new password",
      subtitle: "Choose a strong password you haven't used before.",
    },
    done: {
      icon: <CheckCircle2 className="h-6 w-6 text-emerald-600" />,
      title: "All done",
      subtitle: "Your password has been reset.",
    },
  };
  const c = config[step];

  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <img src="/logo.png" alt="Equitywala" className="h-14 w-auto" />
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand/10">
        {c.icon}
      </div>
      <div>
        <h1 className="text-2xl font-bold">{c.title}</h1>
        <p className="mt-1 text-balance text-sm text-muted-foreground">{c.subtitle}</p>
      </div>
      <StepDots step={step} />
    </div>
  );
}

function StepDots({ step }: { step: Step }) {
  const order: Step[] = ["email", "otp", "reset", "done"];
  const idx = order.indexOf(step);
  return (
    <div className="flex items-center gap-1.5">
      {order.map((s, i) => (
        <span
          key={s}
          className={cn(
            "h-1.5 rounded-full transition-all",
            i < idx && "w-6 bg-brand",
            i === idx && "w-8 bg-brand",
            i > idx && "w-1.5 bg-zinc-300",
          )}
        />
      ))}
    </div>
  );
}

function OtpInput({
  value,
  onChange,
}: {
  value: string[];
  onChange: (v: string[]) => void;
}) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  function set(i: number, char: string) {
    const next = [...value];
    next[i] = char;
    onChange(next);
  }

  function handleChange(i: number, raw: string) {
    const digit = raw.replace(/\D/g, "").slice(-1);
    set(i, digit);
    if (digit && i < 5) refs.current[i + 1]?.focus();
  }

  function handleKeyDown(i: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !value[i] && i > 0) {
      refs.current[i - 1]?.focus();
    } else if (e.key === "ArrowLeft" && i > 0) {
      refs.current[i - 1]?.focus();
    } else if (e.key === "ArrowRight" && i < 5) {
      refs.current[i + 1]?.focus();
    }
  }

  function handlePaste(e: React.ClipboardEvent<HTMLInputElement>) {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const next = Array.from({ length: 6 }, (_, i) => pasted[i] ?? "");
    onChange(next);
    const last = Math.min(pasted.length, 5);
    refs.current[last]?.focus();
  }

  return (
    <div className="flex justify-between gap-2">
      {value.map((v, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={1}
          value={v}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={handlePaste}
          className={cn(
            "h-12 w-11 rounded-md border bg-background text-center text-lg font-semibold tabular-nums shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-ring",
            v ? "border-brand" : "border-input",
          )}
          aria-label={`Digit ${i + 1}`}
        />
      ))}
    </div>
  );
}
