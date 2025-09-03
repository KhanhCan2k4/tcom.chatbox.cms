import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getToken, removeToken, saveToken } from "../../utils/storage";
import { loginApi, meApi } from "../../api/auth-api";
export function useAuth() {
  const queryClient = useQueryClient();

  const { data: user, isLoading } = useQuery({
    queryKey: ["authMe"],
    queryFn: async () => {
      const res = await meApi();
      console.log(res);
      if (res.statusCode !== 200) {
        return null;
      }
      return res.data;
    },
    enabled: !!getToken(),
    retry: false,
  });

  const loginMutation = useMutation({
    mutationFn: async ({
      email,
      password,
    }: {
      email: string;
      password: string;
    }) => {
      return await loginApi(email, password);
    },
    onSuccess: (data) => {
      const {
        data: { tokens },
      } = data;
      console.log("save token here::", tokens);
      saveToken(tokens.accessToken);
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
    },
  });

  function logout() {
    removeToken();
    queryClient.resetQueries();
  }

  return {
    user,
    isLoading,
    login: loginMutation.mutateAsync,
    isLoggingIn: loginMutation.isPending,
    logout,
  };
}
