import axios from "axios";

type ApiError = {
  message?: string;
  detail?: string;
};

export default function getLoginErrorMessage(
  error: unknown,
  t: (key: string) => string,
): string {
  if (axios.isAxiosError<ApiError>(error)) {
    const status = error.response?.status;
    const serverMessage =
      error.response?.data?.message ||
      error.response?.data?.detail;

    if (serverMessage) return serverMessage;

    switch (status) {
      case 400:
      case 401:
        return t("errors.invalidCredentials");

      case 403:
        return t("errors.forbidden");

      case 404:
        return t("errors.notFound");

      case 500:
      case 502:
      case 503:
        return t("errors.server");

      default:
        if (!error.response) {
          return t("errors.network");
        }

        return t("errors.generic");
    }
  }

  return t("errors.unexpected");
}
