import {BrowserRouter as Router, Route, Routes} from "react-router-dom";
import {Footer} from "src/components/footer/Footer";
import {Header} from "src/components/header/Header";
import {AboutPage} from "src/pages/about/AboutPage";
import {AdminPage} from "src/pages/admin/AdminPage";
import {ArtistPage} from "src/pages/artist/ArtistPage";
import {BookArtistPage} from "src/pages/bookArtist/BookArtistPage";
import {ContactsPage} from "src/pages/contacts/ContactsPage";
import {HomePage} from "src/pages/homepage/Homepage";
import {LegalNoticePage} from "src/pages/legal/LegalNoticePage";
import {NotFoundPage} from "src/pages/notfound/NotFoundPage";
import {PrivacyPolicyPage} from "src/pages/privacy/PrivacyPolicyPage";
import {ProjectsPage} from "src/pages/projects/ProjectsPage";
import {ReviewsPage} from "src/pages/reviews/ReviewsPage";
import {BookingEventsPage} from "src/pages/services/bookingEvents/BookingEventsPage";
import {DigitalWebPage} from "src/pages/services/digitalWeb/DigitalWebPage";
import {PromotionPage} from "src/pages/services/promotion/PromotionPage";
import {ReleaseDistributionPage} from "src/pages/services/releaseDistribution/ReleaseDistributionPage";
import {ServicesPage} from "src/pages/services/ServicesPage";
import {SongWritingPage} from "src/pages/services/songWriting/SongWritingPage";
import {TonStudioPage} from "src/pages/services/tonStudio/TonStudioPage";
import {VideoProductionPage} from "src/pages/services/videoProduсtion/VideoProduсtionPage";
import {ThankYouPage} from "src/pages/thankyou/ThankYouPage";
import {PATHS} from "src/routes/routes";

export function App() {
  return (
    <Router>
      <div className="app-shell">
        <Header />
        <main className="app-main">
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
            <Route
              path={PATHS.servicesPromotion}
              element={<PromotionPage />}
            />

            <Route
              path={PATHS.bookArtist}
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
            <Route
              path={PATHS.projects}
              element={<ProjectsPage />}
            />
            <Route
              path={PATHS.reviews}
              element={<ReviewsPage />}
            />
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
              path={PATHS.admin}
              element={<AdminPage />}
            />

            <Route
              path={PATHS.notFound}
              element={<NotFoundPage />}
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

