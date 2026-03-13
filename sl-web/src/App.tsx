import {Suspense, useEffect, useState} from "react";
import {BrowserRouter as Router, Route, Routes} from "react-router-dom";
import {AdminButton} from "src/components/adminButton/AdminButton";
import {Footer} from "src/components/footer/Footer";
import {Header} from "src/components/header/Header";
import {ModalProvider} from "src/components/modals/ModalProvider";
import {ProtectedRoute} from "src/components/ProtectedRoute";
import {AboutPage} from "src/pages/about/AboutPage";
import {AppData} from "src/pages/admin/AppData";
import {ChangePassword} from "src/pages/admin/auth/ChangePassword";
import {ForgotPassword} from "src/pages/admin/auth/ForgotPassword";
import {CreateObject} from "src/pages/admin/createObject/CreateObject";
import {ArtistPage} from "src/pages/artist/ArtistPage";
import {BookArtistPage} from "src/pages/bookArtist/BookArtistPage";
import {ContactsPage} from "src/pages/contacts/ContactsPage";
import {HomePage} from "src/pages/homepage/Homepage";
import {LegalNoticePage} from "src/pages/legal/LegalNoticePage";
import {NotFoundPage} from "src/pages/notfound/NotFoundPage";
import {PrivacyPolicyPage} from "src/pages/privacy/PrivacyPolicyPage";
/// import {ReviewsPage} from "src/pages/reviews/ReviewsPage";
import {BookingEventsPage} from "src/pages/services/bookingEventsPage/BookingEventsPage";
import {DigitalWebPage} from "src/pages/services/digitalWebPage/DigitalWebPage";
/// import {PromotionPage} from "src/pages/services/promotion/PromotionPage";
import {ReleaseDistributionPage} from "src/pages/services/releaseDistributionPage/ReleaseDistributionPage";
import {ServicesPage} from "src/pages/services/servicesPage/ServicesPage";
import {SongWritingPage} from "src/pages/services/songWritingPage/SongWritingPage";
import {TonStudioPage} from "src/pages/services/tonStudioPage/TonStudioPage";
import {VideoProductionPage} from "src/pages/services/videoProductionPage/VideoProductionPage";
import {ThankYouPage} from "src/pages/thankyou/ThankYouPage";
import {PATHS} from "src/routes/routes";
/// import {ScrollToTop} from "src/utils/ScrollToTop/ScrollToTop";

export function App() {
  const [isAdmin, setIsAdmin] = useState<boolean>(false);

  useEffect(() => {
    const checkAuth = () => {
      const token = sessionStorage.getItem("adminToken");
      setIsAdmin(!!token);
    };
    checkAuth();

    const handleAdminLogin = () => setIsAdmin(true);
    const handleAdminLogout = () => setIsAdmin(false);

    window.addEventListener("admin-login", handleAdminLogin);
    window.addEventListener("admin-logout", handleAdminLogout);

    return () => {
      window.removeEventListener("admin-login", handleAdminLogin);
      window.removeEventListener("admin-logout", handleAdminLogout);
    };
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("adminInfo");
    setIsAdmin(false);
  };

  return (
    <ModalProvider>
      <Router>
        {/* <ScrollToTop /> */}
        <Header />
        {isAdmin && <AdminButton onLogout={handleLogout} />}
        <Suspense fallback={null}>
          <Routes>
            <Route
              path={PATHS.home}
              element={<HomePage />}
            />
            <Route
              path={PATHS.about}
              element={<AboutPage />}
            />
            <Route
              path={PATHS.services}
              element={<ServicesPage />}
            />
            <Route
              path={PATHS.servicesTonStudio}
              element={<TonStudioPage />}
            />
            <Route
              path={PATHS.servicesVideoProduction}
              element={<VideoProductionPage />}
            />
            <Route
              path={PATHS.servicesDigitalWeb}
              element={<DigitalWebPage />}
            />
            <Route
              path={PATHS.servicesSongWriting}
              element={<SongWritingPage />}
            />
            <Route
              path={PATHS.servicesBookingEvents}
              element={<BookingEventsPage />}
            />
            <Route
              path={PATHS.servicesReleaseDistribution}
              element={<ReleaseDistributionPage />}
            />
            {/* <Route
              path={PATHS.servicesPromotion}
              element={<PromotionPage />}
            /> */}
            <Route
              path={PATHS.artists}
              element={<BookArtistPage />}
            />
            <Route
              path={PATHS.artist}
              element={<ArtistPage />}
            />
            <Route
              path={PATHS.contacts}
              element={<ContactsPage />}
            />
            {/* <Route
              path={PATHS.reviews}
              element={<ReviewsPage />}
            /> */}
            <Route
              path={PATHS.legalNotice}
              element={<LegalNoticePage />}
            />
            <Route
              path={PATHS.privacy}
              element={<PrivacyPolicyPage />}
            />
            <Route
              path={PATHS.thankyou}
              element={<ThankYouPage />}
            />
            <Route
              path="*"
              element={<NotFoundPage />}
            />
            {/* Admin routes */}
            <Route
              path="/app-data"
              element={<AppData />}
            />
            <Route
              path="/app-data/forgot-password"
              element={<ForgotPassword />}
            />
            <Route
              path="/app-data/change-password"
              element={<ProtectedRoute>
                <ChangePassword />
              </ProtectedRoute>}
            />
            <Route
              path="/app-data/create-object"
              element={<ProtectedRoute>
                <CreateObject />
              </ProtectedRoute>}
            />
            <Route
              path="/app-data/edit-object/:id"
              element={<ProtectedRoute>
                <CreateObject />
              </ProtectedRoute>}
            />
          </Routes>
        </Suspense>
        <Footer />
      </Router>
    </ModalProvider>
  );
}
