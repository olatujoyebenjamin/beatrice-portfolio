const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');

menuIcon.onclick = () => {
    navLinks.classList.toggle('active');
}

const modal = document.querySelector('#award-modal');
const modalImg = document.querySelector('#modal-img');
const modalPdf = document.querySelector('#modal-pdf');
const modalTitle = document.querySelector('#modal-title');
const modalDesc = document.querySelector('#modal-desc');
const modalOpenLink = document.querySelector('#modal-open-link');
const closeModal = document.querySelector('.close-modal');
const viewAwardBtns = document.querySelectorAll('.view-award-btn');

if (modal) {
    viewAwardBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const file = btn.getAttribute('data-img');
            const isPdf = file.toLowerCase().endsWith('.pdf');

            modalTitle.textContent = btn.getAttribute('data-title');
            modalDesc.textContent = btn.getAttribute('data-desc');
            modalOpenLink.href = file;

            if (isPdf) {
                modalImg.style.display = 'none';
                modalPdf.style.display = 'block';
                modalPdf.src = file;
                modalOpenLink.textContent = 'Open PDF in New Tab';
            } else {
                modalPdf.style.display = 'none';
                modalPdf.src = '';
                modalImg.style.display = 'block';
                modalImg.src = file;
                modalOpenLink.textContent = 'View Full Image';
            }

            modal.classList.add('active');
        });
    });

    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
        modalPdf.src = '';
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            modalPdf.src = '';
        }
    });
}
const contactForm = document.querySelector('#contact form');
const formStatus = document.querySelector('#form-status');

if (contactForm && formStatus) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault(); // Stops the redirect to Formspree's page

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        formStatus.textContent = '';
        formStatus.className = 'form-status';

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                formStatus.textContent = 'Message sent successfully! Thank you for reaching out.';
                formStatus.classList.add('success');
                contactForm.reset();
            } else {
                formStatus.textContent = 'Oops! Something went wrong. Please try again.';
                formStatus.classList.add('error');
            }
        } catch (err) {
            formStatus.textContent = 'Network error. Please check your connection and try again.';
            formStatus.classList.add('error');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}