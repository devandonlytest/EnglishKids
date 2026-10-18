import { PrismaClient, UserRole, PublicationStatus, QuestionType, Difficulty } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting database seed...");

  // 1. Create Grades 1 to 5
  const grades = [
    { level: 1, name: "Grade 1 (Lớp 1 - Starters)" },
    { level: 2, name: "Grade 2 (Lớp 2 - Movers Prep)" },
    { level: 3, name: "Grade 3 (Lớp 3 - Explorers)" },
    { level: 4, name: "Grade 4 (Lớp 4 - Achievers)" },
    { level: 5, name: "Grade 5 (Lớp 5 - Flyers)" },
  ];

  for (const grade of grades) {
    await prisma.grade.upsert({
      where: { level: grade.level },
      update: { name: grade.name },
      create: grade,
    });
  }
  console.log("Seeded grades 1-5.");

  // 2. Create English Subject
  const subject = await prisma.subject.upsert({
    where: { slug: "english" },
    update: { name: "English for Kids", description: "Comprehensive English curriculum for children" },
    create: {
      slug: "english",
      name: "English for Kids",
      description: "Interactive English curriculum covering phonics, vocabulary, listening, reading, and quizzes.",
    },
  });
  console.log("Seeded subject: English.");

  // 3. Create Default Users (Admin, Teacher, Parent, Student)
  const salt = await bcrypt.genSalt(10);
  const defaultPasswordHash = await bcrypt.hash("Password123!", salt);

  const admin = await prisma.user.upsert({
    where: { email: "admin@eduforkids.com" },
    update: {},
    create: {
      email: "admin@eduforkids.com",
      displayName: "System Admin",
      passwordHash: defaultPasswordHash,
      role: UserRole.ADMIN,
    },
  });

  const teacher = await prisma.user.upsert({
    where: { email: "teacher@eduforkids.com" },
    update: {},
    create: {
      email: "teacher@eduforkids.com",
      displayName: "Ms. Emma",
      passwordHash: defaultPasswordHash,
      role: UserRole.TEACHER,
    },
  });

  const student = await prisma.user.upsert({
    where: { email: "student@eduforkids.com" },
    update: {},
    create: {
      email: "student@eduforkids.com",
      displayName: "Tommy",
      passwordHash: defaultPasswordHash,
      role: UserRole.STUDENT,
    },
  });
  console.log("Seeded users: admin, teacher, student.");

  // 4. Create Grade 1 Lesson: "Hello & Colors"
  const grade1 = await prisma.grade.findUniqueOrThrow({ where: { level: 1 } });

  const existingLesson = await prisma.lesson.findFirst({
    where: {
      gradeId: grade1.id,
      subjectId: subject.id,
      slug: "hello-and-colors",
      version: 1,
    },
  });

  if (!existingLesson) {
    const lesson = await prisma.lesson.create({
      data: {
        gradeId: grade1.id,
        subjectId: subject.id,
        createdById: teacher.id,
        reviewedById: admin.id,
        slug: "hello-and-colors",
        title: "Hello & Fun Colors!",
        summary: "Meet new animal friends, learn greetings and discover bright colors like Red, Blue, and Yellow!",
        imageUrl: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=800&q=80",
        audioUrl: "https://cdn.freesound.org/previews/320/320655_5260872-lq.mp3",
        learningGoals: [
          "Greet someone with 'Hello' and 'Goodbye'",
          "Name 3 colors: Red, Blue, Yellow",
          "Ask 'What color is it?'",
        ],
        content: {
          storyTitle: "Sammy the Sunny Cat",
          storyParagraphs: [
            "Sammy is a little cat. He loves bright colors!",
            "Look at the red apple! Look at the blue sky! Look at the yellow sun!",
            "Can you say hello to Sammy?",
          ],
        },
        status: PublicationStatus.PUBLISHED,
        publishedAt: new Date(),
        vocabulary: {
          create: [
            {
              word: "Hello",
              partOfSpeech: "interjection",
              pronunciation: "/həˈləʊ/",
              meaningEn: "Used as a greeting when meeting someone.",
              meaningVi: "Xin chào",
              exampleEn: "Hello, teacher!",
              exampleVi: "Xin chào cô giáo!",
              imageUrl: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=600&q=80",
              audioUrl: "https://ssl.gstatic.com/dictionary/static/sounds/20200429/hello--_gb_1.mp3",
              position: 0,
            },
            {
              word: "Red",
              partOfSpeech: "adjective",
              pronunciation: "/red/",
              meaningEn: "The color of ripe strawberries or blood.",
              meaningVi: "Màu đỏ",
              exampleEn: "The apple is red.",
              exampleVi: "Quả táo có màu đỏ.",
              imageUrl: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80",
              audioUrl: "https://ssl.gstatic.com/dictionary/static/sounds/20200429/red--_gb_1.mp3",
              position: 1,
            },
            {
              word: "Blue",
              partOfSpeech: "adjective",
              pronunciation: "/bluː/",
              meaningEn: "The color of the clear daytime sky and the deep sea.",
              meaningVi: "Màu xanh da trời",
              exampleEn: "I love the blue bird.",
              exampleVi: "Tôi yêu chú chim màu xanh.",
              imageUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80",
              audioUrl: "https://ssl.gstatic.com/dictionary/static/sounds/20200429/blue--_gb_1.mp3",
              position: 2,
            },
            {
              word: "Yellow",
              partOfSpeech: "adjective",
              pronunciation: "/ˈjel.əʊ/",
              meaningEn: "The color of lemons or sunshine.",
              meaningVi: "Màu vàng",
              exampleEn: "The sun is yellow.",
              exampleVi: "Mặt trời có màu vàng.",
              imageUrl: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=600&q=80",
              audioUrl: "https://ssl.gstatic.com/dictionary/static/sounds/20200429/yellow--_gb_1.mp3",
              position: 3,
            },
          ],
        },
        grammar: {
          create: [
            {
              title: "What color is it?",
              structure: "It is + [color].",
              explanationEn: "Use this question to ask about the color of something.",
              explanationVi: "Dùng câu hỏi này khi muốn hỏi một vật có màu gì.",
              examples: [
                "What color is it? - It is red.",
                "What color is it? - It is blue.",
              ],
              position: 0,
            },
          ],
        },
        exerciseSets: {
          create: [
            {
              title: "Colors & Greetings Fun Quiz",
              description: "Test your superpower with colors and greetings!",
              difficulty: Difficulty.EASY,
              status: PublicationStatus.PUBLISHED,
              questions: {
                create: [
                  {
                    type: QuestionType.SINGLE_CHOICE,
                    prompt: "What color is the ripe apple?",
                    points: 10,
                    position: 0,
                    explanation: "Ripe apples are red!",
                    answerKey: { correctOptionLabel: "A" },
                    options: {
                      create: [
                        { label: "A", content: "Red", position: 0 },
                        { label: "B", content: "Blue", position: 1 },
                        { label: "C", content: "Green", position: 2 },
                      ],
                    },
                  },
                  {
                    type: QuestionType.SINGLE_CHOICE,
                    prompt: "What do you say when you meet your teacher in the morning?",
                    points: 10,
                    position: 1,
                    explanation: "We say 'Hello' or 'Good morning'!",
                    answerKey: { correctOptionLabel: "B" },
                    options: {
                      create: [
                        { label: "A", content: "Goodbye", position: 0 },
                        { label: "B", content: "Hello", position: 1 },
                        { label: "C", content: "Good night", position: 2 },
                      ],
                    },
                  },
                ],
              },
            },
          ],
        },
      },
    });
    console.log(`Created sample lesson: ${lesson.title}`);
  }

  console.log("Database seed completed successfully.");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
