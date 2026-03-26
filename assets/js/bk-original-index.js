let e;
gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin, SplitText);
document.body;
const t = "XYZxyzabc0$€£";
function a() {
  let a = gsap.timeline();
  a.call(function () {
    e.start();
  }),
    a.call(
      function () {
        document.querySelector("[data-transition-scramble]") &&
          a.from(
            "[data-transition-scramble]",
            {
              duration: 0.6,
              scrambleText: { text: "{original}", speed: 1.2, chars: t, delimiter: " ", tweenLength: !1 },
            },
            "<"
          );
      },
      null,
      2.5
    );
}
function r() {
  $("[data-hover-scramble]").each(function () {
    let e = gsap.timeline({ paused: !0 });
    e.to($(this).find("[data-hover-scramble-target]"), {
      duration: 0.6,
      scrambleText: { text: "{original}", speed: 1.2, chars: t },
    }),
      $(this).on("mouseenter", function () {
        e.play();
      }),
      $(this).on("mouseleave", function () {
        e.reverse();
      });
  }),
    new SplitText(".split-read", { type: "words", wordsClass: "single-word" }),
    gsap.utils.toArray(".playpauze").forEach((e, t) => {
      let a = e.querySelector("video");
      ScrollTrigger.create({
        scroller: document.querySelector("[data-scroll-container]"),
        trigger: a,
        start: "0% 120%",
        end: "100% -20%",
        onEnter: () => a.play(),
        onEnterBack: () => a.play(),
        onLeave: () => a.pause(),
        onLeaveBack: () => a.pause(),
      });
    }),
    (function () {
      ScrollTrigger.matchMedia({
        "(min-width: 881px)": function () {
          if (document.querySelector(".cpa")) {
            $(".cpa").each(function (e) {
              let t = $(this),
                a = $(".cpa__bg");
              gsap.timeline({
                scrollTrigger: { trigger: t, start: "0% 100%", endTrigger: ".footer", scrub: 0 },
              }).to(a, { rotate: -360, ease: "none" });
            });
            let e = $(".about__content-cta"),
              t = $(".cpa"),
              a = t.offset().top,
              r = $("#contact").offset().top,
              o = t.outerHeight(!0);
            gsap.timeline({
              scrollTrigger: { trigger: e, start: "top center", endTrigger: ".footer", scrub: 0 },
            }).to(t, { yPercent: r + o - a, ease: "none" });
          }
        },
        "(min-width: 600px)": function () {
          if (document.querySelector(".section--about")) {
            let e = document.querySelector(".section--about"),
              t = document.querySelector(".about__video"),
              a = gsap.timeline({
                scrollTrigger: {
                  trigger: e,
                  start: "top 80%",
                  end: "center center",
                  scrub: 0.5,
                  toggleActions: "play none none none",
                },
              });
            a.from(t, { scale: 0.4, skewX: -20, yPercent: 50, duration: 10, ease: "none" }),
              a.to(t, { scale: 1.5, duration: 10, ease: "none" });
          }
        },
      }),
        document.querySelector(".about .split-read") &&
        $(".about .split-read").each(function (e) {
          let t = $(this),
            a = $(this).find(".single-word");
          gsap.timeline({
            scrollTrigger: {
              trigger: t,
              start: "-50% 100%",
              end: "100% 50%",
              scrub: 0.5,
              toggleActions: "play none none none",
            },
          }).fromTo(a, { opacity: 0.05 }, { duration: 0.1, opacity: 1, stagger: 0.01, ease: "none" });
        });
      document.querySelector("[data-scroll-scramble]") &&
        $("[data-scroll-scramble]").each(function (e) {
          let a = $(this),
            r = $(this);
          gsap.timeline({
            scrollTrigger: {
              trigger: a,
              start: "0% 75%",
              end: "100% 0%",
              toggleActions: "play none none reset",
            },
          }).to(r, { delay: 0, duration: 0.6, scrambleText: { text: "{original}", speed: 1.2, chars: t } });
        });
      document.querySelector("[data-transition-gradient-scroll]") &&
        $("[data-transition-gradient-scroll]").each(function (e) {
          let t = document.querySelector("[data-gradient-scroll]"),
            a = $(this);
          gsap.timeline({ scrollTrigger: { trigger: t, start: "0% 100%", end: "300%", scrub: 0.5 } }).fromTo(
            a,
            { scale: 0, opacity: 0 },
            { scale: 1.5, opacity: 1, duration: 6, ease: Expo.easeOut }
          );
        });
      document.querySelector("[data-transition-footer_gradient-scroll]") &&
        $("[data-transition-footer_gradient-scroll]").each(function (e) {
          let t = document.querySelector("[data-footer_gradient-scroll]"),
            a = $(this);
          gsap.timeline({
            scrollTrigger: { trigger: t, start: "-50% 100%", end: "100%", scrub: 0.5 },
          }).fromTo(
            a,
            { scale: 0, opacity: 0 },
            { scale: 1.2, opacity: 1, duration: 10, ease: Expo.easeOut }
          );
        });
      $("[data-loop-scramble]").each(function () {
        let e = $(this),
          a = $(this),
          r = gsap.timeline({
            scrollTrigger: {
              trigger: e,
              start: "0% 75%",
              end: "100% 0%",
              toggleActions: "play pause resume reset",
            },
            repeat: -1,
          });
        r.to(a, { duration: 0.6, delay: 2, scrambleText: { text: "Read", speed: 1.2, chars: t } }),
          r.to(a, { duration: 0.6, delay: 2, scrambleText: { text: "Analyze", speed: 1.2, chars: t } }),
          r.to(a, { duration: 0.6, delay: 2, scrambleText: { text: "Understand", speed: 1.2, chars: t } });
      });
    })(),
    $("[data-anchor-target]").each(function () {
      $(this).click(function (t) {
        t.preventDefault();
        let a = $(this).attr("data-anchor-target");
        e.scrollTo(a, { duration: 1.5 });
      });
    }),
    (function () {
      let t = 0,
        a = 50;
      function r() {
        e.on("scroll", (e) => {
          let r = e.scroll.y;
          Math.abs(t - r) >= a &&
            (r > t
              ? $("[data-scrolling-direction]").attr("data-scrolling-direction", "down")
              : $("[data-scrolling-direction]").attr("data-scrolling-direction", "up"),
              (t = r),
              r > a
                ? $("[data-scrolling-started]").attr("data-scrolling-started", "true")
                : $("[data-scrolling-started]").attr("data-scrolling-started", "false"),
              r > 4 * a
                ? $("[data-scrolling-transparant]").attr("data-scrolling-transparant", "true")
                : $("[data-scrolling-transparant]").attr("data-scrolling-transparant", "false"));
        });
      }
      r(),
        barba.hooks.after(() => {
          r();
        });
    })(),
    $(".marquee-group").each(function (e) {
      var t = $(this),
        a = (t.find(".marquee__content").length, t.find(".marquee__content").width()),
        r = t.find("[data-marquee-speed]").attr("data-marquee-speed") * (a / $(window).width());
      $(window).width() <= 600 && (r *= 0.5);
      let o = 1;
      const s = i(t.find("[data-marquee-direction='left'] .marquee__content"), { duration: r }),
        n = i(t.find("[data-marquee-direction='right'] .marquee__content"), { duration: r }, !0);
      function i(e, t, a) {
        (t = t || {}).ease || (t.ease = "none");
        const r = gsap.timeline({
          repeat: -1,
          onReverseComplete() {
            this.totalTime(this.rawTime() + 10 * this.duration());
          },
        }),
          o = gsap.utils.toArray(e),
          s = o.map((e) => {
            let t = e.cloneNode(!0);
            return e.parentNode.appendChild(t), t;
          }),
          n = () =>
            o.forEach((e, t) =>
              gsap.set(s[t], {
                position: "absolute",
                overwrite: !1,
                top: e.offsetTop,
                left: e.offsetLeft + (a ? -e.offsetWidth : e.offsetWidth),
              })
            );
        return (
          n(),
          o.forEach((e, o) => r.to([e, s[o]], { xPercent: a ? 100 : -100, ...t }, 0)),
          window.addEventListener("resize", () => {
            let e = r.totalTime();
            r.totalTime(0), n(), r.totalTime(e);
          }),
          r
        );
      }
      ScrollTrigger.create({
        trigger: document.querySelector("[data-scroll-container]"),
        onUpdate(e) {
          e.direction !== o && ((o *= -1), gsap.to([s, n], { timeScale: o, overwrite: !0 })),
            -1 === e.direction
              ? t.find("[data-marquee-status]").attr("data-marquee-status", "normal")
              : t.find("[data-marquee-status]").attr("data-marquee-status", "inverted");
        },
      });
    }),
    (function () {
      let e = { timeZone: "Asia/Shanghai", hour: "numeric", minute: "numeric", second: "numeric" },
        t = new Intl.DateTimeFormat([], e);
      setInterval(function () {
        $("#local_time").text(t.format(new Date()));
      }, 100);
    })(),
    (function () {
      const e = $(".contact-form");
      let t = $('.contact-form input[name="first_name"]'),
        a = $('.contact-form input[name="last_name"]'),
        r = $('.contact-form input[name="email"]'),
        o = $('.contact-form input[name="company_name"]'),
        s = $('.contact-form input[name="services"]'),
        n = $('.contact-form textarea[name="message"]'),
        i = $(".form__group__label-input");
      const l = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
      function c(e) {
        if (e.parents(".form__group").hasClass("is-required"))
          if (
            (e
              .parents(".form__group")
              .removeClass("is-filled")
              .addClass("is-invalid")
              .find(".form__group-error")
              .remove(),
              "" != e.val())
          )
            if (e.hasClass("validate")) {
              let t = e.val();
              l.test(t)
                ? e.parents(".form__group").removeClass("is-invalid").addClass("is-filled")
                : e
                  .parents(".form__group")
                  .append('<span class="form__group-error">Invalid email address</span>');
            } else e.parents(".form__group").removeClass("is-invalid").addClass("is-filled");
          else
            e.parents(".form__group").removeClass("is-filled").addClass("is-invalid"),
              e.parents(".form__group").append('<span class="form__group-error">Required</span>');
      }
      i.each(function () {
        $(this).keyup(function () {
          c($(this));
        });
      }),
        e.on("submit", function (l) {
          l.preventDefault();
          let d = !1,
            u = $(".form__status"),
            p = $(".form__status__box"),
            m = $(".form__status__loader");
          i.each(function () {
            c($(this)), $(".form__group.is-invalid").length || ((d = !0), u.show(), m.show());
          }),
            d &&
            ((d = !1),
              fetch("./assets/libraries/sendEmailForm.php", {
                method: "POST",
                headers: { "Content-type": "application/json" },
                mode: "same-origin",
                credentials: "same-origin",
                body: JSON.stringify({
                  first_name: t.val(),
                  last_name: a.val(),
                  email: r.val(),
                  company_name: o.val(),
                  services: s.val(),
                  message: n.val(),
                }),
              })
                .then((e) => e.json())
                .then((i) => {
                  if (
                    ($(".form__group-error").remove(),
                      $(".form__group.is-required").removeClass("is-filled is-invalid"),
                      i.firstName_err
                        ? t
                          .parents(".form__group")
                          .addClass("is-invalid")
                          .append(`<span class="form__group-error">${i.firstName_err}</span>`)
                        : t.parents(".form__group").removeClass("is-invalid").addClass("is-filled"),
                      i.lastName_err
                        ? a
                          .parents(".form__group")
                          .addClass("is-invalid")
                          .append(`<span class="form__group-error">${i.lastName_err}</span>`)
                        : a.parents(".form__group").removeClass("is-invalid").addClass("is-filled"),
                      i.email_err
                        ? r
                          .parents(".form__group")
                          .addClass("is-invalid")
                          .append(`<span class="form__group-error">${i.email_err}</span>`)
                        : r.parents(".form__group").removeClass("is-invalid").addClass("is-filled"),
                      i.company_err
                        ? o
                          .parents(".form__group")
                          .addClass("is-invalid")
                          .append(`<span class="form__group-error">${i.company_err}</span>`)
                        : o.parents(".form__group").removeClass("is-invalid").addClass("is-filled"),
                      i.services_err
                        ? s
                          .parents(".form__group")
                          .addClass("is-invalid")
                          .append(`<span class="form__group-error">${i.services_err}</span>`)
                        : s.parents(".form__group").removeClass("is-invalid").addClass("is-filled"),
                      i.message_err
                        ? n
                          .parents(".form__group")
                          .addClass("is-invalid")
                          .append(`<span class="form__group-error">${i.message_err}</span>`)
                        : n.parents(".form__group").removeClass("is-invalid").addClass("is-filled"),
                      i.top_err ||
                      i.email_err ||
                      i.firstName_err ||
                      i.lastName_err ||
                      i.message_err ||
                      i.services_err ||
                      i.company_err)
                  )
                    return u.hide(), void p.removeClass("is-error is-success").empty().hide();
                  (i.top_err || i.top_success) &&
                    (m.fadeOut("fast"),
                      setTimeout(function () {
                        p.show();
                      }, 600),
                      i.top_err &&
                      p
                        .addClass("is-error")
                        .prepend(
                          `\n                  <span class="form__status__box-title">ERROR</span>\n                  <p class="form__status__box-msg">${i.top_err}</p>\n                `
                        ),
                      i.top_success &&
                      p
                        .addClass("is-success")
                        .append(
                          `\n                  <span class="form__status__box-title">SUCCESS</span>\n                  <p class="form__status__box-msg">${i.top_success}</p>\n                `
                        ),
                      setTimeout(function () {
                        e.find(".form__group").removeClass("is-filled is-invalid"),
                          e.find(".form__group-error").remove(),
                          e.trigger("reset"),
                          u.fadeOut("fast"),
                          p.removeClass("is-error is-success").empty().hide();
                      }, 5e3));
                }));
        });
    })();
}
!(function () {
  function t(t) {
    (e = new LoconativeScroll({
      el: t.querySelector("[data-scroll-container]"),
      scrollToEasing: (e) => (e < 0.5 ? 16 * e * e * e * e * e : 1 - Math.pow(-2 * e + 2, 5) / 2),
      smooth: !0,
      mobile: { smooth: !0 },
      tablet: { smooth: !0 },
      duration: 0.75,
    })),
      ScrollTrigger.refresh();
  }
  barba.hooks.after(() => {
    e.init(), e.stop();
  }),
    barba.hooks.enter(() => {
      e.destroy();
    }),
    barba.hooks.afterEnter(() => {
      window.scrollTo(0, 0), ScrollTrigger.refresh();
    }),
    barba.init({
      sync: !0,
      debug: !1,
      timeout: 7e3,
      transitions: [
        {
          name: "default",
          once(o) {
            t(o.next.container),
              r(),
              (function () {
                let t = gsap.timeline();
                t.set("html", { cursor: "wait" }),
                  t.to(
                    ".loader__screen-logo",
                    { rotate: 0, duration: 1.2, ease: Expo.easeInOut },
                    "< 0.5"
                  ),
                  t.to(
                    ".loader__screen-logo",
                    { opacity: 0, duration: 1.2, ease: Expo.easeInOut, delay: 1 },
                    "<"
                  ),
                  t.to(
                    ".loader__screen-line-guide",
                    { height: "100%", stagger: 0.05, ease: Expo.easeInOut },
                    "<"
                  ),
                  t.to(
                    ".loader__screen-line",
                    { yPercent: -100, duration: 1.6, stagger: 0.05, ease: Expo.easeInOut },
                    "< 0.7"
                  ),
                  t.set("html", { cursor: "auto" }),
                  t.call(
                    function () {
                      e.stop();
                    },
                    null,
                    0
                  ),
                  t.call(
                    function () {
                      a(), e.start();
                    },
                    null,
                    1
                  ),
                  document.querySelector("[data-transition-slide-in-down]") &&
                  t.from(
                    "[data-transition-slide-in-down]",
                    {
                      yPercent: -25,
                      opacity: 0,
                      duration: 1.2,
                      stagger: 0.05,
                      ease: Expo.easeOut,
                      delay: 1,
                      clearProps: "all",
                    },
                    "<"
                  );
                document.querySelector("[data-transition-gradient]") &&
                  t.from(
                    "[data-transition-gradient]",
                    {
                      scale: 0.5,
                      opacity: 0,
                      duration: 5,
                      ease: Expo.easeOut,
                      clearProps: "all",
                      delay: 1.2,
                    },
                    "<"
                  );
                document.querySelector("[data-transition-slide-in-up]") &&
                  t.from(
                    "[data-transition-slide-in-up]",
                    {
                      yPercent: 25,
                      opacity: 0,
                      duration: 1.2,
                      stagger: 0.05,
                      ease: Expo.easeOut,
                      delay: 0.3,
                      clearProps: "all",
                    },
                    "<"
                  );
                document.querySelector("[data-transition-slide-in-left]") &&
                  t.from(
                    "[data-transition-slide-in-left]",
                    {
                      xPercent: 25,
                      opacity: 0,
                      duration: 5,
                      stagger: 0.05,
                      ease: Expo.easeOut,
                      delay: 0.1,
                      clearProps: "all",
                    },
                    "<"
                  );
                (function () {
                  let e = 1;
                  const t = r(".kv__bigname-scroll", { duration: 30 }),
                    a = r(".rollingText02", { duration: 10 }, !0);
                  ScrollTrigger.create({
                    trigger: document.querySelector(".main"),
                    onUpdate(r) {
                      r.direction !== e &&
                        ((e *= -1), gsap.to([t, a], { timeScale: e, overwrite: !0 }));
                    },
                  });
                  function r(e, t, a) {
                    (t = t || {}).ease || (t.ease = "none");
                    const r = gsap.timeline({
                      repeat: -1,
                      onReverseComplete() {
                        this.totalTime(this.rawTime() + 10 * this.duration());
                      },
                    }),
                      o = gsap.utils.toArray(e),
                      s = o.map((e) => {
                        let t = e.cloneNode(!0);
                        return e.parentNode.appendChild(t), t;
                      }),
                      n = () =>
                        o.forEach((e, t) =>
                          gsap.set(s[t], {
                            position: "absolute",
                            overwrite: !1,
                            top: e.offsetTop,
                            left: e.offsetLeft + (a ? -e.offsetWidth : e.offsetWidth),
                          })
                        );
                    return (
                      n(),
                      o.forEach((e, o) => r.to([e, s[o]], { xPercent: a ? 100 : -100, ...t }, 0)),
                      window.addEventListener("resize", () => {
                        let e = r.totalTime();
                        r.totalTime(0), n(), r.totalTime(e);
                      }),
                      r
                    );
                  }
                })(),
                  $("html, body").animate({ scrollTop: 1 });
              })();
          },
          async leave(e) {
            var t;
            $("[data-theme-page]").attr("data-theme-page", "dark"),
              (function () {
                let e = gsap.timeline();
                e.set(".loader__screen-line", { yPercent: 100, autoAlpha: 1 }),
                  e.to(
                    ".loader__screen-line",
                    { yPercent: 0, duration: 1.2, stagger: -0.05, ease: Expo.easeInOut },
                    "<"
                  ),
                  e.to(
                    ".loader__screen-line",
                    { yPercent: -100, duration: 1.2, stagger: 0.05, ease: Expo.easeInOut },
                    "< 0.75"
                  );
              })(e.current),
              await ((t = 1325),
                (t = t || 2e3),
                new Promise((e) => {
                  setTimeout(() => {
                    e();
                  }, t);
                })),
              $("[data-scrolling-started]").attr("data-scrolling-started", "false"),
              $("[data-scrolling-transparant]").attr("data-scrolling-transparant", "false"),
              $("[data-scrolling-direction]").attr("data-scrolling-direction", "down"),
              e.current.container.remove();
          },
          async enter(e) {
            a(e.next);
          },
          async beforeEnter(a) {
            ScrollTrigger.getAll().forEach((e) => e.kill()), e.destroy(), t(a.next.container), r();
          },
        },
      ],
    });
})();
