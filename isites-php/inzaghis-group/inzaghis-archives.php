<?php
	$page_title = "Inzaghi's Archives";

  include_once __DIR__ . '/../includes/config.php';
  include('../layouts/header.php');
  include('../components/navbar/navbar.php');
?>
    <div class="container-top"></div>
    <section class="inzaghis-group-pages inzaghisarchives-slider">
      <div class="page-wrapper inzagroup-pages">
        <h1 class="my-4 page-title">🗃️ Inzaghi's Archives</h1>
        <div class="bg-white shadow-xl rounded-lg p-6 ring-1 ring-blue-600 p-6">
          <div class="card-apps">
            <h2 class="text-4xl font-bold mb-4 font-[Inter]">Description</h2>
            <p class="text-black text-sm font-[Inter]">
              Inzaghi's Archives merupakan Pengarsipan File-file dalam bentuk
              Dokumen seperti Dokumen/Word (.doc), Excel (.xls),
              PowerPoint/Slide/Presentasi/PPT (.ppt), PDF (.pdf), dan File
              berbentuk Zip (.zip dan .rar). File-file Dokumen yang disimpan di
              Inzaghi's Archives untuk ditampilkan beberapa Layanan seperti
              Inzaghi's Blog dan Inzaghi's Sites.
            </p>
            <br />
            <section class="group-button">
              <a
                href="https://drive.google.com/drive/folders/1gAMLO2AdXqsp75ymexKwXllKbLMTfhxa"
                target="_blank"
                class="btn btn-outline-light description-button"
                >Click here</a
              >
            </section>
            <hr class="my-6 border-t border-gray-500" />
          </div>
          <br />
          <iframe
            src="https://drive.google.com/embeddedfolderview?id=1gAMLO2AdXqsp75ymexKwXllKbLMTfhxa#grid"
            style="width: 100%; height: 600px; border: 0"
          ></iframe>
        </div>
      </div>
    </section>
<?php
	include('../components/footsite/footsite.php');
  include('../layouts/footer.php');
?>