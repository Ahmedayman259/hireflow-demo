// بيانات وهمية للمشروع
const mockData = {
    // إحصائيات
    stats: {
        jobs: 2,
        applicants: 5,
        in_review: 5,
        hired: 0
    },

    // الوظائف
    jobs: [
        {
            id: 1,
            title: 'Senior Full Stack Developer',
            seniority: 'Senior-Level',
            type: 'Full-time',
            location: 'Cairo, Egypt',
            remote: true,
            applicants: 3
        },
        {
            id: 2,
            title: 'Machine Learning Engineer',
            seniority: 'Mid-Level',
            type: 'Full-time',
            location: 'Cairo, Egypt',
            remote: false,
            applicants: 2
        }
    ],

    // المتقدمين
    applicants: [
        {
            id: 1,
            name: 'Ahmed Hassan',
            email: 'ahmed.dev@email.com',
            phone: '+201234567890',
            experience_years: 6,
            skills: 'React, Node.js, TypeScript, Python, AWS, Docker',
            education: 'Bachelor in Computer Science',
            status: 'new',
            ai_score: 92.5,
            ai_analysis: 'Excellent match with strong technical skills and relevant experience in all required technologies.'
        },
        {
            id: 2,
            name: 'Sarah Mohamed',
            email: 'sarah.dev@email.com',
            phone: '+201234567891',
            experience_years: 5,
            skills: 'Python, Django, AWS, Docker, PostgreSQL',
            education: 'Bachelor in Software Engineering',
            status: 'new',
            ai_score: 88.3,
            ai_analysis: 'Strong candidate with solid backend experience and good knowledge of cloud infrastructure.'
        },
        {
            id: 3,
            name: 'Omar Ali',
            email: 'omar.dev@email.com',
            phone: '+201234567892',
            experience_years: 4,
            skills: 'Vue.js, PHP, MySQL, Redis, Laravel',
            education: 'Bachelor in Information Systems',
            status: 'reviewed',
            ai_score: 75.8,
            ai_analysis: 'Good technical foundation with experience in web development frameworks.'
        },
        {
            id: 4,
            name: 'Nour Ibrahim',
            email: 'nour.ml@email.com',
            phone: '+201234567893',
            experience_years: 7,
            skills: 'Python, TensorFlow, Keras, Scikit-learn, AWS, Deep Learning',
            education: 'Master in Artificial Intelligence',
            status: 'new',
            ai_score: 95.2,
            ai_analysis: 'Outstanding candidate with advanced AI/ML expertise. Extensive experience with deep learning frameworks and production deployments.'
        },
        {
            id: 5,
            name: 'Karim Adel',
            email: 'karim.ml@email.com',
            phone: '+201234567894',
            experience_years: 3,
            skills: 'Python, PyTorch, Pandas, NumPy, SQL, Data Analysis',
            education: 'Bachelor in Computer Science',
            status: 'reviewed',
            ai_score: 82.0,
            ai_analysis: 'Promising candidate with solid foundation in ML fundamentals. Good understanding of data processing and model development.'
        }
    ]
};

// دالة لجلب الإحصائيات
function getStats() {
    return mockData.stats;
}

// دالة لجلب المتقدمين
function getApplicants() {
    return mockData.applicants;
}

// دالة لجلب الوظائف
function getJobs() {
    return mockData.jobs;
}

// تصدير البيانات للاستخدام
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { mockData, getStats, getApplicants, getJobs };
}