import React from "react";
import {BrowserRouter as Router, Route, Routes} from "react-router-dom";
import {Footer} from "src/components/footer/Footer";
import {Header} from "src/components/header/Header";
import {ArtistPage} from "src/pages/artist/ArtistPage";
import {ArtistsPage} from "src/pages/artists/ArtistsPage";
import {BookingPage} from "src/pages/booking/BookingPage";
import {ContactsPage} from "src/pages/contacts/ContactsPage";
import {DatenschutzPage} from "src/pages/datenschutz/DatenschutzPage";
import {DienstleistungenPage} from "src/pages/dienstleistungen/DienstleistungenPage";
import {HomePage} from "src/pages/homepage/Home/HomePage";
import {ImpressumPage} from "src/pages/impressum/ImpressumPage";
import {MusicPage} from "src/pages/music/MusicPage";
import {NotFoundPage} from "src/pages/notfound/NotFoundPage";
import {PromotionPage} from "src/pages/promotion/PromotionPage";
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
          path="/promotion"
          element={<PromotionPage />}
        />
        <Route
          path="/artist"
          element={<ArtistPage />}
        />
        <Route
          path="/artists"
          element={<ArtistsPage />}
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
