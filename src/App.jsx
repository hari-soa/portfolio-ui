import { useEffect, useState } from "react";
import CustomCursor from "./components/layout/CustomCursor";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import {
  ErrorBanner,
  ErrorPanel,
  LoadingPanel,
  getDisplayedErrorMessage,
} from "./components/common/ResourceStatus";
import Toast from "./components/common/Toast";
import HomePage from "./pages/HomePage";
import { getPortfolio } from "./services/portfolioService";
import { APP_LAYOUT } from "./styles/AppStyles";
import { EMPTY_PORTFOLIO } from "./utils/emptyPortfolio";
import { RESOURCE_STATUS, useLiveResource } from "./utils/useLiveResource";
import { useTheme } from "./utils/useTheme";

const App = () => {
  const { themeMode, setThemeMode } = useTheme();
  const [notification] = useState(null);
  const portfolioResource = useLiveResource(getPortfolio, {
    initialValue: EMPTY_PORTFOLIO,
  });

  const portfolio = portfolioResource.data;
  const ownerName = portfolio.profile.fullName;
  const isLoading = portfolioResource.status === RESOURCE_STATUS.LOADING;
  const hasFailed = portfolioResource.status === RESOURCE_STATUS.ERROR;

  useEffect(() => {
    document.title = ownerName ? `${ownerName} | Portfolio` : "Portfolio";
  }, [ownerName]);

  const renderContent = () => {
    if (isLoading) return <LoadingPanel />;
    if (hasFailed && !portfolioResource.hasData) {
      return (
        <ErrorPanel
          message={getDisplayedErrorMessage(portfolioResource.errorMessage)}
          onRetry={portfolioResource.reload}
        />
      );
    }
    return (
      <>
        {hasFailed && (
          <ErrorBanner
            message={getDisplayedErrorMessage(portfolioResource.errorMessage)}
            onRetry={portfolioResource.reload}
          />
        )}
        <HomePage portfolio={portfolio} />
      </>
    );
  };

  return (
    <div className={APP_LAYOUT}>
      <CustomCursor />
      <Navbar
        ownerName={ownerName}
        themeMode={themeMode}
        onThemeChange={setThemeMode}
        isAuthenticated={false}
      />
      {renderContent()}
      <Footer ownerName={ownerName} />
      <Toast notification={notification} />
    </div>
  );
};

export default App;
