$(function() {
  $('[data-bs-toggle="tooltip"]').tooltip();
  $('[data-bs-toggle="popover"]').popover();

  $('#projectModalButton, #dynamicModalBtn').on('click', function() {
    var modal = new bootstrap.Modal(document.getElementById('projectModal'));
    modal.show();
  });

  $('#toggleAboutBtn').on('click', function() {
    $('#aboutDetails').toggleClass('d-none');
  });

  $('.btn-hide-alert').on('click', function() {
    $('#welcomeAlert').fadeOut();
  });

  $('#mainNav .nav-link').on('click', function() {
    $('.navbar-collapse').collapse('hide');
  });
});
