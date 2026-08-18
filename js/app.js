document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navbar Scroll & Mobile Menu Toggle
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            backToTop.classList.add('show');
        } else {
            navbar.classList.remove('scrolled');
            backToTop.classList.remove('show');
        }
    });

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        if(navLinks.classList.contains('active')){
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.querySelector('i').classList.replace('fa-times', 'fa-bars');
        });
    });

    // Back to top functionality
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 2. Course Data & Filtering
    const courses = [
        { id: 1, title: 'B.Tech Computer Science', type: 'ug', duration: '4 Years', eligibility: '10+2 with Non-Medical' },
        { id: 2, title: 'B.Sc (Hons) Physics', type: 'ug', duration: '3 Years', eligibility: '10+2 Science' },
        { id: 3, title: 'MBA (Marketing & Finance)', type: 'pg', duration: '2 Years', eligibility: 'Graduation with 50%' },
        { id: 4, title: 'MCA (Master of Computer Apps)', type: 'pg', duration: '2 Years', eligibility: 'BCA/B.Sc IT or equiv.' },
        { id: 5, title: 'Ph.D. in Biotechnology', type: 'phd', duration: '3-5 Years', eligibility: 'Master\'s degree + Entrance' },
        { id: 6, title: 'B.A. LL.B. (Hons)', type: 'ug', duration: '5 Years', eligibility: '10+2 Any Stream' }
    ];

    const courseGrid = document.getElementById('course-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderCourses(filterType = 'all') {
        courseGrid.innerHTML = '';
        courseGrid.className = 'grid-3'; // Reset class
        
        const filtered = filterType === 'all' 
            ? courses 
            : courses.filter(c => c.type === filterType);
        
        filtered.forEach(course => {
            const card = document.createElement('div');
            card.className = 'course-card card';
            card.innerHTML = `
                <span class="course-tag">${course.type}</span>
                <h3>${course.title}</h3>
                <div class="course-meta">
                    <span><i class="far fa-clock"></i> ${course.duration}</span>
                    <span><i class="fas fa-graduation-cap"></i> ${course.eligibility}</span>
                </div>
                <a href="#admission" class="btn btn-outline" style="color: var(--primary-blue); border-color: var(--primary-blue); width: 100%; margin-top: 10px;">Apply Now</a>
            `;
            courseGrid.appendChild(card);
        });
    }

    // Initial render
    renderCourses();

    // Filter click events
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderCourses(e.target.dataset.filter);
        });
    });

    // 3. Admission Eligibility Checker
    const eligibilityForm = document.getElementById('eligibility-form');
    const eligibilityResult = document.getElementById('eligibility-result');

    eligibilityForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const level = document.getElementById('education-level').value;
        const marks = parseFloat(document.getElementById('marks-percentage').value);
        
        let message = '';
        if (level === '12th') {
            if (marks >= 75) {
                message = '<strong>Great!</strong> You are eligible for B.Tech, B.Sc (Hons), B.A. LL.B., and all UG courses.';
            } else if (marks >= 50) {
                message = 'You are eligible for standard B.A., B.Sc, and B.Com courses. Entrance exam required for professional courses.';
            } else {
                message = 'Minimum 50% is required for most regular UG courses. Please check distance education options.';
            }
        } else if (level === 'grad') {
            if (marks >= 60) {
                message = '<strong>Excellent!</strong> You are eligible for MBA, MCA, and all PG science programs.';
            } else if (marks >= 50) {
                message = 'You are eligible for M.A., M.Com, and selected PG diplomas.';
            } else {
                message = 'Minimum 50% is required for PG admissions.';
            }
        }

        eligibilityResult.innerHTML = `<p>${message}</p>`;
        eligibilityResult.classList.remove('hidden');
    });

    // 4. Results Checker Simulation
    const resultForm = document.getElementById('result-form');
    const resultOutput = document.getElementById('result-output');
    
    resultForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const rollNo = document.getElementById('roll-number').value;
        
        // Simulate API delay
        const btn = resultForm.querySelector('button');
        const originalText = btn.innerText;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Fetching...';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
            
            // Randomize result slightly for effect
            const sgpas = ['8.5', '7.2', '9.1', '6.8', '8.9'];
            const randomSgpa = sgpas[Math.floor(Math.random() * sgpas.length)];
            
            document.getElementById('res-name').innerText = 'Student (Roll: ' + rollNo + ')';
            document.getElementById('res-sgpa').innerText = randomSgpa;
            
            resultOutput.classList.remove('hidden');
        }, 1200);
    });

    // 5. FAQ Accordion Logic
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const isActive = question.classList.contains('active');
            
            // Close all
            document.querySelectorAll('.faq-question').forEach(q => {
                q.classList.remove('active');
                q.nextElementSibling.style.maxHeight = null;
            });

            // Open clicked if it wasn't active
            if (!isActive) {
                question.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });

    // Highlight active nav link on scroll
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        document.querySelectorAll('.nav-links a').forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href') === `#${current}`) {
                a.classList.add('active');
            }
        });
    });
});
