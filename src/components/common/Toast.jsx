import { useEffect, useState } from "react";
import {
  TOAST_CONTAINER,
  TOAST_ERROR,
  TOAST_HIDDEN,
  TOAST_SUCCESS,
  TOAST_VISIBLE,
} from "../../styles/ToastStyles";

const VISIBLE_DURATION_MS = 3500;

export const Toast = ({ notification }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!notification) {
      setIsVisible(false);
      return undefined;
    }
    setIsVisible(true);
    const timer = setTimeout(() => setIsVisible(false), VISIBLE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [notification]);

  if (!notification) return null;

  const tone = notification.type === "error" ? TOAST_ERROR : TOAST_SUCCESS;

  return (
    <div
      role="status"
      className={`${TOAST_CONTAINER} ${tone} ${isVisible ? TOAST_VISIBLE : TOAST_HIDDEN}`}
    >
      {notification.message}
    </div>
  );
};

export default Toast;
