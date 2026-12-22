import { useEffect } from "react";
import { Helmet } from "react-helmet-async";

export default function InzagisArchives() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Helmet>
        <title>Inzaghi's Archives</title>
      </Helmet>
      <section className="inzaghis-group-pages inzaghisarchives-slider">
        <div className="page-wrapper inzagroup-pages">
          <h1 className="my-4 page-title">🗃️ Inzaghi's Archives</h1>
          <div className="bg-white shadow-xl rounded-lg p-6 ring-1 ring-blue-600">
            <div className="card-apps">
              <h2 className="text-4xl font-bold mb-4 font-[Inter]">
                Description
              </h2>
              <p className="text-black text-sm font-[Inter]">
                Inzaghi's Archives merupakan Pengarsipan File-file dalam bentuk
                Dokumen seperti Dokumen/Word (.doc), Excel (.xls),
                PowerPoint/Slide/Presentasi/PPT (.ppt), PDF (.pdf), dan File
                berbentuk Zip (.zip dan .rar). File-file Dokumen yang disimpan
                di Inzaghi's Archives untuk ditampilkan beberapa Layanan seperti
                Inzaghi's Blog dan Inzaghi's Sites.
              </p>
              <br />
              <section className="group-button">
                <a
                  href="https://drive.google.com/drive/folders/1gAMLO2AdXqsp75ymexKwXllKbLMTfhxa"
                  target="_blank"
                  className="btn btn-outline-light description-button"
                >
                  Click here
                </a>
              </section>
              <hr className="my-6 border-t border-gray-500" />
            </div>
            <br />
            <iframe
              src="https://drive.google.com/embeddedfolderview?id=1gAMLO2AdXqsp75ymexKwXllKbLMTfhxa#grid"
              style={{ width: "100%", height: "600px", border: 0 }}
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
}
