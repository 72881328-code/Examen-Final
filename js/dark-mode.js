
document.addEventListener('DOMContentLoaded', function() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;
    
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    const savedMode = localStorage.getItem('theme-mode');
    
    if (savedMode === 'dark' || (!savedMode && prefersDarkScheme.matches)) {
        enableDarkMode();
        if (darkModeToggle) darkModeToggle.checked = true;
    } else {
        enableLightMode();
    }
    
    if (darkModeToggle) {
        darkModeToggle.addEventListener('change', function() {
            if (this.checked) {
                enableDarkMode();
            } else {
                enableLightMode();
            }
        });
    }
    
    function updateModeIcon() {
        const modeIcon = document.querySelector('.mode-icon');
        if (modeIcon) {
            if (body.classList.contains('dark-mode')) {
                modeIcon.classList.remove('fa-moon');
                modeIcon.classList.add('fa-sun');
            } else {
                modeIcon.classList.remove('fa-sun');
                modeIcon.classList.add('fa-moon');
            }
        }
    }
    
    function enableDarkMode() {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        localStorage.setItem('theme-mode', 'dark');
        updateModeIcon();
        
        updateMetaThemeColor();
        
        document.dispatchEvent(new CustomEvent('themeChanged', { detail: 'dark' }));
    }
    
    function enableLightMode() {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        localStorage.setItem('theme-mode', 'light');
        updateModeIcon();
        
        updateMetaThemeColor();
        
        document.dispatchEvent(new CustomEvent('themeChanged', { detail: 'light' }));
    }
    
    function updateMetaThemeColor() {
        let metaThemeColor = document.querySelector('meta[name="theme-color"]');
        
        if (!metaThemeColor) {
            metaThemeColor = document.createElement('meta');
            metaThemeColor.name = 'theme-color';
            document.head.appendChild(metaThemeColor);
        }
        
        if (body.classList.contains('dark-mode')) {
            metaThemeColor.content = '#1a1a2e'; 
        } else {
            metaThemeColor.content = '#1e3a8a'; 
        }
    }
    
    prefersDarkScheme.addEventListener('change', function(e) {
        if (!localStorage.getItem('theme-mode')) {
            if (e.matches) {
                enableDarkMode();
                if (darkModeToggle) darkModeToggle.checked = true;
            } else {
                enableLightMode();
                if (darkModeToggle) darkModeToggle.checked = false;
            }
        }
    });
    

    function updateBootstrapComponents() {

        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            if (body.classList.contains('dark-mode')) {
                card.classList.add('bg-dark', 'text-white');
                card.classList.remove('bg-light');
            } else {
                card.classList.remove('bg-dark', 'text-white');
                card.classList.add('bg-light');
            }
        });
    }
    
    updateBootstrapComponents();
    updateMetaThemeColor();

    document.addEventListener('themeChanged', function() {
        updateBootstrapComponents();
    });
});