import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#020617] via-[#0f1c3f] to-[#020617] p-4">
      <SignUp
        routing="path"
        path="/sign-up"
        signInUrl="/sign-in"
        afterSignUpUrl="/dashboard"
        appearance={{
          variables: {
            colorPrimary: "#1e40af", // blue-800
            colorText: "white",
            colorTextSecondary: "#cbd5e1",
            colorBackground: "rgba(0,0,0,0.6)",
            colorInputBackground: "rgba(255,255,255,0.12)",
            colorInputText: "#ffffff",
            colorInputPlaceholder: "rgba(255,255,255,0.5)",
            borderRadius: "12px",
          },
          elements: {
            card:
              "backdrop-blur-xl border border-white/10 shadow-xl bg-black/60",
            headerTitle: "text-3xl font-bold text-white",
            headerSubtitle: "text-slate-300",
            formFieldLabel: "text-slate-300",
            formFieldInput:
              "text-white placeholder-white/50 border-white/20 bg-white/10 focus:bg-white/20",
            formButtonPrimary:
              "bg-blue-700 hover:bg-blue-800 text-white font-semibold",
            footerActionLink: "text-blue-300 hover:text-blue-400",
          },
        }}
      />
    </div>
  );
}
