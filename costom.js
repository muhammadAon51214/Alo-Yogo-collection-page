const sortBox = document.getElementById('sortBox');

sortBox.addEventListener('click', () => {
  sortBox.classList.toggle('active');
});

// Close dropdown if clicked outside
document.addEventListener('click', function (e) {
  if (!e.target.closest('.sort-wrapper')) {
    sortBox.classList.remove('active');
  }
});

// main-collection-product

function toggleFilter(button) {
  const content = button.nextElementSibling;
  const isActive = button.classList.contains('active');
  
  // Close all other filters
  document.querySelectorAll('.filter-button').forEach(btn => {
      btn.classList.remove('active');
      btn.nextElementSibling.classList.remove('active');
  });
  
  // Toggle current filter
  if (!isActive) {
      button.classList.add('active');
      content.classList.add('active');
  }
}

// Close filters when clicking outside
document.addEventListener('click', function(e) {
  if (!e.target.closest('.filter-group')) {
      document.querySelectorAll('.filter-button').forEach(btn => {
          btn.classList.remove('active');
          btn.nextElementSibling.classList.remove('active');
      });
  }
});
// main-section-----------------------
document.querySelectorAll('.product-card').forEach(card => {
  const toggles = card.querySelectorAll('.toggle-btn');
  const mainImg = card.querySelector('.main-img');
  const hoverImg = card.querySelector('.hover-img');
  const productTitle = card.querySelector('.product-title');
  const productPrice = card.querySelector('.product-price strong');

  toggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      // Set main and hover images from toggle data attributes
      const newMainSrc = toggle.getAttribute('data-img-main');
      const newHoverSrc = toggle.getAttribute('data-img-hover');
      const newTitle = toggle.getAttribute('data-title');
      const newPrice = toggle.getAttribute('data-price');
      const colorName = toggle.getAttribute('data-color');

      // Update images
      mainImg.src = newMainSrc;
      mainImg.alt = `Front view of ${newTitle}, studio lighting, neutral background`;

      hoverImg.src = newHoverSrc;
      hoverImg.alt = `Back/side view of ${newTitle}`;

      // Update product title and price with smooth transition
      productTitle.style.opacity = '0.5';
      productPrice.style.opacity = '0.5';

      setTimeout(() => {
        productTitle.textContent = newTitle;
        productPrice.textContent = newPrice;
        productTitle.style.opacity = '1';
        productPrice.style.opacity = '1';
      }, 150);

      // Update selected toggle styles & aria-pressed
      toggles.forEach(t => {
        t.classList.remove('selected');
        t.setAttribute('aria-pressed', 'false');
      });
      toggle.classList.add('selected');
      toggle.setAttribute('aria-pressed', 'true');

      // Update card aria-label
      card.setAttribute('aria-label', newTitle);
    });
  });
});

// filter-and-sort-by
 // Filter and Sort Functionality
 const filterBtn = document.getElementById('filterBtn');
 const sortBtn = document.getElementById('sortBtn');
 const filterDrawer = document.getElementById('filterDrawer');
 const sortDropdown = document.getElementById('sortDropdown');
 const closeDrawer = document.getElementById('closeDrawer');
 const drawerOverlay = document.getElementById('drawerOverlay');
 const sortLabel = document.getElementById('sortLabel');

 // Filter drawer toggle
 filterBtn.addEventListener('click', () => {
   filterDrawer.classList.add('open');
   drawerOverlay.classList.add('open');
   filterBtn.classList.add('active');
   document.body.style.overflow = 'hidden';
 });

 // Close drawer
 function closeFilterDrawer() {
   filterDrawer.classList.remove('open');
   drawerOverlay.classList.remove('open');
   filterBtn.classList.remove('active');
   document.body.style.overflow = 'auto';
 }

 closeDrawer.addEventListener('click', closeFilterDrawer);
 drawerOverlay.addEventListener('click', closeFilterDrawer);

 // Sort dropdown toggle
 sortBtn.addEventListener('click', (e) => {
   e.stopPropagation();
   sortDropdown.classList.toggle('open');
   sortBtn.classList.toggle('active');
 });

 // Close sort dropdown when clicking outside
 document.addEventListener('click', (e) => {
   if (!sortBtn.contains(e.target)) {
     sortDropdown.classList.remove('open');
     sortBtn.classList.remove('active');
   }
 });

 // Filter category toggles
 document.querySelectorAll('.filter-category').forEach(category => {
   category.addEventListener('click', () => {
     const categoryName = category.getAttribute('data-category');
     const subcategory = document.querySelector(`[data-subcategory="${categoryName}"]`);
     
     category.classList.toggle('active');
     subcategory.classList.toggle('open');
   });
 });

 // Sort options
 document.querySelectorAll('.sort-option').forEach(option => {
   option.addEventListener('click', () => {
     // Remove selected from all options
     document.querySelectorAll('.sort-option').forEach(opt => opt.classList.remove('selected'));
     
     // Add selected to clicked option
     option.classList.add('selected');
     
     // Update sort button text
     sortLabel.textContent = option.textContent;
     
     // Close dropdown
     sortDropdown.classList.remove('open');
     sortBtn.classList.remove('active');
     
     // Sort functionality can be added here
     const sortType = option.getAttribute('data-sort');
     console.log('Sorting by:', sortType);
   });
 });

 // Apply filters
 document.querySelector('.apply-btn').addEventListener('click', () => {
   const selectedFilters = {};
   
   document.querySelectorAll('.filter-subcategory input:checked').forEach(checkbox => {
     const category = checkbox.closest('.filter-group').querySelector('.filter-category').getAttribute('data-category');
     if (!selectedFilters[category]) selectedFilters[category] = [];
     selectedFilters[category].push(checkbox.value);
   });
   
   console.log('Applied filters:', selectedFilters);
   closeFilterDrawer();
 });





// main-colletion-product