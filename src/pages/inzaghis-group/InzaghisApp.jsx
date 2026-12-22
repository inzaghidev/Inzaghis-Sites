import { useEffect } from "react";
import { Helmet } from "react-helmet-async";

export default function InzagisApp() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Helmet>
        <title>Inzaghi's App</title>
      </Helmet>
      <section className="inzaghis-group-pages inzaghisapp-slider">
        <div className="slider-container page-wrapper inzagroup-pages">
          <h1 className="my-4 page-title">📱 Inzaghi's App</h1>
          <div className="text-container mb-8">
            <p className="text-description mb-4">
              Inzaghi's App merupakan Aplikasi Konten-konten yang menyajikan
              apapun dengan Tampilan Versi Mobile dari Inzaghi's Sites, seperti
              Inzaghi's Blog, Inzaghi's Media, dan Inzaghi's Group. Nantinya,
              Inzaghi's App akan tersedia dalam Versi Android dan iOS.
            </p>
            <section className="group-button">
              <a
                href="https://github.com/inzaghidev/Inzaghis-App"
                target="_blank"
                className="main-button"
              >
                Click here
              </a>
            </section>
          </div>
          <div
            className="bg-pink-600/20 border border-pink-100 mb-8 text-sm text-pink-800 rounded-lg p-4 dark:bg-pink-500/20 dark:border-pink-900 dark:text-pink-500"
            role="alert"
            tabindex="-1"
            aria-labelledby="hs-with-description-label"
          >
            <div className="flex">
              <div className="shrink-0">
                <svg
                  className="shrink-0 size-4 mt-1"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M12 16v-4"></path>
                  <path d="M12 8h.01"></path>
                </svg>
              </div>
              <div className="ms-4">
                <h3
                  id="hs-with-description-label"
                  className="text-lg font-semibold font-[Inter]"
                >
                  This Project will be Merged into the InzaTech Mobile Apps!
                </h3>
                <div className="mt-1 text-sm text-green-600 dark:text-green-700 font-[Inter]">
                  Proyek Inzaghi's App tetap akan diteruskan hingga 2027 sebagai
                  Developer Testing, namun Inzaghi's App akan beralih ke
                  Platform InzaTech Mobile. InzaTech merupakan Platform Lanjutan
                  dari Inzaghi's Sites dan Inzaghi's App yang akan menyediakan
                  berbagai macam Layanan dan Fitur yang lebih lengkap, canggih,
                  dan modern untuk memenuhi kebutuhan Anda di bidang Teknologi
                  Informasi hingga Kebutuhan Sehari-hari. Klik di sini untuk
                  beralih ke Platform InzaTech Mobile :
                </div>
                <br className="my-2" />
                <section className="group-button m-0">
                  <a
                    href="https://github.com/inzaghidev/InzaTech-Mobile"
                    target="_blank"
                    className="btn btn-outline-light description-button"
                  >
                    Click here
                  </a>
                </section>
              </div>
            </div>
          </div>
          <section className="group-content">
            <div id="hcg-slider-1" className="hcg-slider">
              <div className="hcg-slide-container content-description shadow-xl rounded-lg ring-1 ring-blue-400 m-0">
                <div className="hcg-slider-body">
                  <a
                    className="hcg-slides animated"
                    style={{ display: "flex" }}
                  >
                    <img
                      src="/images/inzaghis-app-by-inzaghis-group-corp.png"
                      alt="Inzaghi's App"
                    />
                  </a>
                </div>
              </div>
            </div>
          </section>
          <div className="bg-white shadow-xl rounded-lg p-6 ring-1 ring-blue-400"></div>
        </div>
      </section>
    </>
  );
}
