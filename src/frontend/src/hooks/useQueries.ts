import { useMutation } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useSubmitDemoRequest() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      phone: string;
      organization: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitDemoRequest(
        data.name,
        data.email,
        data.phone,
        data.organization,
      );
    },
  });
}

export function useSubmitContactForm() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitContactForm(data.name, data.email, data.message);
    },
  });
}
