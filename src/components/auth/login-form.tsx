import { useState } from "react";
import ButtonCustom from "../../components/common/button-custom";
import Input from "../../components/common/input-custom";
import { useAuth } from "../../hooks/auth/use-auth";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await login({
        email,
        password,
      });
    } catch (err: any) {
      let message = "";
      if (err.status === 401) {
        message = "Pls check email or password again!!";
      } else if (err.status === 400) {
        message = "Input invalid";
      } else {
        message = "try later";
      }
      alert("Login failed : " + message);
    }
  }

  return (
    <form method="POST" onSubmit={handleSubmit} className="space-y-4">
      <Input
        type="email"
        placeholder="Email address"
        label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Input
        type="password"
        placeholder="Enter your password"
        label="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <ButtonCustom
        onClick={handleSubmit}
        label="Continue"
        variant="pill"
        size="lg"
      />
    </form>
  );
}
