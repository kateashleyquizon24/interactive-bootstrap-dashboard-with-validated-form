document.addEventListener("DOMContentLoaded", function () {
  const forms = document.querySelectorAll('.needs-validation');

  forms.forEach(function (form) {
    form.addEventListener('submit', function (event) {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      } else {
        alert("Thank you! Your message has been sent.");
      }
      form.classList.add('was-validated');
      
    });

  });

});