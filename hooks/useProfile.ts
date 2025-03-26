import { useState } from "react";
import ApiService from "@/lib/Service";

const useEditAccount = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const editAccount = async (
    data: {
      name?: string;
      companyName?: string;
      address?: string;
      phoneNumber?: string;
      image?: File;
    },
    onSuccess?: () => void
  ) => {
    setIsLoading(true);
    setError(null);
    setSuccess(false);
    const formData = new FormData();
    if (data.name) formData.append("name", data.name);
    if (data.companyName) formData.append("companyName", data.companyName);
    if (data.address) formData.append("companyName", data.address);
    if (data.image) formData.append("image", data.image);
    if (data.phoneNumber) formData.append("phoneNumber", data.phoneNumber);
    try {
      await ApiService.put("/api/profile/update", data,{"Content-Type":"multipart/form-data"});
      setSuccess(true);
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setError(err?.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return { editAccount, isLoading, error, success };
};

export default useEditAccount;
