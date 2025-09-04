// Responsive navigation menu toggle for desktop, tablet, and phones
document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    // Toggle nav on menu icon click (for mobile/tablet)
    menuToggle.addEventListener('click', function () {
        navLinks.classList.toggle('active');
    });

    // Make nav link active on click for all devices
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function () {
            // Remove 'active' from all links
            navLinks.querySelectorAll('a').forEach(l => l.classList.remove('active'));
            // Add 'active' to the clicked link
            this.classList.add('active');
            // Only close nav on mobile/tablet
            if (window.innerWidth <= 768) {
                navLinks.classList.remove('active');
            }
        });
    });
    // Highlight the current page link on desktop/tablet/phone
    const currentPath = window.location.pathname.split('/').pop();
    navLinks.querySelectorAll('a').forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });

    // Optional: Implement client-side search/filter if data is hardcoded
    // For Projects Page filter (placeholder for future functionality)
    const projectFilter = document.getElementById('projectFilter');
    const projectSearch = document.getElementById('projectSearch');

    if (projectFilter || projectSearch) {
        const projectCards = document.querySelectorAll('.project-card');

        function filterProjects() {
            const filterValue = projectFilter ? projectFilter.value : 'all';
            const searchValue = projectSearch ? projectSearch.value.toLowerCase() : '';

            projectCards.forEach(card => {
                const type = card.getAttribute('data-type');
                const title = card.querySelector('h3').textContent.toLowerCase();
                const description = card.querySelector('p:not(.tech-stack span)').textContent.toLowerCase();
                const techStack = card.querySelector('.tech-stack').textContent.toLowerCase();

                const matchesFilter = filterValue === 'all' || type === filterValue;
                const matchesSearch = title.includes(searchValue) ||
                                      description.includes(searchValue) ||
                                      techStack.includes(searchValue);

                if (matchesFilter && matchesSearch) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        }

        if (projectFilter) {
            projectFilter.addEventListener('change', filterProjects);
        }
        if (projectSearch) {
            projectSearch.addEventListener('keyup', filterProjects);
        }
    }

    // Optional: Implement member search (similar logic as projects)
    const memberSearch = document.getElementById('memberSearch');
    if (memberSearch) {
        const memberCards = document.querySelectorAll('.member-card');

        memberSearch.addEventListener('keyup', function() {
            const searchValue = memberSearch.value.toLowerCase();
            memberCards.forEach(card => {
                const name = card.querySelector('h3').textContent.toLowerCase();
                const role = card.querySelector('p.role').textContent.toLowerCase();
                const skills = card.querySelector('p.skills').textContent.toLowerCase();

                if (name.includes(searchValue) || role.includes(searchValue) || skills.includes(searchValue)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // Smooth scroll for internal links (optional)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Admin Login Modal Logic
    const adminBtn = document.getElementById('adminLoginBtn');
    const modal = document.getElementById('adminLoginModal');
    const closeModal = document.getElementById('closeModal');
    const form = document.getElementById('adminLoginForm');
    const errorMsg = document.getElementById('login-error');

    if (adminBtn && modal && closeModal && form) {
        adminBtn.onclick = () => { modal.style.display = 'block'; };
        closeModal.onclick = () => { modal.style.display = 'none'; errorMsg.style.display = 'none'; };
        window.onclick = (e) => { if (e.target === modal) { modal.style.display = 'none'; errorMsg.style.display = 'none'; } };

        form.onsubmit = function(e) {
            e.preventDefault();
            const username = document.getElementById('admin-username').value;
            const password = document.getElementById('admin-password').value;
            // Simple demo credentials
            if (username === 'admin' && password === 'password123') {
                window.location.href = 'admin-dashboard.html';
            } else {
                errorMsg.style.display = 'block';
            }
        };
    }

    // Optional: Close menu when a link is clicked (for mobile UX)
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function () {
            if (window.innerWidth <= 900) {
                navLinks.classList.remove('active');
            }
        });
    });
});