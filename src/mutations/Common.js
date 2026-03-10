import { useMutation } from "@tanstack/react-query";
import { fetchPOST, fetchPOSTFORM, fetchPUT } from "../fetcher";

export const useLogin = ({ onSuccess, onError }) => {
  return useMutation({
    mutationFn: async (newUser) => {
      const response = await fetchPOST(
        `admin/login`,
        newUser
      );
      return response;
    },
    onSuccess, onError
  });
};
export const useCreateSupplier = ({ onSuccess, onError }) => {
  return useMutation({
    mutationFn: async (newUser) => {
      const response = await fetchPOST(
        `supplier/create`,
        newUser
      );
      return response;
    },
    onSuccess, onError
  });
};
export const useUpdateSupplier = ({ onSuccess, onError }) => {
  return useMutation({
    mutationFn: async (newUser) => {
      const response = await fetchPUT(
        `supplier/updateSupplier/${newUser.id}`,
        newUser.data
      );
      return response;
    },
    onSuccess, onError
  });
};
export const useDeleteSupplier = ({ onSuccess, onError }) => {
  return useMutation({
    mutationFn: async (newUser) => {
      const response = await fetchPUT(
        `supplier/deleteSupplier/${newUser.id}`,
        newUser.data
      );
      return response;
    },
    onSuccess, onError
  });
};

export const useCreateLanguage = ({ onSuccess, onError }) => {
  return useMutation({
    mutationFn: async (newUser) => {
      const response = await fetchPOST(
        `language/create`,
        newUser
      );
      return response;
    },
    onSuccess, onError
  });
};
export const useUpdateLanguage = ({ onSuccess, onError }) => {
  return useMutation({
    mutationFn: async (newUser) => {
      const response = await fetchPUT(
        `language/updateLanguage/${newUser.id}`,
        newUser.data
      );
      return response;
    },
    onSuccess, onError
  });
};

export const useDeleteLanguage = ({ onSuccess, onError }) => {
  return useMutation({
    mutationFn: async (newUser) => {
      const response = await fetchPUT(
        `language/deleteLanguage/${newUser.id}`,
        newUser.data
      );
      return response;
    },
    onSuccess, onError
  });
};
export const useCreateUser = ({ onSuccess, onError }) => {
  return useMutation({
    mutationFn: async (newUser) => {
      const response = await fetchPOST(
        `admin/create`,
        newUser
      );
      return response;
    },
    onSuccess, onError
  });
};
export const useUpdateUser = ({ onSuccess, onError }) => {
  return useMutation({
    mutationFn: async (newUser) => {
      const response = await fetchPUT(
        `admin/updateAdmin/${newUser.id}`,
        newUser.data
      );
      return response;
    },
    onSuccess, onError
  });
};
export const useDeleteUser = ({ onSuccess, onError }) => {
  return useMutation({
    mutationFn: async (newUser) => {
      const response = await fetchPUT(
        `admin/deleteAdmin/${newUser.id}`,
        newUser.data
      );
      return response;
    },
    onSuccess, onError
  });
};

