// jQuery interactions and small JavaScript enhancements
$(document).ready(function () {
  // Responsive navigation menu
  $(".menu-toggle").on("click", function () {
    $(".nav-links").toggleClass("open");
  });

  // Close the mobile menu after selecting a page
  $(".nav-links a").on("click", function () {
    $(".nav-links").removeClass("open");
  });

  // Set the current year in the footer
  $("#year").text(new Date().getFullYear());

  // Print the current resume or bio-data page
  $("#printBtn").on("click", function () {
    window.print();
  });

  // Highlight the page currently being viewed
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  $(".nav-links a").each(function () {
    if ($(this).attr("href") === currentPage) {
      $(this).addClass("active");
    }
  });
});
