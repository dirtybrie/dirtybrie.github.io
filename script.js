
// <<< SECTION: INITIALIZATION >>>

document.addEventListener("DOMContentLoaded", () => {

    console.log("Kish Co website initialized.");

    // <<< SECTION: COPYRIGHT >>>

    const copyright = document.getElementById("copyright-year");

    if (copyright) {
        copyright.textContent = new Date().getFullYear();
    }

});
