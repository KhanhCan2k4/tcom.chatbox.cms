import ButtonCustom from "../../components/common/button-custom";
import Input from "../../components/common/input-custom";

export default function LoginForm() {
  /**
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await login({
        username,
        password
      });
      alert(`Welcome ${res.user.username}`);
    } catch (err) {
      alert("Login failed!");
    }
  }
   */

  return (
    <form className="space-y-4">
      <Input type="email" placeholder="Email address" label="Email" />
      <Input
        type="password"
        placeholder="Enter your password"
        label="Password"
      />
      <ButtonCustom label="Continue" variant="pill" size="lg" />
    </form>
  );
}
