/**
 * CharacterBuildDnDTools — Main JavaScript
 * Handles sidebar toggle, collapsible menus, shared sidebar loading, and active page highlighting.
 */

// ============================================
// Sidebar Loader (Shared Component)
// ============================================

/**
 * Loads the shared sidebar HTML partial into the page.
 * Uses fetch() to load sidebar.html and injects it into #sidebar-container.
 */
async function loadSidebar() {
  const container = document.getElementById('sidebar-container');
  if (!container) return;

  // Determine the base path relative to the current page
  const basePath = getBasePath();
  
  try {
    const response = await fetch(`${basePath}src/components/sidebar.html`);
    if (!response.ok) throw new Error(`Failed to load sidebar: ${response.status}`);
    
    let html = await response.text();
    
    // Replace {{BASE}} placeholders with the correct base path
    html = html.replaceAll('{{BASE}}', basePath);
    
    container.innerHTML = html;
    
    // Initialize sidebar features after loading
    initSidebarToggle();
    initCollapsibleSections();
    highlightActiveLink();
  } catch (error) {
    console.error('Error loading sidebar:', error);
  }
}

/**
 * Determines the base path to the project root based on the current page URL.
 * e.g., /rules/classes/barbarian.html → "../../"
 *       /rules/feats.html → "../"
 *       /index.html → "./"
 */
function getBasePath() {
  const path = window.location.pathname;
  
  // Count directory depth from root
  // Remove the base path (for GitHub Pages deployment)
  const base = document.querySelector('base')?.getAttribute('href') || '/';
  let relativePath = path.replace(base, '');
  
  // Remove leading slash and filename
  relativePath = relativePath.replace(/^\//, '').replace(/[^/]*$/, '');
  
  if (!relativePath) return './';
  
  const depth = relativePath.split('/').filter(Boolean).length;
  return '../'.repeat(depth);
}

// ============================================
// Mobile Sidebar Toggle
// ============================================

function initSidebarToggle() {
  const toggleBtn = document.getElementById('sidebar-toggle');
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.getElementById('sidebar-overlay');

  if (!toggleBtn || !sidebar) return;

  toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay?.classList.toggle('active');
    toggleBtn.setAttribute('aria-expanded', sidebar.classList.contains('open'));
  });

  // Close sidebar when clicking overlay
  overlay?.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
    toggleBtn.setAttribute('aria-expanded', 'false');
  });

  // Close sidebar on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) {
      sidebar.classList.remove('open');
      overlay?.classList.remove('active');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

// ============================================
// Collapsible Navigation Sections
// ============================================

function initCollapsibleSections() {
  const sectionTitles = document.querySelectorAll('.nav-section-title');
  
  sectionTitles.forEach(title => {
    title.addEventListener('click', () => {
      const linksContainer = title.nextElementSibling;
      
      if (!linksContainer) return;
      
      // Toggle active state on the title
      title.classList.toggle('active');
      
      // Toggle expanded state on the links container
      linksContainer.classList.toggle('expanded');
    });
  });
}

// ============================================
// Active Link Highlighting
// ============================================

function highlightActiveLink() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link, .nav-direct-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    
    // Resolve the link's full path for comparison
    const linkUrl = new URL(href, window.location.href);
    
    if (linkUrl.pathname === currentPath || currentPath.endsWith(linkUrl.pathname.replace(/^\.\//, '').replace(/^\.\.\//, ''))) {
      link.classList.add('active');
      
      // If this link is inside a collapsible section, expand it
      const section = link.closest('.nav-section');
      if (section) {
        const title = section.querySelector('.nav-section-title');
        const links = section.querySelector('.nav-section-links');
        title?.classList.add('active');
        links?.classList.add('expanded');
      }
    }
  });
}

// ============================================
// Feature Block Toggle (Class Pages)
// ============================================

function initFeatureToggles() {
  const featureHeaders = document.querySelectorAll('.feature-header');
  
  featureHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const body = header.nextElementSibling;
      if (!body) return;
      
      body.classList.toggle('expanded');
      
      // Toggle chevron icon
      const chevron = header.querySelector('.feature-chevron');
      if (chevron) {
        chevron.textContent = body.classList.contains('expanded') ? '▾' : '▸';
      }
    });
  });
}

// ============================================
// Initialization
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  loadSidebar();
  initFeatureToggles();
});
