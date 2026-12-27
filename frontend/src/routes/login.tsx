import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { ArrowLeft, Bike, Check, ChevronRight, CircleUserRound, Mail, ShieldCheck, Store, UtensilsCrossed } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useFoodExpress, type FoodRole } from "@/lib/foodexpress-state";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in or join · FoodExpress" },
      { name: "description", content: "Create a customer, restaurant or delivery partner sample profile for FoodExpress." },
      { property: "og:title", content: "Sign in or join · FoodExpress" },
      { property: "og:description", content: "Create a customer, restaurant or delivery partner sample profile for FoodExpress." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SignInPage,
});

const roleOptions: { id: FoodRole; label: string; description: string; icon: typeof CircleUserRound }[] = [
  { id: "customer", label: "Customer", description: "Find great food", icon: CircleUserRound },
  { id: "restaurant", label: "Restaurant", description: "Manage your kitchen", icon: Store },
  { id: "delivery", label: "Delivery partner", description: "Deliver around town", icon: Bike },
];

function SignInPage() {
  const { setRoleProfile } = useFoodExpress();
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(true);
  const [role, setRole] = useState<FoodRole>("customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [complete, setComplete] = useState(false);

  const saveDemoProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim() || (isSignUp && !name.trim())) return;
    const displayName = name.trim() || (role === "restaurant" ? "Firestone Grill" : role === "delivery" ? "Taylor Rivera" : "Alex Morgan");
    setName(displayName);
    setRoleProfile(role, displayName);
    setComplete(true);
    toast.success("Your sample profile is ready. This demo does not create a real account.");
  };

  const continueToDashboard = async () => {
    await navigate({ to: role === "customer" ? "/" : role === "restaurant" ? "/restaurant" : "/delivery" });
  };

  if (complete) {
    return (
      <main className="profile-complete">
        <a href="/" className="brand-link"><span className="brand-mark"><UtensilsCrossed size={19} /></span><span>FoodExpress</span></a>
        <section className="profile-complete-card">
          <span className="complete-check"><Check size={22} /></span>
          <p className="eyebrow">Profile created for this demo</p>
          <h1 className="page-title">Welcome, {name.trim().split(/\s+/)[0]}.</h1>
          <p className="page-subtitle">Your {roleOptions.find((option) => option.id === role)?.label.toLowerCase()} sample profile is ready to preview.</p>
          <div className="profile-recap"><span className="profile-avatar">{name.trim().charAt(0).toUpperCase()}</span><div><strong>{name.trim()}</strong><span>{email.trim()} · {roleOptions.find((option) => option.id === role)?.label}</span></div></div>
          <div className="demo-notice"><ShieldCheck size={15} /> This frontend-only demo does not save accounts, passwords or profiles. Real registration will need the Flask API and AWS setup from your brief.</div>
          <Button className="w-full" onClick={continueToDashboard}>Continue to {role === "customer" ? "browse" : "dashboard"}<ChevronRight size={16} /></Button>
          <a className="back-home-link" href="/"><ArrowLeft size={14} />Back to FoodExpress</a>
        </section>
      </main>
    );
  }

  return (
    <main className="auth-layout">
      <section className="auth-visual" aria-label="Fresh food from local restaurants">
        <img src="/food/margherita-pizza.jpg" alt="Freshly baked margherita pizza" width={1024} height={1024} fetchPriority="high" />
        <div className="auth-visual-copy">
          <a href="/" className="brand-link auth-brand"><span className="brand-mark"><UtensilsCrossed size={19} /></span><span>FoodExpress</span></a>
          <h1>Good food<br />brings us <span>closer.</span></h1>
          <p>Meet the neighborhood kitchens, people and favorite little meals that make every day a bit better.</p>
        </div>
      </section>
      <section className="auth-panel">
        <div className="auth-card">
          <p className="eyebrow">Your neighborhood, on the menu</p>
          <h2 className="auth-title">{isSignUp ? "Come on in." : "Welcome back."}</h2>
          <p className="page-subtitle">{isSignUp ? "Create a sample profile and explore FoodExpress." : "Sign in to your FoodExpress sample dashboard."}</p>

          <div className="auth-tabs" role="group" aria-label="Account action">
            <button type="button" aria-pressed={isSignUp} onClick={() => { setIsSignUp(true); setComplete(false); }}>Create profile</button>
            <button type="button" aria-pressed={!isSignUp} onClick={() => { setIsSignUp(false); setComplete(false); }}>Sign in</button>
          </div>

          {isSignUp && <>
            <p className="field-group-label">I’m here as a</p>
            <div className="role-choices" role="group" aria-label="Choose your account type">
              {roleOptions.map((option) => {
                const Icon = option.icon;
                return <button className="role-choice" key={option.id} type="button" aria-pressed={role === option.id} onClick={() => setRole(option.id)}><Icon size={18} /><strong>{option.label}</strong><small>{option.description}</small></button>;
              })}
            </div>
          </>}

          <form className="form-grid auth-form" onSubmit={saveDemoProfile}>
            {isSignUp && <div className="form-field"><label htmlFor="profile-name">{role === "restaurant" ? "Restaurant name" : "Your name"}</label><input autoComplete="name" id="profile-name" minLength={2} placeholder={role === "restaurant" ? "e.g. Firestone Grill" : "e.g. Alex Morgan"} required value={name} onChange={(event) => setName(event.currentTarget.value)} /></div>}
            <div className="form-field"><label htmlFor="profile-email">Email address</label><div className="auth-input-wrap"><Mail size={15} /><input autoComplete="email" id="profile-email" placeholder="you@example.com" required type="email" value={email} onChange={(event) => setEmail(event.currentTarget.value)} /></div></div>
            {!isSignUp && <div className="form-field"><label htmlFor="profile-password">Password</label><input autoComplete="current-password" id="profile-password" type="password" required minLength={6} placeholder="Enter your password" /><small className="form-hint">Demo sign-in does not verify a password.</small></div>}
            <Button className="auth-submit" type="submit">{isSignUp ? "Create sample profile" : "Continue as a sample user"}<ChevronRight size={16} /></Button>
          </form>

          <div className="demo-notice auth-demo-notice"><ShieldCheck size={15} /><span><strong>Sample only — no real account is created.</strong><br />Passwords and profile information are not saved. Connect your Flask API and AWS services before real sign-in.</span></div>
          <a className="back-home-link" href="/"><ArrowLeft size={14} />Back to FoodExpress</a>
        </div>
      </section>
    </main>
  );
}