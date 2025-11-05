
let tl = gsap.timeline();

tl.from(".master-navstrip p", {
  y: -50,
  opacity: 0,
  duration: 0.5,
  stagger: 0.1,
})

tl.from(".navbar .logo", {
  y: -50,
  opacity: 0,
  duration: 0.5,

})
tl.from(".navbar nav a", {
  y: -50,
  opacity: 0,
  duration: 0.5,
  stagger: 0.1,
})

tl.from(".hero-backgroung-home1", {
  opacity: 0,
  duration: 0.3,
})

tl.from(".background-content-sec1 h1, .background-content-sec1 p, .background-content-sec1 img", {
  y: 80,
  opacity: 0,
  duration: 0.5,

})




gsap.utils.toArray(".inner-homesec2-head, .hero-home-sec5-head").forEach(head => {
  gsap.from(head.querySelectorAll("h1, h5, h2, p"), {
    duration: 1,
    x: 200,
    opacity: 0,
    stagger: 0.2,
    scrollTrigger: {
      trigger: head,
      scroller: "body",
      start: "top 60%",
      once: true,
    }
  });
});



gsap.utils.toArray(".inner-homesec2-card").forEach(card => {
  gsap.from(card, {
    duration: 1,
    opacity: 0,
    y: 60,
    ease: "power2.out",
    scrollTrigger: {
      trigger: card,
      scroller: "body",
      start: "top 85%",
      toggleActions: "play none none reverse"
    }
  });
});

gsap.utils.toArray(".center-button").forEach(btn => {
  gsap.from(btn, {
    duration: 1,
    opacity: 0,
    y: 50,
    scrollTrigger: {
      trigger: btn,
      scroller: "body",
      start: "top 80%",
      once: true
    }
  });
});


gsap.from(".hero-home-sec3", {
  opacity: 0,
  duration: 0.5,
  scrollTrigger: {
    trigger: ".hero-home-sec3",
    scroller: "body",
    start: "top 85%",
  }
})

gsap.from(".hero-sec3-content h1,.hero-sec3-content h4, .hero-sec3-content p", {
  duration: 1,
  y: -50,
  opacity: 0,
  scrollTrigger: {
    scroller: "body",
    trigger: ".hero-sec3-content h1",
    start: "top 75%",
  }
})

gsap.from(".demo3-main .rightd", {
  x: 30,
  duration: 1,
  opacity: 0,
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".demo3-main .rightd",
    scroller: "body",

    start: "top 70%",
  }
})
gsap.from(".demo3-main .leftd img", {
  x: -30,
  duration: 1,
  opacity: 0,
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".demo3-main .leftd img",
    scroller: "body",
    start: "top 70%",
  }
})


gsap.from(".hero-home-sec5-content .home5-card", {
  duration: 1,
  opacity: 0,
  stagger: 0.3,
  scrollTrigger: {
    trigger: ".hero-home-sec5-content .home5-card",
    scroller: "body",
    start: "top 70%",
  }
})

gsap.from(".footer img", {
  duration: 1,
  x: -100,
  opacity: 0,
  scrollTrigger: {
    trigger: ".footer img",
    scroller: "body",
    start: "top 70%",
  }
})
gsap.from(".footer-top-content h2, .footer-top-content p", {
  duration: 1,
  x: 100,
  opacity: 0,
  stagger: 0.3,
  scrollTrigger: {
    trigger: ".footer-top-content h2",
    scroller: "body",
    start: "top 70%",
  }
})


gsap.to(".col-3 button , .footer-top-content button", {
  y: -8,
  duration: 1,
  ease: "easeInOut",
  repeat: -1,
  yoyo: true
});


gsap.from(".col-1 p, .col-1 h3", {
  y: 50,
  opacity: 0,
  duration: 0.6,
  stagger: 0.3,
  scrollTrigger: {
    trigger: ".col-1",
    start: "top 80%",
    scroller: "body"
  }
});

gsap.from(".col-2 p, .col-2 h3", {
  y: 50,
  opacity: 0,
  duration: 0.6,
  stagger: 0.3,
  scrollTrigger: {
    trigger: ".col-2",
    start: "top 80%",
    scroller: "body"
  }
});
gsap.from(".col-3 p, .col-3 h3", {
  y: 50,
  opacity: 0,
  duration: 0.6,
  stagger: 0.3,
  scrollTrigger: {
    trigger: ".col-3",
    start: "top 80%",
    scroller: "body"
  }
});


gsap.from(".background-content-sec2 h1", {
  x: 80,
  opacity: 0,
  duration: 0.5,
})

gsap.from(".pagination li", {
  opacity: 0,
  y: 30,
  duration: 0.6,
  stagger: 0.15,
  scrollTrigger: {
    trigger: ".pagination-group",
    start: "top 90%",

  }
});


gsap.utils.toArray(".blog-content").forEach((section) => {
  gsap.from(section, {
    scrollTrigger: {
      trigger: section,
      start: "top 80%",
      end: "bottom 60%",
      scrub: false,
      toggleActions: "play none none reverse"
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power2.out"
  });
});

gsap.utils.toArray(".blog-big-img, .blog-big-img2, .blog1-img").forEach((img) => {
  gsap.from(img, {
    scrollTrigger: {
      trigger: img,
      start: "top 85%",
      toggleActions: "play none none reverse"
    },
    scale: 0.95,
    opacity: 0,
    y: 40,
    duration: 1,
    ease: "power3.out"
  });
});

gsap.utils.toArray(".point-main").forEach((point, i) => {
  gsap.from(point, {
    scrollTrigger: {
      trigger: point,
      start: "top 85%",
      toggleActions: "play none none reverse"
    },
    x: -40,
    opacity: 0,
    duration: 0.8,
    delay: i * 0.1,
    ease: "power2.out"
  });
});

gsap.from(".blogright", {
  scrollTrigger: {
    trigger: ".blogright",
    start: "top 80%",
    toggleActions: "play none none reverse"
  },
  x: 60,
  opacity: 0,
  duration: 1,
  ease: "power2.out"
});

gsap.from(".blog-socialmedia i", {
  scrollTrigger: {
    trigger: ".blog-socialmedia",
    start: "top 85%",
  },
  opacity: 0,
  scale: 0,
  stagger: 0.2,
  duration: 0.6,
  ease: "back.out(1.7)"
});

gsap.registerPlugin(ScrollTrigger);

gsap.from(".mything-head", {
  scrollTrigger: {
    trigger: ".mything-head",
    start: "top 85%",
    toggleActions: "play none none reverse"
  },
  y: 40,
  opacity: 0,
  duration: 0.8,
  ease: "power2.out"
});

gsap.utils.toArray(".accordion-item").forEach((item, i) => {
  gsap.from(item, {
    scrollTrigger: {
      trigger: item,
      start: "top 90%",
      toggleActions: "play none none reverse"
    },
    y: 30,
    opacity: 0,
    duration: 0.7,
    delay: i * 0.1,
    ease: "power2.out"
  });
});











