import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
} from "react-router-dom";
import Layout from "../components/layout/Layout";

import Home from "../pages/Home.jsx";
import About from "../pages/About.jsx";
import Contact from "../pages/Contact.jsx";
import Profile from "../pages/Profile.jsx";
import Disclaimer from "../pages/Disclaimer.jsx";
import PrivacyPolicy from "../pages/PrivacyPolicy.jsx";
import Networks from "../pages/Networks.jsx";
import InzaghisBlog from "../pages/inzaghis-group/InzaghisBlog.jsx";
import InzaghisMedia from "../pages/inzaghis-group/InzaghisMedia.jsx";
import InzaghisDev from "../pages/inzaghis-group/InzaghisDev.jsx";
import InzaghisArchives from "../pages/inzaghis-group/InzaghisArchives.jsx";
import InzaghisApp from "../pages/inzaghis-group/InzaghisApp.jsx";
import InzaghisAI from "../pages/inzaghis-group/InzaghisAI.jsx";
import { BookOpen, Laptop, ExternalLink } from "lucide-react";
import AppsData from "../data/AppsData";
import PortalData from "../data/PortalData";

/* ── Placeholder tool components for /apps/:appId ────────── */
function ConverterTool() {
  return (
    <div className="max-w-xl mx-auto space-y-4 bg-slate-50 border border-slate-100 rounded-2xl p-6 text-center">
      <h3 className="text-base font-bold text-slate-800">Converter Tool</h3>
      <p className="text-xs text-slate-500 leading-relaxed">
        Konversi satuan, mata uang, zona waktu, dan format data — segera hadir!
      </p>
      <span className="inline-block text-[10px] bg-amber-100 text-amber-700 px-3 py-1 rounded-full font-bold uppercase">
        Coming Soon
      </span>
    </div>
  );
}

function CalculatorTool() {
  return (
    <div className="max-w-xl mx-auto space-y-4 bg-slate-50 border border-slate-100 rounded-2xl p-6 text-center">
      <h3 className="text-base font-bold text-slate-800">Calculator Tool</h3>
      <p className="text-xs text-slate-500 leading-relaxed">
        Kalkulator serbaguna untuk matematika, keuangan, dan sains — segera
        hadir!
      </p>
      <span className="inline-block text-[10px] bg-amber-100 text-amber-700 px-3 py-1 rounded-full font-bold uppercase">
        Coming Soon
      </span>
    </div>
  );
}

function GeneratorTool() {
  return (
    <div className="max-w-xl mx-auto space-y-4 bg-slate-50 border border-slate-100 rounded-2xl p-6 text-center">
      <h3 className="text-base font-bold text-slate-800">Generator Tool</h3>
      <p className="text-xs text-slate-500 leading-relaxed">
        Generate password, UUID, QR code, dan data acak lainnya — segera hadir!
      </p>
      <span className="inline-block text-[10px] bg-amber-100 text-amber-700 px-3 py-1 rounded-full font-bold uppercase">
        Coming Soon
      </span>
    </div>
  );
}

function FormatterTool() {
  return (
    <div className="max-w-xl mx-auto space-y-4 bg-slate-50 border border-slate-100 rounded-2xl p-6 text-center">
      <h3 className="text-base font-bold text-slate-800">Formatter Tool</h3>
      <p className="text-xs text-slate-500 leading-relaxed">
        Format dan beautify JSON, XML, SQL, serta kode lainnya — segera hadir!
      </p>
      <span className="inline-block text-[10px] bg-amber-100 text-amber-700 px-3 py-1 rounded-full font-bold uppercase">
        Coming Soon
      </span>
    </div>
  );
}

/* ── Placeholder portal components for /portals/:portalId ── */
function WidgetPortal() {
  return (
    <div className="max-w-xl mx-auto space-y-4 bg-slate-50 border border-slate-100 rounded-2xl p-6 text-center">
      <h3 className="text-base font-bold text-slate-800">Widget Portal</h3>
      <p className="text-xs text-slate-500 leading-relaxed">
        Koleksi widget interaktif — jam, cuaca, catatan, dan alat produktivitas
        lainnya.
      </p>
      <span className="inline-block text-[10px] bg-sky-100 text-sky-700 px-3 py-1 rounded-full font-bold uppercase">
        Coming Soon
      </span>
    </div>
  );
}

function TutorialPortal() {
  return (
    <div className="max-w-xl mx-auto space-y-4 bg-slate-50 border border-slate-100 rounded-2xl p-6 text-center">
      <h3 className="text-base font-bold text-slate-800">Tech Tutorials</h3>
      <p className="text-xs text-slate-500 leading-relaxed">
        Tutorial teknologi dari dasar hingga lanjutan — segera hadir!
      </p>
      <span className="inline-block text-[10px] bg-sky-100 text-sky-700 px-3 py-1 rounded-full font-bold uppercase">
        Coming Soon
      </span>
    </div>
  );
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/apps" element={<Apps />} />
          <Route path="/apps/:appId" element={<Apps />} />
          <Route path="/portals" element={<Portals />} />
          <Route path="/portals/:portalId" element={<Portals />} />
          <Route path="/networks" element={<Networks />} />
          <Route
            path="/inzaghis-group/inzaghis-blog"
            element={<InzaghisBlog />}
          />
          <Route
            path="/inzaghis-group/inzaghis-media"
            element={<InzaghisMedia />}
          />
          <Route
            path="/inzaghis-group/inzaghis-dev"
            element={<InzaghisDev />}
          />
          <Route
            path="/inzaghis-group/inzaghis-archives"
            element={<InzaghisArchives />}
          />
          <Route
            path="/inzaghis-group/inzaghis-app"
            element={<InzaghisApp />}
          />
          <Route path="/inzaghis-group/inzaghis-ai" element={<InzaghisAI />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

function Apps() {
  const { appId } = useParams();

  return (
    <div className="sitePage">
      <section key="apps-view" id="apps-view-container" className="space-y-8">
        {/* Header block */}
        <div className="text-left space-y-2">
          <h2 className="text-3xl font-black font-display text-slate-900 tracking-tight flex items-center gap-2">
            Pages Apps{" "}
            <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
              Beta
            </span>
          </h2>
          <p className="text-xs md:text-sm text-slate-500 max-w-3xl leading-relaxed font-normal">
            Pages Apps merupakan Halaman Aplikasi yang tersedia untuk berbagai
            kebutuhan. Pages Apps menyediakan berbagai Portal seperti
            Kalkulator, Generator, Formatter, dan lainnya.
          </p>
        </div>

        {/* Focused Active Tool Area */}
        {appId ? (
          <div className="bg-white border border-slate-200/60 rounded-3xl p-6 md:p-8 shadow-sm">
            <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
              <Link
                to="/apps"
                className="app-navigation-link px-4 py-1.5 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-all uppercase"
              >
                ← Kembali ke Semua Apps
              </Link>
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wide">
                Aplikasi Terpilih: {appId.toUpperCase()}
              </span>
            </div>

            {appId === "converters" && <ConverterTool />}
            {appId === "calculators" && <CalculatorTool />}
            {appId === "generators" && <GeneratorTool />}
            {appId === "formatters" && <FormatterTool />}
          </div>
        ) : (
          /* Grid of all Apps */
          <div
            id="apps-grid"
            className="data-card-grid apps-card-grid grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 pt-2"
          >
            {AppsData.map((app) => (
              <div key={app.id} className="app-card-shell">
                <div
                  className="data-card app-card bg-white border border-slate-200/60 rounded-xl overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow"
                >
                  <div
                    className={`data-card-visual app-card-visual app-theme-${app.id}`}
                  >
                    {app.image ? (
                      <img
                        className="data-card-image app-card-image"
                        src={app.image}
                        alt={app.title}
                      />
                    ) : (
                      <div className="data-card-placeholder">
                        Coming Soon
                      </div>
                    )}
                  </div>
                  <div className="data-card-content app-card-content flex flex-col justify-between text-left">
                    <div className="space-y-2">
                      <h3 className="data-card-title text-xl font-bold text-slate-800 tracking-tight">
                        {app.title}
                      </h3>
                      <p className="data-card-description text-xs text-slate-500 leading-relaxed font-normal">
                        {app.description}
                      </p>
                    </div>
                    <div className="pt-6">
                      {app.link && app.link !== "#" ? (
                        <Link
                          to={app.link}
                          className="data-card-button"
                        >
                          Click here
                        </Link>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="data-card-button px-5 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-lg opacity-50 cursor-not-allowed shadow-sm"
                        >
                          Click here
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function showToast(message) {
  if (typeof window !== "undefined" && typeof window.alert === "function") {
    window.alert(message);
  } else {
    // fallback for non-browser environments
    console.log(message);
  }
}

function Portals() {
  const { portalId } = useParams();

  return (
    <div className="sitePage">
      <section
        key="portals-view"
        id="portals-view-container"
        className="space-y-8"
      >
        {/* Header block */}
        <div className="text-left space-y-2">
          <h2 className="text-3xl font-black font-display text-slate-900 tracking-tight flex items-center gap-2">
            Portals{" "}
            <span className="text-[10px] bg-sky-100 text-sky-700 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
              Beta
            </span>
          </h2>
          <p className="text-xs md:text-sm text-slate-500 max-w-3xl leading-relaxed font-normal">
            Portals merupakan Halaman Portal yang tersedia untuk berbagai
            kebutuhan apapun seperti Widgets, Tutorial Teknologi, Materi
            Pembelajaran, dan lainnya.
          </p>
        </div>

        {/* If a sub portal is selected, show it focused */}
        {portalId ? (
          <div className="bg-white border border-slate-200/60 rounded-3xl p-6 md:p-8 shadow-sm">
            <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
              <Link
                to="/portals"
                className="app-navigation-link px-4 py-1.5 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-all uppercase"
              >
                ← Kembali ke Semua Portal
              </Link>
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wide">
                Portal Terpilih
              </span>
            </div>

            {portalId === "widgets" && <WidgetPortal />}
            {(portalId === "tutorials" || portalId === "tech-tutorials") && (
              <TutorialPortal />
            )}
            {(portalId === "materials" ||
              portalId === "learning-materials") && (
              <div className="max-w-xl mx-auto space-y-4 bg-slate-50 border border-slate-100 rounded-2xl p-6 text-center">
                <BookOpen className="w-10 h-10 text-blue-500 mx-auto" />
                <h3 className="text-base font-bold text-slate-800">
                  Learning Materials & Thesis Repo
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto">
                  Akses modul kuliah TI, draf tugas akhir, panduan instalasi
                  Linux server, serta hasil wawancara riset AI secara gratis.
                </p>
                <button
                  onClick={() =>
                    showToast("Mengunduh katalog modul pembelajaran terbaru...")
                  }
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition-all uppercase"
                >
                  Unduh Katalog (PDF)
                </button>
              </div>
            )}
            {portalId === "projects" && (
              <div className="max-w-xl mx-auto space-y-4 bg-slate-50 border border-slate-100 rounded-2xl p-6 text-center">
                <Laptop className="w-10 h-10 text-emerald-500 mx-auto" />
                <h3 className="text-base font-bold text-slate-800">
                  Inzaghi's Projects Showcase
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto">
                  Lihat daftar lengkap repositori GitHub yang diproduksi oleh
                  tim InzaTech, dari microservices hingga sensor IoT cerdas.
                </p>
                <a
                  href="https://github.com/inzaghidev"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-all uppercase"
                >
                  Buka GitHub Inzaghi <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        ) : (
          /* Grid of all Portals */
          <div
            id="portals-grid"
            className="data-card-grid portals-card-grid grid grid-cols-1 gap-5 pt-2"
          >
            {PortalData.map((portal) => (
              <div
                key={portal.id}
                className="app-card-shell"
              >
                <div className="data-card portal-card bg-white border border-slate-200/70 rounded-xl overflow-hidden flex flex-col md:flex-row shadow-sm hover:shadow-md transition-shadow">
                  <div
                    className={`data-card-visual portal-card-visual portal-theme-${portal.id}`}
                  >
                    {portal.image ? (
                      <img
                        className="data-card-image portal-card-image"
                        src={portal.image}
                        alt={portal.title}
                      />
                    ) : (
                      <BookOpen className="w-12 h-12 text-rose-500" />
                    )}
                  </div>
                  <div className="data-card-content portal-card-content flex flex-col justify-between text-left">
                    <div className="space-y-2">
                      <h3 className="data-card-title text-xl font-bold text-slate-800 tracking-tight">
                        {portal.title}
                      </h3>
                      <p className="data-card-description text-xs text-slate-500 leading-relaxed font-normal">
                        {portal.description}
                      </p>
                    </div>
                    <div className="pt-6">
                      <Link
                        to={portal.link}
                        className="data-card-button"
                      >
                        Click here
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function NotFound() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-16 text-center">
      <h1 className="text-5xl font-bold text-gray-800 mb-4">404</h1>
      <p className="text-xl text-gray-600 mb-6">Page not found</p>
      <a
        href="/"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition inline-block"
      >
        Go back home
      </a>
    </section>
  );
}
