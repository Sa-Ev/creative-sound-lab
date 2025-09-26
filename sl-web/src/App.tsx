import React from "react";
import {BrowserRouter as Router, Route, Routes} from "react-router-dom";
import {Footer} from "src/components/footer/Footer";
import {Header} from "src/components/header/Header";
import {AdminPage} from "src/pages/admin/AdminPage";
import {ArtistPage} from "src/pages/artist/ArtistPage";
import {BookingPage} from "src/pages/booking/BookingPage";
import {ContactsPage} from "src/pages/contacts/ContactsPage";
import {DatenschutzPage} from "src/pages/datenschutz/DatenschutzPage";
// 👇 добавленные импорты для подстраниц Dienstleistungen
import {BookingEventsPage} from "src/pages/dienstleistungen/bookingEvents/BookingEventsPage";
import {DienstleistungenPage} from "src/pages/dienstleistungen/DienstleistungenPage";
import {DigitalWebPage} from "src/pages/dienstleistungen/digitalWeb/DigitalWebPage";
import {ReleaseDistributionPage} from "src/pages/dienstleistungen/releaseDistribution/ReleaseDistributionPage";
import {SocialMediaPage} from "src/pages/dienstleistungen/socialMedia/SocialMediaPage";
import {SongWritingPage} from "src/pages/dienstleistungen/songWriting/SongWritingPage";
import {TonStudioPage} from "src/pages/dienstleistungen/tonStudio/TonStudioPage";
import {VideoProduktionPage} from "src/pages/dienstleistungen/videoProduktion/VideoProduktionPage";
import {HomePage} from "src/pages/homepage/HomePage";
import {ImpressumPage} from "src/pages/impressum/ImpressumPage";
import {MusicPage} from "src/pages/music/MusicPage";
import {NotFoundPage} from "src/pages/notfound/NotFoundPage";
import {ReviewsPage} from "src/pages/reviews/ReviewsPage";
import {StudioPage} from "src/pages/studio/StudioPage";
import {ThankYouPage} from "src/pages/thankyou/ThankYouPage";
import {WorksPage} from "src/pages/works/WorksPage";

export function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route
          path="/"
          element={<HomePage />}
        />
        <Route
          path="/music"
          element={<MusicPage />}
        />

        <Route
          path="/admin"
          element={<AdminPage />}
        />
        <Route
          path="/artist"
          element={<ArtistPage />}
        />

        <Route
          path="/reviews"
          element={<ReviewsPage />}
        />
        <Route
          path="/contacts"
          element={<ContactsPage />}
        />
        <Route
          path="/works"
          element={<WorksPage />}
        />
        <Route
          path="/booking"
          element={<BookingPage />}
        />
        <Route
          path="/dienstleistungen"
          element={<DienstleistungenPage />}
        />
        {/* 👇 добавленные маршруты */}
        <Route
          path="/dienstleistungen/bookingEvents"
          element={<BookingEventsPage />}
        />
        <Route
          path="/dienstleistungen/digitalWeb"
          element={<DigitalWebPage />}
        />
        <Route
          path="/dienstleistungen/releaseDistribution"
          element={<ReleaseDistributionPage />}
        />
        <Route
          path="/dienstleistungen/socialMedia"
          element={<SocialMediaPage />}
        />
        <Route
          path="/dienstleistungen/songWriting"
          element={<SongWritingPage />}
        />
        <Route
          path="/dienstleistungen/tonStudio"
          element={<TonStudioPage />}
        />
        <Route
          path="/dienstleistungen/videoProduktion"
          element={<VideoProduktionPage />}
        />
        {/* 👆 конец добавленных маршрутов */}
        <Route
          path="/impressum"
          element={<ImpressumPage />}
        />
        <Route
          path="/datenschutz"
          element={<DatenschutzPage />}
        />
        <Route
          path="/studio"
          element={<StudioPage />}
        />
        <Route
          path="/thankyou"
          element={<ThankYouPage />}
        />
        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Routes>
      <Footer />
    </Router>
  );
}
