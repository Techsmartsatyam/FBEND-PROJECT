// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()
// Wishlist js code 
document.querySelectorAll(".wishlist").forEach((heart)=>{
    heart.addEventListener("click",()=>{
        heart.classList.toggle("fa-regular");
        heart.classList.toggle("fa-solid");
        heart.classList.toggle("active");
    });
});
// Map
