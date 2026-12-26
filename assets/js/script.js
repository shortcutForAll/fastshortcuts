// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');
    
    if (mobileMenuBtn && mobileMenu && mobileMenuOverlay) {
        // Open mobile menu
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.add('active');
            mobileMenuOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        
        // Close mobile menu
        function closeMobileMenu() {
            mobileMenu.classList.remove('active');
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        if (mobileMenuClose) {
            mobileMenuClose.addEventListener('click', closeMobileMenu);
        }
        
        if (mobileMenuOverlay) {
            mobileMenuOverlay.addEventListener('click', closeMobileMenu);
        }
        
        // Close menu when clicking on a link
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeMobileMenu();
            }
        });
    }
});

// Demo Search Animation (for homepage)
function initDemoAnimation() {
    const demoInput = document.querySelector('.demo-search-input');
    const demoMouseCursor = document.querySelector('.demo-mouse-cursor');
    const firstCopyBtn = document.querySelector('.demo-shortcut-item:first-child .demo-copy-btn');
    const firstShortcutItem = document.querySelector('.demo-shortcut-item:first-child');
    
    if (!demoInput) return;
    
    const searchText = "copy line";
    let charIndex = 0;
    
    // Start typing animation after a short delay
    setTimeout(() => {
        demoInput.classList.add('typing');
        
        const typingInterval = setInterval(() => {
            if (charIndex < searchText.length) {
                demoInput.value = searchText.substring(0, charIndex + 1);
                charIndex++;
            } else {
                clearInterval(typingInterval);
                demoInput.classList.remove('typing');
            }
        }, 150); // Type one character every 150ms
    }, 1000); // Wait 1 second before starting
    
    // Show mouse cursor moving to copy button
    if (demoMouseCursor) {
        setTimeout(() => {
            demoMouseCursor.classList.add('moving');
        }, 2300);
    }
    
    // Highlight first item and click copy button
    if (firstShortcutItem && firstCopyBtn) {
        setTimeout(() => {
            firstShortcutItem.classList.add('highlight');
        }, 2500);
        
        setTimeout(() => {
            firstCopyBtn.classList.add('clicked');
            firstCopyBtn.innerHTML = '✓';
            
            // Reset after showing success
            setTimeout(() => {
                firstCopyBtn.classList.remove('clicked');
                firstCopyBtn.innerHTML = '📋';
                firstShortcutItem.classList.remove('highlight');
                
                // Loop the animation
                setTimeout(() => {
                    // Reset input
                    demoInput.value = '';
                    charIndex = 0;
                    initDemoAnimation();
                }, 2000);
            }, 1000);
        }, 3800);
    }
}

// Theme Toggle - REMOVED (Using light theme only)

// Copy to Clipboard
function addCopyButtons() {
    const shortcutItems = document.querySelectorAll('.shortcut-item');
    
    shortcutItems.forEach(item => {
        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-btn';
        copyBtn.innerHTML = '📋 Copy';
        copyBtn.setAttribute('title', 'Copy shortcut');
        
        copyBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            
            const description = item.querySelector('.shortcut-description').textContent;
            const keys = Array.from(item.querySelectorAll('.key'))
                .map(key => key.textContent)
                .join(' + ');
            
            const textToCopy = `${description}: ${keys}`;
            
            navigator.clipboard.writeText(textToCopy).then(() => {
                copyBtn.innerHTML = '✅ Copied!';
                copyBtn.classList.add('copied');
                
                setTimeout(() => {
                    copyBtn.innerHTML = '📋 Copy';
                    copyBtn.classList.remove('copied');
                }, 2000);
            });
        });
        
        const keysContainer = item.querySelector('.shortcut-keys');
        if (keysContainer) {
            keysContainer.appendChild(copyBtn);
        }
    });
}

// Print Page
// PDF Download functionality using jsPDF
function initPDFDownload() {
    const pdfBtn = document.querySelector('.pdf-download-btn');
    if (pdfBtn) {
        pdfBtn.addEventListener('click', async function() {
            // Show loading state
            const originalText = pdfBtn.innerHTML;
            pdfBtn.innerHTML = '⏳';
            pdfBtn.disabled = true;
            
            try {
                // Load jsPDF library dynamically
                if (typeof jspdf === 'undefined') {
                    const script = document.createElement('script');
                    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
                    document.head.appendChild(script);
                    await new Promise(resolve => script.onload = resolve);
                }
                
                const { jsPDF } = window.jspdf;
                const doc = new jsPDF();
                
                // Get page title
                const pageTitle = document.querySelector('.page-title')?.textContent || 'Keyboard Shortcuts';
                
                // Get all shortcuts
                const shortcuts = [];
                document.querySelectorAll('.shortcut-group').forEach(group => {
                    const groupTitle = group.querySelector('.group-title')?.textContent || '';
                    const items = group.querySelectorAll('.shortcut-item');
                    
                    shortcuts.push({ type: 'group', text: groupTitle });
                    
                    items.forEach(item => {
                        const description = item.querySelector('.shortcut-description')?.textContent || '';
                        const keys = Array.from(item.querySelectorAll('.key')).map(k => k.textContent).join(' + ');
                        const platform = item.querySelector('.platform-badge')?.textContent || '';
                        shortcuts.push({ type: 'item', description, keys, platform });
                    });
                });
                
                // Build PDF
                let y = 20;
                doc.setFontSize(20);
                doc.text(pageTitle, 20, y);
                y += 15;
                
                doc.setFontSize(10);
                doc.text('Generated from FastShortcuts.com', 20, y);
                y += 15;
                
                shortcuts.forEach(item => {
                    if (y > 270) {
                        doc.addPage();
                        y = 20;
                    }
                    
                    if (item.type === 'group') {
                        doc.setFontSize(14);
                        doc.setFont(undefined, 'bold');
                        doc.text(item.text, 20, y);
                        y += 10;
                    } else {
                        doc.setFontSize(10);
                        doc.setFont(undefined, 'normal');
                        doc.text(`${item.description}`, 20, y);
                        doc.text(`${item.keys} ${item.platform}`, 120, y);
                        y += 7;
                    }
                });
                
                // Download PDF
                const filename = pageTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase() + '.pdf';
                doc.save(filename);
                
            } catch (error) {
                console.error('PDF generation error:', error);
                alert('Failed to generate PDF. Please try again.');
            } finally {
                pdfBtn.innerHTML = originalText;
                pdfBtn.disabled = false;
            }
        });
    }
}

// Initialize all features
document.addEventListener('DOMContentLoaded', function() {
    addCopyButtons();
    initPDFDownload();
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all category cards and feature items
document.querySelectorAll('.category-card, .feature-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Search functionality for shortcut pages
const searchInput = document.querySelector('.search-input');
if (searchInput) {
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase().trim();
        const shortcutItems = document.querySelectorAll('.shortcut-item');
        const shortcutGroups = document.querySelectorAll('.shortcut-group');
        let visibleCount = 0;

        shortcutGroups.forEach(group => {
            let hasVisibleShortcuts = false;
            const groupItems = group.querySelectorAll('.shortcut-item');

            groupItems.forEach(item => {
                const description = item.querySelector('.shortcut-description').textContent.toLowerCase();
                const keys = Array.from(item.querySelectorAll('.key'))
                    .map(key => key.textContent.toLowerCase())
                    .join(' ');

                if (searchTerm === '' || description.includes(searchTerm) || keys.includes(searchTerm)) {
                    item.style.display = 'flex';
                    hasVisibleShortcuts = true;
                } else {
                    item.style.display = 'none';
                }
            });

            if (hasVisibleShortcuts) {
                group.style.display = 'block';
                visibleCount++;
            } else {
                group.style.display = 'none';
            }
        });

        const noResults = document.querySelector('.no-results');
        if (noResults) {
            noResults.style.display = visibleCount === 0 && searchTerm !== '' ? 'block' : 'none';
        }
    });
}

// Mobile menu toggle (basic implementation)
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });
}

// Initialize demo animation on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDemoAnimation);
} else {
    initDemoAnimation();
}

// Related Shortcuts - Dynamic Population
document.addEventListener('DOMContentLoaded', function() {
    const relatedGrid = document.querySelector('.related-grid');
    
    if (!relatedGrid) return;
    
    // All shortcut pages with metadata (ordered by date - newest first)
    const allShortcuts = [
        {
            name: 'Notepad++',
            path: '../notepad-plus-plus/',
            icon: '../../assets/icons/notepad-plus-plus.svg',
            description: 'Notepad++ Windows shortcuts: Ctrl+Shift+L deletes a line, Ctrl+Q toggles a comment, and Alt+Shift+arrows start column mode.',
            badge: 'New',
            date: '2026-12-26'
        },
        {
            name: 'Qoder',
            path: '../qoder/',
            icon: '../../assets/icons/qoder.svg',
            description: 'Qoder shortcuts: Cmd+N starts a desktop task, Cmd+L opens IDE chat, and the JetBrains plugin uses Cmd+Shift+L.',
            badge: 'New',
            date: '2026-12-19'
        },
        {
            name: 'Kilo Desktop',
            path: '../kilo-desktop/',
            icon: '../../assets/icons/kilo-desktop.svg',
            description: 'Kilo Desktop shortcuts: Cmd+L focuses chat on Mac, Ctrl+Shift+L does that on Windows, and Shift+Tab switches agents.',
            badge: 'New',
            date: '2026-12-12'
        },
        {
            name: 'T3 Code',
            path: '../t3-code/',
            icon: '../../assets/icons/t3-code.svg',
            description: 'T3 Code shortcuts: Ctrl/Cmd+K opens the palette, Ctrl/Cmd+Shift+Enter sends a queued turn, and Shift+Enter inserts a newline.',
            badge: 'New',
            date: '2026-12-06'
        },
        {
            name: 'Kiro',
            path: '../kiro/',
            icon: '../../assets/icons/kiro.svg',
            description: 'Kiro IDE and CLI shortcuts: Ctrl/Cmd+L opens chat, Shift+Tab enters plan mode, and Ctrl+J inserts a newline.',
            badge: 'New',
            date: '2026-11-27'
        },
        {
            name: 'Trae IDE',
            path: '../trae/',
            icon: '../../assets/icons/trae.svg',
            description: 'Trae IDE shortcuts: Ctrl/Cmd+U opens chat, Ctrl/Cmd+I inline AI, Tab accepts Cue, Ctrl+Alt+/ shows SOLO tools.',
            badge: 'New',
            date: '2026-11-14'
        },
        {
            name: 'Snipping Tool',
            path: '../snipping-tool/',
            icon: '../../assets/icons/snipping-tool.svg',
            description: 'Snipping Tool shortcuts: Win+Shift+S snips on Windows. On Mac, Command-Shift-4 snips a region and Command-Shift-5 opens Screenshot.',
            badge: 'New',
            date: '2026-11-06'
        },
        {
            name: 'DeepSeek Harness',
            path: '../deepseek-harness/',
            icon: '../../assets/icons/deepseek-harness.svg',
            description: 'DeepSeek Harness shortcuts: Enter steers or queues, Cmd/Ctrl+Enter does the other, and Esc Esc stops the turn.',
            badge: 'New',
            date: '2026-11-01'
        },
        {
            name: 'Devin Desktop',
            path: '../devin-desktop/',
            icon: '../../assets/icons/devin-desktop.svg',
            description: 'Devin Desktop shortcuts: Enter steers a running turn, Cmd/Ctrl+Enter queues it, and Cmd/Ctrl+K opens the Agent Window palette.',
            badge: 'New',
            date: '2026-10-25'
        },
        {
            name: 'Tesseract',
            path: '../tesseract/',
            icon: '../../assets/icons/tesseract.svg',
            description: 'Tesseract AI agent app shortcuts for Mac, Windows and Linux: Cmd/Ctrl+P menu, Spotlight over any app, Shift+Tab modes, voice guide, and paste history.',
            badge: 'New',
            date: '2026-10-18'
        },
        {
            name: 'Dia Browser',
            path: '../dia/',
            icon: '../../assets/icons/dia.svg',
            description: 'Dia browser shortcuts for Windows and Mac: Ctrl/Cmd+E Chat, command bar, Focus Mode, pinned tabs, profiles, split view, and copy URL as Markdown.',
            badge: 'New',
            date: '2026-10-10'
        },
        {
            name: 'Grok Build',
            path: '../grok-build/',
            icon: '../../assets/icons/grok-build.svg',
            description: 'Grok Build TUI shortcuts: Ctrl+. help, Shift+Tab modes, vim scrollback, interject keys, sessions, and VS Code / Cursor terminal overrides.',
            badge: 'New',
            date: '2026-10-02'
        },
        {
            name: 'CapCut',
            path: '../capcut/',
            icon: '../../assets/icons/capcut.svg',
            description: 'CapCut desktop shortcuts for Windows and Mac: Ctrl/Cmd+B split, Q and W trim, Space, Shift+Z, and the in-app shortcut panel.',
            badge: 'New',
            date: '2026-09-27'
        },
        {
            name: 'Muse Code',
            path: '../muse-code/',
            icon: '../../assets/icons/muse-code.svg',
            description: 'Muse Code keymap: Enter vs Alt+Enter, Esc vs /stop, double-Esc rewind, slash commands, /plan skill, and /keymap on Windows, Mac, and Linux.',
            badge: 'New',
            date: '2026-09-19'
        },
        {
            name: 'Zen Browser',
            path: '../zen-browser/',
            icon: '../../assets/icons/zen-browser.svg',
            description: 'Zen Browser shortcuts for Compact Mode, Workspaces, Split View, Glance, copy URL as Markdown, and remapping on Windows, Mac, and Linux.',
            badge: 'New',
            date: '2026-09-10'
        },
        {
            name: 'Warp',
            path: '../warp/',
            icon: '../../assets/icons/warp.svg',
            description: 'Warp terminal shortcuts for Mac, Windows and Linux: panes, blocks, command palette, Warp Drive, input editor, and keybindings.yaml customization.',
            badge: 'New',
            date: '2026-09-02'
        },
        {
            name: 'OpenCode',
            path: '../opencode/',
            icon: '../../assets/icons/opencode.svg',
            description: 'OpenCode TUI keybinds: Ctrl+X leader key, Ctrl+P command palette, slash commands, sessions, agents, and tui.json customization.',
            badge: 'New',
            date: '2026-08-29'
        },
        {
            name: 'Codex',
            path: '../codex/',
            icon: '../../assets/icons/codex.svg',
            description: 'OpenAI Codex shortcuts for the CLI TUI, slash commands, and ChatGPT desktop workspace — file search, review, terminal, and agent controls.',
            badge: 'New',
            date: '2026-08-23'
        },
        {
            name: 'Obsidian',
            path: '../obsidian/',
            icon: '../../assets/icons/obsidian.svg',
            description: 'Obsidian hotkeys for command palette, quick switcher, graph, search, markdown, checklists, and Settings → Hotkeys on Windows and Mac.',
            badge: 'New',
            date: '2026-08-23'
        },
        {
            name: 'Comet Browser',
            path: '../comet/',
            icon: '../../assets/icons/comet.svg',
            description: 'Perplexity Comet shortcuts: Alt+A Assistant, Alt+S summarize page, Alt+Shift+V Voice Mode, and slash-command automations.',
            badge: 'New',
            date: '2026-08-15'
        },
        {
            name: 'Gemini',
            path: '../gemini/',
            icon: '../../assets/icons/gemini.svg',
            description: 'Google Gemini shortcuts for the web app, Mac desktop app (Option+Space, Fn dictation), and Gemini in Chrome (Alt+G / Ctrl+G).',
            badge: 'New',
            date: '2026-08-08'
        },
        {
            name: 'Google Antigravity',
            path: '../antigravity/',
            icon: '../../assets/icons/antigravity.svg',
            description: 'Google Antigravity shortcuts for the agent panel, Agent Manager, inline AI, command palette, editor, terminal, and Git.',
            badge: 'New',
            date: '2026-08-01'
        },
        {
            name: 'Ghostty',
            path: '../ghostty/',
            icon: '../../assets/icons/ghostty.svg',
            description: 'Ghostty terminal shortcuts for Mac and Linux: tabs, splits, clipboard, scrollback, font size, and config reload.',
            badge: 'New',
            date: '2026-07-18'
        },
        {
            name: 'Zed Editor',
            path: '../zed/',
            icon: '../../assets/icons/zed.svg',
            description: 'Zed Editor shortcuts for AI Agent, file finder, terminal, git, panels, and VS Code–compatible editing.',
            badge: 'New',
            date: '2026-06-13'
        },
        {
            name: 'Raycast',
            path: '../raycast/',
            icon: '../../assets/icons/raycast.svg',
            description: 'Raycast shortcuts for Mac and Windows: open launcher, Action Panel, Root Search, AI Chat, favorites, and hotkeys.',
            badge: 'New',
            date: '2026-07-11'
        },
        {
            name: 'Linear',
            path: '../linear/',
            icon: '../../assets/icons/linear.svg',
            description: 'Linear keyboard shortcuts for issue creation, G-key navigation, status, priority, cycles, filters, and the Cmd+K command menu.',
            badge: 'New',
            date: '2026-06-21'
        },
        {
            name: 'GitHub Copilot',
            path: '../github-copilot/',
            icon: '../../assets/icons/github-copilot.svg',
            description: 'All GitHub Copilot shortcuts — Tab to accept, Ctrl+I Inline Chat, Chat view, Quick Chat, Edits, Agent mode, voice, slash commands for VS Code, JetBrains and Visual Studio.',
            badge: 'New',
            date: '2026-06-05'
        },
        {
            name: 'Claude',
            path: '../claude/',
            icon: '../../assets/icons/claude.svg',
            description: 'Claude.ai web and Claude Desktop shortcuts (Mac/Windows) — new chat, search palette (Cmd/Ctrl+K), Artifacts, Projects, voice mode, slash commands, and 300+ keys.',
            badge: 'New',
            date: '2026-05-23'
        },
        {
            name: 'ChatGPT',
            path: '../chatgpt/',
            icon: '../../assets/icons/chatgpt.svg',
            description: 'ChatGPT shortcuts for the web app and Mac/Windows desktop apps — Ctrl+/ panel, new chat, copy responses, code blocks, voice mode, and 100+ keys.',
            badge: 'New',
            date: '2026-05-16'
        },
        {
            name: 'Windsurf',
            path: '../windsurf/',
            icon: '../../assets/icons/windsurf.svg',
            description: 'Windsurf IDE shortcuts for Cascade, Command (Ctrl/Cmd+I), Tab completions, terminal AI, and VS Code–compatible editing.',
            badge: 'New',
            date: '2026-05-10'
        },
        {
            name: 'Cursor Agent Mode',
            path: '../cursor-agent-mode/',
            icon: '../../assets/icons/cursor.svg',
            description: 'Cursor Agent mode shortcuts for chat controls, model switching, context injection, and apply/reject flows.',
            badge: 'New',
            date: '2026-05-06'
        },
        {
            name: 'Perplexity',
            path: '../perplexity/',
            icon: '../../assets/icons/perplexity.svg',
            description: 'Perplexity shortcuts for search, follow-ups, source checks, thread navigation, and prompt commands.',
            badge: 'New',
            date: '2026-05-01'
        },
        {
            name: 'Claude Code',
            path: '../claude-code/',
            icon: '../../assets/icons/claude-code.svg',
            description: 'Claude Code shortcuts for terminal control, prompt editing, history search, and slash commands.',
            badge: 'New',
            date: '2026-04-25'
        },
        {
            name: 'Cursor',
            path: '../cursor/',
            icon: '../../assets/icons/cursor.svg',
            description: 'Cursor AI editor shortcuts for chat, Agent, inline edit, terminal, and VS Code-compatible editing.',
            badge: 'New',
            date: '2026-04-18'
        },
        {
            name: 'Google Sheets',
            path: '../google-sheets/',
            icon: '../../assets/icons/google-sheets.svg',
            description: 'Master Google Sheets shortcuts for formulas, formatting, navigation, and data filtering.',
            badge: 'New',
            date: '2026-03-31'
        },
        {
            name: 'Discord',
            path: '../discord/',
            icon: '../../assets/icons/discord.svg',
            description: 'Navigate Discord faster with Quick Switcher, voice controls, search, and formatting shortcuts for desktop and browser.',
            badge: 'New',
            date: '2026-03-28'
        },
        {
            name: 'Photoshop',
            path: '../photoshop/',
            icon: '../../assets/icons/photoshop.svg',
            description: 'Master Adobe Photoshop with 70+ essential keyboard shortcuts for faster photo editing and design workflows.',
            badge: 'New',
            date: '2024-12-06'
        },
        {
            name: 'Sublime Text',
            path: '../sublime/',
            icon: '../../assets/icons/sublime.svg',
            description: 'Boost productivity with Sublime Text shortcuts for editing, navigation, and multi-cursor operations.',
            badge: 'Popular',
            date: '2024-11-29'
        },
        {
            name: 'IntelliJ IDEA',
            path: '../intellij/',
            icon: '../../assets/icons/intellij.svg',
            description: 'Speed up Java development with IntelliJ IDEA keyboard shortcuts for coding, debugging, and refactoring.',
            badge: 'Developer',
            date: '2024-11-29'
        },
        {
            name: 'Chrome',
            path: '../chrome/',
            icon: '../../assets/icons/chrome.svg',
            description: 'Navigate faster with Chrome browser shortcuts for tabs, bookmarks, and developer tools.',
            badge: 'Essential',
            date: '2024-11-29'
        },
        {
            name: 'Mac',
            path: '../mac/',
            icon: '../../assets/icons/mac.svg',
            description: 'Master macOS with essential keyboard shortcuts for Finder, Spotlight, Mission Control, and more.',
            badge: 'System',
            date: '2024-11-28'
        },
        {
            name: 'Windows',
            path: '../windows/',
            icon: '../../assets/icons/windows.svg',
            description: 'Increase Windows productivity with shortcuts for taskbar, File Explorer, virtual desktops, and more.',
            badge: 'System',
            date: '2024-11-28'
        },
        {
            name: 'VS Code',
            path: '../vscode/',
            icon: '../../assets/icons/vscode.svg',
            description: 'Code faster with VS Code shortcuts for editing, debugging, Git integration, and extensions.',
            badge: 'Developer',
            date: '2024-11-28'
        }
    ];
    
    // Get current page
    const currentPath = window.location.pathname;
    const currentPageName = currentPath.split('/').filter(p => p).pop() || currentPath.split('/').slice(-2, -1)[0];
    
    // Filter out current page and get 3 latest shortcuts
    const relatedShortcuts = allShortcuts
        .filter(shortcut => {
            const shortcutName = shortcut.path.split('/').filter(p => p).pop();
            return shortcutName !== currentPageName;
        })
        .slice(0, 3); // Get first 3 (already sorted by date, newest first)
    
    // Populate the grid
    relatedShortcuts.forEach(shortcut => {
        const card = document.createElement('a');
        card.href = shortcut.path;
        card.className = 'related-card';
        
        card.innerHTML = `
            <div class="related-card-icon">
                <img src="${shortcut.icon}" alt="${shortcut.name}" style="width: 100%; height: 100%; object-fit: contain;">
            </div>
            <span class="related-card-badge">${shortcut.badge}</span>
            <h3>${shortcut.name} Shortcuts</h3>
            <p>${shortcut.description}</p>
            <span class="related-card-cta">Explore ${shortcut.name}</span>
        `;
        
        relatedGrid.appendChild(card);
    });
});

// Platform Tabs functionality
document.addEventListener('DOMContentLoaded', function() {
    const platformTabs = document.querySelectorAll('.platform-tab');
    
    if (platformTabs.length > 0) {
        // Add has-platform-tabs class to body
        document.body.classList.add('has-platform-tabs');
        
        platformTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const platform = this.getAttribute('data-platform');
                
                // Remove active class from all tabs
                platformTabs.forEach(t => t.classList.remove('active'));
                
                // Add active class to clicked tab
                this.classList.add('active');
                
                // Hide all platform content
                document.querySelectorAll('.platform-content').forEach(content => {
                    content.classList.remove('active');
                });
                
                // Show selected platform content
                const selectedContent = document.getElementById(platform + '-shortcuts');
                if (selectedContent) {
                    selectedContent.classList.add('active');
                }
                
                // Store preference in localStorage
                localStorage.setItem('preferredPlatform', platform);
            });
        });
        
        // Load saved preference or default to Windows
        const savedPlatform = localStorage.getItem('preferredPlatform') || 'windows';
        const savedTab = document.querySelector(`[data-platform="${savedPlatform}"]`);
        if (savedTab) {
            savedTab.click();
        } else {
            // Fallback to first tab
            platformTabs[0].click();
        }
    }
});
