<?php
	$page_title = "Registration Form";
	include('../layouts/header.php');
?>
    <link rel="stylesheet" href="../css/form.css" type="text/css" />
    <div class="register-page-wrapper">
      <div class="text-center register-banner">
        <h4 class="text-white font-weight-bold register-banner-title">
          Create your free account
        </h4>
      </div>

      <div class="register-card-container">
        <form class="bg-white w-100 mx-auto register-card">
          <div class="register-title-wrapper">
            <h3 class="text-center font-weight-bold register-title">
              Register
            </h3>
          </div>

          <div class="form-group mb-0">
            <label for="name" class="register-label">Full Name</label>
            <div class="position-relative d-flex align-items-center">
              <input
                id="name"
                name="name"
                type="text"
                required
                class="form-control register-input"
                placeholder="Enter name"
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="#bbb"
                stroke="#bbb"
                class="register-input-icon"
                viewBox="0 0 24 24"
              >
                <circle cx="10" cy="7" r="6" data-original="#000000"></circle>
                <path
                  d="M14 15H6a5 5 0 0 0-5 5 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 5 5 0 0 0-5-5zm8-4h-2.59l.3-.29a1 1 0 0 0-1.42-1.42l-2 2a1 1 0 0 0 0 1.42l2 2a1 1 0 0 0 1.42 0 1 1 0 0 0 0-1.42l-.3-.29H22a1 1 0 0 0 0-2z"
                  data-original="#000000"
                ></path>
              </svg>
            </div>
          </div>

          <div class="form-group mb-0 register-field-spacing">
            <label for="email" class="register-label">Email</label>
            <div class="position-relative d-flex align-items-center">
              <input
                id="email"
                name="email"
                type="text"
                required
                class="form-control register-input"
                placeholder="Enter email"
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="#bbb"
                stroke="#bbb"
                class="register-input-icon"
                viewBox="0 0 682.667 682.667"
              >
                <defs>
                  <clipPath id="a" clipPathUnits="userSpaceOnUse">
                    <path d="M0 512h512V0H0Z" data-original="#000000"></path>
                  </clipPath>
                </defs>
                <g
                  clip-path="url(#a)"
                  transform="matrix(1.33 0 0 -1.33 0 682.667)"
                >
                  <path
                    fill="none"
                    stroke-miterlimit="10"
                    stroke-width="40"
                    d="M452 444H60c-22.091 0-40-17.909-40-40v-39.446l212.127-157.782c14.17-10.54 33.576-10.54 47.746 0L492 364.554V404c0 22.091-17.909 40-40 40Z"
                    data-original="#000000"
                  ></path>
                  <path
                    d="M472 274.9V107.999c0-11.027-8.972-20-20-20H60c-11.028 0-20 8.973-20 20V274.9L0 304.652V107.999c0-33.084 26.916-60 60-60h392c33.084 0 60 26.916 60 60v196.653Z"
                    data-original="#000000"
                  ></path>
                </g>
              </svg>
            </div>
          </div>

          <div class="form-group mb-0 register-field-spacing">
            <label for="password" class="register-label">Password</label>
            <div class="position-relative d-flex align-items-center">
              <input
                id="password"
                name="password"
                type="password"
                required
                class="form-control register-input"
                placeholder="Enter password"
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="#bbb"
                stroke="#bbb"
                class="register-input-icon register-input-icon-pointer"
                viewBox="0 0 128 128"
              >
                <path
                  d="M64 104C22.127 104 1.367 67.496.504 65.943a4 4 0 0 1 0-3.887C1.367 60.504 22.127 24 64 24s62.633 36.504 63.496 38.057a4 4 0 0 1 0 3.887C126.633 67.496 105.873 104 64 104zM8.707 63.994C13.465 71.205 32.146 96 64 96c31.955 0 50.553-24.775 55.293-31.994C114.535 56.795 95.854 32 64 32 32.045 32 13.447 56.775 8.707 63.994zM64 88c-13.234 0-24-10.766-24-24s10.766-24 24-24 24 10.766 24 24-10.766 24-24 24zm0-40c-8.822 0-16 7.178-16 16s7.178 16 16 16 16-7.178 16-16-7.178-16-16-16z"
                  data-original="#000000"
                ></path>
              </svg>
            </div>
          </div>

          <div class="d-flex align-items-center register-field-spacing">
            <input
              id="remember-me"
              name="remember-me"
              type="checkbox"
              class="register-checkbox"
            />
            <label for="remember-me" class="register-checkbox-label">
              I accept the
              <a href="javascript:void(0);" class="register-link">Terms and Conditions</a>
            </label>
          </div>

          <div class="register-field-spacing">
            <button type="button" class="btn btn-block register-submit-btn">
              <a href="javascript:void(0);">Register</a>
            </button>
            <p class="register-footer-text">
              Already have an account?
              <a href="../includes/signin.php" class="register-link">Login here</a>
            </p>
          </div>
        </form>
      </div>
    </div>
<?php
	include('../components/footsite/footsite.php');
	include('../layouts/footer.php');
?>

<!-- https://www.javatpoint.com/html-registration-form -->
<!-- https://www.w3schools.com/howto/howto_css_register_form.asp -->