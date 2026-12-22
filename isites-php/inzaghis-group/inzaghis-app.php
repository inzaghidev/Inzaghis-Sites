<?php
	$page_title = "Inzaghi's App";

  include_once __DIR__ . '/../includes/config.php';
  include('../layouts/header.php');
  include('../components/navbar/navbar.php');
?>
    <div class="container-top"></div>
    <section class="inzaghis-group-pages inzaghisapp-slider">
      <div class="page-container inzagroup-pages">
        <h1 class="my-4 page-title">📱 Inzaghi's App</h1>
        <div class="slider-container page-wrapper">
          <div class="text-container" style="margin-bottom: 20px">
            <p class="text-description">
              Inzaghi's App merupakan Aplikasi Konten-konten yang menyajikan
              apapun dengan Tampilan Versi Mobile dari Inzaghi's Sites, seperti
              Inzaghi's Blog, Inzaghi's Media, dan Inzaghi's Group. Nantinya,
              Inzaghi's App akan tersedia dalam Versi Android dan iOS.
            </p>
            <section class="group-button">
              <a href="https://github.com/inzaghidev/Inzaghis-App" target="_blank" class="main-button">Click here</a>
            </section>
          </div>
          <div class="alert alert-danger card border">
            <strong
              >This Project will be Merged into the InzaTech Mobile
              Apps!</strong
            >
            <br />
            Proyek Inzaghi's App tetap akan diteruskan hingga 2027 sebagai
            Developer Testing, namun Inzaghi's App akan beralih ke Platform
            InzaTech Mobile. InzaTech merupakan Platform Lanjutan dari Inzaghi's
            Sites dan Inzaghi's App yang akan menyediakan berbagai macam Layanan
            dan Fitur yang lebih lengkap, canggih, dan modern untuk memenuhi
            kebutuhan Anda di bidang Teknologi Informasi hingga Kebutuhan
            Sehari-hari. Klik di sini untuk beralih ke Platform InzaTech Mobile
            :
            <br />
            <br />
            <section>
              <a
                href="https://github.com/inzaghidev/InzaTech-Mobile"
                target="_blank"
                class="btn btn-secondary description-button"
                style="display: inline-block"
                >Click here</a
              >
            </section>
          </div>
          <section class="group-content">
            <div id="hcg-slider-1" class="hcg-slider">
              <div class="hcg-slide-container">
                <div class="hcg-slider-body card border border-success shadow">
                  <a class="hcg-slides animated" style="display: flex">
                    <img
                      src="../assets/images/inzaghis-app-by-inzaghis-group-corp.png"
                      alt=""
                    />
                  </a>
                </div>
              </div>
            </div>
          </section>
          <div
            class="card bg-white shadow rounded-lg"
            style="background-color: #fff0f0"
          >
            <div class="page-description"></div>
          </div>
        </div>
      </div>
    </section>
<?php
	include('../components/footsite/footsite.php');
  include('../layouts/footer.php');
?>