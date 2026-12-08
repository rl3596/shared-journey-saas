import AuthForm from "@/components/auth-form";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  // The landing page's sign-up box sends ?email=… so the form arrives
  // pre-filled. 254 characters is the longest valid email address.
  const { email } = await searchParams;
  const initialEmail = typeof email === "string" ? email.slice(0, 254) : "";
  return <AuthForm mode="register" initialEmail={initialEmail} />;
}
