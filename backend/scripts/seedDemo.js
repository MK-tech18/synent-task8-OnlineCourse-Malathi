/**
 * Seeds demo users, free + paid courses, and a free enrollment.
 * Run: npm run seed
 */
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const User = require('../src/models/User');
const Course = require('../src/models/Course');
const Section = require('../src/models/Section');
const Lesson = require('../src/models/Lesson');
const Enrollment = require('../src/models/Enrollment');

const DEMO_USERS = {
  instructor: {
    firstName: 'Priya',
    lastName: 'Sharma',
    email: 'instructor@demo.com',
    phone: '9876543210',
    password: 'demo123',
    role: 'instructor',
  },
  student: {
    firstName: 'Rahul',
    lastName: 'Kumar',
    email: 'student@demo.com',
    phone: '9123456780',
    password: 'demo123',
    role: 'student',
  },
};

const FREE_COURSE = {
  title: 'Full Stack Web Development with React & Node.js',
  description:
    'Master the MERN stack (MongoDB, Express, React, Node.js) by building real-world applications. This course covers everything from basic frontend components to advanced backend architecture, authentication, and cloud deployment.',
  category: 'Programming',
  price: 0,
  duration: 24,
  level: 'Beginner',
  language: 'English',
  isPublished: true,
  learningOutcomes: [
    'Build full-stack applications using the MERN stack',
    'Design and implement RESTful APIs with Node.js and Express',
    'Master state management with React Hooks and Context API',
    'Work with NoSQL databases using MongoDB and Mongoose',
    'Implement secure JWT-based authentication and authorization'
  ],
  sections: [
    {
      title: 'Module 1: Foundations of the Web',
      order: 1,
      lessons: [
        {
          title: 'Introduction to MERN Stack Architecture',
          order: 1,
          videoUrl: 'https://www.youtube.com/embed/mrHNSanmqQ4',
          content: 'Overview of how MongoDB, Express, React, and Node work together.',
          isPreview: true,
        },
        {
          title: 'Setting up your Professional Development Environment',
          order: 2,
          videoUrl: 'https://www.youtube.com/embed/vLqTf2b6zVw',
          content: 'Installing VS Code, Node.js, and MongoDB Compass.',
        },
        {
          title: 'ES6+ JavaScript Essentials for React',
          order: 3,
          videoUrl: 'https://www.youtube.com/embed/NCwa_xi0Uuc',
          content: 'Arrow functions, destructuring, and spread operators.',
        },
      ],
    },
    {
      title: 'Module 2: React Frontend Mastery',
      order: 2,
      lessons: [
        {
          title: 'React Components and JSX Deep Dive',
          order: 1,
          videoUrl: 'https://www.youtube.com/embed/SqcY0GlETPk',
          content: 'Understanding the building blocks of React.',
        },
        {
          title: 'State and Props: Managing Data Flow',
          order: 2,
          videoUrl: 'https://www.youtube.com/embed/4ORZ1GmjaRE',
          content: 'How data moves through your application.',
        },
        {
          title: 'Modern React Hooks (useState, useEffect)',
          order: 3,
          videoUrl: 'https://www.youtube.com/embed/0ZJgIjIuY7U',
          content: 'Functional components and lifecycle methods.',
        },
      ],
    },
    {
      title: 'Module 3: Backend API Development',
      order: 3,
      lessons: [
        {
          title: 'Node.js and Express.js Server Setup',
          order: 1,
          videoUrl: 'https://www.youtube.com/embed/L72fhGm1tfE',
          content: 'Creating your first backend server.',
        },
        {
          title: 'Building RESTful API Endpoints',
          order: 2,
          videoUrl: 'https://www.youtube.com/embed/-MTSQjw5DrM',
          content: 'Handling GET, POST, PUT, and DELETE requests.',
        },
      ],
    },
  ],
};

const PAID_COURSE = {
  title: 'Advanced UI/UX Design Masterclass',
  description:
    'Take your design skills to the elite level. Learn professional design systems, advanced Figma techniques, motion design, and user psychology to create stunning, high-converting digital products.',
  category: 'Design',
  price: 499,
  duration: 18,
  level: 'Intermediate',
  language: 'English',
  isPublished: true,
  learningOutcomes: [
    'Create comprehensive Design Systems in Figma',
    'Apply User Psychology to interface design',
    'Master advanced prototyping and micro-interactions',
    'Conduct professional User Research and Usability Testing',
    'Build a high-end portfolio project from scratch'
  ],
  sections: [
    {
      title: 'Phase 1: Strategic Design Thinking',
      order: 1,
      lessons: [
        {
          title: 'The Psychology of Visual Hierarchy',
          order: 1,
          videoUrl: 'https://www.youtube.com/embed/YqQx75OPRa0',
          content: 'Directing user attention effectively.',
          isPreview: true,
        },
        {
          title: 'User Research Methodologies',
          order: 2,
          videoUrl: 'https://www.youtube.com/embed/c_vY8Z8R_tY',
          content: 'Interviews, surveys, and persona building.',
        },
      ],
    },
    {
      title: 'Phase 2: Advanced Figma Workflows',
      order: 2,
      lessons: [
        {
          title: 'Mastering Auto Layout 5.0',
          order: 1,
          videoUrl: 'https://www.youtube.com/embed/LhUfXv_E668',
          content: 'Building truly responsive components.',
        },
        {
          title: 'Variables and Design Tokens',
          order: 2,
          videoUrl: 'https://www.youtube.com/embed/H0G-S-34R1I',
          content: 'Managing design systems at scale.',
        },
        {
          title: 'Complex Prototyping with Smart Animate',
          order: 3,
          videoUrl: 'https://www.youtube.com/embed/6_vS_8TzH50',
          content: 'Creating seamless transitions.',
        },
      ],
    },
  ],
};

const ADDITIONAL_COURSES = [
  {
    title: 'Python for Beginners: Master the Essentials',
    description:
      'Start your coding journey with Python. Learn syntax, data structures, and basic automation in this comprehensive beginner guide.',
    category: 'Programming',
    price: 0,
    duration: 12,
    level: 'Beginner',
    language: 'English',
    isPublished: true,
    learningOutcomes: [
      'Write clean, efficient Python code',
      'Understand core programming logic and flow control',
      'Work with complex data structures like lists and dictionaries',
      'Automate repetitive tasks using scripts',
      'Build your first Python desktop application'
    ],
    sections: [
      {
        title: 'Section 1: Python Basics',
        order: 1,
        lessons: [
          {
            title: 'Welcome to Python Programming',
            order: 1,
            videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw',
            content: 'Why Python is the best first language.',
            isPreview: true,
          },
          {
            title: 'Variables, Data Types and Math',
            order: 2,
            videoUrl: 'https://www.youtube.com/embed/vLqTf2b6zVw',
            content: 'Storing and manipulating data.',
          },
          {
            title: 'Control Flow: If/Else and Loops',
            order: 3,
            videoUrl: 'https://www.youtube.com/embed/DZwmZ898hz8',
            content: 'Making decisions in your code.',
          },
        ],
      },
      {
        title: 'Section 2: Working with Data',
        order: 2,
        lessons: [
          {
            title: 'Mastering Lists and Tuples',
            order: 1,
            videoUrl: 'https://www.youtube.com/embed/9Os0o3wgcms',
            content: 'Ordered data collections.',
          },
          {
            title: 'Dictionaries and Sets',
            order: 2,
            videoUrl: 'https://www.youtube.com/embed/daefaLgNkw0',
            content: 'Key-value pairs and unique collections.',
          },
        ],
      },
    ],
  },
  {
    title: 'Android App Development with Kotlin',
    description:
      'Build native Android apps from scratch using Kotlin and Jetpack Compose. Learn modern Android development patterns and architectural best practices.',
    category: 'Programming',
    price: 1299,
    duration: 35,
    level: 'Intermediate',
    language: 'English',
    isPublished: true,
    learningOutcomes: [
      'Develop native Android apps with Kotlin',
      'Build modern UIs using Jetpack Compose',
      'Implement Room database for local storage',
      'Consume REST APIs using Retrofit',
      'Publish your app to the Google Play Store'
    ],
    sections: [
      {
        title: 'Unit 1: Modern Android Basics',
        order: 1,
        lessons: [
          {
            title: 'Introduction to Jetpack Compose',
            order: 1,
            videoUrl: 'https://www.youtube.com/embed/SMOhl9RK0BA',
            content: 'The future of Android UI.',
            isPreview: true,
          },
          {
            title: 'Kotlin Fundamentals for Android',
            order: 2,
            videoUrl: 'https://www.youtube.com/embed/F9UC9DY-vIU',
            content: 'Coroutines, Extensions, and Null Safety.',
          },
        ],
      },
      {
        title: 'Unit 2: App Architecture',
        order: 2,
        lessons: [
          {
            title: 'MVVM Architecture Pattern',
            order: 1,
            videoUrl: 'https://www.youtube.com/embed/T8vApYJyVpY',
            content: 'Structuring your code for scalability.',
          },
          {
            title: 'Navigation in Compose',
            order: 2,
            videoUrl: 'https://www.youtube.com/embed/4gUeyNkGE3g',
            content: 'Moving between screens.',
          },
          {
            title: 'Dependency Injection with Hilt',
            order: 3,
            videoUrl: 'https://www.youtube.com/embed/Bb8S8tP5TQA',
            content: 'Managing dependencies professionally.',
          },
        ],
      },
    ],
  },
  {
    title: 'Graphic Design Fundamentals',
    description:
      'Master the core principles of design, color theory, and typography. Learn to create professional visuals using industry-standard tools like Photoshop and Illustrator.',
    category: 'Design',
    price: 599,
    duration: 15,
    level: 'Beginner',
    language: 'English',
    isPublished: true,
    learningOutcomes: [
      'Apply the 7 fundamental principles of design',
      'Create effective color palettes and typography systems',
      'Master vector illustration in Adobe Illustrator',
      'Edit and retouch photos in Adobe Photoshop',
      'Design professional logos and brand identities'
    ],
    sections: [
      {
        title: 'Module 1: Design Theory',
        order: 1,
        lessons: [
          {
            title: 'The 7 Principles of Design',
            order: 1,
            videoUrl: 'https://www.youtube.com/embed/YqQx75OPRa0',
            content: 'Balance, contrast, emphasis, and more.',
            isPreview: true,
          },
          {
            title: 'Color Theory and Psychology',
            order: 2,
            videoUrl: 'https://www.youtube.com/embed/L1Safv7S9I8',
            content: 'How colors affect human emotion.',
          },
        ],
      },
      {
        title: 'Module 2: Tool Mastery',
        order: 2,
        lessons: [
          {
            title: 'Adobe Illustrator: Vector Basics',
            order: 1,
            videoUrl: 'https://www.youtube.com/embed/a5KYlHNKQB8',
            content: 'Mastering the Pen tool and shapes.',
          },
          {
            title: 'Adobe Photoshop: Layer Mastery',
            order: 2,
            videoUrl: 'https://www.youtube.com/embed/IyR_uYsRdPs',
            content: 'Non-destructive editing workflows.',
          },
          {
            title: 'Typography for Designers',
            order: 3,
            videoUrl: 'https://www.youtube.com/embed/yW_v5v99VfA',
            content: 'Kerning, leading, and font selection.',
          },
        ],
      },
    ],
  },
  {
    title: 'Motion Graphics with After Effects',
    description:
      'Bring your static designs to life. Learn the art of motion graphics, from basic keyframing to advanced visual effects and character animation.',
    category: 'Design',
    price: 899,
    duration: 20,
    level: 'Intermediate',
    language: 'English',
    isPublished: true,
    learningOutcomes: [
      'Master the After Effects interface and workflow',
      'Create fluid animations using easing and motion curves',
      'Build complex shape layer animations',
      'Implement 3D layers and camera movements',
      'Design and animate professional logo reveals'
    ],
    sections: [
      {
        title: 'Step 1: Animation Core',
        order: 1,
        lessons: [
          {
            title: 'Getting Started with After Effects',
            order: 1,
            videoUrl: 'https://www.youtube.com/embed/6_vS_8TzH50',
            content: 'Composition settings and UI overview.',
            isPreview: true,
          },
          {
            title: 'The Art of Keyframing',
            order: 2,
            videoUrl: 'https://www.youtube.com/embed/T7A8S_O-7u8',
            content: 'Position, Scale, Rotation, and Opacity.',
          },
        ],
      },
      {
        title: 'Step 2: Advanced Motion',
        order: 2,
        lessons: [
          {
            title: 'Graph Editor and Easing',
            order: 1,
            videoUrl: 'https://www.youtube.com/embed/v2l7A6k6jWk',
            content: 'Creating realistic movement.',
          },
          {
            title: 'Masks and Track Mattes',
            order: 2,
            videoUrl: 'https://www.youtube.com/embed/96p7Xm6oM1Y',
            content: 'Revealing and hiding elements.',
          },
          {
            title: 'Visual Effects & Presets',
            order: 3,
            videoUrl: 'https://www.youtube.com/embed/Rk_m798Zk-E',
            content: 'Adding polish to your animations.',
          },
        ],
      },
    ],
  },
  {
    title: 'Digital Marketing Strategy 2024',
    description:
      'Stay ahead in the fast-paced world of digital marketing. Master SEO, Social Media, Content Strategy, and Paid Advertising to grow any business.',
    category: 'Marketing',
    price: 0,
    duration: 10,
    level: 'Beginner',
    language: 'English',
    isPublished: true,
    learningOutcomes: [
      'Develop a comprehensive digital marketing plan',
      'Optimize websites for Google Search (SEO)',
      'Create viral social media content strategies',
      'Manage high-converting Facebook and Google Ads',
      'Analyze marketing data using Google Analytics'
    ],
    sections: [
      {
        title: 'Module 1: The Modern Landscape',
        order: 1,
        lessons: [
          {
            title: 'Marketing Trends for 2024',
            order: 1,
            videoUrl: 'https://www.youtube.com/embed/nU-IIXBWln4',
            content: 'AI, Short-form video, and Personalization.',
            isPreview: true,
          },
          {
            title: 'Understanding the Customer Journey',
            order: 2,
            videoUrl: 'https://www.youtube.com/embed/2zE_T18lS8A',
            content: 'Awareness, Consideration, and Conversion.',
          },
        ],
      },
      {
        title: 'Module 2: Traffic and SEO',
        order: 2,
        lessons: [
          {
            title: 'SEO Fundamentals: On-Page & Off-Page',
            order: 1,
            videoUrl: 'https://www.youtube.com/embed/DvwS7cV9GmQ',
            content: 'How to rank on the first page of Google.',
          },
          {
            title: 'Content Marketing Strategy',
            order: 2,
            videoUrl: 'https://www.youtube.com/embed/8_S_zR8zX1k',
            content: 'Creating value-driven content.',
          },
          {
            title: 'Social Media Advertising',
            order: 3,
            videoUrl: 'https://www.youtube.com/embed/6vYlFfXn_Z4',
            content: 'Targeting and scaling paid ads.',
          },
        ],
      },
    ],
  },
  {
    title: 'Email Marketing Mastery',
    description:
      'Learn how to build high-converting email lists, write compelling copy, and automate your sales funnel for maximum ROI.',
    category: 'Marketing',
    price: 399,
    duration: 8,
    level: 'Intermediate',
    language: 'English',
    isPublished: true,
    learningOutcomes: [
      'Build a massive email list from scratch',
      'Write subject lines that get 40%+ open rates',
      'Create automated welcome and sales sequences',
      'Segment lists for hyper-personalized messaging',
      'Master email deliverability and avoid spam folders'
    ],
    sections: [
      {
        title: 'Part 1: List Building',
        order: 1,
        lessons: [
          {
            title: 'The Power of Email Marketing',
            order: 1,
            videoUrl: 'https://www.youtube.com/embed/2vYlFfXn_Z4',
            content: 'Why email is still king of ROI.',
            isPreview: true,
          },
          {
            title: 'Lead Magnets that Actually Work',
            order: 2,
            videoUrl: 'https://www.youtube.com/embed/H6L0_fA2fQo',
            content: 'Attracting the right subscribers.',
          },
        ],
      },
      {
        title: 'Part 2: Copy and Automation',
        order: 2,
        lessons: [
          {
            title: 'Copywriting for High Conversion',
            order: 1,
            videoUrl: 'https://www.youtube.com/embed/rVq8B8f0x_0',
            content: 'Writing emails that sell.',
          },
          {
            title: 'Setting Up Your First Automation',
            order: 2,
            videoUrl: 'https://www.youtube.com/embed/qP6_Z9X-76s',
            content: 'Building a 24/7 sales machine.',
          },
        ],
      },
    ],
  },
  {
    title: 'Financial Management for Professionals',
    description:
      'Master the financial tools needed for business leadership. Understand financial statements, investment analysis, and corporate budgeting.',
    category: 'Business',
    price: 1499,
    duration: 25,
    level: 'Intermediate',
    language: 'English',
    isPublished: true,
    learningOutcomes: [
      'Analyze Balance Sheets and P&L Statements',
      'Calculate ROI and NPV for business projects',
      'Manage corporate cash flow and working capital',
      'Develop long-term financial forecasts',
      'Understand debt and equity financing'
    ],
    sections: [
      {
        title: 'Module 1: Financial Analysis',
        order: 1,
        lessons: [
          {
            title: 'Introduction to Corporate Finance',
            order: 1,
            videoUrl: 'https://www.youtube.com/embed/WEdXmP0lY6c',
            content: 'The role of finance in business.',
            isPreview: true,
          },
          {
            title: 'Reading Financial Statements',
            order: 2,
            videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw',
            content: 'Unlocking the story behind numbers.',
          },
        ],
      },
      {
        title: 'Module 2: Strategic Finance',
        order: 2,
        lessons: [
          {
            title: 'Budgeting and Forecasting',
            order: 1,
            videoUrl: 'https://www.youtube.com/embed/vLqTf2b6zVw',
            content: 'Planning for future growth.',
          },
          {
            title: 'Capital Budgeting Techniques',
            order: 2,
            videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw',
            content: 'Deciding where to invest.',
          },
        ],
      },
    ],
  },
  {
    title: 'Business Analytics & Decision Making',
    description:
      'Turn raw business data into actionable strategic insights. Learn to use data-driven frameworks to solve complex organizational challenges.',
    category: 'Business',
    price: 1999,
    duration: 30,
    level: 'Advanced',
    language: 'English',
    isPublished: true,
    learningOutcomes: [
      'Apply statistical methods to business problems',
      'Build predictive models for sales and marketing',
      'Create high-impact data visualizations',
      'Optimize business processes using data',
      'Lead data-driven organizational change'
    ],
    sections: [
      {
        title: 'Section 1: Data Intelligence',
        order: 1,
        lessons: [
          {
            title: 'The Data-Driven Organization',
            order: 1,
            videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw',
            content: 'Building a culture of analytics.',
            isPreview: true,
          },
          {
            title: 'Key Performance Indicators (KPIs)',
            order: 2,
            videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw',
            content: 'Measuring what matters.',
          },
        ],
      },
      {
        title: 'Section 2: Advanced Analytics',
        order: 2,
        lessons: [
          {
            title: 'Predictive Modeling in Business',
            order: 1,
            videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw',
            content: 'Forecasting future trends.',
          },
          {
            title: 'Data Visualization for Executives',
            order: 2,
            videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw',
            content: 'Communicating insights effectively.',
          },
        ],
      },
    ],
  },
  {
    title: 'Machine Learning Masterclass',
    description:
      'Master the world of Artificial Intelligence. Build, train, and deploy sophisticated machine learning models using Python and industry-leading libraries.',
    category: 'Data Science',
    price: 2499,
    duration: 45,
    level: 'Advanced',
    language: 'English',
    isPublished: true,
    learningOutcomes: [
      'Implement Supervised and Unsupervised Learning',
      'Build Neural Networks from scratch with TensorFlow',
      'Process and analyze massive datasets with Pandas',
      'Deploy ML models as web services',
      'Master Natural Language Processing (NLP)'
    ],
    sections: [
      {
        title: 'Phase 1: ML Fundamentals',
        order: 1,
        lessons: [
          {
            title: 'Introduction to Machine Learning',
            order: 1,
            videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw',
            content: 'How machines learn from data.',
            isPreview: true,
          },
          {
            title: 'Regression and Classification',
            order: 2,
            videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw',
            content: 'Predicting continuous and categorical values.',
          },
        ],
      },
      {
        title: 'Phase 2: Deep Learning',
        order: 1,
        lessons: [
          {
            title: 'Neural Networks Architecture',
            order: 1,
            videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw',
            content: 'Understanding layers and neurons.',
          },
          {
            title: 'Convolutional Neural Networks (CNN)',
            order: 2,
            videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw',
            content: 'Advanced computer vision.',
          },
          {
            title: 'Deploying Models to Production',
            order: 3,
            videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw',
            content: 'Making your models accessible.',
          },
        ],
      },
    ],
  },
  {
    title: 'Data Analytics with PowerBI & SQL',
    description:
      'The complete toolkit for modern data analysts. Master SQL for data extraction and PowerBI for stunning, interactive dashboards.',
    category: 'Data Science',
    price: 999,
    duration: 22,
    level: 'Intermediate',
    language: 'English',
    isPublished: true,
    learningOutcomes: [
      'Write complex SQL queries for data analysis',
      'Design relational database schemas',
      'Create interactive dashboards in PowerBI',
      'Master DAX formulas for advanced calculations',
      'Automate data refreshing and reporting'
    ],
    sections: [
      {
        title: 'Module 1: SQL Mastery',
        order: 1,
        lessons: [
          {
            title: 'SQL for Data Analysis',
            order: 1,
            videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw',
            content: 'Joining, grouping, and filtering data.',
            isPreview: true,
          },
          {
            title: 'Advanced Query Techniques',
            order: 2,
            videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw',
            content: 'Window functions and CTEs.',
          },
        ],
      },
      {
        title: 'Module 2: PowerBI Visualization',
        order: 2,
        lessons: [
          {
            title: 'Connecting Data Sources',
            order: 1,
            videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw',
            content: 'Importing data into PowerBI.',
          },
          {
            title: 'Building Interactive Dashboards',
            order: 2,
            videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw',
            content: 'Creating a cohesive data story.',
          },
        ],
      },
    ],
  },
];

async function findOrCreateUser(data) {
  let user = await User.findOne({ email: data.email });
  if (user) {
    console.log(`  User exists: ${data.email}`);
    return user;
  }
  user = await User.create({ ...data, isVerified: true });
  console.log(`  Created user: ${data.email}`);
  return user;
}

async function createCourseWithContent(courseMeta, instructorId) {
  const { sections, ...fields } = courseMeta;
  const course = await Course.create({ ...fields, instructor: instructorId });
  console.log(`Created course: "${course.title}" (₹${course.price})`);

  for (const sectionData of sections) {
    const { lessons, ...sectionFields } = sectionData;
    const section = await Section.create({
      ...sectionFields,
      course: course._id,
    });
    const lessonIds = [];
    for (const lessonData of lessons) {
      const lesson = await Lesson.create({
        ...lessonData,
        section: section._id,
        course: course._id,
      });
      lessonIds.push(lesson._id);
    }
    section.lessons = lessonIds;
    await section.save();
    course.sections.push(section._id);
  }

  await course.save();
  console.log(`  → ${sections.length} sections added`);
  return course;
}

async function enrollStudent(student, course, progress = 20) {
  await Enrollment.create({
    student: student._id,
    course: course._id,
    firstName: student.firstName,
    lastName: student.lastName,
    email: student.email,
    phone: student.phone,
    status: 'active',
    progress,
    completedLessons: [],
  });

  await Course.findByIdAndUpdate(course._id, {
    $addToSet: { students: student._id },
    $inc: { enrollments: 1 },
  });

  await User.findByIdAndUpdate(student._id, {
    $addToSet: { enrolledCourses: course._id },
  });

  console.log(
    `  Enrolled student in "${course.title}" (${progress}% progress)`
  );
}

async function seed() {
  const uri =
    process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/course_planner';
  await mongoose.connect(uri);
  console.log('Connected to MongoDB\n');

  console.log('Clearing existing data...');
  await Course.deleteMany({});
  await Section.deleteMany({});
  await Lesson.deleteMany({});
  await Enrollment.deleteMany({});
  console.log('Data cleared.\n');

  const instructor = await findOrCreateUser(DEMO_USERS.instructor);
  const student = await findOrCreateUser(DEMO_USERS.student);

  const freeCourse = await createCourseWithContent(FREE_COURSE, instructor._id);
  const paidCourse = await createCourseWithContent(PAID_COURSE, instructor._id);

  console.log('\nAdding requested courses...');
  for (const courseData of ADDITIONAL_COURSES) {
    await createCourseWithContent(courseData, instructor._id);
  }

  const allCourses = await Course.find();
  for (const c of allCourses) {
    await User.findByIdAndUpdate(instructor._id, {
      $addToSet: { createdCourses: c._id },
    });
  }

  // Pre-enroll student in the free course
  await enrollStudent(student, freeCourse, 20);

  console.log('\n========== DEMO ACCOUNTS ==========');
  console.log('Login: http://localhost:3001');
  console.log('Instructor: instructor@demo.com / demo123');
  console.log('Student:    student@demo.com / demo123');

  console.log('\n========== COURSES ==========');
  console.log(`Total courses in database: ${allCourses.length}`);

  console.log('\nRe-run: npm run seed');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
