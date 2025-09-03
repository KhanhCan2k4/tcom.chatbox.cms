import LoginForm from "../components/auth/login-form";
function LoginPage() {
  return (
    <div className="w-full max-w-sm rounded-xl p-8 space-y-6">
      <h1 className="text-3xl font-semibold text-center dark:text-white">
        Welcome TCOM
      </h1>
      <LoginForm />
    </div>
  );
}

export default LoginPage;
