(function () {
  var grid = document.getElementById('productsGrid');
  var filterForm = document.getElementById('filterForm');
  var headerSearch = document.getElementById('searchInput');
  var filterSearch = document.getElementById('filterSearch');
  var emptyState = document.getElementById('emptyState');
  var countTag = document.getElementById('productCount');

  if (!grid) return;

  var cards = Array.from(document.querySelectorAll('.product-card'));

  /* ── Sync header search → hidden filter field ─── */
  if (headerSearch && filterSearch) {
    headerSearch.addEventListener('input', function () {
      filterSearch.value = headerSearch.value.trim();
      applyQuickFilter();
    });
  }

  /* ── Client-side quick filter (search only) ───── */
  function applyQuickFilter() {
    var query = (headerSearch ? headerSearch.value : '').trim().toLowerCase();

    var visible = cards.filter(function (card) {
      if (!query) return true;
      return card.dataset.title.includes(query);
    });

    cards.forEach(function (card) { card.style.display = 'none'; });
    visible.forEach(function (card) { card.style.display = ''; });

    if (countTag) {
      var n = visible.length;
      countTag.textContent = n + ' item' + (n !== 1 ? 's' : '');
    }

    if (emptyState) {
      emptyState.hidden = visible.length !== 0;
    }
  }

  /* ── Keep active class in sync for radio groups ─ */
  function syncRadioActive(name) {
    if (!filterForm) return;
    filterForm.querySelectorAll('input[name="' + name + '"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        filterForm.querySelectorAll('input[name="' + name + '"]').forEach(function (r) {
          r.closest('.filter-item').classList.remove('active');
        });
        radio.closest('.filter-item').classList.add('active');
      });
    });
  }

  syncRadioActive('category');
  syncRadioActive('minRating');

  /* ── Auto-submit filter form on select/checkbox change ─ */
  if (filterForm) {
    filterForm.querySelectorAll('select, input[type="checkbox"]').forEach(function (el) {
      el.addEventListener('change', function () {
        filterForm.submit();
      });
    });
  }

  /* ── Run quick filter on load if there's already a search ─ */
  if (headerSearch && headerSearch.value) {
    applyQuickFilter();
  }
})();
