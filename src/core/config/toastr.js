import toast from "react-hot-toast";

export function toastAlert(errorType, message, id) {
  if (errorType === "error") {
    toast.error(message, {
      id,
      duration: 2000,
      position: "top-right",
    });
  } else if (errorType === "success") {
    toast.success(message, {
      id,
      duration: 2000,
      position: "top-right",
    });
  } else if (errorType === "info") {
    toast(message, {
      id,
      duration: 2000,
      position: "top-center",
    });
  } else if (errorType === "warn") {
    toast(message, {
      id,
      duration: 2000,
      position: "top-right",
      icon: "⚠️",
    });
  }
}
