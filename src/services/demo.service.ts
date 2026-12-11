import { api } from "@/api/axios.api";

export const DemoService = {
  reset: async () => {
    await api.post("/demo/reset");
  },
};
