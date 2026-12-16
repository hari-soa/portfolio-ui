import { CONNECTION_ERROR_MESSAGE } from "../../services/api";
import {
  ERROR_BANNER,
  ERROR_HINT,
  ERROR_PANEL,
  ERROR_TITLE,
  LOADING_PANEL,
  LOADING_SPINNER,
  LOADING_TEXT,
} from "../../styles/ResourceStatusStyles";

export const LoadingPanel = () => (
  <div className={LOADING_PANEL} role="status">
    <div className={LOADING_SPINNER}></div>
    <p className={LOADING_TEXT}>Loading...</p>
  </div>
);

export const ErrorPanel = ({ message, onRetry }) => (
  <button type="button" onClick={onRetry} className={ERROR_PANEL}>
    <span className={ERROR_TITLE}>{message}</span>
    <span className={ERROR_HINT}>Click here to try again</span>
  </button>
);

export const ErrorBanner = ({ message, onRetry }) => (
  <button type="button" onClick={onRetry} className={ERROR_BANNER}>
    {message} — click here to try again
  </button>
);

export const getDisplayedErrorMessage = (errorMessage) =>
  errorMessage === CONNECTION_ERROR_MESSAGE
    ? CONNECTION_ERROR_MESSAGE
    : `An error occurred: ${errorMessage}`;
