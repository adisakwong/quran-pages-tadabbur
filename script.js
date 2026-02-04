document.addEventListener('DOMContentLoaded', () => {
    // State
    const state = {
        currentPage: 1,
        maxPages: 604,
        urlTemplate: localStorage.getItem('quran_url_template') || 'https://raw.githubusercontent.com/QuranHub/quran-pages-images/main/ayat/tajweed/{id}.png',
        padding: localStorage.getItem('quran_padding') || '0', // '0', '3', 'custom'
        activeTab: 'mushaf'
    };

    // Elements
    const imgElement = document.getElementById('quran-image');
    const loadingElement = document.getElementById('loading');
    const errorElement = document.getElementById('error-message');
    const tadabburFrame = document.getElementById('tadabbur-frame'); // New Element
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const pageInput = document.getElementById('page-input');
    const pageSlider = document.getElementById('page-slider');
    const totalCount = document.getElementById('total-count');
    const retryBtn = document.getElementById('retry-btn');

    // Settings Elements
    const settingsBtn = document.getElementById('settings-btn');
    const settingsModal = document.getElementById('settings-modal');
    const closeModal = document.getElementById('close-modal');
    const saveSettingsFn = document.getElementById('save-settings');
    const urlInput = document.getElementById('url-template');
    const paddingSelect = document.getElementById('padding-select');

    // Initialize
    function init() {
        // Load settings from local storage if any
        urlInput.value = state.urlTemplate;
        paddingSelect.value = state.padding;

        updateUI();
        loadContent(); // Changed from loadImage

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') prevPage();
            if (e.key === 'ArrowRight') nextPage();
        });
    }

    // Core Logic
    function getFormattedId(num) {
        const padding = parseInt(state.padding);
        if (padding === 0) return num.toString();
        return num.toString().padStart(padding, '0');
    }

    function constructUrl(pageNum) {
        const id = getFormattedId(pageNum);
        return state.urlTemplate.replace('{id}', id);
    }

    function loadContent() {
        if (state.activeTab === 'mushaf') {
            loadImage();
        } else if (state.activeTab === 'tadabbur') {
            loadTadabbur();
        }
    }

    function loadTadabbur() {
        // Assuming files are named 1.pdf, 2.pdf... relative to project root or in a specific folder
        const pdfPath = `tadabbur-pages/${state.currentPage}.pdf`;
        tadabburFrame.src = pdfPath;
    }

    function loadImage() {
        const url = constructUrl(state.currentPage);

        // Show loading, hide others
        loadingElement.classList.remove('hidden');
        errorElement.classList.add('hidden');
        imgElement.classList.remove('loaded');
        imgElement.style.opacity = '0.5'; // dimmed while loading

        // Create new image object to preload
        const newImg = new Image();
        newImg.onload = () => {
            imgElement.src = url;
            loadingElement.classList.add('hidden');
            imgElement.classList.add('loaded');
            imgElement.style.opacity = '1';
        };
        newImg.onerror = () => {
            loadingElement.classList.add('hidden');
            errorElement.classList.remove('hidden');
            imgElement.style.opacity = '0';
        };
        newImg.src = url;
    }

    function updateUI() {
        pageInput.value = state.currentPage;
        pageSlider.value = state.currentPage;
    }

    function goToPage(num) {
        let n = parseInt(num);
        if (isNaN(n)) n = 1;
        if (n < 1) n = 1;
        if (n > state.maxPages) n = state.maxPages;

        if (state.currentPage !== n) {
            state.currentPage = n;
            updateUI();
            loadContent(); // Changed from loadImage
        }
    }

    function nextPage() {
        if (state.currentPage < state.maxPages) goToPage(state.currentPage + 1);
    }

    function prevPage() {
        if (state.currentPage > 1) goToPage(state.currentPage - 1);
    }

    // Event Listeners
    prevBtn.addEventListener('click', prevPage);
    nextBtn.addEventListener('click', nextPage);

    pageInput.addEventListener('change', (e) => goToPage(e.target.value));
    pageSlider.addEventListener('input', (e) => {
        // Real-time update of number input
        pageInput.value = e.target.value;
    });
    pageSlider.addEventListener('change', (e) => {
        // Commit change
        goToPage(e.target.value);
    });

    retryBtn.addEventListener('click', loadContent); // Changed from loadImage

    // Settings
    settingsBtn.addEventListener('click', () => settingsModal.classList.remove('hidden'));
    closeModal.addEventListener('click', () => settingsModal.classList.add('hidden'));

    // Close modal on click outside
    settingsModal.addEventListener('click', (e) => {
        if (e.target === settingsModal) settingsModal.classList.add('hidden');
    });

    saveSettingsFn.addEventListener('click', () => {
        state.urlTemplate = urlInput.value;
        state.padding = paddingSelect.value;

        localStorage.setItem('quran_url_template', state.urlTemplate);
        localStorage.setItem('quran_padding', state.padding);

        settingsModal.classList.add('hidden');
        loadContent(); // Changed from loadImage
    });

    // Tab Logic
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked tab and corresponding content
            tab.classList.add('active');
            const targetId = tab.getAttribute('data-tab');
            document.getElementById(targetId).classList.add('active');

            // Update State activeTab
            state.activeTab = targetId;
            loadContent();
        });
    });

    // Start
    init();
});
