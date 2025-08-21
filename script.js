document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('trainingEvaluationForm');
    const submitBtn = form.querySelector('.submit-btn');
    const spinner = submitBtn.querySelector('.fa-spinner');
    const thankYouMessage = document.getElementById('thankYouMessage');
    const tabs = ['info', 'treinamento', 'material', 'instrutor', 'autoavaliacao'];
    let currentTabIndex = 0;

    // Show the current tab
    function showTab(index) {
        const tabContents = document.querySelectorAll('.tab-content');
        tabContents.forEach((content, i) => {
            content.classList.toggle('active', i === index);
        });
    }

    // Validate required fields in the current tab
    function validateTab(tabId) {
        const tab = document.getElementById(tabId);
        if (!tab) return false;

        const requiredInputs = tab.querySelectorAll('input[required], select[required]');
        for (const input of requiredInputs) {
            if (input.type === 'radio') {
                const radioGroup = tab.querySelector(`input[name="${input.name}"]:checked`);
                if (!radioGroup) return false;
            } else if (!input.value.trim()) {
                return false;
            }
        }
        return true;
    }

    // Handle next button click
    document.querySelectorAll('.next-btn').forEach(button => {
        button.addEventListener('click', () => {
            const nextTab = button.getAttribute('data-tab');
            const currentTab = tabs[currentTabIndex];
            if (validateTab(currentTab)) {
                const nextIndex = tabs.indexOf(nextTab);
                if (nextIndex !== -1) {
                    currentTabIndex = nextIndex;
                    showTab(currentTabIndex);
                }
            } else {
                alert('Por favor, preencha todos os campos obrigatórios antes de prosseguir.');
            }
        });
    });

    // Handle previous button click
    document.querySelectorAll('.prev-btn').forEach(button => {
        button.addEventListener('click', () => {
            const prevTab = button.getAttribute('data-tab');
            const prevIndex = tabs.indexOf(prevTab);
            if (prevIndex !== -1) {
                currentTabIndex = prevIndex;
                showTab(currentTabIndex);
            }
        });
    });

    // Handle form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!validateTab('autoavaliacao')) {
            alert('Por favor, preencha todos os campos obrigatórios antes de enviar.');
            return;
        }

        submitBtn.disabled = true;
        spinner.style.display = 'inline-block';

        const formData = new FormData(form);
        try {
            const response = await fetch('https://api.sheetmonkey.io/form/idKcZD9u6rigDPsrkTjrjF', {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                form.style.display = 'none';
                thankYouMessage.style.display = 'block';
                setTimeout(() => {
                    window.location.reload();
                }, 2000);
            } else {
                alert('Erro ao enviar a avaliação. Por favor, tente novamente.');
            }
        } catch (error) {
            alert('Erro ao enviar a avaliação. Verifique sua conexão e tente novamente.');
        } finally {
            submitBtn.disabled = false;
            spinner.style.display = 'none';
        }
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const menu = document.getElementById('menu');
    mobileMenuBtn.addEventListener('click', () => {
        menu.classList.toggle('show');
    });

    // Initialize the first tab
    showTab(currentTabIndex);
});