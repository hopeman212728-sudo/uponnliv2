import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center 
    bg-gradient-to-br from-slate-950 via-blue-950 to-black p-4">

      <SignIn
        routing="path"
        path="/sign-in"
        signUpUrl="/sign-up"
        afterSignInUrl="/dashboard"
        appearance={{
          variables: {
            colorPrimary: "#3b82f6", // blue-500
            colorBackground: "transparent",
            colorInputBackground: "rgba(255,255,255,0.08)",
            colorInputText: "#ffffff",
            colorText: "#ffffff",
            colorTextSecondary: "#9ca3af",
          },
          elements: {
            card:
              "bg-black/70 backdrop-blur-2xl border border-blue-500/20 shadow-2xl rounded-2xl p-6",

            headerTitle: "text-3xl font-bold text-white",
            headerSubtitle: "text-gray-400",

            formFieldLabel: "text-gray-300",
            formFieldInput:
              "bg-white/10 !border !border-white/30 text-white placeholder-gray-400 rounded-lg px-3 py-2 focus:!border-blue-500 focus:ring-0",

            formButtonPrimary:
              "bg-blue-600 hover:bg-blue-700 transition text-white font-semibold rounded-lg shadow-lg shadow-blue-900/40",

            footerActionLink:
              "text-blue-400 hover:text-blue-300 font-medium",

            dividerLine: "bg-white/20",
            dividerText: "text-gray-500",

            socialButtonsBlockButton:
              "bg-white/10 border border-white/20 text-white hover:bg-white/20 transition rounded-lg",

            form:
              "space-y-4",
          },
        }}
      />
    </div>
  );
}
