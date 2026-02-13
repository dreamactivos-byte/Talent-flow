// Toggle Sidebar (Mobile)
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

// Toggle Mobile Search Overlay
function toggleMobileSearch() {
    const searchOverlay = document.getElementById('mobileSearch');
    searchOverlay.classList.toggle('active');
}

// Handle Sidebar Navigation Clicks
function handleNavClick(element, page) {
    // Remove active class from all nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    // Add active class to clicked nav item
    element.classList.add('active');

    // Load content for the selected page
    const appContainer = document.querySelector('.app-container');
    let content = '';

    switch(page) {
        case 'dashboard':
            content = `<h2>Dashboard</h2>
                       <p>Bem-vindo ao TalentFlow! Aqui você pode acompanhar métricas e estatísticas.</p>`;
            break;
        case 'jobs':
            content = `<h2>Vagas</h2>
                       <p>Lista de vagas disponíveis:</p>
                       <ul>
                         <li>Desenvolvedor Frontend</li>
                         <li>Analista de Marketing</li>
                         <li>Gerente de Projetos</li>
                       </ul>`;
            break;
        default:
            content = `<h2>Página não encontrada</h2>`;
    }

    // Atualiza conteúdo principal
    let mainContent = document.querySelector('.main-content');
    if(!mainContent) {
        mainContent = document.createElement('div');
        mainContent.classList.add('main-content');
        appContainer.appendChild(mainContent);
    }
    mainContent.innerHTML = content;

    // Fechar sidebar se estiver no mobile
    const sidebar = document.getElementById('sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
}

// Optional: Close sidebar if clicked outside
document.querySelector('.sidebar-overlay').addEventListener('click', toggleSidebar);