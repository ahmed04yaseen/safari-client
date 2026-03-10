import { useQuery } from "@tanstack/react-query";
import { fetchGET } from "../fetcher";

export const useGetSuppliers = () => {
  return useQuery({
    queryKey: ["suppliers"],
    queryFn: () => fetchGET("supplier/getSuppliers"),
    // Optional: retry or staleTime configs
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
export const useGetLanguages = () => {
  return useQuery({
    queryKey: ["languages"],
    queryFn: () => fetchGET("language/getLanguages"),
    // Optional: retry or staleTime configs
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
export const useGetUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: () => fetchGET("admin/getAllAdmins"),
    // Optional: retry or staleTime configs
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};