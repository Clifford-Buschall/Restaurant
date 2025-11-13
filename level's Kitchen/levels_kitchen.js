
const toggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
if (toggle && navLinks) {
    toggle.addEventListener('click', () => navLinks.classList.toggle('show'));
}

const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalOrder = document.getElementById('modal-order');
const modalClose = document.getElementById('modal-close');

function openModal(title, img, price, desc) {
    if (modalTitle) modalTitle.textContent = title + ' — ' + price;
    if (modalImg) modalImg.src = img;
    if (modalDesc) modalDesc.textContent = desc;
    const waNumber = '233598576827';
    if (modalOrder) modalOrder.href = `https://wa.me/${waNumber}?text=${encodeURIComponent("I'd like to order: " + title)}`;
    if (modal) modal.classList.add('show');
}

if (modalClose && modal) {
    modalClose.addEventListener('click', () => modal.classList.remove('show'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('show') });
}


document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.querySelectorAll('.tab-panel').forEach(p => p.style.display = 'none');
        const targetPanel = document.getElementById(btn.dataset.tab);
        if (targetPanel) targetPanel.style.display = 'block';
    })
})


function submitContact(e) {
    e.preventDefault();
    const name = document.getElementById('c-name') ? document.getElementById('c-name').value : '';
    const email = document.getElementById('c-email') ? document.getElementById('c-email').value : '';
    const message = document.getElementById('c-message') ? document.getElementById('c-message').value : '';
    const subject = encodeURIComponent('Website contact from ' + name);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:info@levelskitchen.com?subject=${subject}&body=${body}`;
}


document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        const id = href.substring(1);
        if (!id) return;
        const target = document.getElementById(id);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            if (navLinks && navLinks.classList.contains('show')) navLinks.classList.remove('show');
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    })
});
