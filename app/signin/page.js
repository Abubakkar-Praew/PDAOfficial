import SignInForm from "@/components/SignInForm";

export const metadata = {
  title: "Sign In - Digital Services Directory",
  description: "Sign in to access saved lists, shortlisted services, and personalized recommendations.",
};

export default function SignInPage() {
  return (
    <div className="section" style={{ paddingTop: "5rem" }}>
      <div className="container" style={{ maxWidth: "520px" }}>
        <header className="page__header page__headerMain">
          <h1 className="heading-2">Sign in</h1>
          <p className="text-muted page__headerText" style={{ marginBottom: "2rem" }}>
            Sign in to save favorites, access preferences, and sync across devices.
          </p>
        </header>
        <SignInForm />
      </div>
    </div>
  );
}
