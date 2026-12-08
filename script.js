// JavaScript: update the footer and open the browser print dialog.
document.getElementById('year').textContent = new Date().getFullYear();
const printButton = document.getElementById('printResume');
if (printButton) printButton.addEventListener('click', () => window.print());

// jQuery: show or hide the declaration with a small animation.
$(function () {
  $('#toggleDeclaration').on('click', function () {
    const open = $(this).attr('aria-expanded') === 'true';
    $('#declaration').stop(true, true).slideToggle(180);
    $(this).attr('aria-expanded', String(!open)).text(open ? 'Show Declaration' : 'Hide Declaration');
  });
});
