import ButtonCustom from "../components/common/custom-button";
import Input from "../components/common/input-custom";

function LoginPage() {
  return (
    <div className="w-full max-w-sm bg-white dark:bg-neutral-900 rounded-xl p-8 space-y-6">
      <h1 className="text-3xl font-semibold text-center dark:text-white">
        Welcome TCOM
      </h1>

      <form className="space-y-4">
        <Input type="email" placeholder="Email address" label="Email" />
        <Input
          type="password"
          placeholder="Enter your password"
          label="Password"
        />
        <ButtonCustom label="Continue" variant="pill" />
      </form>
    </div>
  );
}

export default LoginPage;
