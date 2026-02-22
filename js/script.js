document.addEventListener("DOMContentLoaded", function(){

  const slides = document.querySelectorAll('.slide');
  const heroText = document.getElementById('hero-text');
  let current = 0;

  function showSlide(index){
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
    heroText.textContent = slides[index].dataset.text;
  }

  showSlide(current);

  setInterval(()=>{
    current++;
    if(current >= slides.length) current = 0;
    showSlide(current);
  }, 4000);

  // CTA Scroll to Form
  document.querySelectorAll('.cta-btn').forEach(btn=>{
    btn.addEventListener('click', function(e){
      e.preventDefault();
      document.getElementById('form').scrollIntoView({behavior:'smooth'});
    });
  });

  // FORM SUBMIT SUCCESS MESSAGE
  document.addEventListener("submit", function(e){
    e.preventDefault();

    alert(
      "Thank you for your interest.\n\n" +
      "One of our success manager will be in touch soon.\n\n" +
      "KizzMart Team"
    );
  });

});