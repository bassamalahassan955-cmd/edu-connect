/**
 * EduConnect - Main JavaScript
 * Interactive educational platform with LocalStorage
 */

// ========================================
// Data & State Management
// ========================================

// Initial challenges data
const defaultChallenges = [
    {
        id: 1,
        title: "Hello World",
        description: "Write a function that returns the string 'Hello, World!'",
        difficulty: "easy",
        points: 10,
        starterCode: "function helloWorld() {\n  // Your code here\n  \n}",
        testCases: [
            { input: [], expected: "Hello, World!" }
        ]
    },
    {
        id: 2,
        title: "Sum Two Numbers",
        description: "Write a function that takes two numbers and returns their sum.",
        difficulty: "easy",
        points: 15,
        starterCode: "function sum(a, b) {\n  // Your code here\n  \n}",
        testCases: [
            { input: [2, 3], expected: 5 },
            { input: [10, -5], expected: 5 },
            { input: [0, 0], expected: 0 }
        ]
    },
    {
        id: 3,
        title: "Reverse a String",
        description: "Write a function that reverses a given string.",
        difficulty: "easy",
        points: 20,
        starterCode: "function reverseString(str) {\n  // Your code here\n  \n}",
        testCases: [
            { input: ["hello"], expected: "olleh" },
            { input: ["JavaScript"], expected: "tpircSavaJ" }
        ]
    },
    {
        id: 4,
        title: "FizzBuzz",
        description: "Write a function that returns 'Fizz' for multiples of 3, 'Buzz' for multiples of 5, 'FizzBuzz' for multiples of both, and the number otherwise.",
        difficulty: "medium",
        points: 25,
        starterCode: "function fizzBuzz(n) {\n  // Your code here\n  \n}",
        testCases: [
            { input: [3], expected: "Fizz" },
            { input: [5], expected: "Buzz" },
            { input: [15], expected: "FizzBuzz" },
            { input: [7], expected: "7" }
        ]
    },
    {
        id: 5,
        title: "Palindrome Check",
        description: "Write a function that checks if a string is a palindrome (reads the same forwards and backwards).",
        difficulty: "medium",
        points: 30,
        starterCode: "function isPalindrome(str) {\n  // Your code here\n  \n}",
        testCases: [
            { input: ["racecar"], expected: true },
            { input: ["hello"], expected: false },
            { input: ["A man a plan a canal Panama"], expected: true }
        ]
    },
    {
        id: 6,
        title: "Find Maximum",
        description: "Write a function that finds the maximum number in an array.",
        difficulty: "medium",
        points: 25,
        starterCode: "function findMax(arr) {\n  // Your code here\n  \n}",
        testCases: [
            { input: [[1, 5, 3, 9, 2]], expected: 9 },
            { input: [[-1, -5, -3]], expected: -1 }
        ]
    },
    {
        id: 7,
        title: "Factorial",
        description: "Write a function that calculates the factorial of a number.",
        difficulty: "hard",
        points: 40,
        starterCode: "function factorial(n) {\n  // Your code here\n  \n}",
        testCases: [
            { input: [5], expected: 120 },
            { input: [0], expected: 1 },
            { input: [10], expected: 3628800 }
        ]
    },
    {
        id: 8,
        title: "Fibonacci Sequence",
        description: "Write a function that returns the nth Fibonacci number.",
        difficulty: "hard",
        points: 50,
        starterCode: "function fibonacci(n) {\n  // Your code here\n  \n}",
        testCases: [
            { input: [0], expected: 0 },
            { input: [1], expected: 1 },
            { input: [10], expected: 55 },
            { input: [20], expected: 6765 }
        ]
    }
];

// Initial resources data
const defaultResources = [
    {
        id: 1,
        title: "JavaScript Fundamentals",
        category: "javascript",
        description: "Learn the basics of JavaScript including variables, functions, and control flow.",
        duration: "2 hours"
    },
    {
        id: 2,
        title: "DOM Manipulation",
        category: "javascript",
        description: "Master the Document Object Model and learn to interact with web pages dynamically.",
        duration: "3 hours"
    },
    {
        id: 3,
        title: "HTML5 Semantic Elements",
        category: "html",
        description: "Understand semantic HTML and when to use elements like article, section, nav, and more.",
        duration: "1.5 hours"
    },
    {
        id: 4,
        title: "Forms and Validation",
        category: "html",
        description: "Create and validate HTML forms with built-in and custom validation techniques.",
        duration: "2 hours"
    },
    {
        id: 5,
        title: "CSS Flexbox Layout",
        category: "css",
        description: "Master flexible box layout for creating responsive and complex layouts.",
        duration: "2.5 hours"
    },
    {
        id: 6,
        title: "CSS Grid System",
        category: "css",
        description: "Learn CSS Grid for two-dimensional layouts and complex web designs.",
        duration: "3 hours"
    },
    {
        id: 7,
        title: "Big O Notation",
        category: "algorithms",
        description: "Understand algorithm complexity and performance analysis.",
        duration: "2 hours"
    },
    {
        id: 8,
        title: "Sorting Algorithms",
        category: "algorithms",
        description: "Learn various sorting algorithms including bubble, quick, and merge sort.",
        duration: "3 hours"
    },
    {
        id: 9,
        title: "Asynchronous JavaScript",
        category: "javascript",
        description: "Master promises, async/await, and handling asynchronous operations.",
        duration: "2.5 hours"
    }
];

// State
let currentUser = null;
let currentChallenge = null;
let discussions = [];
let completedChallenges = [];

// ========================================
// LocalStorage Functions
// ========================================

function getFromStorage(key, defaultValue) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
}

function saveToStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function initializeStorage() {
    if (!localStorage.getItem('educonnect_users')) {
        saveToStorage('educonnect_users', [
            { name: 'Alex', score: 150 },
            { name: 'Sarah', score: 120 },
            { name: 'Mike', score: 95 },
            { name: 'Emma', score: 80 },
            { name: 'John', score: 65 }
        ]);
    }
    if (!localStorage.getItem('educonnect_discussions')) {
        saveToStorage('educonnect_discussions', [
            {
                id: 1,
                author: 'Alex',
                title: 'Welcome to EduConnect!',
                content: 'This is a great platform for learning programming together. Looking forward to connecting with everyone!',
                date: new Date(Date.now() - 86400000).toISOString(),
                likes: 5
            },
            {
                id: 2,
                author: 'Sarah',
                title: 'Tips for beginners',
                content: 'Start with the basics! Don\'t rush into complex algorithms. Master HTML, CSS, and JavaScript fundamentals first.',
                date: new Date(Date.now() - 172800000).toISOString(),
                likes: 8
            }
        ]);
    }
    if (!localStorage.getItem('educonnect_challenges')) {
        saveToStorage('educonnect_challenges', defaultChallenges);
    }
    if (!localStorage.getItem('educonnect_resources')) {
        saveToStorage('educonnect_resources', defaultResources);
    }
    if (!localStorage.getItem('educonnect_completed')) {
        saveToStorage('educonnect_completed', []);
    }
}

// ========================================
// User Authentication
// ========================================

function login() {
    const username = document.getElementById('usernameInput').value.trim();
    if (!username) {
        alert('Please enter your name');
        return;
    }

    currentUser = { name: username, score: 0 };
    saveToStorage('educonnect_current_user', currentUser);
    
    document.getElementById('userName').textContent = username;
    document.getElementById('userScore').textContent = '0 pts';
    document.getElementById('loginBtn').style.display = 'none';
    document.getElementById('logoutBtn').style.display = 'block';
    
    toggleAuthModal();
    updateLeaderboards();
}

function logout() {
    currentUser = null;
    localStorage.removeItem('educonnect_current_user');
    
    document.getElementById('userName').textContent = 'Guest';
    document.getElementById('userScore').textContent = '0 pts';
    document.getElementById('loginBtn').style.display = 'block';
    document.getElementById('logoutBtn').style.display = 'none';
    
    updateLeaderboards();
}

function checkAuth() {
    const savedUser = getFromStorage('educonnect_current_user', null);
    if (savedUser) {
        currentUser = savedUser;
        document.getElementById('userName').textContent = savedUser.name;
        document.getElementById('userScore').textContent = `${savedUser.score} pts`;
        document.getElementById('loginBtn').style.display = 'none';
        document.getElementById('logoutBtn').style.display = 'block';
    }
}

function toggleAuthModal() {
    const modal = document.getElementById('authModal');
    modal.classList.toggle('show');
}

// ========================================
// Navigation
// ========================================

function navigateTo(sectionId) {
    // Update navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === sectionId) {
            link.classList.add('active');
        }
    });

    // Update sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialize navigation
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navigateTo(link.dataset.section);
        });
    });
});

// ========================================
// Leaderboard
// ========================================

function getLeaderboard() {
    return getFromStorage('educonnect_users', []);
}

function updateScore(points) {
    if (!currentUser) return;
    
    currentUser.score += points;
    document.getElementById('userScore').textContent = `${currentUser.score} pts`;
    saveToStorage('educonnect_current_user', currentUser);

    // Update users array
    const users = getLeaderboard();
    const existingUser = users.find(u => u.name === currentUser.name);
    
    if (existingUser) {
        existingUser.score = currentUser.score;
    } else {
        users.push({ name: currentUser.name, score: currentUser.score });
    }
    
    // Sort by score descending
    users.sort((a, b) => b.score - a.score);
    saveToStorage('educonnect_users', users);
    
    updateLeaderboards();
}

function updateLeaderboards() {
    const users = getLeaderboard();
    const topUsers = users.slice(0, 5);
    
    // Home leaderboard
    const homeLeaderboard = document.getElementById('homeLeaderboard');
    if (homeLeaderboard) {
        homeLeaderboard.innerHTML = `
            <div class="leaderboard-header">
                <span>Rank</span>
                <span>Name</span>
                <span>Score</span>
            </div>
            ${topUsers.map((user, index) => `
                <div class="leaderboard-row">
                    <span class="rank ${index === 0 ? 'gold' : index === 1 ? 'silver' : index === 2 ? 'bronze' : ''}">#${index + 1}</span>
                    <span class="name">${user.name}</span>
                    <span class="score">${user.score} pts</span>
                </div>
            `).join('')}
        `;
    }

    // Arena leaderboard
    const arenaLeaderboard = document.getElementById('arenaLeaderboard');
    if (arenaLeaderboard) {
        arenaLeaderboard.innerHTML = `
            <div class="leaderboard-header">
                <span>Rank</span>
                <span>Name</span>
                <span>Score</span>
            </div>
            ${users.map((user, index) => `
                <div class="leaderboard-row">
                    <span class="rank ${index === 0 ? 'gold' : index === 1 ? 'silver' : index === 2 ? 'bronze' : ''}">#${index + 1}</span>
                    <span class="name">${user.name}</span>
                    <span class="score">${user.score} pts</span>
                </div>
            `).join('')}
        `;
    }
}

// ========================================
// Code Arena
// ========================================

function loadChallenges() {
    const challenges = getFromStorage('educonnect_challenges', defaultChallenges);
    const container = document.getElementById('challengesList');
    
    container.innerHTML = challenges.map(challenge => `
        <div class="challenge-item" onclick="selectChallenge(${challenge.id})" data-id="${challenge.id}">
            <h4>${challenge.title}</h4>
            <div class="meta">
                <span class="difficulty ${challenge.difficulty}">${challenge.difficulty}</span>
                <span>${challenge.points} pts</span>
            </div>
        </div>
    `).join('');
}

function selectChallenge(challengeId) {
    const challenges = getFromStorage('educonnect_challenges', defaultChallenges);
    currentChallenge = challenges.find(c => c.id === challengeId);
    
    if (!currentChallenge) return;

    // Update UI
    document.getElementById('currentChallengeTitle').textContent = currentChallenge.title;
    document.getElementById('currentChallengeDesc').textContent = currentChallenge.description;
    document.getElementById('challengeDifficulty').textContent = currentChallenge.difficulty;
    document.getElementById('challengePoints').textContent = `${currentChallenge.points} pts`;
    document.getElementById('codeEditor').value = currentChallenge.starterCode;
    document.getElementById('codeOutput').textContent = '';
    document.getElementById('codeOutput').className = 'output-content';

    // Update active state
    document.querySelectorAll('.challenge-item').forEach(item => {
        item.classList.remove('active');
        if (parseInt(item.dataset.id) === challengeId) {
            item.classList.add('active');
        }
    });
}

function runCode() {
    if (!currentChallenge) {
        document.getElementById('codeOutput').textContent = 'Please select a challenge first!';
        document.getElementById('codeOutput').className = 'output-content error';
        return;
    }

    const code = document.getElementById('codeEditor').value;
    const output = document.getElementById('codeOutput');
    
    try {
        // Create a sandboxed function
        const userFunction = new Function(code + `; return ${currentChallenge.title.replace(/\s/g, '')};`)();
        
        // Run test cases
        let allPassed = true;
        let results = [];
        
        for (const testCase of currentChallenge.testCases) {
            try {
                const result = userFunction(...testCase.input);
                const passed = JSON.stringify(result) === JSON.stringify(testCase.expected);
                
                if (passed) {
                    results.push(`✓ Test ${testCase.input.length > 0 ? `(${testCase.input.join(', ')})` : ''}: Passed`);
                } else {
                    results.push(`✗ Test failed: Expected ${JSON.stringify(testCase.expected)}, got ${JSON.stringify(result)}`);
                    allPassed = false;
                }
            } catch (e) {
                results.push(`✗ Error: ${e.message}`);
                allPassed = false;
            }
        }
        
        output.textContent = results.join('\n');
        output.className = `output-content ${allPassed ? 'success' : 'error'}`;
        
        // Update score if all tests passed and not already completed
        if (allPassed) {
            const completedKey = `educonnect_completed_${currentUser.name}`;
const completed = getFromStorage(completedKey, []);

if (!completed.includes(currentChallenge.id)) {
    completed.push(currentChallenge.id);
    saveToStorage(completedKey, completed);
                updateScore(currentChallenge.points);
                
                output.textContent += `\n\n🎉 Congratulations! You earned ${currentChallenge.points} points!`;
            } else {
                output.textContent += `\n\n✅ All tests passed! (Already completed)`;
            }
        }
    } catch (e) {
        output.textContent = `Error: ${e.message}`;
        output.className = 'output-content error';
    }
}

function clearOutput() {
    const output = document.getElementById('codeOutput');
    output.textContent = '';
    output.className = 'output-content';
}

// ========================================
// Community Discussions
// ========================================

function loadDiscussions() {
    discussions = getFromStorage('educonnect_discussions', []);
    const container = document.getElementById('discussionsList');
    
    container.innerHTML = discussions.map(discussion => `
        <div class="discussion-card">
            <div class="discussion-header">
                <span class="discussion-author">${discussion.author}</span>
                <span class="discussion-date">${formatDate(discussion.date)}</span>
            </div>
            <h3 class="discussion-title">${discussion.title}</h3>
            <p class="discussion-content">${discussion.content}</p>
            <div class="discussion-actions">
                <button class="btn-like" onclick="likeDiscussion(${discussion.id})">
                    ❤️ ${discussion.likes || 0}
                </button>
            </div>
        </div>
    `).join('');
}

function createDiscussion() {
    if (!currentUser) {
        alert('Please login to create a discussion');
        toggleAuthModal();
        return;
    }

    const title = document.getElementById('discussionTitle').value.trim();
    const content = document.getElementById('discussionContent').value.trim();
    
    if (!title || !content) {
        alert('Please fill in both title and content');
        return;
    }

    const newDiscussion = {
        id: Date.now(),
        author: currentUser.name,
        title,
        content,
        date: new Date().toISOString(),
        likes: 0
    };

    discussions.unshift(newDiscussion);
    saveToStorage('educonnect_discussions', discussions);
    
    // Clear form
    document.getElementById('discussionTitle').value = '';
    document.getElementById('discussionContent').value = '';
    
    loadDiscussions();
}

function likeDiscussion(discussionId) {
    if (!currentUser) {
        alert('Please login to like discussions');
        toggleAuthModal();
        return;
    }

    const discussion = discussions.find(d => d.id === discussionId);
    if (discussion) {
        discussion.likes = (discussion.likes || 0) + 1;
        saveToStorage('educonnect_discussions', discussions);
        loadDiscussions();
    }
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    
    return date.toLocaleDateString();
}

// ========================================
// Resources
// ========================================

function loadResources() {
    const resources = getFromStorage('educonnect_resources', defaultResources);
    const container = document.getElementById('resourcesGrid');
    
    container.innerHTML = resources.map(resource => `
        <div class="resource-card" data-category="${resource.category}">
            <div class="resource-content">
                <span class="resource-category">${resource.category}</span>
                <h3>${resource.title}</h3>
                <p>${resource.description}</p>
                <div class="resource-meta">
                    <span class="resource-duration">⏱️ ${resource.duration}</span>
                    <button class="btn-read">Start Learning →</button>
                </div>
            </div>
        </div>
    `).join('');
}

function filterResources(category) {
    const cards = document.querySelectorAll('.resource-card');
    cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Initialize resource filters
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterResources(btn.dataset.category);
        });
    });
});

// ========================================
// Initialize Application
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    initializeStorage();
    checkAuth();
    loadChallenges();
    loadDiscussions();
    loadResources();
    updateLeaderboards();
});
