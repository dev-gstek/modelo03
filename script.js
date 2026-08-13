document.addEventListener('DOMContentLoaded', () => {
    // Header Scroll Effect
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileMenuIcon = document.querySelector('.mobile-menu-icon');
    const navList = document.querySelector('.nav-list');
    
    if (mobileMenuIcon) {
        mobileMenuIcon.addEventListener('click', () => {
            navList.classList.toggle('active');
            const icon = mobileMenuIcon.querySelector('i');
            if (navList.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu on link click
    const navLinks = document.querySelectorAll('.nav-list a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navList.classList.contains('active')) {
                navList.classList.remove('active');
                const icon = mobileMenuIcon.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // Form Handling and Masks
    const phoneInput = document.getElementById('phone');
    const billInput = document.getElementById('bill');
    const quoteForm = document.getElementById('quote-form');
    const formStatus = document.getElementById('form-status');

    // Phone Mask (BR: (00) 00000-0000)
    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 11) value = value.slice(0, 11);
            
            if (value.length > 2) {
                value = `(${value.slice(0,2)}) ${value.slice(2)}`;
            }
            if (value.length > 10) {
                value = `${value.slice(0,10)}-${value.slice(10)}`;
            } else if (value.length > 9) {
                // Formatting for 8 digit numbers
                value = `${value.slice(0,9)}-${value.slice(9)}`;
            }
            
            e.target.value = value;
        });
    }

    // Currency Mask for Bill
    if (billInput) {
        billInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            value = (value / 100).toFixed(2) + '';
            value = value.replace(".", ",");
            value = value.replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1.");
            e.target.value = value === '0,00' ? '' : 'R$ ' + value;
        });
    }

    // Form Submit Redirect to WhatsApp
    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = quoteForm.querySelector('button[type="submit"]');
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const bill = document.getElementById('bill').value;
            
            // Format WhatsApp Message
            const message = `Olá, gostaria de solicitar um orçamento de energia solar.%0A%0A*Nome:* ${name}%0A*E-mail:* ${email}%0A*Telefone:* ${phone}%0A*Valor médio da conta:* ${bill}`;
            const whatsappNumber = "5562996039898";
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
            
            // Disable button and show loading
            submitBtn.disabled = true;
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Redirecionando...';
            
            // Redirect to WhatsApp
            setTimeout(() => {
                window.open(whatsappUrl, '_blank');
                
                // Reset form
                quoteForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }, 500);
        });
    }
});
