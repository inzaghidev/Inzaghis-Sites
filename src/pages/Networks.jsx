import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function Networks() {
  return (
    <>
      <Helmet>
        <title>Inzaghi's Group Network - Inzaghi's Sites</title>
      </Helmet>
      {/* <div className="container-top"></div> */}
      <section className="about-us">
        <section className="about-us-container">
          <div className="about-us-title">
            <h1 className="about-us-title">OUR NETWORKS</h1>
          </div>
          <div className="about-us-wrapper">
            <div className="about-us-to-inzaghis-group">
              <div className="about-us-description">
                <p className="inzaghis-group-description">
                  Inzaghi's Group merupakan Layanan Konten Multifungsi seperti
                  Inzaghi's Blog, Inzaghi's Sites, Inzaghi's Media, Inzaghi's
                  Dev, Inzaghi's App, Inzaghi's Archives, Inzaghi's AI, dan
                  Inzaghi's Shop.
                </p>
              </div>
            </div>
            <div className="about-us-image-to-inzaghis-group">
              <img
                src="/images/inzaghis-group-partners.png"
                alt="Inzaghi's Sites"
                style={{ width: "600px" }}
              />
            </div>
          </div>
        </section>
      </section>

      <section className="inzaghis-blog">
        <div className="inzaghisblog-container">
          <section className="group-wrapper">
            <section className="group-content">
              <section className="group-image">
                <img
                  src="/images/inzaghis-blog-by-inzaghis-group-corp.png"
                  alt="Inzaghi's Blog"
                  style={{ width: "600px" }}
                />
              </section>
              <section className="inzaghisblog-description">
                <h2 className="group-title">Inzaghi's Blog</h2>
                <p className="left-subheading mt-3">
                  Inzaghi's Blog merupakan Platform Blogging sebagai tempat
                  untuk berbagi Ilmu Pengetahuan, terutama seputar IT. Inzaghi's
                  Blog lebih menggunakan Platform Blogger, agar lebih mudah dan
                  praktis.
                </p>
                <section className="group-button mt-4">
                  <a
                    href="/inzaghis-group/inzaghis-blog"
                    className="main-button"
                  >
                    Click here
                  </a>
                </section>
              </section>
            </section>
          </section>
          <div className="container inzaghisblog mx-auto">
            <div className="flex flex-wrap mx-0 md:-mx-4 xl:-mx-2">
              <div className="w-full sm:w-1/2 lg:w-1/3 px-4 mb-4">
                <div className="relative flex flex-col text-gray-700 bg-[#fff6f0] hover:bg-gray-100 shadow-xl bg-clip-border rounded-xl h-full bg-opacity-80 backdrop-filter backdrop-blur-xl ring-1 ring-gray-300">
                  <div className="relative mx-4 mt-4 overflow-hidden text-white shadow-md bg-clip-border rounded-xl bg-blue-gray-500 shadow-blue-gray-500/40">
                    <img
                      src="/images/inzaghis-blog-legacy.png"
                      alt="Inzaghi's Blog Legacy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 text-center flex flex-col flex-grow justify-between">
                    <h5 className="blog-name block mb-2 text-3xl sm:text-2xl md:text-3xl antialiased font-semibold leading-snug tracking-normal text-blue-gray-900">
                      Inzaghi's Blog Legacy
                    </h5>
                    <p className="blog-description mb-auto block text-base antialiased font-light leading-relaxed text-inherit">
                      Merupakan Blog Lama yang sudah tersedia sejak Tahun 2018,
                      tempat untuk memposting apapun itu.
                    </p>
                    <div className="mt-4">
                      <button className="align-middle select-none font-bold text-center uppercase transition-all text-xs py-3 px-6 rounded-lg bg-gray-900 text-white shadow-md shadow-gray-900/10 hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none focus:ring-4 focus:outline-none focus:ring-yellow-500">
                        <a
                          href="https://inzaghiposuma.blogspot.com"
                          target="_blank"
                          rel="noreferrer"
                          className="button-link"
                        >
                          Klik di sini
                        </a>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full sm:w-1/2 lg:w-1/3 px-4 mb-4">
                <div className="relative flex flex-col text-gray-700 bg-[#fff6f0] hover:bg-gray-100 shadow-xl bg-clip-border rounded-xl h-full bg-opacity-80 backdrop-filter backdrop-blur-xl ring-1 ring-gray-300">
                  <div className="relative mx-4 mt-4 overflow-hidden text-white shadow-md bg-clip-border rounded-xl bg-blue-gray-500 shadow-blue-gray-500/40">
                    <img
                      src="/images/teknoblog-by-inzaghis-blog.png"
                      alt="Teknoblog - Inzaghi's Blog"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 text-center flex flex-col flex-grow justify-between">
                    <h5 className="blog-name block mb-2 text-3xl sm:text-2xl md:text-3xl antialiased font-semibold leading-snug tracking-normal text-blue-gray-900">
                      Teknoblog
                    </h5>
                    <p className="blog-description mb-auto block text-base antialiased font-light leading-relaxed text-inherit">
                      Merupakan Pindahan dari Blog Lama yang bernama Inzaghi's
                      Blog (Legacy), dan Artikel yang dikhususkan tentang
                      Teknologi.
                    </p>
                    <div className="mt-4">
                      <button className="align-middle select-none font-bold text-center uppercase transition-all text-xs py-3 px-6 rounded-lg bg-gray-900 text-white shadow-md shadow-gray-900/10 hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none focus:ring-4 focus:outline-none focus:ring-yellow-500">
                        <a
                          href="https://enzatech.blogspot.com"
                          target="_blank"
                          rel="noreferrer"
                          className="button-link"
                        >
                          Klik di sini
                        </a>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full sm:w-1/2 lg:w-1/3 px-4 mb-4">
                <div className="relative flex flex-col text-gray-700 bg-[#fff6f0] hover:bg-gray-100 shadow-xl bg-clip-border rounded-xl h-full bg-opacity-80 backdrop-filter backdrop-blur-xl ring-1 ring-gray-300">
                  <div className="relative mx-4 mt-4 overflow-hidden text-white shadow-md bg-clip-border rounded-xl bg-blue-gray-500 shadow-blue-gray-500/40">
                    <img
                      src="/images/miniblog-by-inzaghis-blog.png"
                      alt="Miniblog - Inzaghi's Blog"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 text-center flex flex-col flex-grow justify-between">
                    <h5 className="blog-name block mb-2 text-3xl sm:text-2xl md:text-3xl antialiased font-semibold leading-snug tracking-normal text-blue-gray-900">
                      Miniblog
                    </h5>
                    <p className="blog-description mb-auto block text-base antialiased font-light leading-relaxed text-inherit">
                      Merupakan Blog khusus Microblogging, terutama untuk
                      menyimpan Postingan Sederhana seperti Kode Program
                      Sederhana, hingga Teks dan Tutorial Singkat.
                    </p>
                    <div className="mt-4">
                      <button className="align-middle select-none font-bold text-center uppercase transition-all text-xs py-3 px-6 rounded-lg bg-gray-900 text-white shadow-md shadow-gray-900/10 hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none focus:ring-4 focus:outline-none focus:ring-yellow-500">
                        <a
                          href="https://enzashorts.blogspot.com"
                          target="_blank"
                          rel="noreferrer"
                          className="button-link"
                        >
                          Klik di sini
                        </a>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="inzaghis-media">
        <div className="inzaghis-media-container">
          <section className="group-wrapper">
            <section className="group-content reverse-content">
              <section className="group-image">
                <img
                  src="/images/inzaghis-media-by-inzaghis-group-corp.png"
                  alt="Inzaghi's Media"
                  style={{ width: "600px" }}
                />
              </section>
              <section className="inzaghismedia-description">
                <h2 className="group-title">Inzaghi's Media</h2>
                <p className="left-subheading mt-3">
                  Inzaghi's Media merupakan Platform Layanan untuk Sharing Ilmu,
                  terutama seputar IT.
                </p>
                <section className="group-button mt-4">
                  <a
                    href="/inzaghis-group/inzaghis-media"
                    className="main-button"
                  >
                    Click here
                  </a>
                </section>
              </section>
            </section>
          </section>
          <div className="container inzaghismedia mx-auto">
            <div class="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div class="relative flex flex-col mt-6 text-gray-700 bg-red-200 shadow-lg bg-clip-border bg-opacity-40 backdrop-filter backdrop-blur-xl rounded-xl ring-2 ring-red-200 hover:ring-3 hover:ring-red-300 hover:bg-red-200 w-full transition-all duration-400">
                <div class="p-6 mb-auto">
                  <img
                    src="../icons/instagram-logo-withcolor.svg"
                    alt="Instagram Logo"
                    width="44"
                    height="44"
                  />
                  <h5 class="socmed-name block mb-2 antialiased font-semibold leading-snug tracking-normal text-blue-gray-900 text-3xl">
                    Instagram
                  </h5>
                  <p class="socmed-description block antialiased leading-relaxed text-inherit">
                    Sebagai Postingan berbentuk Gambar Persegi dan sebagai
                    Asisten dari Inzaghi's Blog.
                  </p>
                </div>
                <div class="p-6 pt-0">
                  <div class="btn flex justify-center mt-4">
                    <button class="text-white hover:text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-2.5 py-1 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">
                      <a
                        href="https://www.instagram.com/enzapost"
                        target="_blank"
                        class="button-link px-3.5 py-1.5"
                      >
                        @enzapost
                      </a>
                    </button>
                  </div>
                </div>
              </div>
              <div class="relative flex flex-col mt-6 text-gray-700 bg-red-200 shadow-lg bg-clip-border bg-opacity-40 backdrop-filter backdrop-blur-xl rounded-xl ring-2 ring-red-200 hover:ring-3 hover:ring-red-300 hover:bg-red-200 w-full transition-all duration-400">
                <div class="p-6 mb-auto">
                  <img
                    src="../icons/tiktok-logo-withcolor.svg"
                    alt="TikTok Logo"
                    width="44"
                    height="44"
                  />
                  <h5 class="socmed-name block mb-2 antialiased font-semibold leading-snug tracking-normal text-blue-gray-900 text-3xl">
                    TikTok
                  </h5>
                  <p class="socmed-description block antialiased leading-relaxed text-inherit">
                    Sebagai Postingan berbentuk Video Vertikal (Portrait) yang
                    dapat di-Scrolling seperti Video Tutorial/Tips dan Informasi
                    Singkat.
                  </p>
                </div>
                <div class="p-6 pt-0">
                  <div class="btn flex justify-center mt-4">
                    <button class="text-white hover:text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-2.5 py-1 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">
                      <a
                        href="https://www.tiktok.com/@enzapostmedia"
                        target="_blank"
                        class="button-link px-3.5 py-1.5"
                      >
                        @enzapostmedia
                      </a>
                    </button>
                  </div>
                </div>
              </div>
              <div class="relative flex flex-col mt-6 text-gray-700 bg-red-200 shadow-lg bg-clip-border bg-opacity-40 backdrop-filter backdrop-blur-xl rounded-xl ring-2 ring-red-200 hover:ring-3 hover:ring-red-300 hover:bg-red-200 w-full transition-all duration-400">
                <div class="p-6 mb-auto">
                  <img
                    src="../icons/youtube-logo-withcolor.svg"
                    alt="YouTube Logo"
                    width="44"
                    height="44"
                  />
                  <h5 class="socmed-name block mb-2 antialiased font-semibold leading-snug tracking-normal text-blue-gray-900 text-3xl">
                    YouTube
                  </h5>
                  <p class="socmed-description block antialiased leading-relaxed text-inherit">
                    Sebagai sebuah Channel yang berbentuk Video seperti
                    Tutorial, Video Shorts, hingga Demo Aplikasi/Project.
                  </p>
                </div>
                <div class="p-6 pt-0">
                  <div class="btn flex justify-center mt-4">
                    <button class="text-white hover:text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-2.5 py-1 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">
                      <a
                        href="https://www.youtube.com/@enzavlogpost"
                        target="_blank"
                        class="button-link px-3.5 py-1.5"
                      >
                        Inzaghi's Media
                      </a>
                    </button>
                  </div>
                </div>
              </div>
              <div class="relative flex flex-col mt-6 text-gray-700 bg-red-200 shadow-lg bg-clip-border bg-opacity-40 backdrop-filter backdrop-blur-xl rounded-xl ring-2 ring-red-200 hover:ring-3 hover:ring-red-300 hover:bg-red-200 w-full transition-all duration-400">
                <div class="p-6 mb-auto">
                  <img
                    src="../icons/x-twitter-logo.svg"
                    alt="X Logo"
                    width="44"
                    height="44"
                  />
                  <h5 class="socmed-name block mb-2 antialiased font-semibold leading-snug tracking-normal text-blue-gray-900 text-3xl">
                    X (Twitter)
                  </h5>
                  <p class="socmed-description block antialiased leading-relaxed text-inherit">
                    Sebagai Postingan berbentuk Repost/Retweet, Utasan/Tulisan,
                    hingga Postingan-postingan dari Inzaghi's Blog.
                  </p>
                </div>
                <div class="p-6 pt-0">
                  <div class="btn flex justify-center mt-4">
                    <button class="text-white hover:text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-2.5 py-1 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">
                      <a
                        href="https://x.com/InzaTechMedia"
                        target="_blank"
                        class="button-link px-3.5 py-1.5"
                      >
                        @InzaTechMedia
                      </a>
                    </button>
                  </div>
                </div>
              </div>
              <div class="relative flex flex-col mt-6 text-gray-700 bg-red-200 shadow-lg bg-clip-border bg-opacity-40 backdrop-filter backdrop-blur-xl rounded-xl ring-2 ring-red-200 hover:ring-3 hover:ring-red-300 hover:bg-red-200 w-full transition-all duration-400">
                <div class="p-6 mb-auto">
                  <img
                    src="../icons/threads-logo.svg"
                    alt="Threads Logo"
                    width="44"
                    height="44"
                  />
                  <h5 class="socmed-name block mb-2 antialiased font-semibold leading-snug tracking-normal text-blue-gray-900 text-3xl">
                    Threads
                  </h5>
                  <p class="socmed-description block antialiased leading-relaxed text-inherit">
                    Sama seperti di X, Sebagai Postingan berbentuk Repost,
                    Utasan/Tulisan, hingga Postingan-postingan dari Instagram
                    dan Inzaghi's Blog.
                  </p>
                </div>
                <div class="p-6 pt-0">
                  <div class="btn flex justify-center mt-4">
                    <button class="text-white hover:text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-2.5 py-1 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">
                      <a
                        href="https://www.threads.net/@enzapost"
                        target="_blank"
                        class="button-link px-3.5 py-1.5"
                      >
                        @enzapost
                      </a>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="inzaghis-dev">
        <section className="group-wrapper">
          <section className="group-content">
            <section className="group-image">
              <img
                src="/images/inzaghis-dev-by-inzaghis-group-corp.png"
                alt="Inzaghi's Dev"
                style={{ width: "600px" }}
              />
            </section>
            <section className="content-description">
              <h2 className="group-title">Inzaghi's Dev</h2>
              <p className="left-subheading mt-3">
                Inzaghi's Dev merupakan kumpulan Proyek TI untuk menyimpan Kode
                Program seperti Website, Aplikasi Sederhana, Program-program
                Dasar, hingga API.
                <a
                  href="https://github.com/inzaghidev"
                  target="_blank"
                  class="text-decoration-none text-blue-500 hover:text-blue-800 mt-2"
                >
                  🔗 Link GitHub
                </a>
              </p>
              <section className="group-button mt-4">
                <a
                  href="/inzaghis-group/inzaghis-dev"
                  className="main-button"
                  rel="noreferrer"
                >
                  Click here
                </a>
              </section>
            </section>
          </section>
        </section>
      </section>

      <section className="inzaghis-app">
        <section className="group-wrapper">
          <section className="group-content reverse-content">
            <section className="group-image">
              <img
                src="/images/inzaghis-app-by-inzaghis-group-corp.png"
                alt="Inzaghi's App"
                style={{ width: "600px" }}
              />
            </section>
            <section className="content-description">
              <h2 className="group-title">Inzaghi's App</h2>
              <p className="left-subheading mt-3">
                Inzaghi's App merupakan Aplikasi Konten-konten yang menyajikan
                apapun dengan Tampilan Versi Mobile dari Inzaghi's Sites,
                seperti Inzaghi's Blog, Inzaghi's Media, dan Inzaghi's Group.
                Nantinya, Inzaghi's App akan tersedia dalam Versi Android dan
                iOS.
              </p>
              <section className="group-button mt-4">
                <a href="/inzaghis-group/inzaghis-app" className="main-button">
                  Click here
                </a>
              </section>
            </section>
          </section>
        </section>
      </section>

      <section className="inzaghis-archives">
        <section className="group-wrapper">
          <section className="group-content">
            <section className="group-image">
              <img
                src="/images/inzaghis-archives-by-inzaghis-group-corp.png"
                alt="Inzaghi's Archives"
                style={{ width: "600px" }}
              />
            </section>
            <section className="content-description">
              <h2 className="group-title">Inzaghi's Archives</h2>
              <p className="left-subheading mt-3">
                Inzaghi's Archives merupakan Pengarsipan File-file dalam bentuk
                Dokumen seperti Dokumen/Word (.doc), Excel (.xls),
                PowerPoint/Slide/Presentasi/PPT (.ppt), PDF (.pdf), dan File
                berbentuk Zip (.zip dan .rar). File-file Dokumen yang disimpan
                di Inzaghi's Archives untuk ditampilkan beberapa Layanan seperti
                Inzaghi's Blog dan Inzaghi's Sites.
                <a
                  href="https://drive.google.com/drive/folders/1gAMLO2AdXqsp75ymexKwXllKbLMTfhxa"
                  target="_blank"
                  class="text-decoration-none text-blue-500 hover:text-blue-800 mt-2"
                >
                  🔗 Link Google Drive
                </a>
              </p>
              <section class="group-button">
                <a href="/inzaghis-group/inzaghis-archives" class="main-button">
                  Click here
                </a>
              </section>
            </section>
          </section>
        </section>
      </section>

      <section className="inzaghis-ai">
        <section className="group-wrapper">
          <section className="group-content reverse-content">
            <section className="group-image">
              <img
                src="/images/inzaghis-ai-by-inzaghis-group-corp.png"
                alt="Inzaghi's AI"
                style={{ width: "600px" }}
              />
            </section>
            <section className="content-description">
              <h2 className="group-title">Inzaghi's AI</h2>
              <p className="left-subheading mt-3">
                Inzaghi's AI merupakan Platform berbasis Kecerdasan Buatan (AI)
                yang akan tersedia di Inzaghi's Sites (Web) dan Inzaghi's App
                (Mobile). Inzaghi's AI juga menyediakan Chatbot Artificial
                Intelligence (AI) seperti ChatGPT/Gemini, Image Generator
                berbasis AI, hingga Tools/Aplikasi lainnya yang berbasis AI dan
                menggunakan AI-API Key apapun.
              </p>
              <section className="group-button mt-4">
                <a href="/inzaghis-group/inzaghis-ai" className="main-button">
                  Click here
                </a>
              </section>
            </section>
          </section>
        </section>
      </section>
    </>
  );
}
