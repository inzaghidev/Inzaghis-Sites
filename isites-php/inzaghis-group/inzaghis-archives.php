<?php
	$page_title = "Inzaghi's Archives";

  include_once __DIR__ . '/../includes/config.php';
  include('../layouts/header.php');
  include('../components/navbar/navbar.php');
?>
    <div class="container-top"></div>
    <section class="inzaghis-group-pages inzaghisarchives-slider">
      <div class="page-container inzagroup-pages">
        <h1 class="my-4 page-title">🗃️ Inzaghi's Archives</h1>
        <div class="page-wrapper">
          <div class="card text-white bg-secondary">
            <div class="card-body">
              <h2 class="card-title">Description</h2>
              <p class="card-text is-desc">
                Inzaghi's Archives merupakan Pengarsipan File-file dalam bentuk
                Dokumen seperti Dokumen/Word (.doc), Excel (.xls),
                PowerPoint/Slide/Presentasi/PPT (.ppt), PDF (.pdf), dan File
                berbentuk Zip (.zip dan .rar). File-file Dokumen yang disimpan
                di Inzaghi's Archives untuk ditampilkan beberapa Layanan seperti
                Inzaghi's Blog dan Inzaghi's Sites.
              </p>
              <a
                href="https://drive.google.com/drive/folders/1gAMLO2AdXqsp75ymexKwXllKbLMTfhxa"
                target="_blank"
                class="btn btn-outline-light description-button"
                >Click here</a
              >
            </div>
          </div>
          <div
            class="card bg-white shadow rounded-lg"
            style="background-color: #fff0f0"
          >
            <div class="page-description">
              <iframe
                src="https://drive.google.com/embeddedfolderview?id=1gAMLO2AdXqsp75ymexKwXllKbLMTfhxa#grid"
                style="width: 100%; height: 600px; border: 0"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
<?php
	include('../components/footsite/footsite.php');
  include('../layouts/footer.php');
?>