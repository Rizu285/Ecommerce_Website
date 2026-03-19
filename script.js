(function () {
  "use strict";

  function showToast(message, isError) {
    var oldToast = document.querySelector(".toast");
    if (oldToast) {
      oldToast.remove();
    }

    var toast = document.createElement("div");
    toast.className = "toast" + (isError ? " is-error" : "");
    toast.textContent = message;
    document.body.appendChild(toast);

    requestAnimationFrame(function () {
      toast.classList.add("show");
    });

    setTimeout(function () {
      toast.classList.remove("show");
      setTimeout(function () {
        toast.remove();
      }, 220);
    }, 2200);
  }

  function initDealsTimer() {
    var timerSpans = document.querySelectorAll(".timer span");
    if (timerSpans.length !== 4) {
      return;
    }

    var dealEndsAt = Date.now() + ((4 * 24 + 13) * 60 * 60 + 34 * 60 + 56) * 1000;

    function render() {
      var remaining = Math.max(0, Math.floor((dealEndsAt - Date.now()) / 1000));
      var days = Math.floor(remaining / 86400);
      var hours = Math.floor((remaining % 86400) / 3600);
      var mins = Math.floor((remaining % 3600) / 60);
      var secs = remaining % 60;

      var values = [days, hours, mins, secs];
      values.forEach(function (value, idx) {
        timerSpans[idx].textContent = String(value).padStart(2, "0");
      });

      if (remaining === 0) {
        clearInterval(interval);
      }
    }

    render();
    var interval = setInterval(render, 1000);
  }

  function initSidebarSelection() {
    var categoryItems = document.querySelectorAll(".sidebar li");
    categoryItems.forEach(function (item) {
      item.addEventListener("click", function () {
        categoryItems.forEach(function (li) {
          li.classList.remove("active");
        });
        item.classList.add("active");
      });
    });
  }

  function initSourceNowButtons() {
    var buttons = document.querySelectorAll(".category-banner button");
    var supplierSection = document.getElementById("supplier-section");

    if (!supplierSection) {
      return;
    }

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        supplierSection.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function initSearch() {
    var searchInput = document.getElementById("search-input");
    var searchButton = document.getElementById("search-button");
    var productCards = document.querySelectorAll(".recommended .card");

    if (!searchInput || !searchButton || productCards.length === 0) {
      return;
    }

    function clearHighlights() {
      productCards.forEach(function (card) {
        card.style.outline = "none";
      });
    }

    function runSearch() {
      var term = searchInput.value.trim().toLowerCase();
      clearHighlights();

      if (!term) {
        showToast("Type a product name to search", true);
        return;
      }

      var matched = 0;
      productCards.forEach(function (card) {
        var text = card.textContent.toLowerCase();
        if (text.indexOf(term) !== -1) {
          matched += 1;
          card.style.outline = "2px solid #0d6efd";
          card.style.outlineOffset = "-2px";
        }
      });

      if (matched > 0) {
        document.getElementById("recommended-section").scrollIntoView({ behavior: "smooth", block: "start" });
        showToast(matched + " item(s) found");
      } else {
        showToast("No matching items found", true);
      }
    }

    searchButton.addEventListener("click", runSearch);
    searchInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        runSearch();
      }
    });
  }

  function markError(input, hasError) {
    if (!input) {
      return;
    }
    input.classList.toggle("input-error", hasError);
  }

  function initSupplierForm() {
    var itemInput = document.getElementById("inquiry-item");
    var detailsInput = document.getElementById("inquiry-details");
    var quantityInput = document.getElementById("inquiry-quantity");
    var submitButton = document.getElementById("inquiry-submit");

    if (!itemInput || !detailsInput || !quantityInput || !submitButton) {
      return;
    }

    submitButton.addEventListener("click", function () {
      var itemValue = itemInput.value.trim();
      var detailsValue = detailsInput.value.trim();
      var quantityValue = quantityInput.value.trim();
      var quantityNumber = Number(quantityValue);

      var itemError = itemValue.length < 2;
      var detailsError = detailsValue.length < 6;
      var qtyError = !quantityValue || Number.isNaN(quantityNumber) || quantityNumber <= 0;

      markError(itemInput, itemError);
      markError(detailsInput, detailsError);
      markError(quantityInput, qtyError);

      if (itemError || detailsError || qtyError) {
        showToast("Please fill inquiry fields correctly", true);
        return;
      }

      showToast("Inquiry sent successfully");
      itemInput.value = "";
      detailsInput.value = "";
      quantityInput.value = "";
    });
  }

  function initNewsletter() {
    var emailInput = document.getElementById("newsletter-email");
    var subscribeButton = document.getElementById("newsletter-subscribe");

    if (!emailInput || !subscribeButton) {
      return;
    }

    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    subscribeButton.addEventListener("click", function () {
      var email = emailInput.value.trim();
      var isInvalid = !emailRegex.test(email);
      markError(emailInput, isInvalid);

      if (isInvalid) {
        showToast("Enter a valid email address", true);
        return;
      }

      showToast("Subscribed successfully");
      emailInput.value = "";
    });
  }

  function init() {
    initDealsTimer();
    initSidebarSelection();
    initSourceNowButtons();
    initSearch();
    initSupplierForm();
    initNewsletter();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
