const certificates = [
  {
    img: 'assets/cert1.png',
    name: 'Alice Johnson',
    role: 'Web Development Intern',
    date: 'June 2023',
    year: '2023',
    category: 'Web',
  },
  {
    img: 'assets/cert2.png',
    name: 'Brian Lee',
    role: 'Data Science Intern',
    date: 'July 2023',
    year: '2023',
    category: 'Data',
  },
  {
    img: 'assets/cert3.png',
    name: 'Cathy Smith',
    role: 'Marketing Intern',
    date: 'August 2023',
    year: '2023',
    category: 'Marketing',
  },
  {
    img: 'assets/cert4.png',
    name: 'David Kim',
    role: 'Design Intern',
    date: 'September 2023',
    year: '2023',
    category: 'Design',
  },
  {
    img: 'assets/cert5.png',
    name: 'Emily Chen',
    role: 'Web Development Intern',
    date: 'January 2024',
    year: '2024',
    category: 'Web',
  },
  {
    img: 'assets/cert6.png',
    name: 'Frank Miller',
    role: 'Data Science Intern',
    date: 'February 2024',
    year: '2024',
    category: 'Data',
  },
  {
    img: 'assets/cert7.png',
    name: 'Grace Park',
    role: 'Marketing Intern',
    date: 'March 2024',
    year: '2024',
    category: 'Marketing',
  },
  {
    img: 'assets/cert8.png',
    name: 'Henry Ford',
    role: 'Design Intern',
    date: 'April 2024',
    year: '2024',
    category: 'Design',
    },
    {
      img: 'assets/cert9.png',
      name: 'Isabel Turner',
      role: 'Web Development Intern',
      date: 'May 2024',
      year: '2024',
      category: 'Web'
    }

];

const gallery = document.getElementById('certificate-gallery');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalCaption = document.getElementById('modal-caption');
const closeModal = document.querySelector('.close');
const scrollTopBtn = document.getElementById('scroll-top');
const themeToggle = document.getElementById('theme-toggle');
const roleFilter = document.getElementById('role-filter');
const yearFilter = document.getElementById('year-filter');

function renderGallery() {
  gallery.innerHTML = '';
  const role = roleFilter.value;
  const year = yearFilter.value;
  const filtered = certificates.filter(cert =>
    (role === 'all' || cert.role === role) &&
    (year === 'all' || cert.year === year)
  );
  filtered.forEach((cert, idx) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.setAttribute('data-category', cert.category);
    card.innerHTML = `
      <img src="${cert.img}" alt="${cert.name} - ${cert.role}">
      <div class="card-content">
        <h3>${cert.name}</h3>
        <p>${cert.role}</p>
        <div class="date">${cert.date}</div>
        <button class="view-btn" data-idx="${idx}">View Certificate</button>
      </div>
    `;
    gallery.appendChild(card);
  });
  animateCards();
}

function animateCards() {
  const cards = document.querySelectorAll('.card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.2 });
  cards.forEach(card => observer.observe(card));
}

gallery.addEventListener('click', function(e) {
  if (e.target.classList.contains('view-btn')) {
    const idx = e.target.getAttribute('data-idx');
    const cert = certificates[idx];
    modal.style.display = 'flex';
    modalImg.src = cert.img;
    modalCaption.textContent = `${cert.name} - ${cert.role} (${cert.date})`;
  }
});
closeModal.onclick = function() {
  modal.style.display = 'none';
};
window.onclick = function(e) {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
};

window.addEventListener('scroll', function() {
  if (window.scrollY > 300) {
    scrollTopBtn.style.display = 'block';
  } else {
    scrollTopBtn.style.display = 'none';
  }
});
scrollTopBtn.onclick = function() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

roleFilter.onchange = yearFilter.onchange = renderGallery;

themeToggle.onclick = function() {
    
  document.body.classList.toggle('dark');
  themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
};

// Initial render
renderGallery();
