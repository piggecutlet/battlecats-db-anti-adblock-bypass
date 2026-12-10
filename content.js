(() => {
  const addEventListener = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function (type, listener, options) {
    if (this === window && listener && listener.name === "stopSiteInput")
      return;
    return addEventListener.call(this, type, listener, options);
  };

  const H = document.documentElement;
  const unlock = () => {
    if (H.classList.contains("site-support-locked"))
      H.classList.remove("site-support-locked");
    document.querySelectorAll("dialog.site-support-lock").forEach((d) => {
      try {
        d.close();
      } catch (e) {}
      d.remove();
    });
  };
  unlock();
  new MutationObserver(unlock).observe(H, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["class"],
  });
})();
