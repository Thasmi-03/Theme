const themeSelector = document.getElementById("theme-selector");

    function applyTheme(theme) {
      // function -> apply theme
      document.body.className = theme;
      localStorage.setItem("selectedTheme", theme);
    }

    window.addEventListener("DOMContentLoaded", () => {
      //load theme same tym page load
      const savedTheme = localStorage.getItem("selectedTheme") || "light"; // localstoragela selsectedtheme enda value eruntha atha edu apdi ella enda null or undefined or empty endu edu
      applyTheme(savedTheme);
      themeSelector.value = savedTheme;
    });

    themeSelector.addEventListener("change", function () {
      // select theme -> change the theme
      applyTheme(this.value);
    });