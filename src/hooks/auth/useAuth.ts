import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getToken, removeToken, saveToken } from "../../utils/storage";
import { loginApi, meApi } from "../../api/authApi";
export function useAuth() {
  const queryClient = useQueryClient();

  const { data: user, isLoading } = useQuery({
    queryKey: ["authMe"],
    queryFn: async () => {
      const token = getToken();
      // if (!token) return null;

      // const res = await meApi();

      // if (res.status !== 200) {
      //   removeToken();
      //   return null;
      // }
      // return res.data;
      return null;
    },
  });

  const loginMutation = useMutation({
    mutationFn: async ({
      username,
      password,
    }: {
      username: string;
      password: string;
    }) => {
      return loginApi(username, password);
    },
    onSuccess: (data) => {
      saveToken(data.token);
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
    },
  });

  function logout() {
    removeToken();
    queryClient.setQueryData(["authUser"], null);
  }

  return {
    user,
    isLoading,
    login: loginMutation.mutateAsync,
    isLoggingIn: loginMutation.isPending,
    logout,
  };
}
