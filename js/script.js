$(document).ready(function () {
    $('#titolo').delay(300).animate({'opacity':'1'},1400);
});

let atScroll = false;
let parallaxTitle = document.querySelectorAll("#titolo");

const scrollProgress = () => {
    atScroll = true;
};

const raf = () => {
    if (atScroll) {
        parallaxTitle.forEach((element, index) => {
            element.style.transform = "translateY(-" + window.scrollY / 5 + "%)";
        });
        atScroll = false;
        }
    requestAnimationFrame(raf);
};

requestAnimationFrame(raf);
window.addEventListener("scroll", scrollProgress);




let atScroll2 = false;
let parallaxTitle2 = document.querySelectorAll("#titoli");
  
    const scrollProgress2 = () => {
                  atScroll2 = true;
              };
  
              const raf2 = () => {
                  if (atScroll2) {
                      parallaxTitle2.forEach((element, index) => {
                          element.style.transform = "translateY(-" + window.scrollY / 1 + "%)";
                      });
                      atScroll2 = false;
                  }
                  requestAnimationFrame(raf2);
              };
  
              requestAnimationFrame(raf2);
              window.addEventListener("scroll", scrollProgress2);
