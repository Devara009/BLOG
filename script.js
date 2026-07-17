// Premium Data Model Store with Dynamic Image Mappings
const blogPosts = [
    {
        title: "Architecting the Future: The Rise of Glassmorphism UI",
        category: "design",
        desc: "Explore the complex aesthetics behind sleek blurred elements, modern depth layers, and interactive color palettes sweeping next-gen interfaces.",
        date: "July 12, 2026",
        readTime: "5 min read",
        imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
        gradient: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)"
    },
    {
        title: "Mastering Asynchronous JS Engines Performance",
        category: "tech",
        desc: "An in-depth breakdown of execution loops, memory heaps, and asynchronous scheduling algorithms within high-volume applications.",
        date: "June 28, 2026",
        readTime: "8 min read",
        imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
        gradient: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)"
    },
    {
        title: "Navigating Open Source Contributions Internationally",
        category: "career",
        desc: "Practical career blueprints detailing how code validation workflows scale dynamically within open-source remote environments.",
        date: "May 14, 2026",
        readTime: "4 min read",
        imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
        gradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)"
    },
    {
        title: "Cinematic Narratives Analysis Portfolio",
        category: "entertainment",
        desc: `Strategic reviews of culturally significant screenplays and narrative architectures:
• <b>Salaar</b>: In the dystopian, crime-ridden city-state of Khansaar, a loyalty-bound warrior named Deva fights to secure his childhood friend's throne against ruthless power-hungry clans. It is an intense saga of deep brotherhood, dark political conspiracies, and explosive high-stakes action.
• <b>Spider-Man: Brand New Day</b>: After world-altering events reset his reality, Peter Parker navigates a clean slate in New York City with a fresh roster of threats and dynamic personal challenges. This arc strips the wall-crawler down to his roots, capturing the core, gritty essence of street-level heroism.
• <b>Avengers: Infinity War</b>: Earth's mightiest heroes and the Guardians of the Galaxy unite in a desperate, cross-cosmic race to stop Thanos from collecting all six Infinity Stones. It stands as a brilliant masterclass in dramatic tension, culminating in a devastating, universe-altering climax.
• <b>Loki</b>: Plucked from his timeline after escaping with the Tesseract, the God of Mischief is forced to collaborate with the mysterious Time Variance Authority. This mind-bending cosmic journey explores identity, freewill, and complex timeline-branching architectures.
• <b>The Sheep Detectives</b>: When an endearing shepherd is mysteriously found dead in a quiet pasture, his exceptionally clever flock of sheep takes it upon themselves to solve the crime. Leveraging the mystery novels he read to them, they venture into the confusing human world to hunt down the true culprit.
• <b>The Big Short</b>: A group of eccentric, highly opportunistic financial opportunists predict the impending collapse of the US housing market and decide to bet against the entire economy. It is a fast-paced, fiercely witty breakdown of systematic greed, intricate banking loops, and corporate oversight.`,
        date: "June 15, 2026",
        readTime: "6 min read",
        imageUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
        gradient: "linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)"
    },
    {
        title: "Strategic Technical Operations Tracker",
        category: "goals",
        desc: "Real-time interactive matrix mapped against core infrastructure objectives, distributed system protocols, and operational assessments.",
        date: "July 16, 2026",
        readTime: "Live Status",
        isGoalsTracker: true,
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
        gradient: "linear-gradient(135deg, #d946ef 0%, #8b5cf6 100%)",
        items: [
            { text: "Complete Advanced Digital Logic & Process Control layouts", completed: true },
            { text: "Implement distributed process synchronization routines using advanced semaphores", completed: true },
            { text: "Design high-throughput custom memory management allocation simulations", completed: false },
            { text: "Build automated edge-case deadlocking prevention structures inside microkernels", completed: false },
            { text: "Deploy thread-safe custom process scheduling algorithms in multi-threaded Java environments", completed: false },
            { text: "Formulate concrete mathematical proofs for structural context-free Turing Machines", completed: false },
            { text: "Design a comprehensive relational schema for production-ready DBMS configurations", completed: false },
            { text: "Achieve advanced mastery of backend enterprise workflows in modern Java environments", completed: false },
            { text: "Review advanced system core principles across distributed operating architectures", completed: false },
            { text: "Analyze real-world demand forecasting models inside MEFA frameworks", completed: true },
            { text: "Optimize modern elastic production analysis metrics for architectural pricing models", completed: false },
            { text: "Finish comprehensive high-tier syllabus requirements for upcoming RRB NTPC engineering tracks", completed: false },
            { text: "Finalize regular mock examination sets on official RRB NTPC test modules", completed: false },
            { text: "Publish an architectural style guide detailing next-gen CSS glassmorphism strategies", completed: true },
            { text: "Build high-fidelity responsive digital assets tailored for college event deployments", completed: true },
            { text: "Develop specialized interactive multi-criteria matching engines inside client applications", completed: false },
            { text: "Incorporate high-performance asynchronous loop architectures into data store pipelines", completed: false },
            { text: "Optimize fluid, production-ready responsive layout media breakpoints down to 768px viewports", completed: false },
            { text: "Refactor standard DOM node validation patterns with dynamic error-handling micro-libraries", completed: false },
            { text: "Deploy complete production pipelines across cloud edge nodes utilizing secure sandboxed runtime engines", completed: false }
        ]
    }
];

// Structural display logic engine
function displayPosts(postsToRender) {
    const grid = document.getElementById('blogGrid');
    if (!grid) return;
    
    grid.innerHTML = '';

    postsToRender.forEach((post, postIndex) => {
        const card = document.createElement('div');
        card.className = 'blog-card glass-panel';
        
        if (post.isGoalsTracker) {
            const completedCount = post.items.filter(i => i.completed).length;
            const progressPercent = Math.round((completedCount / post.items.length) * 100);

            card.innerHTML = `
                <div class="blog-img-wrapper">
                    <div class="card-gradient-overlay" style="background: ${post.gradient}"></div>
                    <img src="${post.imageUrl}" alt="${post.title}" class="card-banner-img">
                    <div class="card-overlay-tag">Interactive Matrix</div>
                </div>
                <div class="blog-content">
                    <div class="blog-meta-header">
                        <span class="blog-tag tag-goals">${post.category}</span>
                        <span class="blog-read-time"><i class="fa-regular fa-clock"></i> Live Status</span>
                    </div>
                    <h3 class="blog-title">${post.title}</h3>
                    <p class="blog-desc">${post.desc}</p>
                    
                    <div class="goals-progress-container">
                        <div class="goals-progress-text">
                            <span>System Convergence</span>
                            <span id="progress-percent" class="progress-badge">${progressPercent}%</span>
                        </div>
                        <div class="goals-progress-bar">
                            <div class="goals-progress-fill" id="progress-fill" style="width: ${progressPercent}%"></div>
                        </div>
                    </div>

                    <ul class="goals-list">
                        ${post.items.map((item, index) => `
                            <li class="${item.completed ? 'completed' : ''}">
                                <label class="goal-item-label">
                                    <div class="checkbox-wrapper">
                                        <input type="checkbox" data-post-idx="${postIndex}" data-item-idx="${index}" ${item.completed ? 'checked' : ''} class="goal-checkbox">
                                        <span class="custom-checkmark"></span>
                                    </div>
                                    <span class="goal-text">${item.text}</span>
                                </label>
                            </li>
                        `).join('')}
                    </ul>

                    <div class="blog-footer">
                        <span><i class="fa-regular fa-calendar-check"></i> ${post.date}</span>
                    </div>
                </div>
            `;
        } else {
            card.innerHTML = `
                <div class="blog-img-wrapper">
                    <div class="card-gradient-overlay" style="background: ${post.gradient}"></div>
                    <img src="${post.imageUrl}" alt="${post.title}" class="card-banner-img">
                </div>
                <div class="blog-content">
                    <div class="blog-meta-header">
                        <span class="blog-tag">${post.category}</span>
                        <span class="blog-read-time"><i class="fa-regular fa-clock"></i> ${post.readTime}</span>
                    </div>
                    <h3 class="blog-title">${post.title}</h3>
                    <p class="blog-desc">${post.desc.replace(/\n/g, '<br>')}</p>
                    <div class="blog-footer">
                        <span><i class="fa-regular fa-calendar"></i> ${post.date}</span>
                        <a href="#" class="read-more">Launch Stack <i class="fas fa-arrow-right"></i></a>
                    </div>
                </div>
            `;
        }
        grid.appendChild(card);
    });

    setupGoalInteractions();
}

// Track actions inside goals nodes dynamically
function setupGoalInteractions() {
    const checkboxes = document.querySelectorAll('.goal-checkbox');
    checkboxes.forEach(box => {
        box.addEventListener('change', (e) => {
            const pIdx = e.target.getAttribute('data-post-idx');
            const iIdx = e.target.getAttribute('data-item-idx');
            
            // Securely bound updates back to reference model
            const targetPost = blogPosts[pIdx];
            if (targetPost && targetPost.items && targetPost.items[iIdx]) {
                targetPost.items[iIdx].completed = e.target.checked;
                
                const listItem = e.target.closest('li');
                if (e.target.checked) {
                    listItem.classList.add('completed');
                } else {
                    listItem.classList.remove('completed');
                }

                const totalItems = targetPost.items.length;
                const currentCompleted = targetPost.items.filter(i => i.completed).length;
                const newPercent = Math.round((currentCompleted / totalItems) * 100);

                // Target parent node container elements to refresh progress locally
                const card = e.target.closest('.blog-card');
                const displayPercent = card.querySelector('#progress-percent');
                const displayFill = card.querySelector('#progress-fill');
                
                if (displayPercent && displayFill) {
                    displayPercent.innerText = `${newPercent}%`;
                    displayFill.style.width = `${newPercent}%`;
                }
            }
        });
    });
}

// Global workspace layout switches
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const currentBtn = e.target.closest('.filter-btn');
            if (!currentBtn) return;

            filterButtons.forEach(btn => btn.classList.remove('active'));
            currentBtn.classList.add('active');

            const selectedCategory = currentBtn.getAttribute('data-filter').toLowerCase();

            if (selectedCategory === 'all') {
                displayPosts(blogPosts);
            } else {
                const filtered = blogPosts.filter(post => 
                    post.category.toLowerCase().includes(selectedCategory)
                );
                displayPosts(filtered);
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    displayPosts(blogPosts);
    setupFilters();
});
