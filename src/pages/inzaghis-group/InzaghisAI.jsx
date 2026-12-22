import { useEffect } from "react";
import { Helmet } from "react-helmet-async";

export default function InzagisAI() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Helmet>
        <title>Inzaghi's AI</title>
      </Helmet>
      <section className="inzaghis-group-pages inzaghisai-slider">
        <div className="slider-container page-wrapper inzagroup-pages">
          <h1 className="my-4 page-title">✨ Inzaghi's AI</h1>
          <p className="centered-subheading mb-8">
            Inzaghi's AI merupakan Platform berbasis Kecerdasan Buatan (AI) yang
            akan tersedia di Inzaghi's Sites (Web) dan Inzaghi's App (Mobile).
            Inzaghi's AI juga menyediakan Chatbot Artificial Intelligence (AI)
            seperti ChatGPT/Gemini, Image Generator berbasis AI, hingga
            Tools/Aplikasi lainnya yang berbasis AI dan menggunakan AI-API Key
            apapun.
          </p>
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
                  This Project has been Discontinued!
                </h3>
                <div className="mt-1 text-sm text-green-600 dark:text-green-700 font-[Inter]">
                  Proyek Inzaghi's AI telah ditutup dan tidak dikembangkan lagi,
                  namun akan digabung ke Platform InzaTech (Web dan Mobile)
                  sebagai Tools dan Platform berbasis AI. Klik di sini untuk
                  beralih ke Platform InzaTech :
                </div>
                <br className="my-2" />
                <section className="group-button m-0">
                  <a
                    href="https://inzatech.poshaf.workers.dev"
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
              <div className="hcg-slide-container content-description shadow-xl rounded-lg ring-1 ring-yellow-700 m-0">
                <div className="hcg-slider-body">
                  <a
                    className="hcg-slides animated"
                    style={{ display: "flex" }}
                  >
                    <img
                      src="/images/inzaghis-ai-by-inzaghis-group-corp.png"
                      alt="Inzaghi's AI"
                    />
                  </a>
                </div>
              </div>
            </div>
          </section>
          <div className="bg-white shadow-xl rounded-lg p-6 ring-1 ring-yellow-700"></div>
        </div>
      </section>
    </>
  );
}
