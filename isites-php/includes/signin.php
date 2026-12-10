<?php
	$page_title = "Sign in";
    include('../layouts/header.php');
?>
    <link rel="stylesheet" href="../css/form.css" type="text/css" />
    <div class="pages-background d-flex flex-column justify-content-xl-center login-page-wrapper">
      <div class="bg-white w-100 mx-auto login-card">
        <div class="text-center login-logo">
          <a href="javascript:void(0)">
            <img
              src="../assets/icons/inzaghis-sites-logo-vertical-transparent.png"
              alt="logo"
              class="login-logo-img"
            />
          </a>
        </div>

        <form>
          <div>
            <div class="form-group login-field-group">
              <label for="email" class="login-label">Email Id</label>
              <input
                id="email"
                name="email"
                type="text"
                class="form-control login-input"
                placeholder="Enter email"
              />
            </div>
            <div class="form-group login-field-group">
              <label for="password" class="login-label">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                class="form-control login-input"
                placeholder="Enter password"
              />
            </div>
            <div class="form-group login-field-group">
              <label for="cpassword" class="login-label">Confirm Password</label>
              <input
                id="cpassword"
                name="cpassword"
                type="password"
                class="form-control login-input"
                placeholder="Enter confirm password"
              />
            </div>

            <div class="d-flex align-items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                class="login-checkbox"
              />
              <label for="remember-me" class="login-checkbox-label">
                I accept the
                <a href="javascript:void(0);" class="login-link">Terms and Conditions</a>
              </label>
            </div>
          </div>

          <div class="login-submit-wrapper">
            <button type="button" class="btn btn-block login-submit-btn">
              Sign in
            </button>
          </div>
          <p class="login-footer-text">
            Don't have an account?
            <a href="../includes/register-form.php" class="login-link">Create an account</a>
          </p>
          <p class="login-footer-text">
            Do you want go Back to Home?
            <a href="../public/index.php" class="login-link">&#60; Back</a>
          </p>
        </form>
      </div>
    </div>
<?php
	include('../components/footsite/footsite.php');
	include('../layouts/footer.php');
?>

<!-- https://www.javatpoint.com/html-registration-form -->
<!-- https://www.w3schools.com/howto/howto_css_register_form.asp -->