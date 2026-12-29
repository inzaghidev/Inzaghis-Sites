<div class="nav-header" id="navHeader">
    <nav class="navbar" id="navbar">
        <a href="<?php echo $pathToWebRoot.'/'; ?>" id="logo">
            <img src="{{URL::asset('assets/icons/inzaghis-sites-logo-vertical-transparent.png')}}" title="Inzaghi's Sites" height="60px" alt="logo" />
        </a>
        <div class="nav-menu-container">
            <div class="nav-menu">
                <ul>
                    <li><a href="<?php echo $pathToWebRoot.'/public/'; ?>">Home</a></li>
                    <li class="dropdown">
                        <div class="nav-dropdown-toggle w-dropdown-toggle">
                            <div class="text-block dropdown-button">
                                <a>Blogs</a>
                                <div class="dropdown-icon">
                                    <svg class="angle-down-icon pointer-events-none" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24">
                                        <title>chevron-down-outline</title>
                                        <g fill="none">
                                            <path d="M19.5 8.25l-7.5 7.5-7.5-7.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                                        </g>
                                    </svg>
                                </div>
                            </div>
                            <nav class="nav-dropdown-list nav-dropdown-list--open">
                                <a href="https://medium.com/@izzumiposhaf29" class="dropdown-link">Inzaghi's Group Blog</a>
                                <a href="https://inzaghiposuma.wordpress.com/blog-posts" class="dropdown-link">WordPress Blog</a>
                                <a href="https://inzaghis-blog-aggregator.vercel.app" target="_blank" class="dropdown-link">Inzaghi's Blog Aggregator</a>
                            </nav>
                        </div>
                    </li>
                    <li class="dropdown">
                        <div class="nav-dropdown-toggle w-dropdown-toggle">
                        <div class="text-block dropdown-button">
                            <a href="<?php echo $pathToWebRoot.'/portals/'; ?>">Portals</a>
                            <div class="dropdown-icon">
                                <svg class="angle-down-icon pointer-events-none" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24">
                                    <title>chevron-down-outline</title>
                                    <g fill="none">
                                        <path d="M19.5 8.25l-7.5 7.5-7.5-7.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                                    </g>
                                </svg>
                            </div>
                        </div>
                        <nav class="nav-dropdown-list nav-dropdown-list--open">
                            <a href="<?php echo $pathToWebRoot.'/portals/widgets'; ?>" class="dropdown-link">Widgets</a>
                            <a href="<?php echo $pathToWebRoot.'/portals/tech-tutorials'; ?>" class="dropdown-link">Technology Tutorials</a>
                            <a href="<?php echo $pathToWebRoot.'/portals/projects'; ?>" class="dropdown-link">IT Project Lists</a>
                            <a href="<?php echo $pathToWebRoot.'/portals/language-portal'; ?>" class="dropdown-link">Language Portal</a>
                            <a href="<?php echo $pathToWebRoot.'/portals/career-portal'; ?>" class="dropdown-link">Career Portal</a>
                            <a href="<?php echo $pathToWebRoot.'/portals/learning-materials'; ?>" class="dropdown-link">Learning Materials</a>
                            <a href="<?php echo $pathToWebRoot.'/portals/entertainment-portal'; ?>" class="dropdown-link">Entertainment Portal</a>
                            <a href="<?php echo $pathToWebRoot.'/portals/link-pages'; ?>" class="dropdown-link">Link Pages</a>
                            <a href="<?php echo $pathToWebRoot.'/portals/muslim-portal'; ?>" class="dropdown-link">Muslims Portal</a>
                            <a href="<?php echo $pathToWebRoot.'/portals/miscellaneous'; ?>" class="dropdown-link">Miscellaneous</a>
                        </nav>
                        </div>
                    </li>
                    <li class="dropdown">
                        <div class="nav-dropdown-toggle w-dropdown-toggle">
                        <div class="text-block dropdown-button">
                            <a href="<?php echo $pathToWebRoot.'/apps/'; ?>">Apps</a>
                            <div class="dropdown-icon">
                                <svg class="angle-down-icon pointer-events-none" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24">
                                    <title>chevron-down-outline</title>
                                    <g fill="none">
                                        <path d="M19.5 8.25l-7.5 7.5-7.5-7.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                                    </g>
                                </svg>
                            </div>
                        </div>
                        <nav class="nav-dropdown-list nav-dropdown-list--open">
                            <a href="<?php echo $pathToWebRoot.'/apps/converter'; ?>" class="dropdown-link">Converters</a>
                            <a href="<?php echo $pathToWebRoot.'/apps/calculators'; ?>" class="dropdown-link">Calculators</a>
                            <a href="<?php echo $pathToWebRoot.'/apps/generators'; ?>" class="dropdown-link">Generators</a>
                            <a href="<?php echo $pathToWebRoot.'/apps/formatters'; ?>" class="dropdown-link">Formatters</a>
                            <a href="<?php echo $pathToWebRoot.'/apps/file-converter'; ?>" class="dropdown-link">File Converter</a>
                            <a href="<?php echo $pathToWebRoot.'/apps/utilities'; ?>" class="dropdown-link">Utilities</a>
                            <a href="<?php echo $pathToWebRoot.'/apps/tester-tools'; ?>" class="dropdown-link">Tester Tools</a>
                        </nav>
                        </div>
                    </li>
                    <li><a href="<?php echo $pathToWebRoot.'/contact/'; ?>">Contact</a></li>
                    <li class="dropdown">
                        <div class="nav-dropdown-toggle w-dropdown-toggle">
                            <div class="text-block dropdown-button">
                                <a>About & Profile</a>
                                <div class="dropdown-icon">
                                    <svg class="angle-down-icon pointer-events-none" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24">
                                        <title>chevron-down-outline</title>
                                        <g fill="none">
                                            <path d="M19.5 8.25l-7.5 7.5-7.5-7.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                                        </g>
                                    </svg>
                                </div>
                            </div>
                            <nav class="nav-dropdown-list nav-dropdown-list--open">
                                <a href="<?php echo $pathToWebRoot.'/about/'; ?>" class="dropdown-link">About</a>
                                <a href="<?php echo $pathToWebRoot.'/profile/'; ?>" class="dropdown-link">Profile</a>
                            </nav>
                        </div>
                    </li>
                    <!--li><a href="<?php //echo $pathToWebRoot.'/pages/networks'; ?>">Inzaghi's Group</a></li-->
                    <li class="dropdown">
                        <div class="nav-dropdown-toggle w-dropdown-toggle">
                        <div class="text-block dropdown-button">
                            <a href="<?php echo $pathToWebRoot.'/networks/'; ?>">Inzaghi's Group</a>
                            <div class="dropdown-icon">
                                <svg class="angle-down-icon pointer-events-none" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24">
                                    <title>chevron-down-outline</title>
                                    <g fill="none">
                                        <path d="M19.5 8.25l-7.5 7.5-7.5-7.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                                    </g>
                                </svg>
                            </div>
                        </div>
                        <nav class="nav-dropdown-list nav-dropdown-list--open">
                            <a href="<?php echo $pathToWebRoot.'/inzaghis-blog/'; ?>" class="dropdown-link">Inzaghi's Blog</a>
                            <a href="<?php echo $pathToWebRoot.'/inzaghis-media/'; ?>" class="dropdown-link">Inzaghi's Media</a>
                            <a href="<?php echo $pathToWebRoot.'/inzaghis-dev/'; ?>" class="dropdown-link">Inzaghi's Dev</a>
                            <a href="<?php echo $pathToWebRoot.'/inzaghis-archives/'; ?>" class="dropdown-link">Inzaghi's Archives</a>
                            <a href="<?php echo $pathToWebRoot.'/inzaghis-app/'; ?>" class="dropdown-link">Inzaghi's App</a>
                            <a href="<?php echo $pathToWebRoot.'/inzaghis-ai/'; ?>" class="dropdown-link">Inzaghi's AI</a>
                        </nav>
                        </div>
                    </li>
                    <li class="dropdown">
                        <div class="nav-dropdown-toggle w-dropdown-toggle">
                            <div class="text-block dropdown-button">
                                <a>Switch to</a>
                                <div class="dropdown-icon">
                                    <svg class="angle-down-icon pointer-events-none" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24">
                                        <title>chevron-down-outline</title>
                                        <g fill="none">
                                            <path d="M19.5 8.25l-7.5 7.5-7.5-7.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                                        </g>
                                    </svg>
                                </div>
                            </div>
                            <nav class="nav-dropdown-list nav-dropdown-list--open">
                                <a href="https://sites.google.com/view/inzaghis-sites" class="dropdown-link">Old Inzaghi's Sites</a>
                                <a href="https://inzaghiposuma.wordpress.com" class="dropdown-link">WordPress Site</a>
                                <a href="https://inzaghi-site.webflow.io" class="dropdown-link">Preview (Webflow)</a>
                                <a href="https://inzatech.poshaf.workers.dev" target="_blank" class="dropdown-link">InzaTech Poshaf [NEW]</a>
                            </nav>
                        </div>
                    </li>
                </ul>
                <div class="sign-in-button">
                    <a href="<?php echo $pathToWebRoot.'../includes/signin'; ?>" class="main-button">Sign in</a>
                </div>
            </div>
        </div>
        <button class="menu-toggle" id="menu-toggle">
            <span class="fas fa-bars bar"></span>
        </button>
        <div class="cancel-icon">
            <span class="fas fa-times cross"></span>
        </div>
    </nav>
</div>

<!-- Responsive Dropdown and Mega Menu using HTML & CSS : -->
<!-- https://codepen.io/fadzrinmadu/pen/bGqrJjB -->

<!-- Responsive Dropdown and Mega Menu using Tailwind CSS : -->
<!-- https://pagedone.io/docs/mega-menu -->
<!-- https://flowbite.com/docs/components/mega-menu -->

<!-- Responsive Navbar Menu using Tailwind CSS : -->
<!-- https://freefrontend.com/tailwind-navbars -->
<!-- https://www.creative-tim.com/twcomponents/component/navbar-hamburger-menu -->
<!-- https://www.creative-tim.com/twcomponents/component/navbar-using-css-only -->
<!--  -->
<!--  -->