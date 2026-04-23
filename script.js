const menuBtn = document.querySelector("#menu-toggle");
const mobNav = document.querySelector(".navigation-menus");
const subMenus = document.querySelectorAll(".nav-menu-header");

menuBtn.addEventListener("click", () => {
  mobNav.classList.toggle("hidden");
  mobNav.classList.contains("hidden")
    ? (menuBtn.src = "images/icon-hamburger.svg")
    : (menuBtn.src = "images/icon-close.svg");
});

for (const subMenu of subMenus) {
  subMenu.addEventListener("click", function () {
    //   Find hidden sub-menu in the grandparent
    applyHideAndOpacity(this);

    // Rotate arrow
    this.querySelector(".collapse-arrow").classList.toggle("rotate");
  });
}

function applyHideAndOpacity(target) {
  for (const subMenu of subMenus) {
    //   Var for closest submenu of the selected element
    const closestSubmenu = subMenu
      .closest(".nav-menu")
      .querySelector(".nav-submenu");

    //   Check what submenu was clicked and removing hidden and apply for others
    if (subMenu === target) {
      closestSubmenu.classList.toggle("hidden");
    } else
      !closestSubmenu.classList.contains("hidden")
        ? closestSubmenu.classList.toggle("hidden")
        : null;
  }
}
