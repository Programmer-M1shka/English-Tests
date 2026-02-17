import { Component, OnDestroy } from '@angular/core';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  selectedAnswer?: number;
  points: number;
  level?: string;
  subject: string;
}

interface AttemptRecord {
  subject: string;
  subjectName: string;
  level: string;
  score: number;
  totalPoints: number;
  percentage: number;
  questionsCount: number;
  startTime: string;
  endTime: string;
  elapsedSeconds: number;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnDestroy {
  title = 'Test-English';


  selectedSubject: string | null = null;
  selectedLevel: string | null = null;
  dropdownOpen = false;

  // Modal states
  showStartModal = false;
  showSubmitModal = false;
  showHistoryModal = false;

  // Timer
  timerInterval: any = null;
  remainingSeconds = 20 * 60;
  timerActive = false;

  // History
  attemptHistory: AttemptRecord[] = [];

  subjects = [
    { code: 'grammar',        name: 'Grammar',        icon: '📝', hasLevels: true },
    { code: 'vocabulary',     name: 'Vocabulary',     icon: '📚', hasLevels: true },
    { code: 'reading',        name: 'Reading',        icon: '📖', hasLevels: true },
    { code: 'use-of-english', name: 'Use of English', icon: '✍️', hasLevels: true },
    { code: 'writing',        name: 'Writing',        icon: '✏️', hasLevels: true },
    { code: 'exams',          name: 'Exams',          icon: '🎯', hasLevels: true }
  ];

  levels = [
    { code: 'A1', name: 'Beginner' },
    { code: 'A2', name: 'Elementary' },
    { code: 'B1', name: 'Intermediate' },
    { code: 'B2', name: 'Upper Intermediate' },
    { code: 'C1', name: 'Advanced' },
    { code: 'C2', name: 'Proficiency' }
  ];

  constructor() {
    this.loadHistory();
  }


 allQuestions: Question[] = [

    // გრამატიკა
// A1 (15)
{ id: 1, subject: 'grammar', level: 'A1', question: 'I _____ a student.', options: ['a. am', 'b. is', 'c. are', 'd. be'], correctAnswer: 0, points: 1.00 },
{ id: 2, subject: 'grammar', level: 'A1', question: 'She _____ happy.', options: ['a. am', 'b. is', 'c. are', 'd. be'], correctAnswer: 1, points: 1.00 },
{ id: 3, subject: 'grammar', level: 'A1', question: 'They _____ from London.', options: ['a. am', 'b. is', 'c. are', 'd. be'], correctAnswer: 2, points: 1.00 },
{ id: 4, subject: 'grammar', level: 'A1', question: 'This _____ my book.', options: ['a. am', 'b. is', 'c. are', 'd. be'], correctAnswer: 1, points: 1.00 },
{ id: 5, subject: 'grammar', level: 'A1', question: 'We _____ teachers.', options: ['a. am', 'b. is', 'c. are', 'd. be'], correctAnswer: 2, points: 1.00 },
{ id: 6, subject: 'grammar', level: 'A1', question: 'He _____ my friend.', options: ['a. am', 'b. is', 'c. are', 'd. be'], correctAnswer: 1, points: 1.00 },
{ id: 7, subject: 'grammar', level: 'A1', question: 'I _____ 18 years old.', options: ['a. am', 'b. is', 'c. are', 'd. be'], correctAnswer: 0, points: 1.00 },
{ id: 8, subject: 'grammar', level: 'A1', question: 'They _____ students.', options: ['a. am', 'b. is', 'c. are', 'd. be'], correctAnswer: 2, points: 1.00 },
{ id: 9, subject: 'grammar', level: 'A1', question: 'It _____ cold today.', options: ['a. am', 'b. is', 'c. are', 'd. be'], correctAnswer: 1, points: 1.00 },
{ id: 10, subject: 'grammar', level: 'A1', question: 'You _____ my best friend.', options: ['a. am', 'b. is', 'c. are', 'd. be'], correctAnswer: 2, points: 1.00 },
{ id: 11, subject: 'grammar', level: 'A1', question: 'She _____ a doctor.', options: ['a. am', 'b. is', 'c. are', 'd. be'], correctAnswer: 1, points: 1.00 },
{ id: 12, subject: 'grammar', level: 'A1', question: 'We _____ at school.', options: ['a. am', 'b. is', 'c. are', 'd. be'], correctAnswer: 2, points: 1.00 },
{ id: 13, subject: 'grammar', level: 'A1', question: 'I _____ from Georgia.', options: ['a. am', 'b. is', 'c. are', 'd. be'], correctAnswer: 0, points: 1.00 },
{ id: 14, subject: 'grammar', level: 'A1', question: 'That _____ my car.', options: ['a. am', 'b. is', 'c. are', 'd. be'], correctAnswer: 1, points: 1.00 },
{ id: 15, subject: 'grammar', level: 'A1', question: 'They _____ ready.', options: ['a. am', 'b. is', 'c. are', 'd. be'], correctAnswer: 2, points: 1.00 },

// A2 (15)
{ id: 16, subject: 'grammar', level: 'A2', question: 'She _____ to school every day.', options: ['a. go', 'b. goes', 'c. going', 'd. gone'], correctAnswer: 1, points: 1.00 },
{ id: 17, subject: 'grammar', level: 'A2', question: 'We _____ dinner now.', options: ['a. have', 'b. having', 'c. are having', 'd. had'], correctAnswer: 2, points: 1.00 },
{ id: 18, subject: 'grammar', level: 'A2', question: 'There _____ some milk in the fridge.', options: ['a. is', 'b. are', 'c. be', 'd. were'], correctAnswer: 0, points: 1.00 },
{ id: 19, subject: 'grammar', level: 'A2', question: 'I _____ my homework yesterday.', options: ['a. do', 'b. did', 'c. done', 'd. doing'], correctAnswer: 1, points: 1.00 },
{ id: 20, subject: 'grammar', level: 'A2', question: 'She can _____ English.', options: ['a. speaks', 'b. speak', 'c. speaking', 'd. spoke'], correctAnswer: 1, points: 1.00 },
{ id: 21, subject: 'grammar', level: 'A2', question: 'They _____ watching TV.', options: ['a. is', 'b. are', 'c. am', 'd. be'], correctAnswer: 1, points: 1.00 },
{ id: 22, subject: 'grammar', level: 'A2', question: 'He _____ already finished.', options: ['a. has', 'b. have', 'c. had', 'd. having'], correctAnswer: 0, points: 1.00 },
{ id: 23, subject: 'grammar', level: 'A2', question: 'This book is _____ than that one.', options: ['a. interesting', 'b. more interesting', 'c. most interesting', 'd. interest'], correctAnswer: 1, points: 1.00 },
{ id: 24, subject: 'grammar', level: 'A2', question: 'I have lived here _____ 5 years.', options: ['a. since', 'b. for', 'c. from', 'd. at'], correctAnswer: 1, points: 1.00 },
{ id: 25, subject: 'grammar', level: 'A2', question: 'She _____ to the gym twice a week.', options: ['a. go', 'b. goes', 'c. going', 'd. gone'], correctAnswer: 1, points: 1.00 },
{ id: 26, subject: 'grammar', level: 'A2', question: 'There are _____ apples on the table.', options: ['a. much', 'b. little', 'c. many', 'd. any'], correctAnswer: 2, points: 1.00 },
{ id: 27, subject: 'grammar', level: 'A2', question: 'I am afraid _____ spiders.', options: ['a. of', 'b. from', 'c. with', 'd. at'], correctAnswer: 0, points: 1.00 },
{ id: 28, subject: 'grammar', level: 'A2', question: 'She is the _____ girl in the class.', options: ['a. tall', 'b. taller', 'c. tallest', 'd. more tall'], correctAnswer: 2, points: 1.00 },
{ id: 29, subject: 'grammar', level: 'A2', question: 'We _____ visit our grandparents tomorrow.', options: ['a. will', 'b. did', 'c. are', 'd. have'], correctAnswer: 0, points: 1.00 },
{ id: 30, subject: 'grammar', level: 'A2', question: 'I enjoy _____ music.', options: ['a. listen', 'b. listening', 'c. to listen', 'd. listened'], correctAnswer: 1, points: 1.00 },

// B1 (20)
{ id: 31, subject: 'grammar', level: 'B1', question: 'If I _____ more money, I would travel the world.', options: ['a. have', 'b. had', 'c. will have', 'd. would have'], correctAnswer: 1, points: 1.00 },
{ id: 32, subject: 'grammar', level: 'B1', question: 'She said she _____ already seen the movie.', options: ['a. has', 'b. had', 'c. have', 'd. having'], correctAnswer: 1, points: 1.00 },
{ id: 33, subject: 'grammar', level: 'B1', question: 'I am looking forward to _____ you next week.', options: ['a. see', 'b. seeing', 'c. saw', 'd. to see'], correctAnswer: 1, points: 1.00 },
{ id: 34, subject: 'grammar', level: 'B1', question: 'He usually _____ to work by bus.', options: ['a. go', 'b. goes', 'c. going', 'd. went'], correctAnswer: 1, points: 1.00 },
{ id: 35, subject: 'grammar', level: 'B1', question: 'I _____ never been to Paris before.', options: ['a. have', 'b. had', 'c. has', 'd. having'], correctAnswer: 0, points: 1.00 },
{ id: 36, subject: 'grammar', level: 'B1', question: 'He suggested _____ earlier to avoid traffic.', options: ['a. leave', 'b. to leave', 'c. leaving', 'd. left'], correctAnswer: 2, points: 1.00 },
{ id: 37, subject: 'grammar', level: 'B1', question: 'It’s time we _____ something about this problem.', options: ['a. do', 'b. did', 'c. have done', 'd. will do'], correctAnswer: 1, points: 1.00 },
{ id: 38, subject: 'grammar', level: 'B1', question: 'He _____ when the phone rang.', options: ['a. sleeps', 'b. slept', 'c. was sleeping', 'd. sleeping'], correctAnswer: 2, points: 1.00 },
{ id: 39, subject: 'grammar', level: 'B1', question: 'By next month, I _____ this book.', options: ['a. will read', 'b. will have read', 'c. have read', 'd. read'], correctAnswer: 1, points: 1.00 },
{ id: 40, subject: 'grammar', level: 'B1', question: 'She acts as if she _____ everything.', options: ['a. knows', 'b. knew', 'c. known', 'd. knowing'], correctAnswer: 1, points: 1.00 },
{ id: 41, subject: 'grammar', level: 'B1', question: 'I wish I _____ more time to finish my project.', options: ['a. have', 'b. had', 'c. will have', 'd. having'], correctAnswer: 1, points: 1.00 },
{ id: 42, subject: 'grammar', level: 'B1', question: 'The film is too long _____ I will leave early.', options: ['a. so', 'b. because', 'c. although', 'd. that'], correctAnswer: 3, points: 1.00 },
{ id: 43, subject: 'grammar', level: 'B1', question: 'He promised _____ me tomorrow.', options: ['a. call', 'b. calling', 'c. to call', 'd. called'], correctAnswer: 2, points: 1.00 },
{ id: 44, subject: 'grammar', level: 'B1', question: 'I had my hair _____ yesterday.', options: ['a. cut', 'b. cutting', 'c. to cut', 'd. cutted'], correctAnswer: 0, points: 1.00 },
{ id: 45, subject: 'grammar', level: 'B1', question: 'She is used to _____ early every day.', options: ['a. get up', 'b. getting up', 'c. got up', 'd. to get up'], correctAnswer: 1, points: 1.00 },
{ id: 46, subject: 'grammar', level: 'B1', question: 'If it rains, we _____ at home.', options: ['a. will stay', 'b. stay', 'c. stayed', 'd. staying'], correctAnswer: 0, points: 1.00 },
{ id: 47, subject: 'grammar', level: 'B1', question: 'I don’t mind _____ your homework.', options: ['a. help', 'b. helping', 'c. to help', 'd. helped'], correctAnswer: 1, points: 1.00 },
{ id: 48, subject: 'grammar', level: 'B1', question: 'She is looking forward to _____ her friends.', options: ['a. see', 'b. seeing', 'c. saw', 'd. to see'], correctAnswer: 1, points: 1.00 },
{ id: 49, subject: 'grammar', level: 'B1', question: 'He acted as if he _____ the manager.', options: ['a. is', 'b. was', 'c. were', 'd. be'], correctAnswer: 2, points: 1.00 },
{ id: 50, subject: 'grammar', level: 'B1', question: 'She is the most talented singer _____ I have ever known.', options: ['a. who', 'b. which', 'c. whose', 'd. whom'], correctAnswer: 0, points: 1.00 },

// B2 (20)
{ id: 51, subject: 'grammar', level: 'B2', question: 'Had I known, I _____ told you.', options: ['a. will have', 'b. would have', 'c. would', 'd. had'], correctAnswer: 1, points: 1.00 },
{ id: 52, subject: 'grammar', level: 'B2', question: 'She asked me if I _____ the document.', options: ['a. have signed', 'b. had signed', 'c. signed', 'd. signing'], correctAnswer: 1, points: 1.00 },
{ id: 53, subject: 'grammar', level: 'B2', question: 'It’s high time we _____ a decision.', options: ['a. make', 'b. made', 'c. making', 'd. to make'], correctAnswer: 1, points: 1.00 },
{ id: 54, subject: 'grammar', level: 'B2', question: 'I wish he _____ more patient.', options: ['a. is', 'b. was', 'c. were', 'd. be'], correctAnswer: 2, points: 1.00 },
{ id: 55, subject: 'grammar', level: 'B2', question: 'She insisted that he _____ present.', options: ['a. is', 'b. be', 'c. was', 'd. being'], correctAnswer: 1, points: 1.00 },
{ id: 56, subject: 'grammar', level: 'B2', question: 'By next year, I _____ finished my course.', options: ['a. will', 'b. will have', 'c. would', 'd. would have'], correctAnswer: 1, points: 1.00 },
{ id: 57, subject: 'grammar', level: 'B2', question: 'Hardly _____ the lecture started when the alarm rang.', options: ['a. had', 'b. did', 'c. has', 'd. was'], correctAnswer: 0, points: 1.00 },
{ id: 58, subject: 'grammar', level: 'B2', question: 'She talks as if she _____ everything.', options: ['a. knows', 'b. knew', 'c. know', 'd. known'], correctAnswer: 1, points: 1.00 },
{ id: 59, subject: 'grammar', level: 'B2', question: 'I would rather you _____ me the truth.', options: ['a. tell', 'b. told', 'c. telling', 'd. to tell'], correctAnswer: 1, points: 1.00 },
{ id: 60, subject: 'grammar', level: 'B2', question: 'It is essential that he _____ informed immediately.', options: ['a. is', 'b. be', 'c. was', 'd. being'], correctAnswer: 1, points: 1.00 },
{ id: 61, subject: 'grammar', level: 'B2', question: 'Not only _____ late, but he also forgot the documents.', options: ['a. he arrived', 'b. did he arrive', 'c. he did arrive', 'd. arrived he'], correctAnswer: 1, points: 1.00 },
{ id: 62, subject: 'grammar', level: 'B2', question: 'She objected to _____ treated unfairly.', options: ['a. be', 'b. being', 'c. been', 'd. to be'], correctAnswer: 1, points: 1.00 },
{ id: 63, subject: 'grammar', level: 'B2', question: 'Had it not been for your help, I _____ succeeded.', options: ['a. would not have', 'b. did not', 'c. will not', 'd. have not'], correctAnswer: 0, points: 1.00 },
{ id: 64, subject: 'grammar', level: 'B2', question: 'By the time she arrives, we _____ completed the project.', options: ['a. have', 'b. had', 'c. will have', 'd. would have'], correctAnswer: 2, points: 1.00 },
{ id: 65, subject: 'grammar', level: 'B2', question: 'I don’t think he _____ know the answer.', options: ['a. would', 'b. will', 'c. might', 'd. must'], correctAnswer: 2, points: 1.00 },
{ id: 66, subject: 'grammar', level: 'B2', question: 'I am not used to _____ so early.', options: ['a. get up', 'b. getting up', 'c. got up', 'd. to get up'], correctAnswer: 1, points: 1.00 },
{ id: 67, subject: 'grammar', level: 'B2', question: 'He demanded that the report _____ revised.', options: ['a. is', 'b. be', 'c. was', 'd. being'], correctAnswer: 1, points: 1.00 },
{ id: 68, subject: 'grammar', level: 'B2', question: 'I wish I _____ spoken to her before she left.', options: ['a. have', 'b. had', 'c. will have', 'd. having'], correctAnswer: 1, points: 1.00 },
{ id: 69, subject: 'grammar', level: 'B2', question: 'So difficult _____ the exam that many students failed.', options: ['a. is', 'b. was', 'c. were', 'd. has been'], correctAnswer: 1, points: 1.00 },
{ id: 70, subject: 'grammar', level: 'B2', question: 'He acted as if he _____ the manager.', options: ['a. is', 'b. was', 'c. were', 'd. be'], correctAnswer: 2, points: 1.00 },

// C1 (30)
{ id: 71, subject: 'grammar', level: 'C1', question: 'Hardly _____ the lecture begun when the alarm rang.', options: ['a. had', 'b. did', 'c. has', 'd. was'], correctAnswer: 0, points: 1.00 },
{ id: 72, subject: 'grammar', level: 'C1', question: 'No sooner _____ the meeting started than the lights went out.', options: ['a. had', 'b. did', 'c. has', 'd. was'], correctAnswer: 0, points: 1.00 },
{ id: 73, subject: 'grammar', level: 'C1', question: 'She behaves as if she _____ the final decision.', options: ['a. knows', 'b. knew', 'c. known', 'd. knowing'], correctAnswer: 1, points: 1.00 },
{ id: 74, subject: 'grammar', level: 'C1', question: 'Were I _____ earlier, I might have caught the train.', options: ['a. arrive', 'b. arrived', 'c. to arrive', 'd. arriving'], correctAnswer: 1, points: 1.00 },
{ id: 75, subject: 'grammar', level: 'C1', question: 'It is imperative that he _____ informed immediately.', options: ['a. is', 'b. be', 'c. was', 'd. being'], correctAnswer: 1, points: 1.00 },
{ id: 76, subject: 'grammar', level: 'C1', question: 'Had I known, I _____ warned you.', options: ['a. would', 'b. would have', 'c. will', 'd. had'], correctAnswer: 1, points: 1.00 },
{ id: 77, subject: 'grammar', level: 'C1', question: 'She talks as though she _____ everything.', options: ['a. knows', 'b. knew', 'c. known', 'd. knowing'], correctAnswer: 1, points: 1.00 },
{ id: 78, subject: 'grammar', level: 'C1', question: 'I wish I _____ more time to complete the project.', options: ['a. have', 'b. had', 'c. will have', 'd. having'], correctAnswer: 1, points: 1.00 },
{ id: 79, subject: 'grammar', level: 'C1', question: 'The more you study, _____ success you will achieve.', options: ['a. the greater', 'b. greater', 'c. the most', 'd. most'], correctAnswer: 0, points: 1.00 },
{ id: 80, subject: 'grammar', level: 'C1', question: 'Little _____ about the dangers of the experiment.', options: ['a. he cared', 'b. did he care', 'c. he did care', 'd. cared he'], correctAnswer: 1, points: 1.00 },
{ id: 81, subject: 'grammar', level: 'C1', question: 'Only after the evidence was examined _____ the verdict delivered.', options: ['a. was', 'b. did', 'c. had', 'd. were'], correctAnswer: 0, points: 1.00 },
{ id: 82, subject: 'grammar', level: 'C1', question: 'She denied _____ involved in the incident.', options: ['a. to be', 'b. being', 'c. be', 'd. been'], correctAnswer: 1, points: 1.00 },
{ id: 83, subject: 'grammar', level: 'C1', question: 'By the time she arrives, we _____ completed the task.', options: ['a. will', 'b. will have', 'c. have', 'd. had'], correctAnswer: 1, points: 1.00 },
{ id: 84, subject: 'grammar', level: 'C1', question: 'He suggested _____ earlier to avoid traffic.', options: ['a. leave', 'b. leaving', 'c. to leave', 'd. left'], correctAnswer: 1, points: 1.00 },
{ id: 85, subject: 'grammar', level: 'C1', question: 'I would rather you _____ me the truth.', options: ['a. tell', 'b. told', 'c. telling', 'd. to tell'], correctAnswer: 1, points: 1.00 },
{ id: 86, subject: 'grammar', level: 'C1', question: 'He acts as if he _____ the manager.', options: ['a. is', 'b. was', 'c. were', 'd. be'], correctAnswer: 2, points: 1.00 },
{ id: 87, subject: 'grammar', level: 'C1', question: 'It is high time we _____ something about the problem.', options: ['a. do', 'b. did', 'c. have done', 'd. will do'], correctAnswer: 1, points: 1.00 },
{ id: 88, subject: 'grammar', level: 'C1', question: 'Rarely _____ such dedication from a student.', options: ['a. I have seen', 'b. have I seen', 'c. I saw', 'd. did I saw'], correctAnswer: 1, points: 1.00 },
{ id: 89, subject: 'grammar', level: 'C1', question: 'She insisted that the report _____ revised.', options: ['a. is', 'b. be', 'c. was', 'd. being'], correctAnswer: 1, points: 1.00 },
{ id: 90, subject: 'grammar', level: 'C1', question: 'Under no circumstances _____ this information disclosed.', options: ['a. can', 'b. cannot', 'c. should', 'd. you can'], correctAnswer: 0, points: 1.00 },
{ id: 91, subject: 'grammar', level: 'C1', question: 'Had it not been for her support, he _____ succeeded.', options: ['a. would', 'b. would have', 'c. could', 'd. could have'], correctAnswer: 1, points: 1.00 },
{ id: 92, subject: 'grammar', level: 'C1', question: 'So complex _____ the issue that few understood it.', options: ['a. was', 'b. were', 'c. is', 'd. has been'], correctAnswer: 0, points: 1.00 },
{ id: 93, subject: 'grammar', level: 'C1', question: 'I am not accustomed to _____ up so early.', options: ['a. get', 'b. getting', 'c. got', 'd. to get'], correctAnswer: 1, points: 1.00 },
{ id: 94, subject: 'grammar', level: 'C1', question: 'He demanded that the rules _____ strictly followed.', options: ['a. is', 'b. be', 'c. was', 'd. being'], correctAnswer: 1, points: 1.00 },
{ id: 95, subject: 'grammar', level: 'C1', question: 'Never before _____ such a remarkable performance.', options: ['a. I witnessed', 'b. have I witnessed', 'c. did I witnessed', 'd. I have witness'], correctAnswer: 1, points: 1.00 },
{ id: 96, subject: 'grammar', level: 'C1', question: 'If only she _____ more time.', options: ['a. has', 'b. had', 'c. have', 'd. having'], correctAnswer: 1, points: 1.00 },
{ id: 97, subject: 'grammar', level: 'C1', question: 'The report is said _____ confidential.', options: ['a. to be', 'b. be', 'c. being', 'd. been'], correctAnswer: 0, points: 1.00 },
{ id: 98, subject: 'grammar', level: 'C1', question: 'By the time I arrived, they _____ left.', options: ['a. have', 'b. had', 'c. will have', 'd. would have'], correctAnswer: 1, points: 1.00 },
{ id: 99, subject: 'grammar', level: 'C1', question: 'So intense _____ the debate that it lasted for hours.', options: ['a. was', 'b. were', 'c. is', 'd. has been'], correctAnswer: 0, points: 1.00 },
{ id: 100, subject: 'grammar', level: 'C1', question: 'He talks as if he _____ the owner of the company.', options: ['a. is', 'b. was', 'c. were', 'd. be'], correctAnswer: 2, points: 1.00 },

// C2 (30)
{ id: 101, subject: 'grammar', level: 'C2', question: 'Had it not been for your advice, I _____ failed.', options: ['a. would', 'b. would have', 'c. could', 'd. could have'], correctAnswer: 1, points: 1.00 },
{ id: 102, subject: 'grammar', level: 'C2', question: 'Little _____ known about the hidden risks.', options: ['a. he was', 'b. did he', 'c. he did', 'd. was he'], correctAnswer: 1, points: 1.00 },
{ id: 103, subject: 'grammar', level: 'C2', question: 'Scarcely _____ I entered the room when the phone rang.', options: ['a. had', 'b. did', 'c. have', 'd. was'], correctAnswer: 0, points: 1.00 },
{ id: 104, subject: 'grammar', level: 'C2', question: 'Not until the end _____ she understand the full story.', options: ['a. did', 'b. had', 'c. was', 'd. has'], correctAnswer: 1, points: 1.00 },
{ id: 105, subject: 'grammar', level: 'C2', question: 'She behaves as if she _____ everything.', options: ['a. knows', 'b. knew', 'c. know', 'd. known'], correctAnswer: 1, points: 1.00 },
{ id: 106, subject: 'grammar', level: 'C2', question: 'Had I _____ earlier, I might have helped.', options: ['a. known', 'b. know', 'c. knew', 'd. knowing'], correctAnswer: 0, points: 1.00 },
{ id: 107, subject: 'grammar', level: 'C2', question: 'So difficult _____ the exam that many failed.', options: ['a. is', 'b. was', 'c. were', 'd. has been'], correctAnswer: 1, points: 1.00 },
{ id: 108, subject: 'grammar', level: 'C2', question: 'He talks as though he _____ the law.', options: ['a. knows', 'b. knew', 'c. know', 'd. known'], correctAnswer: 1, points: 1.00 },
{ id: 109, subject: 'grammar', level: 'C2', question: 'Had it not been for her warning, we _____ lost.', options: ['a. would', 'b. would have', 'c. could', 'd. could have'], correctAnswer: 1, points: 1.00 },
{ id: 110, subject: 'grammar', level: 'C2', question: 'I would rather you _____ me immediately.', options: ['a. tell', 'b. told', 'c. telling', 'd. to tell'], correctAnswer: 1, points: 1.00 },
{ id: 111, subject: 'grammar', level: 'C2', question: 'It is crucial that he _____ informed at once.', options: ['a. is', 'b. be', 'c. was', 'd. being'], correctAnswer: 1, points: 1.00 },
{ id: 112, subject: 'grammar', level: 'C2', question: 'Rarely _____ she so motivated.', options: ['a. I have seen', 'b. have I seen', 'c. I saw', 'd. did I saw'], correctAnswer: 1, points: 1.00 },
{ id: 113, subject: 'grammar', level: 'C2', question: 'No sooner _____ they arrived than it started raining.', options: ['a. had', 'b. did', 'c. has', 'd. was'], correctAnswer: 0, points: 1.00 },
{ id: 114, subject: 'grammar', level: 'C2', question: 'Only after the announcement _____ the crowd disperse.', options: ['a. did', 'b. had', 'c. was', 'd. were'], correctAnswer: 1, points: 1.00 },
{ id: 115, subject: 'grammar', level: 'C2', question: 'She demanded that the contract _____ signed immediately.', options: ['a. is', 'b. be', 'c. was', 'd. being'], correctAnswer: 1, points: 1.00 },
{ id: 116, subject: 'grammar', level: 'C2', question: 'I wish I _____ known about the problem sooner.', options: ['a. have', 'b. had', 'c. will have', 'd. having'], correctAnswer: 1, points: 1.00 },
{ id: 117, subject: 'grammar', level: 'C2', question: 'So intense _____ the debate that it lasted for hours.', options: ['a. is', 'b. was', 'c. were', 'd. has been'], correctAnswer: 1, points: 1.00 },
{ id: 118, subject: 'grammar', level: 'C2', question: 'He acted as if he _____ the owner of the company.', options: ['a. is', 'b. was', 'c. were', 'd. be'], correctAnswer: 2, points: 1.00 },
{ id: 119, subject: 'grammar', level: 'C2', question: 'By next year, I _____ completed the course.', options: ['a. will', 'b. will have', 'c. would', 'd. would have'], correctAnswer: 1, points: 1.00 },
{ id: 120, subject: 'grammar', level: 'C2', question: 'I don’t think he _____ know the answer.', options: ['a. would', 'b. will', 'c. might', 'd. must'], correctAnswer: 2, points: 1.00 },
{ id: 121, subject: 'grammar', level: 'C2', question: 'Had it not been for your intervention, the plan _____ failed.', options: ['a. would', 'b. would have', 'c. could', 'd. could have'], correctAnswer: 1, points: 1.00 },
{ id: 122, subject: 'grammar', level: 'C2', question: 'I am not used to _____ up so early.', options: ['a. get', 'b. getting', 'c. got', 'd. to get'], correctAnswer: 1, points: 1.00 },
{ id: 123, subject: 'grammar', level: 'C2', question: 'Never before _____ such an innovative idea.', options: ['a. have I seen', 'b. I have seen', 'c. did I saw', 'd. I saw'], correctAnswer: 0, points: 1.00 },
{ id: 124, subject: 'grammar', level: 'C2', question: 'It is vital that everyone _____ present at the meeting.', options: ['a. is', 'b. be', 'c. was', 'd. being'], correctAnswer: 1, points: 1.00 },
{ id: 125, subject: 'grammar', level: 'C2', question: 'By the time she returned, we _____ left.', options: ['a. will', 'b. had', 'c. have', 'd. would'], correctAnswer: 1, points: 1.00 },
{ id: 126, subject: 'grammar', level: 'C2', question: 'So urgent _____ the matter that immediate action was required.', options: ['a. was', 'b. were', 'c. is', 'd. has been'], correctAnswer: 0, points: 1.00 },
{ id: 127, subject: 'grammar', level: 'C2', question: 'I would prefer that he _____ the report himself.', options: ['a. completes', 'b. complete', 'c. completed', 'd. completing'], correctAnswer: 1, points: 1.00 },
{ id: 128, subject: 'grammar', level: 'C2', question: 'Had it not been for their help, we _____ finished in time.', options: ['a. would', 'b. would have', 'c. could', 'd. could have'], correctAnswer: 1, points: 1.00 },
{ id: 129, subject: 'grammar', level: 'C2', question: 'I wish I _____ spoken to her before she left.', options: ['a. have', 'b. had', 'c. will have', 'd. having'], correctAnswer: 1, points: 1.00 },
{ id: 130, subject: 'grammar', level: 'C2', question: 'Under no circumstances _____ this document released.', options: ['a. should', 'b. can', 'c. will', 'd. must'], correctAnswer: 0, points: 1.00 },









    // Vocabulary A1 Questions
  { id: 1, subject: 'vocabulary', level: 'A1', question: 'What is the opposite of "big"?', options: ['a. small', 'b. large', 'c. tall', 'd. long'], correctAnswer: 0, points: 1.00 },
  { id: 2, subject: 'vocabulary', level: 'A1', question: 'What color is the sun?', options: ['a. blue', 'b. yellow', 'c. green', 'd. black'], correctAnswer: 1, points: 1.00 },
  { id: 3, subject: 'vocabulary', level: 'A1', question: 'You drink _____ when you are thirsty.', options: ['a. bread', 'b. water', 'c. rice', 'd. meat'], correctAnswer: 1, points: 1.00 },
  { id: 4, subject: 'vocabulary', level: 'A1', question: 'Where do you sleep?', options: ['a. kitchen', 'b. bathroom', 'c. bedroom', 'd. office'], correctAnswer: 2, points: 1.00 },
  { id: 5, subject: 'vocabulary', level: 'A1', question: 'Which one is an animal?', options: ['a. table', 'b. dog', 'c. car', 'd. phone'], correctAnswer: 1, points: 1.00 },
  { id: 6, subject: 'vocabulary', level: 'A1', question: 'What do you use to write?', options: ['a. pen', 'b. cup', 'c. plate', 'd. chair'], correctAnswer: 0, points: 1.00 },
  { id: 7, subject: 'vocabulary', level: 'A1', question: 'What is the opposite of "hot"?', options: ['a. warm', 'b. cold', 'c. cool', 'd. wet'], correctAnswer: 1, points: 1.00 },
  { id: 8, subject: 'vocabulary', level: 'A1', question: 'Which one is food?', options: ['a. apple', 'b. shoe', 'c. book', 'd. car'], correctAnswer: 0, points: 1.00 },
  { id: 9, subject: 'vocabulary', level: 'A1', question: 'What do you wear on your feet?', options: ['a. gloves', 'b. shoes', 'c. hat', 'd. shirt'], correctAnswer: 1, points: 1.00 },
  { id: 10, subject: 'vocabulary', level: 'A1', question: 'Which word means "not happy"?', options: ['a. glad', 'b. sad', 'c. excited', 'd. funny'], correctAnswer: 1, points: 1.00 },

// Vocabulary A2

  { id: 11, subject: 'vocabulary', level: 'A2', question: 'What does "early" mean?', options: ['a. late', 'b. before time', 'c. slow', 'd. tired'], correctAnswer: 1, points: 1.00 },
  { id: 12, subject: 'vocabulary', level: 'A2', question: 'Which word means "not expensive"?', options: ['a. cheap', 'b. heavy', 'c. fast', 'd. strong'], correctAnswer: 0, points: 1.00 },
  { id: 13, subject: 'vocabulary', level: 'A2', question: 'What is the opposite of "dirty"?', options: ['a. wet', 'b. clean', 'c. old', 'd. dark'], correctAnswer: 1, points: 1.00 },
  { id: 14, subject: 'vocabulary', level: 'A2', question: 'You use a phone to _____.', options: ['a. eat', 'b. sleep', 'c. call people', 'd. cook'], correctAnswer: 2, points: 1.00 },
  { id: 15, subject: 'vocabulary', level: 'A2', question: 'Which one is a job?', options: ['a. doctor', 'b. hospital', 'c. medicine', 'd. patient'], correctAnswer: 0, points: 1.00 },
  { id: 16, subject: 'vocabulary', level: 'A2', question: 'What does "busy" mean?', options: ['a. free', 'b. tired', 'c. having a lot to do', 'd. angry'], correctAnswer: 2, points: 1.00 },
  { id: 17, subject: 'vocabulary', level: 'A2', question: 'The opposite of "short" is _____.', options: ['a. small', 'b. thin', 'c. long', 'd. low'], correctAnswer: 2, points: 1.00 },
  { id: 18, subject: 'vocabulary', level: 'A2', question: 'Where do you buy clothes?', options: ['a. bank', 'b. shop', 'c. school', 'd. hospital'], correctAnswer: 1, points: 1.00 },
  { id: 19, subject: 'vocabulary', level: 'A2', question: 'Which word means "very big"?', options: ['a. tiny', 'b. huge', 'c. narrow', 'd. short'], correctAnswer: 1, points: 1.00 },
  { id: 20, subject: 'vocabulary', level: 'A2', question: 'What do you do with your eyes?', options: ['a. hear', 'b. smell', 'c. see', 'd. taste'], correctAnswer: 2, points: 1.00 },


// Vocabulary B1 Questions

 { id: 21, subject: 'vocabulary', level: 'B1', question: 'What does "decide" mean?', options: ['a. choose', 'b. explain', 'c. forget', 'd. guess'], correctAnswer: 0, points: 1.50 },
  { id: 22, subject: 'vocabulary', level: 'B1', question: 'Which word is closest to "angry"?', options: ['a. calm', 'b. upset', 'c. relaxed', 'd. bored'], correctAnswer: 1, points: 1.50 },
  { id: 23, subject: 'vocabulary', level: 'B1', question: 'A "journey" is a _____.', options: ['a. job', 'b. trip', 'c. plan', 'd. break'], correctAnswer: 1, points: 1.50 },
  { id: 24, subject: 'vocabulary', level: 'B1', question: 'What does "improve" mean?', options: ['a. get worse', 'b. get better', 'c. stop', 'd. change'], correctAnswer: 1, points: 1.50 },
  { id: 25, subject: 'vocabulary', level: 'B1', question: 'Which word means "very tired"?', options: ['a. excited', 'b. exhausted', 'c. surprised', 'd. nervous'], correctAnswer: 1, points: 1.50 },
  { id: 26, subject: 'vocabulary', level: 'B1', question: 'What is a "deadline"?', options: ['a. free time', 'b. final time limit', 'c. holiday', 'd. meeting'], correctAnswer: 1, points: 1.50 },
  { id: 27, subject: 'vocabulary', level: 'B1', question: 'The opposite of "increase" is _____.', options: ['a. grow', 'b. reduce', 'c. add', 'd. rise'], correctAnswer: 1, points: 1.50 },
  { id: 28, subject: 'vocabulary', level: 'B1', question: 'Someone who repairs cars is a _____.', options: ['a. pilot', 'b. mechanic', 'c. waiter', 'd. farmer'], correctAnswer: 1, points: 1.50 },
  { id: 29, subject: 'vocabulary', level: 'B1', question: 'What does "support" mean?', options: ['a. help', 'b. stop', 'c. ignore', 'd. leave'], correctAnswer: 0, points: 1.50 },
  { id: 30, subject: 'vocabulary', level: 'B1', question: 'Which word means "possible"?', options: ['a. impossible', 'b. likely', 'c. never', 'd. no way'], correctAnswer: 1, points: 1.50 },
  { id: 31, subject: 'vocabulary', level: 'B1', question: 'What does "arrive" mean?', options: ['a. leave', 'b. come to a place', 'c. wait', 'd. stop'], correctAnswer: 1, points: 1.50 },
  { id: 32, subject: 'vocabulary', level: 'B1', question: 'Which word is closest to "quickly"?', options: ['a. slowly', 'b. suddenly', 'c. fast', 'd. late'], correctAnswer: 2, points: 1.50 },
  { id: 33, subject: 'vocabulary', level: 'B1', question: 'A "mistake" is something you do _____.', options: ['a. correctly', 'b. wrong', 'c. carefully', 'd. perfectly'], correctAnswer: 1, points: 1.50 },
  { id: 34, subject: 'vocabulary', level: 'B1', question: 'What does "prefer" mean?', options: ['a. like more', 'b. hate', 'c. forget', 'd. refuse'], correctAnswer: 0, points: 1.50 },
  { id: 35, subject: 'vocabulary', level: 'B1', question: 'Which word means "begin"?', options: ['a. end', 'b. finish', 'c. start', 'd. stop'], correctAnswer: 2, points: 1.50 },

// b2
{ id: 36, subject: 'vocabulary', level: 'B2', question: 'What does "achieve" mean?', options: ['a. fail', 'b. succeed', 'c. plan', 'd. try'], correctAnswer: 1, points: 2.00 },
  { id: 37, subject: 'vocabulary', level: 'B2', question: 'Which word is closest to "confident"?', options: ['a. nervous', 'b. sure', 'c. afraid', 'd. shy'], correctAnswer: 1, points: 2.00 },
  { id: 38, subject: 'vocabulary', level: 'B2', question: 'A "challenge" is something _____.', options: ['a. easy', 'b. boring', 'c. difficult', 'd. useless'], correctAnswer: 2, points: 2.00 },
  { id: 39, subject: 'vocabulary', level: 'B2', question: 'What does "avoid" mean?', options: ['a. look for', 'b. stay away from', 'c. enjoy', 'd. accept'], correctAnswer: 1, points: 2.00 },
  { id: 40, subject: 'vocabulary', level: 'B2', question: 'Which word means "continue"?', options: ['a. stop', 'b. quit', 'c. proceed', 'd. finish'], correctAnswer: 2, points: 2.00 },
  { id: 41, subject: 'vocabulary', level: 'B2', question: 'What does "require" mean?', options: ['a. need', 'b. refuse', 'c. offer', 'd. hide'], correctAnswer: 0, points: 2.00 },
  { id: 42, subject: 'vocabulary', level: 'B2', question: 'The opposite of "temporary" is _____.', options: ['a. short', 'b. quick', 'c. permanent', 'd. brief'], correctAnswer: 2, points: 2.00 },
  { id: 43, subject: 'vocabulary', level: 'B2', question: 'Which word is closest to "accurate"?', options: ['a. wrong', 'b. exact', 'c. messy', 'd. unclear'], correctAnswer: 1, points: 2.00 },
  { id: 44, subject: 'vocabulary', level: 'B2', question: 'What does "efficient" mean?', options: ['a. slow', 'b. effective', 'c. careless', 'd. weak'], correctAnswer: 1, points: 2.00 },
  { id: 45, subject: 'vocabulary', level: 'B2', question: 'A "solution" is an _____.', options: ['a. answer', 'b. problem', 'c. mistake', 'd. question'], correctAnswer: 0, points: 2.00 },
  { id: 46, subject: 'vocabulary', level: 'B2', question: 'What does "handle a situation" mean?', options: ['a. avoid it', 'b. manage it', 'c. forget it', 'd. create it'], correctAnswer: 1, points: 2.00 },
  { id: 47, subject: 'vocabulary', level: 'B2', question: 'Which word is closest to "reliable"?', options: ['a. careless', 'b. dependable', 'c. weak', 'd. risky'], correctAnswer: 1, points: 2.00 },
  { id: 48, subject: 'vocabulary', level: 'B2', question: 'What does "influence" mean?', options: ['a. ignore', 'b. affect', 'c. copy', 'd. stop'], correctAnswer: 1, points: 2.00 },
  { id: 49, subject: 'vocabulary', level: 'B2', question: 'Which word means "important"?', options: ['a. minor', 'b. essential', 'c. optional', 'd. extra'], correctAnswer: 1, points: 2.00 },
  { id: 50, subject: 'vocabulary', level: 'B2', question: 'What does "expect" mean?', options: ['a. hope for', 'b. forget', 'c. avoid', 'd. refuse'], correctAnswer: 0, points: 2.00 },
 // c1
  { id: 51, subject: 'vocabulary', level: 'C1', question: 'What does "justify" mean?', options: ['a. explain a reason', 'b. complain', 'c. refuse', 'd. hide'], correctAnswer: 0, points: 2.50 },
  { id: 52, subject: 'vocabulary', level: 'C1', question: 'Which word is closest to "inevitable"?', options: ['a. avoidable', 'b. certain', 'c. unlikely', 'd. optional'], correctAnswer: 1, points: 2.50 },
  { id: 53, subject: 'vocabulary', level: 'C1', question: 'What does "emphasize" mean?', options: ['a. ignore', 'b. highlight', 'c. reduce', 'd. hide'], correctAnswer: 1, points: 2.50 },
  { id: 54, subject: 'vocabulary', level: 'C1', question: 'Which word means "careful and precise"?', options: ['a. vague', 'b. meticulous', 'c. careless', 'd. casual'], correctAnswer: 1, points: 2.50 },
  { id: 55, subject: 'vocabulary', level: 'C1', question: 'What does "resilient" mean?', options: ['a. weak', 'b. able to recover quickly', 'c. slow', 'd. lazy'], correctAnswer: 1, points: 2.50 },
  { id: 56, subject: 'vocabulary', level: 'C1', question: 'Which word is closest to "controversial"?', options: ['a. agreed', 'b. debated', 'c. obvious', 'd. simple'], correctAnswer: 1, points: 2.50 },
  { id: 57, subject: 'vocabulary', level: 'C1', question: 'What does "allocate" mean?', options: ['a. remove', 'b. distribute', 'c. destroy', 'd. hide'], correctAnswer: 1, points: 2.50 },
  { id: 58, subject: 'vocabulary', level: 'C1', question: 'Which word means "long-lasting"?', options: ['a. temporary', 'b. brief', 'c. enduring', 'd. sudden'], correctAnswer: 2, points: 2.50 },
  { id: 59, subject: 'vocabulary', level: 'C1', question: 'What does "undermine" mean?', options: ['a. strengthen', 'b. weaken gradually', 'c. support', 'd. praise'], correctAnswer: 1, points: 2.50 },
  { id: 60, subject: 'vocabulary', level: 'C1', question: 'Which word is closest to "coherent"?', options: ['a. logical', 'b. confusing', 'c. random', 'd. unclear'], correctAnswer: 0, points: 2.50 },

  { id: 61, subject: 'vocabulary', level: 'C1', question: 'What does "anticipate" mean?', options: ['a. remember', 'b. expect', 'c. regret', 'd. deny'], correctAnswer: 1, points: 2.50 },
  { id: 62, subject: 'vocabulary', level: 'C1', question: 'Which word means "not clear"?', options: ['a. explicit', 'b. obscure', 'c. obvious', 'd. direct'], correctAnswer: 1, points: 2.50 },
  { id: 63, subject: 'vocabulary', level: 'C1', question: 'What does "implement" mean?', options: ['a. cancel', 'b. put into action', 'c. delay', 'd. question'], correctAnswer: 1, points: 2.50 },
  { id: 64, subject: 'vocabulary', level: 'C1', question: 'Which word is closest to "significant"?', options: ['a. minor', 'b. important', 'c. tiny', 'd. weak'], correctAnswer: 1, points: 2.50 },
  { id: 65, subject: 'vocabulary', level: 'C1', question: 'What does "comply" mean?', options: ['a. resist', 'b. obey', 'c. argue', 'd. ignore'], correctAnswer: 1, points: 2.50 },
  { id: 66, subject: 'vocabulary', level: 'C1', question: 'Which word means "extremely large"?', options: ['a. minimal', 'b. vast', 'c. narrow', 'd. slight'], correctAnswer: 1, points: 2.50 },
  { id: 67, subject: 'vocabulary', level: 'C1', question: 'What does "derive from" mean?', options: ['a. come from', 'b. remove', 'c. hide', 'd. destroy'], correctAnswer: 0, points: 2.50 },
  { id: 68, subject: 'vocabulary', level: 'C1', question: 'Which word is closest to "reluctant"?', options: ['a. eager', 'b. unwilling', 'c. excited', 'd. confident'], correctAnswer: 1, points: 2.50 },
  { id: 69, subject: 'vocabulary', level: 'C1', question: 'What does "enhance" mean?', options: ['a. worsen', 'b. improve', 'c. reduce', 'd. cancel'], correctAnswer: 1, points: 2.50 },
  { id: 70, subject: 'vocabulary', level: 'C1', question: 'Which word means "careless"?', options: ['a. thorough', 'b. negligent', 'c. precise', 'd. cautious'], correctAnswer: 1, points: 2.50 },
//c2

{ id: 71, subject: 'vocabulary', level: 'C2', question: 'What does "ambiguous" mean?', options: ['a. clear', 'b. having multiple meanings', 'c. false', 'd. proven'], correctAnswer: 1, points: 3.00 },
  { id: 72, subject: 'vocabulary', level: 'C2', question: 'Which word is closest to "ubiquitous"?', options: ['a. rare', 'b. everywhere', 'c. hidden', 'd. distant'], correctAnswer: 1, points: 3.00 },
  { id: 73, subject: 'vocabulary', level: 'C2', question: 'What does "scrutinize" mean?', options: ['a. ignore', 'b. examine closely', 'c. guess', 'd. simplify'], correctAnswer: 1, points: 3.00 },
  { id: 74, subject: 'vocabulary', level: 'C2', question: 'Which word means "short-lived"?', options: ['a. eternal', 'b. fleeting', 'c. permanent', 'd. stable'], correctAnswer: 1, points: 3.00 },
  { id: 75, subject: 'vocabulary', level: 'C2', question: 'What does "mitigate" mean?', options: ['a. worsen', 'b. reduce severity', 'c. ignore', 'd. create'], correctAnswer: 1, points: 3.00 },
  { id: 76, subject: 'vocabulary', level: 'C2', question: 'Which word is closest to "eloquent"?', options: ['a. silent', 'b. well-spoken', 'c. shy', 'd. careless'], correctAnswer: 1, points: 3.00 },
  { id: 77, subject: 'vocabulary', level: 'C2', question: 'What does "invalidate" mean?', options: ['a. confirm', 'b. make invalid', 'c. support', 'd. explain'], correctAnswer: 1, points: 3.00 },
  { id: 78, subject: 'vocabulary', level: 'C2', question: 'Which word means "showing no emotion"?', options: ['a. passionate', 'b. indifferent', 'c. expressive', 'd. emotional'], correctAnswer: 1, points: 3.00 },
  { id: 79, subject: 'vocabulary', level: 'C2', question: 'What does "contemplate" mean?', options: ['a. avoid thinking', 'b. think deeply', 'c. reject', 'd. announce'], correctAnswer: 1, points: 3.00 },
  { id: 80, subject: 'vocabulary', level: 'C2', question: 'Which word is closest to "obsolete"?', options: ['a. modern', 'b. outdated', 'c. useful', 'd. active'], correctAnswer: 1, points: 3.00 },

  { id: 81, subject: 'vocabulary', level: 'C2', question: 'What does "exacerbate" mean?', options: ['a. improve', 'b. make worse', 'c. solve', 'd. hide'], correctAnswer: 1, points: 3.00 },
  { id: 82, subject: 'vocabulary', level: 'C2', question: 'Which word means "extremely detailed"?', options: ['a. vague', 'b. superficial', 'c. exhaustive', 'd. brief'], correctAnswer: 2, points: 3.00 },
  { id: 83, subject: 'vocabulary', level: 'C2', question: 'What does "refute" mean?', options: ['a. support', 'b. prove wrong', 'c. repeat', 'd. explain'], correctAnswer: 1, points: 3.00 },
  { id: 84, subject: 'vocabulary', level: 'C2', question: 'Which word is closest to "tenacious"?', options: ['a. weak', 'b. persistent', 'c. careless', 'd. lazy'], correctAnswer: 1, points: 3.00 },
  { id: 85, subject: 'vocabulary', level: 'C2', question: 'What does "arbitrary" mean?', options: ['a. planned carefully', 'b. random or without reason', 'c. logical', 'd. fair'], correctAnswer: 1, points: 3.00 },
  { id: 86, subject: 'vocabulary', level: 'C2', question: 'Which word means "intentionally unclear"?', options: ['a. explicit', 'b. cryptic', 'c. obvious', 'd. direct'], correctAnswer: 1, points: 3.00 },
  { id: 87, subject: 'vocabulary', level: 'C2', question: 'What does "reconcile" mean?', options: ['a. separate', 'b. restore harmony', 'c. accuse', 'd. reject'], correctAnswer: 1, points: 3.00 },
  { id: 88, subject: 'vocabulary', level: 'C2', question: 'Which word is closest to "plausible"?', options: ['a. impossible', 'b. believable', 'c. ridiculous', 'd. false'], correctAnswer: 1, points: 3.00 },
  { id: 89, subject: 'vocabulary', level: 'C2', question: 'What does "substantiate" mean?', options: ['a. deny', 'b. prove with evidence', 'c. guess', 'd. hide'], correctAnswer: 1, points: 3.00 },
  { id: 90, subject: 'vocabulary', level: 'C2', question: 'Which word means "showing sharp intelligence"?', options: ['a. dull', 'b. astute', 'c. careless', 'd. naive'], correctAnswer: 1, points: 3.00 },








// აქ გავჩერდი






    // Reading A1 Questions
  { id: 11, subject: 'reading', level: 'A1', question: '"My name is Tom. I am 10 years old." How old is Tom?', options: ['a. 8', 'b. 9', 'c. 10', 'd. 11'], correctAnswer: 2, points: 1.00 },

{ id: 12, subject: 'reading', level: 'A1', question: '"I have a cat. Her name is Bella." What is the cat\'s name?', options: ['a. Tom', 'b. Bella', 'c. Lucy', 'd. Max'], correctAnswer: 1, points: 1.00 },

{ id: 13, subject: 'reading', level: 'A1', question: '"Today is Monday." What day is it?', options: ['a. Sunday', 'b. Monday', 'c. Tuesday', 'd. Wednesday'], correctAnswer: 1, points: 1.00 },

{ id: 14, subject: 'reading', level: 'A1', question: '"I like apples and bananas." Which fruits are mentioned?', options: ['a. apples only', 'b. bananas only', 'c. apples and bananas', 'd. oranges'], correctAnswer: 2, points: 1.00 },

{ id: 15, subject: 'reading', level: 'A1', question: '"The book is on the table." Where is the book?', options: ['a. under the table', 'b. on the table', 'c. near the table', 'd. behind the table'], correctAnswer: 1, points: 1.00 },

{ id: 16, subject: 'reading', level: 'A1', question: '"She is my sister." Who is she?', options: ['a. mother', 'b. sister', 'c. friend', 'd. teacher'], correctAnswer: 1, points: 1.00 },

{ id: 17, subject: 'reading', level: 'A1', question: '"I live in a small house." Where does the person live?', options: ['a. in a big city', 'b. in a school', 'c. in a small house', 'd. in a car'], correctAnswer: 2, points: 1.00 },

{ id: 18, subject: 'reading', level: 'A1', question: '"This is my dog." What animal is it?', options: ['a. cat', 'b. dog', 'c. bird', 'd. fish'], correctAnswer: 1, points: 1.00 },

{ id: 19, subject: 'reading', level: 'A1', question: '"I eat breakfast at 8 o\'clock." When does the person eat breakfast?', options: ['a. at 6', 'b. at 7', 'c. at 8', 'd. at 9'], correctAnswer: 2, points: 1.00 },

{ id: 20, subject: 'reading', level: 'A1', question: '"The sky is blue." What color is the sky?', options: ['a. green', 'b. red', 'c. blue', 'd. black'], correctAnswer: 2, points: 1.00 },

// a2

{ id: 21, subject: 'reading', level: 'A2', question: '"Anna goes to work by bus every day." How does Anna go to work?', options: ['a. by car', 'b. by bus', 'c. by train', 'd. on foot'], correctAnswer: 1, points: 1.00 },

{ id: 22, subject: 'reading', level: 'A2', question: '"Tom is tired because he worked late last night." Why is Tom tired?', options: ['a. He is sick', 'b. He worked late', 'c. He woke up early', 'd. He did exercise'], correctAnswer: 1, points: 1.00 },

{ id: 23, subject: 'reading', level: 'A2', question: '"The weather is cold, so she wears a jacket." Why does she wear a jacket?', options: ['a. It is raining', 'b. It is cold', 'c. It is sunny', 'd. It is windy'], correctAnswer: 1, points: 1.00 },

{ id: 24, subject: 'reading', level: 'A2', question: '"I usually drink coffee, but today I want tea." What does the person want today?', options: ['a. coffee', 'b. water', 'c. tea', 'd. juice'], correctAnswer: 2, points: 1.00 },

{ id: 25, subject: 'reading', level: 'A2', question: '"Sarah bought a new phone yesterday." When did Sarah buy the phone?', options: ['a. today', 'b. tomorrow', 'c. yesterday', 'd. last week'], correctAnswer: 2, points: 1.00 },

{ id: 26, subject: 'reading', level: 'A2', question: '"There are three apples on the table." How many apples are there?', options: ['a. two', 'b. three', 'c. four', 'd. five'], correctAnswer: 1, points: 1.00 },

{ id: 27, subject: 'reading', level: 'A2', question: '"He is learning English to get a better job." Why is he learning English?', options: ['a. to travel', 'b. to study abroad', 'c. to get a better job', 'd. to teach'], correctAnswer: 2, points: 1.00 },

{ id: 28, subject: 'reading', level: 'A2', question: '"The movie starts at 7:30 pm." When does the movie start?', options: ['a. at 7:00', 'b. at 7:15', 'c. at 7:30', 'd. at 8:00'], correctAnswer: 2, points: 1.00 },

{ id: 29, subject: 'reading', level: 'A2', question: '"She can speak English and Spanish." What languages can she speak?', options: ['a. English only', 'b. Spanish only', 'c. English and Spanish', 'd. English and French'], correctAnswer: 2, points: 1.00 },

{ id: 30, subject: 'reading', level: 'A2', question: '"They stayed at home because it was raining." Why did they stay at home?', options: ['a. it was cold', 'b. it was late', 'c. it was raining', 'd. it was sunny'], correctAnswer: 2, points: 1.00 },


// b2 

{ id: 31, subject: 'reading', level: 'B1', question: '"Mark missed the bus, so he arrived late at work." Why did Mark arrive late?', options: ['a. He woke up late', 'b. He missed the bus', 'c. He forgot his keys', 'd. He was sick'], correctAnswer: 1, points: 2.5 },

{ id: 32, subject: 'reading', level: 'B1', question: '"Lisa decided to study harder because she failed the exam." Why did Lisa decide to study harder?', options: ['a. She likes studying', 'b. She passed the exam', 'c. She failed the exam', 'd. She changed school'], correctAnswer: 2, points: 2.5 },

{ id: 33, subject: 'reading', level: 'B1', question: '"The hotel was comfortable, but it was quite expensive." What is true about the hotel?', options: ['a. It was cheap', 'b. It was uncomfortable', 'c. It was comfortable but expensive', 'd. It was free'], correctAnswer: 2, points: 2.5 },

{ id: 34, subject: 'reading', level: 'B1', question: '"John has been working here for five years." How long has John worked there?', options: ['a. one year', 'b. three years', 'c. five years', 'd. ten years'], correctAnswer: 2, points: 2.5 },

{ id: 35, subject: 'reading', level: 'B1', question: '"She turned off her phone so that she could focus on her work." Why did she turn off her phone?', options: ['a. to save battery', 'b. to focus on her work', 'c. to make a call', 'd. to sleep'], correctAnswer: 1, points: 2.5 },

{ id: 36, subject: 'reading', level: 'B1', question: '"Although it was raining, they continued their trip." What happened?', options: ['a. They stopped traveling', 'b. They canceled the trip', 'c. They continued traveling', 'd. They stayed home'], correctAnswer: 2, points: 2.5 },

{ id: 37, subject: 'reading', level: 'B1', question: '"The manager asked the staff to arrive earlier than usual." What did the manager want?', options: ['a. staff to leave early', 'b. staff to arrive earlier', 'c. staff to work less', 'd. staff to take a break'], correctAnswer: 1, points: 2.5 },

{ id: 38, subject: 'reading', level: 'B1', question: '"Tom was too tired to finish the report." What does this mean?', options: ['a. He finished it quickly', 'b. He never started it', 'c. He could not finish it', 'd. He enjoyed writing it'], correctAnswer: 2, points: 2.5 },

{ id: 39, subject: 'reading', level: 'B1', question: '"She saved money in order to buy a new laptop." Why did she save money?', options: ['a. to travel', 'b. to buy clothes', 'c. to buy a laptop', 'd. to pay rent'], correctAnswer: 2, points: 2.5 },

{ id: 40, subject: 'reading', level: 'B1', question: '"The instructions were clear enough for everyone to understand." What does this suggest?', options: ['a. They were confusing', 'b. They were too long', 'c. They were easy to understand', 'd. They were unnecessary'], correctAnswer: 2, points: 2.5 },

{ id: 41, subject: 'reading', level: 'B1', question: '"After finishing his homework, Alex went out with his friends." What did Alex do first?', options: ['a. He went out', 'b. He met friends', 'c. He finished homework', 'd. He watched TV'], correctAnswer: 2, points: 2.5 },

{ id: 42, subject: 'reading', level: 'B1', question: '"The flight was delayed due to bad weather." Why was the flight delayed?', options: ['a. technical problems', 'b. bad weather', 'c. staff strike', 'd. late passengers'], correctAnswer: 1, points: 2.5 },

{ id: 43, subject: 'reading', level: 'B1', question: '"She apologized for being late." What does this mean?', options: ['a. She was early', 'b. She said sorry', 'c. She was angry', 'd. She left early'], correctAnswer: 1, points: 2.5 },

{ id: 44, subject: 'reading', level: 'B1', question: '"He is not used to waking up so early." What is difficult for him?', options: ['a. going to bed late', 'b. waking up early', 'c. sleeping at night', 'd. working at night'], correctAnswer: 1, points: 2.5 },

{ id: 45, subject: 'reading', level: 'B1', question: '"They decided to stay home instead of going out." What did they choose?', options: ['a. going out', 'b. traveling', 'c. staying home', 'd. working late'], correctAnswer: 2, points: 2.5 },

//b2 

{ id: 46, subject: 'reading', level: 'B2', question: '"Despite having little experience, Maria managed to complete the project successfully." What helped Maria?', options: ['a. Her long experience', 'b. Luck only', 'c. Her ability to manage the task', 'd. Help from others'], correctAnswer: 2, points: 3.0 },

{ id: 47, subject: 'reading', level: 'B2', question: '"The company decided to expand abroad in order to reach new markets." Why did the company expand abroad?', options: ['a. to reduce costs', 'b. to reach new markets', 'c. to close offices', 'd. to change managers'], correctAnswer: 1, points: 3.0 },

{ id: 48, subject: 'reading', level: 'B2', question: '"He would have arrived on time if he had left earlier." What happened?', options: ['a. He arrived early', 'b. He arrived on time', 'c. He arrived late', 'd. He did not go'], correctAnswer: 2, points: 3.0 },

{ id: 49, subject: 'reading', level: 'B2', question: '"The article raises concerns about climate change." What is the article mainly doing?', options: ['a. telling a story', 'b. expressing worries', 'c. giving instructions', 'd. selling a product'], correctAnswer: 1, points: 3.0 },

{ id: 50, subject: 'reading', level: 'B2', question: '"She declined the offer because it did not meet her expectations." Why did she decline the offer?', options: ['a. She forgot about it', 'b. It was too easy', 'c. It did not meet her expectations', 'd. She accepted another job'], correctAnswer: 2, points: 3.0 },

{ id: 51, subject: 'reading', level: 'B2', question: '"The meeting was postponed until further notice." What does this mean?', options: ['a. The meeting was canceled forever', 'b. The meeting will happen soon', 'c. The meeting is delayed with no new date', 'd. The meeting started early'], correctAnswer: 2, points: 3.0 },

{ id: 52, subject: 'reading', level: 'B2', question: '"Many people tend to underestimate the importance of sleep." What do people do?', options: ['a. value sleep too much', 'b. ignore sleep completely', 'c. think sleep is less important than it is', 'd. sleep too long'], correctAnswer: 2, points: 3.0 },

{ id: 53, subject: 'reading', level: 'B2', question: '"He took responsibility for the mistake." What did he do?', options: ['a. blamed someone else', 'b. ignored the problem', 'c. accepted the fault', 'd. quit his job'], correctAnswer: 2, points: 3.0 },

{ id: 54, subject: 'reading', level: 'B2', question: '"The novel provides insight into modern society." What does the novel do?', options: ['a. entertains only', 'b. explains history', 'c. gives understanding of society', 'd. teaches grammar'], correctAnswer: 2, points: 3.0 },

{ id: 55, subject: 'reading', level: 'B2', question: '"She was promoted due to her outstanding performance." Why was she promoted?', options: ['a. because of luck', 'b. because of experience only', 'c. because of excellent work', 'd. because she asked'], correctAnswer: 2, points: 3.0 },

{ id: 56, subject: 'reading', level: 'B2', question: '"The instructions were too vague to follow easily." What was the problem?', options: ['a. They were very clear', 'b. They were too detailed', 'c. They were not clear enough', 'd. They were unnecessary'], correctAnswer: 2, points: 3.0 },

{ id: 57, subject: 'reading', level: 'B2', question: '"He struggled to adapt to the new environment." What does this suggest?', options: ['a. He adapted quickly', 'b. He had difficulties adjusting', 'c. He enjoyed the change', 'd. He refused to change'], correctAnswer: 1, points: 3.0 },

{ id: 58, subject: 'reading', level: 'B2', question: '"The report highlights the need for immediate action." What does it emphasize?', options: ['a. long-term plans', 'b. no action needed', 'c. urgent action', 'd. past events'], correctAnswer: 2, points: 3.0 },

{ id: 59, subject: 'reading', level: 'B2', question: '"She is widely regarded as an expert in her field." What do people think?', options: ['a. She is inexperienced', 'b. She is well-known as an expert', 'c. She is a beginner', 'd. She is unpopular'], correctAnswer: 1, points: 3.0 },

{ id: 60, subject: 'reading', level: 'B2', question: '"The policy aims to reduce unemployment." What is the goal?', options: ['a. to increase jobs', 'b. to raise salaries', 'c. to reduce unemployment', 'd. to close companies'], correctAnswer: 2, points: 3.0 },

{ id: 61, subject: 'reading', level: 'B2', question: '"He failed to meet the deadline due to unexpected issues." Why did he fail?', options: ['a. poor planning', 'b. laziness', 'c. unexpected problems', 'd. lack of skills'], correctAnswer: 2, points: 3.0 },

{ id: 62, subject: 'reading', level: 'B2', question: '"The documentary sheds light on social inequality." What does it do?', options: ['a. hides problems', 'b. explains social inequality', 'c. criticizes entertainment', 'd. promotes products'], correctAnswer: 1, points: 3.0 },

{ id: 63, subject: 'reading', level: 'B2', question: '"She hesitated before making the decision." What does this mean?', options: ['a. She decided immediately', 'b. She waited and was unsure', 'c. She refused directly', 'd. She forgot'], correctAnswer: 1, points: 3.0 },

{ id: 64, subject: 'reading', level: 'B2', question: '"The solution proved to be more effective than expected." What happened?', options: ['a. It failed', 'b. It worked worse than expected', 'c. It worked better than expected', 'd. It was unnecessary'], correctAnswer: 2, points: 3.0 },

{ id: 65, subject: 'reading', level: 'B2', question: '"Public opinion played a significant role in the decision." What influenced the decision?', options: ['a. personal interest', 'b. public opinion', 'c. money only', 'd. tradition'], correctAnswer: 1, points: 3.0 },

// c1

{ id: 66, subject: 'reading', level: 'C1', question: '"The proposal was met with mixed reactions, suggesting that consensus had yet to be reached." What does this imply?', options: ['a. Everyone agreed immediately', 'b. People were confused', 'c. Opinions were divided', 'd. The proposal was rejected'], correctAnswer: 2, points: 4.0 },

{ id: 67, subject: 'reading', level: 'C1', question: '"He spoke confidently, masking the uncertainty he felt inside." What does this suggest?', options: ['a. He was truly confident', 'b. He hid his doubts', 'c. He felt proud', 'd. He was dishonest'], correctAnswer: 1, points: 4.0 },

{ id: 68, subject: 'reading', level: 'C1', question: '"The author subtly criticizes consumer culture throughout the article." How is the criticism expressed?', options: ['a. directly and aggressively', 'b. humorously', 'c. indirectly', 'd. emotionally'], correctAnswer: 2, points: 4.0 },

{ id: 69, subject: 'reading', level: 'C1', question: '"While the plan seemed flawless on paper, its execution revealed major flaws." What is contrasted?', options: ['a. theory and practice', 'b. past and future', 'c. speed and quality', 'd. effort and reward'], correctAnswer: 0, points: 4.0 },

{ id: 70, subject: 'reading', level: 'C1', question: '"Her resignation came as a surprise, given her public commitment to the company." Why was it surprising?', options: ['a. She was unhappy', 'b. She was new', 'c. She appeared loyal', 'd. She was promoted'], correctAnswer: 2, points: 4.0 },

{ id: 71, subject: 'reading', level: 'C1', question: '"The scientist cautioned against drawing premature conclusions." What is being warned against?', options: ['a. ignoring results', 'b. deciding too quickly', 'c. repeating experiments', 'd. sharing data'], correctAnswer: 1, points: 4.0 },

{ id: 72, subject: 'reading', level: 'C1', question: '"His argument hinges on the assumption that technology is inherently neutral." What does this mean?', options: ['a. His argument depends on that belief', 'b. He rejects technology', 'c. He criticizes neutrality', 'd. He avoids assumptions'], correctAnswer: 0, points: 4.0 },

{ id: 73, subject: 'reading', level: 'C1', question: '"The novel blurs the line between reality and fiction." What does the novel do?', options: ['a. separates facts clearly', 'b. confuses readers intentionally', 'c. mixes reality and imagination', 'd. focuses on history'], correctAnswer: 2, points: 4.0 },

{ id: 74, subject: 'reading', level: 'C1', question: '"The politician’s remarks were widely interpreted as a veiled threat." What does veiled mean here?', options: ['a. humorous', 'b. indirect', 'c. accidental', 'd. friendly'], correctAnswer: 1, points: 4.0 },

{ id: 75, subject: 'reading', level: 'C1', question: '"Although praised for innovation, the product failed to gain traction." What happened?', options: ['a. It became popular', 'b. It was criticized', 'c. It did not succeed commercially', 'd. It was redesigned'], correctAnswer: 2, points: 4.0 },

{ id: 76, subject: 'reading', level: 'C1', question: '"She challenged the prevailing narrative." What did she do?', options: ['a. Accepted common views', 'b. Ignored public opinion', 'c. Questioned the dominant idea', 'd. Supported tradition'], correctAnswer: 2, points: 4.0 },

{ id: 77, subject: 'reading', level: 'C1', question: '"The company’s apology was perceived as insincere." How did people feel?', options: ['a. Forgiving', 'b. Skeptical', 'c. Relieved', 'd. Supportive'], correctAnswer: 1, points: 4.0 },

{ id: 78, subject: 'reading', level: 'C1', question: '"The research sheds new light on an age-old problem." What does this mean?', options: ['a. The problem is solved', 'b. The issue is ignored', 'c. There is a new perspective', 'd. The problem disappeared'], correctAnswer: 2, points: 4.0 },

{ id: 79, subject: 'reading', level: 'C1', question: '"His success is often attributed to a combination of talent and perseverance." What explains his success?', options: ['a. luck only', 'b. education', 'c. talent and persistence', 'd. connections'], correctAnswer: 2, points: 4.0 },

{ id: 80, subject: 'reading', level: 'C1', question: '"The speaker digressed briefly before returning to the main topic." What did the speaker do?', options: ['a. stopped speaking', 'b. changed topic permanently', 'c. went off-topic briefly', 'd. repeated the point'], correctAnswer: 2, points: 4.0 },

{ id: 81, subject: 'reading', level: 'C1', question: '"The benefits are outweighed by the risks involved." What is the conclusion?', options: ['a. Benefits are greater', 'b. Risks are greater', 'c. They are equal', 'd. There are no risks'], correctAnswer: 1, points: 4.0 },

{ id: 82, subject: 'reading', level: 'C1', question: '"She remained deliberately ambiguous in her response." Why?', options: ['a. She was confused', 'b. She wanted to avoid commitment', 'c. She lacked knowledge', 'd. She was honest'], correctAnswer: 1, points: 4.0 },

{ id: 83, subject: 'reading', level: 'C1', question: '"The policy was intended to curb inflation." What does curb mean?', options: ['a. increase', 'b. ignore', 'c. control or limit', 'd. explain'], correctAnswer: 2, points: 4.0 },

{ id: 84, subject: 'reading', level: 'C1', question: '"His criticism was both fair and constructive." What kind of criticism was it?', options: ['a. harmful', 'b. emotional', 'c. useful and reasonable', 'd. aggressive'], correctAnswer: 2, points: 4.0 },

{ id: 85, subject: 'reading', level: 'C1', question: '"The outcome remains uncertain despite extensive planning." What does this suggest?', options: ['a. Planning failed', 'b. The result is guaranteed', 'c. There is still unpredictability', 'd. The plan was canceled'], correctAnswer: 2, points: 4.0 },


// c2 

{ id: 86, subject: 'reading', level: 'C2', question: '"The author’s argument, though eloquently presented, rests on a questionable premise." What is implied?', options: ['a. The argument is perfect', 'b. The language is poor', 'c. The main assumption may be flawed', 'd. The author lacks evidence'], correctAnswer: 2, points: 5.0 },

{ id: 87, subject: 'reading', level: 'C2', question: '"His remarks bordered on sarcasm rather than genuine praise." How were his remarks perceived?', options: ['a. sincere', 'b. neutral', 'c. ironic', 'd. enthusiastic'], correctAnswer: 2, points: 5.0 },

{ id: 88, subject: 'reading', level: 'C2', question: '"The study challenges long-held beliefs in the field." What does this suggest?', options: ['a. It confirms existing ideas', 'b. It questions established views', 'c. It ignores past research', 'd. It simplifies theory'], correctAnswer: 1, points: 5.0 },

{ id: 89, subject: 'reading', level: 'C2', question: '"Her response was deliberately non-committal." Why?', options: ['a. She agreed fully', 'b. She lacked interest', 'c. She avoided taking a clear position', 'd. She misunderstood the question'], correctAnswer: 2, points: 5.0 },

{ id: 90, subject: 'reading', level: 'C2', question: '"The policy may yield short-term gains at the expense of long-term stability." What is the concern?', options: ['a. Immediate failure', 'b. Long-term risks', 'c. No benefits at all', 'd. Public opposition'], correctAnswer: 1, points: 5.0 },

{ id: 91, subject: 'reading', level: 'C2', question: '"His explanation was comprehensive, leaving little room for ambiguity." What does this mean?', options: ['a. It was confusing', 'b. It was incomplete', 'c. It was very clear', 'd. It was biased'], correctAnswer: 2, points: 5.0 },

{ id: 92, subject: 'reading', level: 'C2', question: '"The criticism was leveled more at the system than at individuals." Who was mainly criticized?', options: ['a. specific people', 'b. the public', 'c. the overall structure', 'd. the media'], correctAnswer: 2, points: 5.0 },

{ id: 93, subject: 'reading', level: 'C2', question: '"What initially appeared trivial later proved to be pivotal." What happened?', options: ['a. It remained unimportant', 'b. It became crucial', 'c. It caused confusion', 'd. It was ignored'], correctAnswer: 1, points: 5.0 },

{ id: 94, subject: 'reading', level: 'C2', question: '"The speaker’s confidence verged on arrogance." How was the speaker perceived?', options: ['a. modest', 'b. insecure', 'c. overly self-assured', 'd. uncertain'], correctAnswer: 2, points: 5.0 },

{ id: 95, subject: 'reading', level: 'C2', question: '"The proposal was dismissed as overly idealistic." Why?', options: ['a. It was too practical', 'b. It lacked ambition', 'c. It was unrealistic', 'd. It was unethical'], correctAnswer: 2, points: 5.0 },

{ id: 96, subject: 'reading', level: 'C2', question: '"She articulated her views with remarkable clarity." What does this emphasize?', options: ['a. emotional tone', 'b. logical structure', 'c. clear expression', 'd. originality'], correctAnswer: 2, points: 5.0 },

{ id: 97, subject: 'reading', level: 'C2', question: '"The findings corroborate earlier research." What does corroborate mean?', options: ['a. contradict', 'b. ignore', 'c. support', 'd. replace'], correctAnswer: 2, points: 5.0 },

{ id: 98, subject: 'reading', level: 'C2', question: '"The narrative subtly undermines the notion of absolute truth." What is suggested?', options: ['a. Truth is fixed', 'b. Truth is subjective', 'c. Facts are irrelevant', 'd. Lies dominate'], correctAnswer: 1, points: 5.0 },

{ id: 99, subject: 'reading', level: 'C2', question: '"His reluctance to respond spoke volumes." What does this imply?', options: ['a. He was eager to talk', 'b. Silence revealed meaning', 'c. He was confused', 'd. He agreed fully'], correctAnswer: 1, points: 5.0 },

{ id: 100, subject: 'reading', level: 'C2', question: '"The argument is internally consistent but externally flawed." What is the issue?', options: ['a. poor logic', 'b. lack of coherence', 'c. weak connection to reality', 'd. emotional bias'], correctAnswer: 2, points: 5.0 },

{ id: 101, subject: 'reading', level: 'C2', question: '"The author adopts a cautiously optimistic tone." What attitude is shown?', options: ['a. complete pessimism', 'b. blind optimism', 'c. hopeful but careful', 'd. indifference'], correctAnswer: 2, points: 5.0 },

{ id: 102, subject: 'reading', level: 'C2', question: '"The decision was met with widespread skepticism." How did people react?', options: ['a. with trust', 'b. with doubt', 'c. with excitement', 'd. with relief'], correctAnswer: 1, points: 5.0 },

{ id: 103, subject: 'reading', level: 'C2', question: '"Her reasoning is nuanced rather than simplistic." What characterizes her reasoning?', options: ['a. shallow thinking', 'b. emotional bias', 'c. complexity and subtlety', 'd. confusion'], correctAnswer: 2, points: 5.0 },

{ id: 104, subject: 'reading', level: 'C2', question: '"The benefits are contingent upon careful implementation." What does this mean?', options: ['a. Benefits are guaranteed', 'b. Benefits depend on execution', 'c. Benefits are unlikely', 'd. Benefits are immediate'], correctAnswer: 1, points: 5.0 },

{ id: 105, subject: 'reading', level: 'C2', question: '"The conclusion is compelling but not beyond reproach." What is implied?', options: ['a. It is perfect', 'b. It is weak', 'c. It is convincing yet criticizable', 'd. It is irrelevant'], correctAnswer: 2, points: 5.0 },







    // Use of English A1 Questions
    { id: 16, subject: 'use-of-english', level: 'A1', question: 'Choose the correct word: "I _____ coffee every morning."', options: ['a. drink', 'b. drinks', 'c. drinking', 'd. drank'], correctAnswer: 0, points: 1.00 },
    { id: 17, subject: 'use-of-english', level: 'A1', question: 'Complete: "She _____ to school by bus."', options: ['a. go', 'b. goes', 'c. going', 'd. went'], correctAnswer: 1, points: 1.00 },
    { id: 18, subject: 'use-of-english', level: 'A1', question: 'Choose: "There _____ a book on the desk."', options: ['a. am', 'b. is', 'c. are', 'd. be'], correctAnswer: 1, points: 1.00 },
    { id: 19, subject: 'use-of-english', level: 'A1', question: 'Complete: "I have _____ apple."', options: ['a. a', 'b. an', 'c. the', 'd. -'], correctAnswer: 1, points: 1.00 },
    { id: 20, subject: 'use-of-english', level: 'A1', question: 'Choose: "They _____ watching TV now."', options: ['a. am', 'b. is', 'c. are', 'd. be'], correctAnswer: 2, points: 1.00 },
    

// Use of English A2 Questions
{ id: 21, subject: 'use-of-english', level: 'A2', question: 'Choose the correct form: "She _____ English for two years."', options: ['a. learns', 'b. learned', 'c. has learned', 'd. is learning'], correctAnswer: 2, points: 1.00 },

{ id: 22, subject: 'use-of-english', level: 'A2', question: 'Complete: "There isn’t _____ milk left."', options: ['a. many', 'b. much', 'c. few', 'd. a few'], correctAnswer: 1, points: 1.00 },

{ id: 23, subject: 'use-of-english', level: 'A2', question: 'Choose: "I’m _____ than my brother."', options: ['a. tall', 'b. taller', 'c. tallest', 'd. more tall'], correctAnswer: 1, points: 1.00 },

{ id: 24, subject: 'use-of-english', level: 'A2', question: 'Complete: "We were tired, _____ we went home early."', options: ['a. but', 'b. because', 'c. so', 'd. although'], correctAnswer: 2, points: 1.00 },

{ id: 25, subject: 'use-of-english', level: 'A2', question: 'Choose the correct tense: "They _____ dinner when I arrived."', options: ['a. have', 'b. had', 'c. were having', 'd. are having'], correctAnswer: 2, points: 1.00 },

{ id: 26, subject: 'use-of-english', level: 'A2', question: 'Complete: "He speaks _____ than me."', options: ['a. more confident', 'b. most confident', 'c. confidently', 'd. more confidently'], correctAnswer: 3, points: 1.00 },

{ id: 27, subject: 'use-of-english', level: 'A2', question: 'Choose: "I forgot _____ her about the meeting."', options: ['a. tell', 'b. telling', 'c. to tell', 'd. told'], correctAnswer: 2, points: 1.00 },

{ id: 28, subject: 'use-of-english', level: 'A2', question: 'Complete: "This bag is _____ heavy for me to carry."', options: ['a. very', 'b. enough', 'c. too', 'd. so'], correctAnswer: 2, points: 1.00 },

{ id: 29, subject: 'use-of-english', level: 'A2', question: 'Choose: "He didn’t have _____ time to finish."', options: ['a. enough', 'b. too', 'c. very', 'd. many'], correctAnswer: 0, points: 1.00 },

{ id: 30, subject: 'use-of-english', level: 'A2', question: 'Complete: "She asked me where I _____ from."', options: ['a. am', 'b. was', 'c. were', 'd. be'], correctAnswer: 1, points: 1.00 },


// b1 

// Use of English B1 Questions
{ id: 31, subject: 'use-of-english', level: 'B1', question: 'Choose the correct option: "If I _____ more time, I would travel more."', options: ['a. have', 'b. had', 'c. will have', 'd. am having'], correctAnswer: 1, points: 2.5 },

{ id: 32, subject: 'use-of-english', level: 'B1', question: 'Complete: "She asked me _____ I was coming."', options: ['a. that', 'b. what', 'c. if', 'd. where'], correctAnswer: 2, points: 2.5 },

{ id: 33, subject: 'use-of-english', level: 'B1', question: 'Choose: "He works _____ than anyone else in the team."', options: ['a. harder', 'b. hardest', 'c. more hard', 'd. very hard'], correctAnswer: 0, points: 2.5 },

{ id: 34, subject: 'use-of-english', level: 'B1', question: 'Complete: "The email _____ by the manager yesterday."', options: ['a. is sent', 'b. was sent', 'c. has sent', 'd. sends'], correctAnswer: 1, points: 2.5 },

{ id: 35, subject: 'use-of-english', level: 'B1', question: 'Choose the correct word: "I’m not used to _____ up so early."', options: ['a. get', 'b. getting', 'c. got', 'd. to get'], correctAnswer: 1, points: 2.5 },

{ id: 36, subject: 'use-of-english', level: 'B1', question: 'Complete: "There were _____ people waiting outside."', options: ['a. much', 'b. little', 'c. many', 'd. enough'], correctAnswer: 2, points: 2.5 },

{ id: 37, subject: 'use-of-english', level: 'B1', question: 'Choose: "He apologized _____ being late."', options: ['a. for', 'b. about', 'c. to', 'd. of'], correctAnswer: 0, points: 2.5 },

{ id: 38, subject: 'use-of-english', level: 'B1', question: 'Complete: "She speaks English _____ to work abroad."', options: ['a. enough well', 'b. well enough', 'c. too well', 'd. very well enough'], correctAnswer: 1, points: 2.5 },

{ id: 39, subject: 'use-of-english', level: 'B1', question: 'Choose: "I wish I _____ more confident."', options: ['a. am', 'b. was', 'c. were', 'd. will be'], correctAnswer: 2, points: 2.5 },

{ id: 40, subject: 'use-of-english', level: 'B1', question: 'Complete: "He didn’t tell me the reason _____ he left."', options: ['a. what', 'b. which', 'c. why', 'd. who'], correctAnswer: 2, points: 2.5 },

{ id: 41, subject: 'use-of-english', level: 'B1', question: 'Choose: "By the time we arrived, the movie _____."', options: ['a. starts', 'b. started', 'c. had started', 'd. has started'], correctAnswer: 2, points: 2.5 },

{ id: 42, subject: 'use-of-english', level: 'B1', question: 'Complete: "She prefers staying home _____ going out."', options: ['a. than', 'b. instead', 'c. rather than', 'd. more'], correctAnswer: 2, points: 2.5 },

{ id: 43, subject: 'use-of-english', level: 'B1', question: 'Choose: "The task was _____ difficult for beginners."', options: ['a. such', 'b. so', 'c. too', 'd. very'], correctAnswer: 2, points: 2.5 },

{ id: 44, subject: 'use-of-english', level: 'B1', question: 'Complete: "Not only _____ late, but he also forgot his keys."', options: ['a. he arrived', 'b. arrived he', 'c. did he arrive', 'd. he did arrive'], correctAnswer: 2, points: 2.5 },

{ id: 45, subject: 'use-of-english', level: 'B1', question: 'Choose: "She has _____ finished the report."', options: ['a. still', 'b. yet', 'c. already', 'd. ever'], correctAnswer: 2, points: 2.5 },


// b2 
// Use of English B2 Questions
{ id: 46, subject: 'use-of-english', level: 'B2', question: 'Choose the correct option: "Had I known about the problem, I _____ earlier."', options: ['a. would act', 'b. would have acted', 'c. will act', 'd. acted'], correctAnswer: 1, points: 3.0 },

{ id: 47, subject: 'use-of-english', level: 'B2', question: 'Complete: "She accused him _____ lying."', options: ['a. of', 'b. for', 'c. about', 'd. with'], correctAnswer: 0, points: 3.0 },

{ id: 48, subject: 'use-of-english', level: 'B2', question: 'Choose: "The work needs _____ before Friday."', options: ['a. finish', 'b. finishing', 'c. to finishing', 'd. finished'], correctAnswer: 1, points: 3.0 },

{ id: 49, subject: 'use-of-english', level: 'B2', question: 'Complete: "He is capable _____ solving complex problems."', options: ['a. to', 'b. for', 'c. of', 'd. with'], correctAnswer: 2, points: 3.0 },

{ id: 50, subject: 'use-of-english', level: 'B2', question: 'Choose the correct form: "No sooner _____ the meeting started than the fire alarm rang."', options: ['a. had', 'b. has', 'c. did', 'd. was'], correctAnswer: 0, points: 3.0 },

{ id: 51, subject: 'use-of-english', level: 'B2', question: 'Complete: "She regretted _____ the opportunity."', options: ['a. miss', 'b. missing', 'c. to miss', 'd. missed'], correctAnswer: 1, points: 3.0 },

{ id: 52, subject: 'use-of-english', level: 'B2', question: 'Choose: "This is the first time I _____ such a mistake."', options: ['a. make', 'b. made', 'c. have made', 'd. am making'], correctAnswer: 2, points: 3.0 },

{ id: 53, subject: 'use-of-english', level: 'B2', question: 'Complete: "He objected _____ working overtime."', options: ['a. to', 'b. for', 'c. against', 'd. about'], correctAnswer: 0, points: 3.0 },

{ id: 54, subject: 'use-of-english', level: 'B2', question: 'Choose: "The report was written _____ detail."', options: ['a. with', 'b. by', 'c. in', 'd. at'], correctAnswer: 2, points: 3.0 },

{ id: 55, subject: 'use-of-english', level: 'B2', question: 'Complete: "He had his car _____ yesterday."', options: ['a. repair', 'b. repairing', 'c. repaired', 'd. to repair'], correctAnswer: 2, points: 3.0 },

{ id: 56, subject: 'use-of-english', level: 'B2', question: 'Choose: "She speaks as if she _____ everything."', options: ['a. knows', 'b. knew', 'c. has known', 'd. will know'], correctAnswer: 1, points: 3.0 },

{ id: 57, subject: 'use-of-english', level: 'B2', question: 'Complete: "There is little chance _____ him again."', options: ['a. see', 'b. to see', 'c. seeing', 'd. seen'], correctAnswer: 1, points: 3.0 },

{ id: 58, subject: 'use-of-english', level: 'B2', question: 'Choose: "The manager insisted that the report _____ rewritten."', options: ['a. is', 'b. was', 'c. be', 'd. being'], correctAnswer: 2, points: 3.0 },

{ id: 59, subject: 'use-of-english', level: 'B2', question: 'Complete: "He is not only talented _____ hardworking."', options: ['a. but also', 'b. and', 'c. as well', 'd. too'], correctAnswer: 0, points: 3.0 },

{ id: 60, subject: 'use-of-english', level: 'B2', question: 'Choose: "She denied _____ the document."', options: ['a. sign', 'b. to sign', 'c. signing', 'd. signed'], correctAnswer: 2, points: 3.0 },

{ id: 61, subject: 'use-of-english', level: 'B2', question: 'Complete: "Hardly _____ arrived when it started to rain."', options: ['a. had we', 'b. we had', 'c. did we', 'd. we did'], correctAnswer: 0, points: 3.0 },

{ id: 62, subject: 'use-of-english', level: 'B2', question: 'Choose: "The proposal was _____ rejected by the committee."', options: ['a. strongly', 'b. strong', 'c. strength', 'd. strengthen'], correctAnswer: 0, points: 3.0 },

{ id: 63, subject: 'use-of-english', level: 'B2', question: 'Complete: "She succeeded _____ convincing them."', options: ['a. in', 'b. to', 'c. for', 'd. with'], correctAnswer: 0, points: 3.0 },

{ id: 64, subject: 'use-of-english', level: 'B2', question: 'Choose: "He found the lecture far _____ interesting than expected."', options: ['a. very', 'b. more', 'c. most', 'd. much'], correctAnswer: 3, points: 3.0 },

{ id: 65, subject: 'use-of-english', level: 'B2', question: 'Complete: "She warned me _____ the risks."', options: ['a. about', 'b. of', 'c. for', 'd. with'], correctAnswer: 1, points: 3.0 },


//c1 

// Use of English C1 Questions
{ id: 66, subject: 'use-of-english', level: 'C1', question: 'Choose the correct option: "Rarely _____ such a convincing argument."', options: ['a. I have heard', 'b. have I heard', 'c. I heard', 'd. did I hear'], correctAnswer: 1, points: 4.0 },

{ id: 67, subject: 'use-of-english', level: 'C1', question: 'Complete: "She is widely regarded _____ one of the best experts."', options: ['a. as', 'b. for', 'c. to', 'd. with'], correctAnswer: 0, points: 4.0 },

{ id: 68, subject: 'use-of-english', level: 'C1', question: 'Choose: "He spoke in a way that _____ confidence."', options: ['a. revealed', 'b. exposed', 'c. displayed', 'd. showed'], correctAnswer: 0, points: 4.0 },

{ id: 69, subject: 'use-of-english', level: 'C1', question: 'Complete: "Had it not been _____ your help, we would have failed."', options: ['a. for', 'b. to', 'c. by', 'd. with'], correctAnswer: 0, points: 4.0 },

{ id: 70, subject: 'use-of-english', level: 'C1', question: 'Choose the correct form: "The decision was taken _____ the consequences."', options: ['a. regardless', 'b. despite', 'c. in spite', 'd. without regard to'], correctAnswer: 3, points: 4.0 },

{ id: 71, subject: 'use-of-english', level: 'C1', question: 'Complete: "She tends to _____ responsibility for others."', options: ['a. assume', 'b. consume', 'c. resume', 'd. presume'], correctAnswer: 0, points: 4.0 },

{ id: 72, subject: 'use-of-english', level: 'C1', question: 'Choose: "The plan fell _____ due to lack of funding."', options: ['a. down', 'b. apart', 'c. through', 'd. off'], correctAnswer: 2, points: 4.0 },

{ id: 73, subject: 'use-of-english', level: 'C1', question: 'Complete: "Little did he know what _____ ahead."', options: ['a. lay', 'b. lies', 'c. lying', 'd. was lying'], correctAnswer: 0, points: 4.0 },

{ id: 74, subject: 'use-of-english', level: 'C1', question: 'Choose: "She was praised _____ her dedication."', options: ['a. about', 'b. of', 'c. for', 'd. with'], correctAnswer: 2, points: 4.0 },

{ id: 75, subject: 'use-of-english', level: 'C1', question: 'Complete: "His explanation was _____ convincing to change opinions."', options: ['a. such', 'b. too', 'c. enough', 'd. very'], correctAnswer: 2, points: 4.0 },

{ id: 76, subject: 'use-of-english', level: 'C1', question: 'Choose: "The findings _____ the theory completely."', options: ['a. undermine', 'b. underestimate', 'c. reduce', 'd. collapse'], correctAnswer: 0, points: 4.0 },

{ id: 77, subject: 'use-of-english', level: 'C1', question: 'Complete: "He is said _____ working on a new project."', options: ['a. be', 'b. to be', 'c. being', 'd. to have'], correctAnswer: 1, points: 4.0 },

{ id: 78, subject: 'use-of-english', level: 'C1', question: 'Choose: "She spoke _____ authority on the subject."', options: ['a. with', 'b. by', 'c. under', 'd. at'], correctAnswer: 0, points: 4.0 },

{ id: 79, subject: 'use-of-english', level: 'C1', question: 'Complete: "No matter how hard he tried, he failed _____ impress them."', options: ['a. in', 'b. for', 'c. to', 'd. with'], correctAnswer: 2, points: 4.0 },

{ id: 80, subject: 'use-of-english', level: 'C1', question: 'Choose: "The speech was intended to _____ support."', options: ['a. gather', 'b. collect', 'c. assemble', 'd. unite'], correctAnswer: 0, points: 4.0 },

{ id: 81, subject: 'use-of-english', level: 'C1', question: 'Complete: "She is far _____ experienced than her predecessor."', options: ['a. very', 'b. more', 'c. most', 'd. much'], correctAnswer: 3, points: 4.0 },

{ id: 82, subject: 'use-of-english', level: 'C1', question: 'Choose: "The company is on the _____ of collapse."', options: ['a. edge', 'b. border', 'c. line', 'd. side'], correctAnswer: 0, points: 4.0 },

{ id: 83, subject: 'use-of-english', level: 'C1', question: 'Complete: "He failed to _____ the significance of the issue."', options: ['a. grasp', 'b. grab', 'c. seize', 'd. catch'], correctAnswer: 0, points: 4.0 },

{ id: 84, subject: 'use-of-english', level: 'C1', question: 'Choose: "Her comments were taken _____ context."', options: ['a. out of', 'b. away from', 'c. beyond', 'd. outside'], correctAnswer: 0, points: 4.0 },

{ id: 85, subject: 'use-of-english', level: 'C1', question: 'Complete: "She is _____ to resign if conditions do not improve."', options: ['a. liable', 'b. likely', 'c. possible', 'd. able'], correctAnswer: 1, points: 4.0 },


// c2 
// Use of English C2 Questions
{ id: 86, subject: 'use-of-english', level: 'C2', question: 'Choose the correct option: "Scarcely _____ he finished the speech when the applause erupted."', options: ['a. did', 'b. had', 'c. has', 'd. was'], correctAnswer: 1, points: 5.0 },

{ id: 87, subject: 'use-of-english', level: 'C2', question: 'Complete: "He is known _____ his meticulous attention to detail."', options: ['a. of', 'b. for', 'c. about', 'd. with'], correctAnswer: 1, points: 5.0 },

{ id: 88, subject: 'use-of-english', level: 'C2', question: 'Choose: "The report provides insights _____ the underlying causes of the crisis."', options: ['a. in', 'b. on', 'c. about', 'd. into'], correctAnswer: 3, points: 5.0 },

{ id: 89, subject: 'use-of-english', level: 'C2', question: 'Complete: "Were it not _____ your intervention, the deal would have collapsed."', options: ['a. for', 'b. of', 'c. with', 'd. by'], correctAnswer: 0, points: 5.0 },

{ id: 90, subject: 'use-of-english', level: 'C2', question: 'Choose: "He has a tendency to _____ exaggerate problems."', options: ['a. slightly', 'b. slightly to', 'c. slightly but', 'd. slightly too'], correctAnswer: 3, points: 5.0 },

{ id: 91, subject: 'use-of-english', level: 'C2', question: 'Complete: "She was praised not only for her skill _____ for her determination."', options: ['a. but also', 'b. and also', 'c. as well as', 'd. together with'], correctAnswer: 0, points: 5.0 },

{ id: 92, subject: 'use-of-english', level: 'C2', question: 'Choose: "The solution proved to be remarkably effective, _____ expectations."', options: ['a. beyond', 'b. despite', 'c. in spite of', 'd. against'], correctAnswer: 0, points: 5.0 },

{ id: 93, subject: 'use-of-english', level: 'C2', question: 'Complete: "Seldom _____ one witness a demonstration of such skill."', options: ['a. does', 'b. is', 'c. had', 'd. was'], correctAnswer: 0, points: 5.0 },

{ id: 94, subject: 'use-of-english', level: 'C2', question: 'Choose: "He spoke in a manner that left no room for _____."', options: ['a. ambiguity', 'b. ambiguities', 'c. ambiguous', 'd. ambiguously'], correctAnswer: 0, points: 5.0 },

{ id: 95, subject: 'use-of-english', level: 'C2', question: 'Complete: "It is high time we _____ a decision."', options: ['a. make', 'b. made', 'c. have made', 'd. had made'], correctAnswer: 1, points: 5.0 },

{ id: 96, subject: 'use-of-english', level: 'C2', question: 'Choose: "The committee insisted that the proposal _____ approved immediately."', options: ['a. be', 'b. is', 'c. was', 'd. being'], correctAnswer: 0, points: 5.0 },

{ id: 97, subject: 'use-of-english', level: 'C2', question: 'Complete: "No sooner _____ the meeting started than the fire alarm went off."', options: ['a. had', 'b. did', 'c. has', 'd. was'], correctAnswer: 0, points: 5.0 },

{ id: 98, subject: 'use-of-english', level: 'C2', question: 'Choose: "He is unlikely to succeed unless he _____ his approach."', options: ['a. reconsiders', 'b. reconsider', 'c. reconsidered', 'd. has reconsidered'], correctAnswer: 1, points: 5.0 },

{ id: 99, subject: 'use-of-english', level: 'C2', question: 'Complete: "She reacted calmly, _____ everyone else panicked."', options: ['a. whereas', 'b. while', 'c. although', 'd. despite'], correctAnswer: 0, points: 5.0 },

{ id: 100, subject: 'use-of-english', level: 'C2', question: 'Choose: "The manager’s instructions were taken _____ context."', options: ['a. out of', 'b. in', 'c. by', 'd. with'], correctAnswer: 0, points: 5.0 },

{ id: 101, subject: 'use-of-english', level: 'C2', question: 'Complete: "Had it not been for his timely advice, we _____ lost the contract."', options: ['a. have', 'b. had', 'c. would have', 'd. will have'], correctAnswer: 2, points: 5.0 },

{ id: 102, subject: 'use-of-english', level: 'C2', question: 'Choose: "The argument is cogent and well-reasoned, leaving little room for _____."', options: ['a. dispute', 'b. disputes', 'c. disputing', 'd. disputed'], correctAnswer: 0, points: 5.0 },

{ id: 103, subject: 'use-of-english', level: 'C2', question: 'Complete: "It is imperative that all employees _____ informed of the new policy."', options: ['a. be', 'b. are', 'c. were', 'd. have been'], correctAnswer: 0, points: 5.0 },

{ id: 104, subject: 'use-of-english', level: 'C2', question: 'Choose: "He acted _____ caution, fully aware of the risks involved."', options: ['a. with', 'b. in', 'c. by', 'd. at'], correctAnswer: 0, points: 5.0 },

{ id: 105, subject: 'use-of-english', level: 'C2', question: 'Complete: "The results are contingent upon the methodology _____ employed."', options: ['a. that is', 'b. being', 'c. which is', 'd. that being'], correctAnswer: 2, points: 5.0 },





    // Writing A1 Questions
    { id: 21, subject: 'writing', level: 'A1', question: 'Which sentence is correct?', options: ['a. i am happy', 'b. I am happy.', 'c. i am happy.', 'd. I Am Happy'], correctAnswer: 1, points: 1.00 },
    { id: 22, subject: 'writing', level: 'A1', question: 'Which greeting is correct?', options: ['a. hello', 'b. Hello!', 'c. HELLO', 'd. hello,'], correctAnswer: 1, points: 1.00 },
    { id: 23, subject: 'writing', level: 'A1', question: 'Choose the correct sentence:', options: ['a. my name is john', 'b. My name is John.', 'c. my Name is john', 'd. My Name Is John'], correctAnswer: 1, points: 1.00 },
    { id: 24, subject: 'writing', level: 'A1', question: 'Which is the correct way to write the date?', options: ['a. january 1', 'b. January 1', 'c. january 1st', 'd. January 1st'], correctAnswer: 3, points: 1.00 },
    { id: 25, subject: 'writing', level: 'A1', question: 'Which sentence is punctuated correctly?', options: ['a. What is your name', 'b. What is your name.', 'c. What is your name?', 'd. what is your name?'], correctAnswer: 2, points: 1.00 },
    

    // Writing A2 Questions
{ id: 26, subject: 'writing', level: 'A2', question: 'Choose the correct sentence:', options: ['a. I goes to school every day.', 'b. I go to school every day.', 'c. i go to school every day.', 'd. I going to school every day.'], correctAnswer: 1, points: 1.00 },

{ id: 27, subject: 'writing', level: 'A2', question: 'Which sentence is correct?', options: ['a. She like apples.', 'b. She likes apples.', 'c. she likes apples.', 'd. She liking apples.'], correctAnswer: 1, points: 1.00 },

{ id: 28, subject: 'writing', level: 'A2', question: 'Choose the correctly punctuated sentence:', options: ['a. What is your favourite color', 'b. What is your favourite color.', 'c. What is your favourite color?', 'd. what is your favourite color?'], correctAnswer: 2, points: 1.00 },

{ id: 29, subject: 'writing', level: 'A2', question: 'Which is correct?', options: ['a. I has a cat.', 'b. I have a cat.', 'c. I have cat.', 'd. I having a cat.'], correctAnswer: 1, points: 1.00 },

{ id: 30, subject: 'writing', level: 'A2', question: 'Choose the correct form:', options: ['a. We is happy.', 'b. We are happy.', 'c. we are happy.', 'd. We happy.'], correctAnswer: 1, points: 1.00 },


// Writing B1 Questions (10 Questions, 2.5 ქულა თითო)
{ id: 51, subject: 'writing', level: 'B1', question: 'Choose the correct sentence:', options: ['a. I have went to the store.', 'b. I went to the store.', 'c. I gone to the store.', 'd. I am going to the store.'], correctAnswer: 1, points: 2.5 },
{ id: 52, subject: 'writing', level: 'B1', question: 'Which sentence is correct?', options: ['a. She don’t like coffee.', 'b. She doesn’t likes coffee.', 'c. She doesn’t like coffee.', 'd. She not like coffee.'], correctAnswer: 2, points: 2.5 },
{ id: 53, subject: 'writing', level: 'B1', question: 'Choose the correct sentence:', options: ['a. I have seen that movie last week.', 'b. I saw that movie last week.', 'c. I seen that movie last week.', 'd. I am seeing that movie last week.'], correctAnswer: 1, points: 2.5 },
{ id: 54, subject: 'writing', level: 'B1', question: 'Which sentence is correct?', options: ['a. He doesn’t has any friends.', 'b. He doesn’t have any friends.', 'c. He not has any friends.', 'd. He not have any friends.'], correctAnswer: 1, points: 2.5 },
{ id: 55, subject: 'writing', level: 'B1', question: 'Choose the correct sentence:', options: ['a. We was late for the meeting.', 'b. We were late for the meeting.', 'c. We are late for the meeting.', 'd. We late for the meeting.'], correctAnswer: 1, points: 2.5 },
{ id: 56, subject: 'writing', level: 'B1', question: 'Which sentence is correct?', options: ['a. I have never been to Paris.', 'b. I never have been to Paris.', 'c. I have been never to Paris.', 'd. Never I have been to Paris.'], correctAnswer: 0, points: 2.5 },
{ id: 57, subject: 'writing', level: 'B1', question: 'Choose the correct sentence:', options: ['a. He can to swim very fast.', 'b. He can swim very fast.', 'c. He can swimming very fast.', 'd. He can swam very fast.'], correctAnswer: 1, points: 2.5 },
{ id: 58, subject: 'writing', level: 'B1', question: 'Which sentence is correct?', options: ['a. I am interesting in music.', 'b. I am interested in music.', 'c. I interested in music.', 'd. I interest in music.'], correctAnswer: 1, points: 2.5 },
{ id: 59, subject: 'writing', level: 'B1', question: 'Choose the correct sentence:', options: ['a. She is afraid from spiders.', 'b. She is afraid of spiders.', 'c. She afraid of spiders.', 'd. She afraid from spiders.'], correctAnswer: 1, points: 2.5 },
{ id: 60, subject: 'writing', level: 'B1', question: 'Which sentence is correct?', options: ['a. They enjoy to play football.', 'b. They enjoy playing football.', 'c. They enjoying play football.', 'd. They enjoys playing football.'], correctAnswer: 1, points: 2.5 },
{ id: 61, subject: 'writing', level: 'B1', question: 'Choose the correct sentence:', options: ['a. She is good in swimming.', 'b. She is good at swimming.', 'c. She good at swimming.', 'd. She is good swimming.'], correctAnswer: 1, points: 2.5 },



// Writing B2 Questions (10 Questions, 3 ქულა თითო)
{ id: 61, subject: 'writing', level: 'B2', question: 'Choose the correct sentence:', options: ['a. She suggested me to go.', 'b. She suggested going.', 'c. She suggested me going.', 'd. She suggested to go.'], correctAnswer: 1, points: 3.0 },
{ id: 62, subject: 'writing', level: 'B2', question: 'Which sentence is correct?', options: ['a. He insisted on to pay immediately.', 'b. He insisted to pay immediately.', 'c. He insisted on paying immediately.', 'd. He insisted paying immediately.'], correctAnswer: 2, points: 3.0 },
{ id: 63, subject: 'writing', level: 'B2', question: 'Choose the correct sentence:', options: ['a. She is looking forward to meet you.', 'b. She is looking forward to meeting you.', 'c. She looking forward meeting you.', 'd. She looks forward meeting you.'], correctAnswer: 1, points: 3.0 },
{ id: 64, subject: 'writing', level: 'B2', question: 'Which sentence is punctuated correctly?', options: ['a. Although it was raining we went out.', 'b. Although it was raining, we went out.', 'c. Although, it was raining we went out.', 'd. Although it was raining; we went out.'], correctAnswer: 1, points: 3.0 },
{ id: 65, subject: 'writing', level: 'B2', question: 'Choose the correct sentence:', options: ['a. He insisted paying immediately.', 'b. He insisted to pay immediately.', 'c. He insisted on paying immediately.', 'd. He insisted on to pay immediately.'], correctAnswer: 2, points: 3.0 },
{ id: 66, subject: 'writing', level: 'B2', question: 'Which sentence is correct?', options: ['a. I am used to wake up early.', 'b. I am used to waking up early.', 'c. I am used waking up early.', 'd. I am used to woke up early.'], correctAnswer: 1, points: 3.0 },
{ id: 67, subject: 'writing', level: 'B2', question: 'Choose the correct sentence:', options: ['a. She apologized of being late.', 'b. She apologized for being late.', 'c. She apologized for to be late.', 'd. She apologized at being late.'], correctAnswer: 1, points: 3.0 },
{ id: 68, subject: 'writing', level: 'B2', question: 'Which sentence is correct?', options: ['a. I would rather to stay home.', 'b. I would rather stay home.', 'c. I would rather staying home.', 'd. I would rather stayed home.'], correctAnswer: 1, points: 3.0 },
{ id: 69, subject: 'writing', level: 'B2', question: 'Choose the correct sentence:', options: ['a. They prevented me enter the room.', 'b. They prevented me from entering the room.', 'c. They prevented me of entering the room.', 'd. They prevented me to enter the room.'], correctAnswer: 1, points: 3.0 },
{ id: 70, subject: 'writing', level: 'B2', question: 'Which sentence is correct?', options: ['a. I am looking forward to meet him.', 'b. I am looking forward meeting him.', 'c. I am looking forward to meeting him.', 'd. I am looking forward meet him.'], correctAnswer: 2, points: 3.0 },


// Writing C1 Questions (10 Questions, 4 ქულა თითო)
{ id: 71, subject: 'writing', level: 'C1', question: 'Choose the correct sentence:', options: ['a. Had I known, I would have acted differently.', 'b. I would have acted differently if I knew.', 'c. Had I knew, I would have acted differently.', 'd. I would acted differently if I had known.'], correctAnswer: 0, points: 4.0 },
{ id: 72, subject: 'writing', level: 'C1', question: 'Which sentence is correct?', options: ['a. He speaks in a manner which inspires confidence.', 'b. He speaks in a manner which inspires to confidence.', 'c. He speaks in a manner that inspires to confidence.', 'd. He speaks in a manner that inspires of confidence.'], correctAnswer: 0, points: 4.0 },
{ id: 73, subject: 'writing', level: 'C1', question: 'Choose the correct sentence:', options: ['a. Little did she know what awaited her.', 'b. Little she knew what awaited her.', 'c. Little did she knew what awaited her.', 'd. Little she know what awaited her.'], correctAnswer: 0, points: 4.0 },
{ id: 74, subject: 'writing', level: 'C1', question: 'Which sentence is punctuated correctly?', options: ['a. Despite the difficulties she succeeded.', 'b. Despite the difficulties, she succeeded.', 'c. Despite, the difficulties she succeeded.', 'd. Despite the difficulties; she succeeded.'], correctAnswer: 1, points: 4.0 },
{ id: 75, subject: 'writing', level: 'C1', question: 'Choose the correct sentence:', options: ['a. She not only is talented but also hardworking.', 'b. She is not only talented but also hardworking.', 'c. She is not only talented also hardworking.', 'd. She is not talented but also hardworking.'], correctAnswer: 1, points: 4.0 },
{ id: 76, subject: 'writing', level: 'C1', question: 'Which sentence is correct?', options: ['a. Hardly I had arrived when it started raining.', 'b. Hardly had I arrived when it started raining.', 'c. Hardly had I arrived when it started to rain.', 'd. Hardly I had arrived when it started to rain.'], correctAnswer: 1, points: 4.0 },
{ id: 77, subject: 'writing', level: 'C1', question: 'Choose the correct sentence:', options: ['a. He is capable to handle any situation.', 'b. He is capable of handling any situation.', 'c. He is capable handling any situation.', 'd. He is capable of handle any situation.'], correctAnswer: 1, points: 4.0 },
{ id: 78, subject: 'writing', level: 'C1', question: 'Which sentence is correct?', options: ['a. She insisted to pay the bill.', 'b. She insisted paying the bill.', 'c. She insisted on paying the bill.', 'd. She insisted of paying the bill.'], correctAnswer: 2, points: 4.0 },
{ id: 79, subject: 'writing', level: 'C1', question: 'Choose the correct sentence:', options: ['a. He wishes he knew the answer.', 'b. He wishes he had known the answer.', 'c. He wishes he know the answer.', 'd. He wishes he has known the answer.'], correctAnswer: 1, points: 4.0 },
{ id: 80, subject: 'writing', level: 'C1', question: 'Which sentence is correct?', options: ['a. I am used to wake up early.', 'b. I am used to waking up early.', 'c. I am used waking up early.', 'd. I am used to woke up early.'], correctAnswer: 1, points: 4.0 },


// Writing C2 Questions (10 Questions, 5 ქულა თითო)
{ id: 81, subject: 'writing', level: 'C2', question: 'Choose the correct sentence:', options: ['a. Scarcely had he arrived when the meeting started.', 'b. Scarcely he had arrived when the meeting started.', 'c. He scarcely had arrived when the meeting started.', 'd. Scarcely had he arrive when the meeting started.'], correctAnswer: 0, points: 5.0 },
{ id: 82, subject: 'writing', level: 'C2', question: 'Which sentence is correct?', options: ['a. Were it not for her intervention, the project would have failed.', 'b. Were it not for her intervention, the project would fail.', 'c. Were it not for her intervention, the project failed.', 'd. Were it not her intervention, the project would have failed.'], correctAnswer: 0, points: 5.0 },
{ id: 83, subject: 'writing', level: 'C2', question: 'Choose the correct sentence:', options: ['a. He is known for his meticulous attention to detail.', 'b. He is known of his meticulous attention to detail.', 'c. He is known about his meticulous attention to detail.', 'd. He is known with his meticulous attention to detail.'], correctAnswer: 0, points: 5.0 },
{ id: 84, subject: 'writing', level: 'C2', question: 'Which sentence is punctuated correctly?', options: ['a. Rarely has she seen such skill.', 'b. Rarely she has seen such skill.', 'c. Rarely has she seen, such skill.', 'd. Rarely, she has seen such skill.'], correctAnswer: 0, points: 5.0 },
{ id: 85, subject: 'writing', level: 'C2', question: 'Choose the correct sentence:', options: ['a. No sooner had the meeting started than the fire alarm went off.', 'b. No sooner the meeting had started than the fire alarm went off.', 'c. No sooner had the meeting start than the fire alarm went off.', 'd. No sooner had the meeting started, then the fire alarm went off.'], correctAnswer: 0, points: 5.0 },
{ id: 86, subject: 'writing', level: 'C2', question: 'Which sentence is correct?', options: ['a. Seldom have I seen such dedication.', 'b. Seldom I have seen such dedication.', 'c. Seldom I saw such dedication.', 'd. Seldom have I saw such dedication.'], correctAnswer: 0, points: 5.0 },
{ id: 87, subject: 'writing', level: 'C2', question: 'Choose the correct sentence:', options: ['a. She insisted that he leaves immediately.', 'b. She insisted that he left immediately.', 'c. She insisted that he leave immediately.', 'd. She insisted that he leaving immediately.'], correctAnswer: 2, points: 5.0 },
{ id: 88, subject: 'writing', level: 'C2', question: 'Which sentence is correct?', options: ['a. He is unlikely to succeed unless he reconsiders his approach.', 'b. He is unlikely to succeed unless he reconsider his approach.', 'c. He is unlikely to succeed unless he reconsidered his approach.', 'd. He is unlikely to succeed unless he has reconsider his approach.'], correctAnswer: 0, points: 5.0 },
{ id: 89, subject: 'writing', level: 'C2', question: 'Choose the correct sentence:', options: ['a. It is high time we make a decision.', 'b. It is high time we made a decision.', 'c. It is high time we have made a decision.', 'd. It is high time we making a decision.'], correctAnswer: 1, points: 5.0 },
{ id: 90, subject: 'writing', level: 'C2', question: 'Which sentence is correct?', options: ['a. He acted with caution, fully aware of the risks involved.', 'b. He acted with caution fully aware of the risks involved.', 'c. He acted with caution, fully aware of risks involved.', 'd. He acted with caution fully aware risks involved.'], correctAnswer: 0, points: 5.0 },




    // Exams A1 Questions
    { id: 26, subject: 'exams', level: 'A1', question: 'Choose the best answer: "How _____ you?"', options: ['a. am', 'b. is', 'c. are', 'd. be'], correctAnswer: 2, points: 1.00 },
    { id: 27, subject: 'exams', level: 'A1', question: 'What is the correct response to "Nice to meet you"?', options: ['a. Thank you', 'b. Nice to meet you too', 'c. Goodbye', 'd. Hello'], correctAnswer: 1, points: 1.00 },
    { id: 28, subject: 'exams', level: 'A1', question: 'Complete: "My brother _____ football."', options: ['a. play', 'b. plays', 'c. playing', 'd. played'], correctAnswer: 1, points: 1.00 },
    { id: 29, subject: 'exams', level: 'A1', question: 'Which word is a color?', options: ['a. cat', 'b. blue', 'c. run', 'd. happy'], correctAnswer: 1, points: 1.00 },
    { id: 30, subject: 'exams', level: 'A1', question: 'Choose: "I _____ English."', options: ['a. speaks', 'b. speak', 'c. speaking', 'd. spoke'], correctAnswer: 1, points: 1.00 },
{ id: 31, subject: 'exams', level: 'A1', question: 'Choose the correct word: "She _____ a teacher."', options: ['a. am', 'b. is', 'c. are', 'd. be'], correctAnswer: 1, points: 1.00 },
{ id: 32, subject: 'exams', level: 'A1', question: 'Choose the correct article: "I have _____ apple."', options: ['a. a', 'b. an', 'c. the', 'd. -'], correctAnswer: 1, points: 1.00 },
{ id: 33, subject: 'exams', level: 'A1', question: 'Complete: "They _____ from Spain."', options: ['a. is', 'b. are', 'c. am', 'd. be'], correctAnswer: 1, points: 1.00 },
{ id: 34, subject: 'exams', level: 'A1', question: 'Choose the plural form of "child".', options: ['a. childs', 'b. childrens', 'c. children', 'd. childes'], correctAnswer: 2, points: 1.00 },
{ id: 35, subject: 'exams', level: 'A1', question: 'Choose the correct preposition: "I live _____ Tbilisi."', options: ['a. on', 'b. in', 'c. at', 'd. to'], correctAnswer: 1, points: 1.00 },
{ id: 36, subject: 'exams', level: 'A1', question: 'Complete: "He _____ two sisters."', options: ['a. have', 'b. has', 'c. having', 'd. had'], correctAnswer: 1, points: 1.00 },
{ id: 37, subject: 'exams', level: 'A1', question: 'Choose the correct word: "This is _____ book."', options: ['a. I', 'b. me', 'c. my', 'd. mine'], correctAnswer: 2, points: 1.00 },
{ id: 38, subject: 'exams', level: 'A1', question: 'Choose the correct number: "_____ students are in the class."', options: ['a. Much', 'b. Many', 'c. Little', 'd. Few'], correctAnswer: 1, points: 1.00 },
{ id: 39, subject: 'exams', level: 'A1', question: 'Complete: "We _____ coffee in the morning."', options: ['a. drinks', 'b. drink', 'c. drinking', 'd. drank'], correctAnswer: 1, points: 1.00 },
{ id: 40, subject: 'exams', level: 'A1', question: 'Choose the correct question word: "_____ is your name?"', options: ['a. Where', 'b. What', 'c. How', 'd. When'], correctAnswer: 1, points: 1.00 },
{ id: 41, subject: 'exams', level: 'A1', question: 'Choose the correct answer: "How old are you?"', options: ['a. I am fine', 'b. I am 20', 'c. I am student', 'd. I student'], correctAnswer: 1, points: 1.00 },
{ id: 42, subject: 'exams', level: 'A1', question: 'Choose the correct word: "Open the _____, please."', options: ['a. window', 'b. sleep', 'c. blue', 'd. run'], correctAnswer: 0, points: 1.00 },
{ id: 43, subject: 'exams', level: 'A1', question: 'Complete: "She _____ like pizza."', options: ['a. don’t', 'b. doesn’t', 'c. isn’t', 'd. aren’t'], correctAnswer: 1, points: 1.00 },
{ id: 44, subject: 'exams', level: 'A1', question: 'Choose the correct form: "I _____ to school every day."', options: ['a. go', 'b. goes', 'c. going', 'd. went'], correctAnswer: 0, points: 1.00 },
{ id: 45, subject: 'exams', level: 'A1', question: 'Choose the correct word: "This is _____ pen."', options: ['a. she', 'b. her', 'c. hers', 'd. herself'], correctAnswer: 1, points: 1.00 },
{ id: 46, subject: 'exams', level: 'A1', question: 'Choose the correct sentence.', options: ['a. He like apples', 'b. He likes apples', 'c. He liking apples', 'd. He liked apples'], correctAnswer: 1, points: 1.00 },

    // Exams A2 – 25 Mixed Questions
{ id: 31, subject: 'exams', level: 'A2', question: 'Complete: "I usually _____ breakfast at 7 am."', options: ['a. have', 'b. has', 'c. having', 'd. had'], correctAnswer: 0, points: 1.00 },
{ id: 32, subject: 'exams', level: 'A2', question: 'Choose the correct tag question: "You like pizza, _____?"', options: ['a. don’t you', 'b. do you', 'c. isn’t it', 'd. are you'], correctAnswer: 0, points: 1.00 },
{ id: 33, subject: 'exams', level: 'A2', question: 'Complete: "She is _____ than her brother."', options: ['a. tall', 'b. taller', 'c. tallest', 'd. more tall'], correctAnswer: 1, points: 1.00 },
{ id: 34, subject: 'exams', level: 'A2', question: 'Choose the correct word: "I am looking forward _____ my holiday."', options: ['a. to enjoy', 'b. enjoy', 'c. enjoying', 'd. to enjoying'], correctAnswer: 3, points: 1.00 },
{ id: 35, subject: 'exams', level: 'A2', question: 'Choose the correct article: "I saw _____ elephant in the zoo."', options: ['a. a', 'b. an', 'c. the', 'd. -'], correctAnswer: 1, points: 1.00 },
{ id: 36, subject: 'exams', level: 'A2', question: 'Complete: "If it rains, we _____ at home."', options: ['a. stay', 'b. will stay', 'c. stayed', 'd. staying'], correctAnswer: 1, points: 1.00 },
{ id: 37, subject: 'exams', level: 'A2', question: 'Choose the correct modal: "You _____ wear a helmet when cycling."', options: ['a. must', 'b. can', 'c. may', 'd. might'], correctAnswer: 0, points: 1.00 },
{ id: 38, subject: 'exams', level: 'A2', question: 'Complete: "He is interested in _____ new languages."', options: ['a. learning', 'b. learn', 'c. to learn', 'd. learnt'], correctAnswer: 0, points: 1.00 },
{ id: 39, subject: 'exams', level: 'A2', question: 'Choose the correct word: "I usually go shopping _____ bus."', options: ['a. by', 'b. with', 'c. on', 'd. at'], correctAnswer: 0, points: 1.00 },
{ id: 40, subject: 'exams', level: 'A2', question: 'Choose the phrasal verb: "I need to _____ my homework before dinner."', options: ['a. do up', 'b. do over', 'c. do', 'd. do in'], correctAnswer: 2, points: 1.00 },
{ id: 41, subject: 'exams', level: 'A2', question: 'Choose the correct synonym: "She is very happy."', options: ['a. sad', 'b. delighted', 'c. tired', 'd. angry'], correctAnswer: 1, points: 1.00 },
{ id: 42, subject: 'exams', level: 'A2', question: 'Complete: "I have lived here _____ five years."', options: ['a. since', 'b. for', 'c. during', 'd. from'], correctAnswer: 1, points: 1.00 },
{ id: 43, subject: 'exams', level: 'A2', question: 'Choose the correct word: "There are _____ apples on the table."', options: ['a. much', 'b. many', 'c. a lot', 'd. few'], correctAnswer: 1, points: 1.00 },
{ id: 44, subject: 'exams', level: 'A2', question: 'Complete: "I am tired because I _____ late last night."', options: ['a. sleep', 'b. slept', 'c. sleeping', 'd. sleeps'], correctAnswer: 1, points: 1.00 },
{ id: 45, subject: 'exams', level: 'A2', question: 'Choose the correct clause of purpose: "I went to the store _____ buy milk."', options: ['a. to', 'b. for', 'c. so', 'd. in'], correctAnswer: 0, points: 1.00 },
{ id: 46, subject: 'exams', level: 'A2', question: 'Complete: "He _____ go to school if he is ill."', options: ['a. should', 'b. must', 'c. might', 'd. will'], correctAnswer: 2, points: 1.00 },
{ id: 47, subject: 'exams', level: 'A2', question: 'Choose the correct comparison: "This book is _____ than that one."', options: ['a. more interesting', 'b. interestinger', 'c. most interesting', 'd. interesting'], correctAnswer: 0, points: 1.00 },
{ id: 48, subject: 'exams', level: 'A2', question: 'Choose the correct word: "I am looking forward _____ you."', options: ['a. see', 'b. seeing', 'c. to see', 'd. to seeing'], correctAnswer: 3, points: 1.00 },
{ id: 49, subject: 'exams', level: 'A2', question: 'Complete the conditional: "If I _____ money, I would buy a car."', options: ['a. have', 'b. had', 'c. will have', 'd. having'], correctAnswer: 1, points: 1.00 },
{ id: 50, subject: 'exams', level: 'A2', question: 'Choose the correct synonym: "She is angry."', options: ['a. mad', 'b. sad', 'c. happy', 'd. tired'], correctAnswer: 0, points: 1.00 },
{ id: 51, subject: 'exams', level: 'A2', question: 'Choose the correct phrasal verb: "I need to _____ my room."', options: ['a. clean up', 'b. clean off', 'c. clean in', 'd. clean out'], correctAnswer: 0, points: 1.00 },
{ id: 52, subject: 'exams', level: 'A2', question: 'Complete: "I can’t come because I _____ my homework."', options: ['a. do', 'b. am doing', 'c. did', 'd. doing'], correctAnswer: 1, points: 1.00 },
{ id: 53, subject: 'exams', level: 'A2', question: 'Choose the correct word: "I am interested _____ learning French."', options: ['a. on', 'b. in', 'c. for', 'd. at'], correctAnswer: 1, points: 1.00 },
{ id: 54, subject: 'exams', level: 'A2', question: 'Complete: "He promised _____ me tomorrow."', options: ['a. help', 'b. helping', 'c. to help', 'd. helps'], correctAnswer: 2, points: 1.00 },


// Exams B1 – 20 Mixed Questions
{ id: 55, subject: 'exams', level: 'B1', question: 'Complete: "I _____ never seen such a beautiful place."', options: ['a. has', 'b. have', 'c. had', 'd. having'], correctAnswer: 1, points: 2.5 },
{ id: 56, subject: 'exams', level: 'B1', question: 'Choose the correct tag question: "She can speak French, _____?"', options: ['a. can’t she', 'b. can she', 'c. doesn’t she', 'd. doesn’t it'], correctAnswer: 0, points: 2.5 },
{ id: 57, subject: 'exams', level: 'B1', question: 'Choose the correct comparison: "This exam is _____ than the last one."', options: ['a. easy', 'b. easier', 'c. easiest', 'd. more easy'], correctAnswer: 1, points: 2.5 },
{ id: 58, subject: 'exams', level: 'B1', question: 'Complete: "I am looking forward _____ my friends this weekend."', options: ['a. meet', 'b. meeting', 'c. to meet', 'd. to meeting'], correctAnswer: 3, points: 2.5 },
{ id: 59, subject: 'exams', level: 'B1', question: 'Choose the correct article: "I met _____ actor yesterday."', options: ['a. a', 'b. an', 'c. the', 'd. -'], correctAnswer: 1, points: 2.5 },
{ id: 60, subject: 'exams', level: 'B1', question: 'Complete: "If I _____ more time, I would learn to play guitar."', options: ['a. have', 'b. had', 'c. will have', 'd. having'], correctAnswer: 1, points: 2.5 },
{ id: 61, subject: 'exams', level: 'B1', question: 'Choose the correct modal: "You _____ study for the exam."', options: ['a. should', 'b. must', 'c. might', 'd. could'], correctAnswer: 0, points: 2.5 },
{ id: 62, subject: 'exams', level: 'B1', question: 'Complete: "He is interested in _____ new sports."', options: ['a. learning', 'b. learn', 'c. to learn', 'd. learnt'], correctAnswer: 0, points: 2.5 },
{ id: 63, subject: 'exams', level: 'B1', question: 'Choose the correct phrasal verb: "I need to _____ my homework."', options: ['a. do over', 'b. do up', 'c. do', 'd. do in'], correctAnswer: 2, points: 2.5 },
{ id: 64, subject: 'exams', level: 'B1', question: 'Choose the correct synonym: "happy"', options: ['a. sad', 'b. delighted', 'c. angry', 'd. tired'], correctAnswer: 1, points: 2.5 },
{ id: 65, subject: 'exams', level: 'B1', question: 'Complete: "I have lived here _____ 3 years."', options: ['a. since', 'b. for', 'c. during', 'd. from'], correctAnswer: 1, points: 2.5 },
{ id: 66, subject: 'exams', level: 'B1', question: 'Choose the correct word: "She depends _____ her parents."', options: ['a. from', 'b. on', 'c. at', 'd. with'], correctAnswer: 1, points: 2.5 },
{ id: 67, subject: 'exams', level: 'B1', question: 'Complete: "I am tired because I _____ late last night."', options: ['a. sleep', 'b. slept', 'c. sleeping', 'd. sleeps'], correctAnswer: 1, points: 2.5 },
{ id: 68, subject: 'exams', level: 'B1', question: 'Choose the clause of purpose: "I went to the library _____ study."', options: ['a. to', 'b. for', 'c. so', 'd. in'], correctAnswer: 0, points: 2.5 },
{ id: 69, subject: 'exams', level: 'B1', question: 'Complete: "He _____ go to school if he is ill."', options: ['a. should', 'b. must', 'c. might', 'd. will'], correctAnswer: 2, points: 2.5 },
{ id: 70, subject: 'exams', level: 'B1', question: 'Choose the correct word: "This book is _____ than the other."', options: ['a. more interesting', 'b. interestinger', 'c. most interesting', 'd. interesting'], correctAnswer: 0, points: 2.5 },
{ id: 71, subject: 'exams', level: 'B1', question: 'Choose the correct word: "I am looking forward _____ you."', options: ['a. see', 'b. seeing', 'c. to see', 'd. to seeing'], correctAnswer: 3, points: 2.5 },
{ id: 72, subject: 'exams', level: 'B1', question: 'Complete the conditional: "If I _____ money, I would buy a new phone."', options: ['a. have', 'b. had', 'c. will have', 'd. having'], correctAnswer: 1, points: 2.5 },
{ id: 73, subject: 'exams', level: 'B1', question: 'Choose the correct synonym: "angry"', options: ['a. happy', 'b. mad', 'c. tired', 'd. sad'], correctAnswer: 1, points: 2.5 },
{ id: 74, subject: 'exams', level: 'B1', question: 'Choose the correct phrasal verb: "Please _____ the lights."', options: ['a. turn off', 'b. turn in', 'c. turn up', 'd. turn out'], correctAnswer: 0, points: 2.5 },
{ id: 127, subject: 'exams', level: 'B1', question: 'Complete: "She _____ to the gym three times a week."', options: ['a. go', 'b. goes', 'c. going', 'd. gone'], correctAnswer: 1, points: 2.5 },
{ id: 128, subject: 'exams', level: 'B1', question: 'Choose the correct tense: "We _____ dinner when he arrived."', options: ['a. have', 'b. were having', 'c. had', 'd. are having'], correctAnswer: 1, points: 2.5 },
{ id: 129, subject: 'exams', level: 'B1', question: 'Choose the correct preposition: "She is good _____ math."', options: ['a. at', 'b. in', 'c. on', 'd. with'], correctAnswer: 0, points: 2.5 },
{ id: 130, subject: 'exams', level: 'B1', question: 'Complete: "There isn’t _____ milk left."', options: ['a. many', 'b. few', 'c. much', 'd. a few'], correctAnswer: 2, points: 2.5 },
{ id: 131, subject: 'exams', level: 'B1', question: 'Choose the correct word: "I was _____ tired to continue."', options: ['a. very', 'b. so', 'c. too', 'd. enough'], correctAnswer: 2, points: 2.5 },
{ id: 132, subject: 'exams', level: 'B1', question: 'Choose the correct phrasal verb: "Can you _____ this word in the dictionary?"', options: ['a. look after', 'b. look for', 'c. look up', 'd. look at'], correctAnswer: 2, points: 2.5 },



// Exams B2 – 20 Mixed Questions
{ id: 75, subject: 'exams', level: 'B2', question: 'Complete: "I would have helped if I _____ more time."', options: ['a. have', 'b. had', 'c. will have', 'd. having'], correctAnswer: 1, points: 3.0 },
{ id: 76, subject: 'exams', level: 'B2', question: 'Choose the correct tag question: "You have finished the work, _____?"', options: ['a. haven’t you', 'b. have you', 'c. do you', 'd. don’t you'], correctAnswer: 0, points: 3.0 },
{ id: 77, subject: 'exams', level: 'B2', question: 'Choose the correct comparison: "This problem is _____ than the previous one."', options: ['a. more difficult', 'b. difficulter', 'c. most difficult', 'd. difficult'], correctAnswer: 0, points: 3.0 },
{ id: 78, subject: 'exams', level: 'B2', question: 'Complete: "She is looking forward _____ her exam results."', options: ['a. see', 'b. seeing', 'c. to see', 'd. to seeing'], correctAnswer: 3, points: 3.0 },
{ id: 79, subject: 'exams', level: 'B2', question: 'Choose the correct article: "I saw _____ amazing movie yesterday."', options: ['a. a', 'b. an', 'c. the', 'd. -'], correctAnswer: 1, points: 3.0 },
{ id: 80, subject: 'exams', level: 'B2', question: 'Complete: "If I _____ earlier, I would not have missed the train."', options: ['a. leave', 'b. had left', 'c. left', 'd. leaving'], correctAnswer: 1, points: 3.0 },
{ id: 81, subject: 'exams', level: 'B2', question: 'Choose the correct modal: "You _____ have a passport to travel abroad."', options: ['a. must', 'b. can', 'c. might', 'd. could'], correctAnswer: 0, points: 3.0 },
{ id: 82, subject: 'exams', level: 'B2', question: 'Complete: "He is interested in _____ foreign languages."', options: ['a. learn', 'b. learning', 'c. to learn', 'd. learnt'], correctAnswer: 1, points: 3.0 },
{ id: 83, subject: 'exams', level: 'B2', question: 'Choose the correct phrasal verb: "I need to _____ the meeting."', options: ['a. set up', 'b. set in', 'c. set off', 'd. set out'], correctAnswer: 0, points: 3.0 },
{ id: 84, subject: 'exams', level: 'B2', question: 'Choose the correct synonym: "delighted"', options: ['a. happy', 'b. sad', 'c. angry', 'd. tired'], correctAnswer: 0, points: 3.0 },
{ id: 85, subject: 'exams', level: 'B2', question: 'Complete: "I have lived here _____ ten years."', options: ['a. since', 'b. for', 'c. during', 'd. from'], correctAnswer: 1, points: 3.0 },
{ id: 86, subject: 'exams', level: 'B2', question: 'Choose the correct word: "He depends _____ his friends."', options: ['a. from', 'b. on', 'c. at', 'd. with'], correctAnswer: 1, points: 3.0 },
{ id: 87, subject: 'exams', level: 'B2', question: 'Complete: "I was tired because I _____ late last night."', options: ['a. sleep', 'b. slept', 'c. sleeping', 'd. sleeps'], correctAnswer: 1, points: 3.0 },
{ id: 88, subject: 'exams', level: 'B2', question: 'Choose the clause of purpose: "I went to the library _____ study."', options: ['a. to', 'b. for', 'c. so', 'd. in'], correctAnswer: 0, points: 3.0 },
{ id: 89, subject: 'exams', level: 'B2', question: 'Complete: "She _____ go if she wants."', options: ['a. should', 'b. must', 'c. might', 'd. will'], correctAnswer: 2, points: 3.0 },
{ id: 90, subject: 'exams', level: 'B2', question: 'Choose the correct word: "This task is _____ than the previous one."', options: ['a. more challenging', 'b. challenginger', 'c. most challenging', 'd. challenging'], correctAnswer: 0, points: 3.0 },
{ id: 91, subject: 'exams', level: 'B2', question: 'Choose the correct word: "I am looking forward _____ you."', options: ['a. see', 'b. seeing', 'c. to see', 'd. to seeing'], correctAnswer: 3, points: 3.0 },
{ id: 92, subject: 'exams', level: 'B2', question: 'Complete the conditional: "If I _____ more money, I would travel the world."', options: ['a. have', 'b. had', 'c. will have', 'd. having'], correctAnswer: 1, points: 3.0 },
{ id: 93, subject: 'exams', level: 'B2', question: 'Choose the correct synonym: "furious"', options: ['a. angry', 'b. happy', 'c. tired', 'd. sad'], correctAnswer: 0, points: 3.0 },
{ id: 94, subject: 'exams', level: 'B2', question: 'Choose the correct phrasal verb: "Please _____ the lights."', options: ['a. turn off', 'b. turn in', 'c. turn up', 'd. turn out'], correctAnswer: 0, points: 3.0 },
{ id: 121, subject: 'exams', level: 'B2', question: 'Complete: "She apologized _____ being late."', options: ['a. for', 'b. about', 'c. to', 'd. of'], correctAnswer: 0, points: 3.0 },
{ id: 122, subject: 'exams', level: 'B2', question: 'Choose the correct tense: "By the time we arrived, the movie _____."', options: ['a. starts', 'b. has started', 'c. had started', 'd. was starting'], correctAnswer: 2, points: 3.0 },
{ id: 123, subject: 'exams', level: 'B2', question: 'Choose the correct modal: "You _____ smoke here. It’s forbidden."', options: ['a. mustn’t', 'b. don’t have to', 'c. couldn’t', 'd. might not'], correctAnswer: 0, points: 3.0 },
{ id: 124, subject: 'exams', level: 'B2', question: 'Complete: "This is the best book I _____ read."', options: ['a. ever', 'b. never', 'c. already', 'd. just'], correctAnswer: 0, points: 3.0 },
{ id: 125, subject: 'exams', level: 'B2', question: 'Choose the correct word: "He was accused _____ cheating on the exam."', options: ['a. for', 'b. of', 'c. about', 'd. with'], correctAnswer: 1, points: 3.0 },
{ id: 126, subject: 'exams', level: 'B2', question: 'Choose the correct connector: "It was raining; _____, we went out."', options: ['a. because', 'b. although', 'c. however', 'd. therefore'], correctAnswer: 2, points: 3.0 },

// Exams C1 – 20 Mixed Questions
{ id: 95, subject: 'exams', level: 'C1', question: 'Complete: "Had I known about the traffic, I _____ earlier."', options: ['a. left', 'b. would have left', 'c. would leave', 'd. leaving'], correctAnswer: 1, points: 4.0 },
{ id: 96, subject: 'exams', level: 'C1', question: 'Choose the correct tag question: "She has finished the project, _____?"', options: ['a. hasn’t she', 'b. has she', 'c. didn’t she', 'd. does she'], correctAnswer: 0, points: 4.0 },
{ id: 97, subject: 'exams', level: 'C1', question: 'Choose the correct comparison: "This method is _____ effective than the previous one."', options: ['a. more', 'b. most', 'c. much', 'd. many'], correctAnswer: 0, points: 4.0 },
{ id: 98, subject: 'exams', level: 'C1', question: 'Complete: "I am looking forward _____ your reply."', options: ['a. see', 'b. seeing', 'c. to see', 'd. to seeing'], correctAnswer: 3, points: 4.0 },
{ id: 99, subject: 'exams', level: 'C1', question: 'Choose the correct article: "It was _____ honor to meet her."', options: ['a. a', 'b. an', 'c. the', 'd. -'], correctAnswer: 1, points: 4.0 },
{ id: 100, subject: 'exams', level: 'C1', question: 'Complete: "If he _____ earlier, he would have caught the flight."', options: ['a. left', 'b. had left', 'c. would leave', 'd. leaves'], correctAnswer: 1, points: 4.0 },
{ id: 101, subject: 'exams', level: 'C1', question: 'Choose the correct modal: "You _____ have informed me about the change."', options: ['a. should', 'b. could', 'c. might', 'd. must'], correctAnswer: 0, points: 4.0 },
{ id: 102, subject: 'exams', level: 'C1', question: 'Complete: "He is capable of _____ any challenge."', options: ['a. facing', 'b. face', 'c. to face', 'd. faced'], correctAnswer: 0, points: 4.0 },
{ id: 103, subject: 'exams', level: 'C1', question: 'Choose the correct phrasal verb: "We need to _____ the meeting to tomorrow."', options: ['a. put off', 'b. put in', 'c. put out', 'd. put up'], correctAnswer: 0, points: 4.0 },
{ id: 104, subject: 'exams', level: 'C1', question: 'Choose the correct synonym: "meticulous"', options: ['a. careless', 'b. precise', 'c. lazy', 'd. sloppy'], correctAnswer: 1, points: 4.0 },
{ id: 105, subject: 'exams', level: 'C1', question: 'Complete: "I have been working here _____ 2015."', options: ['a. since', 'b. for', 'c. during', 'd. from'], correctAnswer: 0, points: 4.0 },
{ id: 106, subject: 'exams', level: 'C1', question: 'Choose the correct word: "She depends _____ her assistant."', options: ['a. from', 'b. on', 'c. at', 'd. with'], correctAnswer: 1, points: 4.0 },
{ id: 107, subject: 'exams', level: 'C1', question: 'Complete: "He was exhausted because he _____ all night."', options: ['a. works', 'b. worked', 'c. working', 'd. had worked'], correctAnswer: 3, points: 4.0 },
{ id: 108, subject: 'exams', level: 'C1', question: 'Choose the clause of purpose: "She studied hard _____ pass the exam."', options: ['a. to', 'b. for', 'c. so', 'd. in order to'], correctAnswer: 3, points: 4.0 },
{ id: 109, subject: 'exams', level: 'C1', question: 'Complete: "You _____ have told me the truth."', options: ['a. should', 'b. could', 'c. might', 'd. would'], correctAnswer: 0, points: 4.0 },
{ id: 110, subject: 'exams', level: 'C1', question: 'Choose the correct word: "This assignment is _____ than the last one."', options: ['a. more challenging', 'b. challenginger', 'c. most challenging', 'd. challenging'], correctAnswer: 0, points: 4.0 },
{ id: 111, subject: 'exams', level: 'C1', question: 'Choose the correct word: "I am looking forward _____ your presentation."', options: ['a. see', 'b. seeing', 'c. to see', 'd. to seeing'], correctAnswer: 3, points: 4.0 },
{ id: 112, subject: 'exams', level: 'C1', question: 'Complete the conditional: "If I _____ known, I would have acted differently."', options: ['a. have', 'b. had', 'c. will have', 'd. having'], correctAnswer: 1, points: 4.0 },
{ id: 113, subject: 'exams', level: 'C1', question: 'Choose the correct synonym: "furious"', options: ['a. angry', 'b. happy', 'c. tired', 'd. sad'], correctAnswer: 0, points: 4.0 },
{ id: 114, subject: 'exams', level: 'C1', question: 'Choose the correct phrasal verb: "Please _____ the documents."', options: ['a. hand in', 'b. hand out', 'c. hand over', 'd. hand up'], correctAnswer: 0, points: 4.0 },
{ id: 115, subject: 'exams', level: 'C1', question: 'Complete: "Rarely _____ such dedication from a student."', options: ['a. I have seen', 'b. have I seen', 'c. I saw', 'd. did I see'], correctAnswer: 1, points: 4.0 },
{ id: 116, subject: 'exams', level: 'C1', question: 'Choose the correct form: "The report needs _____ before submission."', options: ['a. revise', 'b. revised', 'c. revising', 'd. to revising'], correctAnswer: 2, points: 4.0 },
{ id: 117, subject: 'exams', level: 'C1', question: 'Choose the correct connector: "He was tired; _____, he continued working."', options: ['a. therefore', 'b. however', 'c. because', 'd. although'], correctAnswer: 1, points: 4.0 },
{ id: 118, subject: 'exams', level: 'C1', question: 'Complete: "Not only _____ the deadline, but she also exceeded expectations."', options: ['a. she met', 'b. did she meet', 'c. she has met', 'd. has she meet'], correctAnswer: 1, points: 4.0 },
{ id: 119, subject: 'exams', level: 'C1', question: 'Choose the correct word: "His explanation was too _____ to be convincing."', options: ['a. vague', 'b. obvious', 'c. clear', 'd. detailed'], correctAnswer: 0, points: 4.0 },
{ id: 120, subject: 'exams', level: 'C1', question: 'Complete: "She spoke _____ that everyone understood her point."', options: ['a. such clearly', 'b. so clearly', 'c. too clearly', 'd. very clearly'], correctAnswer: 1, points: 4.0 },


// Exams C2 – 20 Mixed Questions
{ id: 114, subject: 'exams', level: 'C2', question: 'Complete: "Scarcely _____ he entered when the phone rang."', options: ['a. had', 'b. have', 'c. did', 'd. does'], correctAnswer: 0, points: 5.0 },
{ id: 115, subject: 'exams', level: 'C2', question: 'Choose the correct tag question: "He is unlikely to fail, _____?"', options: ['a. isn’t he', 'b. is he', 'c. won’t he', 'd. will he'], correctAnswer: 0, points: 5.0 },
{ id: 116, subject: 'exams', level: 'C2', question: 'Choose the correct comparison: "This is by far _____ difficult task I have ever faced."', options: ['a. the most', 'b. most', 'c. more', 'd. much'], correctAnswer: 0, points: 5.0 },
{ id: 117, subject: 'exams', level: 'C2', question: 'Complete: "I look forward _____ your advice."', options: ['a. see', 'b. seeing', 'c. to see', 'd. to seeing'], correctAnswer: 3, points: 5.0 },
{ id: 118, subject: 'exams', level: 'C2', question: 'Choose the correct article: "It was _____ extraordinary experience."', options: ['a. a', 'b. an', 'c. the', 'd. -'], correctAnswer: 1, points: 5.0 },
{ id: 119, subject: 'exams', level: 'C2', question: 'Complete: "Had I been aware, I _____ earlier."', options: ['a. would have acted', 'b. would act', 'c. acted', 'd. act'], correctAnswer: 0, points: 5.0 },
{ id: 120, subject: 'exams', level: 'C2', question: 'Choose the correct modal: "You _____ have informed me about the issue."', options: ['a. should', 'b. could', 'c. might', 'd. would'], correctAnswer: 0, points: 5.0 },
{ id: 121, subject: 'exams', level: 'C2', question: 'Complete: "He is capable of _____ any situation."', options: ['a. handling', 'b. handle', 'c. to handle', 'd. handled'], correctAnswer: 0, points: 5.0 },
{ id: 122, subject: 'exams', level: 'C2', question: 'Choose the correct phrasal verb: "We must _____ the deadline."', options: ['a. meet', 'b. set', 'c. put off', 'd. bring'], correctAnswer: 0, points: 5.0 },
{ id: 123, subject: 'exams', level: 'C2', question: 'Choose the correct synonym: "meticulous"', options: ['a. precise', 'b. careless', 'c. lazy', 'd. sloppy'], correctAnswer: 0, points: 5.0 },
{ id: 124, subject: 'exams', level: 'C2', question: 'Complete: "I have worked here _____ 15 years."', options: ['a. since', 'b. for', 'c. during', 'd. from'], correctAnswer: 1, points: 5.0 },
{ id: 125, subject: 'exams', level: 'C2', question: 'Choose the correct word: "She depends _____ her mentor."', options: ['a. from', 'b. on', 'c. at', 'd. with'], correctAnswer: 1, points: 5.0 },
{ id: 126, subject: 'exams', level: 'C2', question: 'Complete: "He was exhausted because he _____ all night."', options: ['a. worked', 'b. had worked', 'c. works', 'd. working'], correctAnswer: 1, points: 5.0 },
{ id: 127, subject: 'exams', level: 'C2', question: 'Choose the clause of purpose: "She studied hard _____ pass the test."', options: ['a. to', 'b. for', 'c. so', 'd. in order to'], correctAnswer: 3, points: 5.0 },
{ id: 128, subject: 'exams', level: 'C2', question: 'Complete: "You _____ have revealed the information."', options: ['a. should', 'b. could', 'c. might', 'd. would'], correctAnswer: 0, points: 5.0 },
{ id: 129, subject: 'exams', level: 'C2', question: 'Choose the correct word: "This project is _____ than the previous one."', options: ['a. more challenging', 'b. challenginger', 'c. most challenging', 'd. challenging'], correctAnswer: 0, points: 5.0 },
{ id: 130, subject: 'exams', level: 'C2', question: 'Choose the correct word: "I am looking forward _____ your presentation."', options: ['a. see', 'b. seeing', 'c. to see', 'd. to seeing'], correctAnswer: 3, points: 5.0 },
{ id: 131, subject: 'exams', level: 'C2', question: 'Complete the conditional: "If I _____ known, I would have acted differently."', options: ['a. have', 'b. had', 'c. will have', 'd. having'], correctAnswer: 1, points: 5.0 },
{ id: 132, subject: 'exams', level: 'C2', question: 'Choose the correct synonym: "furious"', options: ['a. angry', 'b. happy', 'c. tired', 'd. sad'], correctAnswer: 0, points: 5.0 },
{ id: 133, subject: 'exams', level: 'C2', question: 'Complete: "No sooner _____ the meeting started than the fire alarm went off."', options: ['a. had', 'b. has', 'c. did', 'd. was'], correctAnswer: 0, points: 5.0 },
{ id: 134, subject: 'exams', level: 'C2', question: 'Choose the correct inversion: "Rarely _____ such dedication."', options: ['a. I have seen', 'b. have I seen', 'c. I saw', 'd. did I saw'], correctAnswer: 1, points: 5.0 },
{ id: 135, subject: 'exams', level: 'C2', question: 'Complete: "She would rather you _____ the truth."', options: ['a. tell', 'b. told', 'c. have told', 'd. telling'], correctAnswer: 1, points: 5.0 },
{ id: 136, subject: 'exams', level: 'C2', question: 'Choose the correct expression: "The proposal was rejected _____ its merits."', options: ['a. despite', 'b. although', 'c. because', 'd. however'], correctAnswer: 0, points: 5.0 },
{ id: 137, subject: 'exams', level: 'C2', question: 'Complete: "It is high time we _____ action."', options: ['a. take', 'b. took', 'c. have taken', 'd. taking'], correctAnswer: 1, points: 5.0 },
{ id: 138, subject: 'exams', level: 'C2', question: 'Choose the correct collocation: "He paid _____ attention to detail."', options: ['a. strong', 'b. heavy', 'c. close', 'd. deep'], correctAnswer: 2, points: 5.0 },



  ];
  questions: Question[] = [];
  currentQuestionIndex = 0;
  showResult = false;
  score = 0;

  // Time tracking
  startTime: Date | null = null;
  endTime: Date | null = null;
  elapsedSeconds = 0;

  // ─────────────────────────────────────────────
  // Getters
  // ─────────────────────────────────────────────

  get currentQuestion(): Question {
    return this.questions[this.currentQuestionIndex];
  }

  get currentSubjectName(): string {
    const subject = this.subjects.find(s => s.code === this.selectedSubject);
    return subject ? subject.name : '';
  }

  get selectedSubjectHasLevels(): boolean {
    const subject = this.subjects.find(s => s.code === this.selectedSubject);
    return subject ? subject.hasLevels : false;
  }

  // ─────────────────────────────────────────────
  // Navigation
  // ─────────────────────────────────────────────

  selectSubject(subjectCode: string): void {
    this.selectedSubject = subjectCode;
    this.selectedLevel = null;
    this.dropdownOpen = false;
  }

  selectLevel(levelCode: string): void {
    this.selectedLevel = levelCode;
    this.questions = this.allQuestions.filter(
      q => q.subject === this.selectedSubject && q.level === levelCode
    );
    this.dropdownOpen = false;

    if (this.selectedSubject === 'exams') {
      this.showStartModal = true;
    } else {
      this.startTest();
    }
  }

  toggleDropdown(): void {
    this.dropdownOpen = !this.dropdownOpen;
  }

  // ─────────────────────────────────────────────
  // Start modal (Exams only)
  // ─────────────────────────────────────────────

  confirmStart(): void {
    this.showStartModal = false;
    this.remainingSeconds = 20 * 60;
    this.startTest();
    this.startTimer();
  }

  cancelStart(): void {
    this.showStartModal = false;
    this.selectedLevel = null;
    this.questions = [];
  }

  // ─────────────────────────────────────────────
  // Timer
  // ─────────────────────────────────────────────

  startTimer(): void {
    this.timerActive = true;
    this.timerInterval = setInterval(() => {
      this.remainingSeconds--;
      if (this.remainingSeconds <= 0) {
        this.clearTimer();
        this.doSubmit();
      }
    }, 1000);
  }

  clearTimer(): void {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
    this.timerActive = false;
  }

  getTimerDisplay(): string {
    const m = Math.floor(this.remainingSeconds / 60);
    const s = this.remainingSeconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }

  isTimerWarning(): boolean {
    return this.remainingSeconds <= 300;
  }

  // ─────────────────────────────────────────────
  // Submit modal
  // ─────────────────────────────────────────────

  openSubmitModal(): void {
    this.showSubmitModal = true;
  }

  cancelSubmit(): void {
    this.showSubmitModal = false;
  }

  confirmSubmit(): void {
    this.showSubmitModal = false;
    this.doSubmit();
  }

  doSubmit(): void {
    this.clearTimer();
    this.endTime = new Date();
    if (this.startTime) {
      this.elapsedSeconds = Math.floor(
        (this.endTime.getTime() - this.startTime.getTime()) / 1000
      );
    }
    this.calculateScore();
    this.saveAttempt();
    this.showResult = true;
  }

  getUnansweredCount(): number {
    return this.questions.filter(q => q.selectedAnswer === undefined).length;
  }

  // ─────────────────────────────────────────────
  // Test flow
  // ─────────────────────────────────────────────

  startTest(): void {
    this.startTime = new Date();
    this.currentQuestionIndex = 0;
    this.showResult = false;
    this.score = 0;
  }

  submitTest(): void {
    this.openSubmitModal();
  }

  selectAnswer(optionIndex: number): void {
    this.questions[this.currentQuestionIndex].selectedAnswer = optionIndex;
  }

  selectQuestion(index: number): void {
    this.currentQuestionIndex = index;
  }

  calculateScore(): void {
    this.score = 0;
    this.questions.forEach(question => {
      if (question.selectedAnswer === question.correctAnswer) {
        this.score += question.points;
      }
    });
  }

  restartTest(): void {
    this.clearTimer();
    this.showStartModal = false;
    this.showSubmitModal = false;
    this.selectedSubject = null;
    this.selectedLevel = null;
    this.questions = [];
    this.currentQuestionIndex = 0;
    this.showResult = false;
    this.score = 0;
    this.startTime = null;
    this.endTime = null;
    this.elapsedSeconds = 0;
    this.allQuestions.forEach(q => { delete q.selectedAnswer; });
  }

  retryCurrentLevel(): void {
    this.clearTimer();
    if (this.selectedSubject && this.selectedLevel) {
      this.questions = this.allQuestions.filter(
        q => q.subject === this.selectedSubject && q.level === this.selectedLevel
      );
      this.currentQuestionIndex = 0;
      this.showResult = false;
      this.score = 0;
      this.startTime = new Date();
      this.endTime = null;
      this.elapsedSeconds = 0;
      this.questions.forEach(q => { delete q.selectedAnswer; });

      if (this.selectedSubject === 'exams') {
        this.remainingSeconds = 20 * 60;
        this.showStartModal = true;
      }
    }
  }

  // ─────────────────────────────────────────────
  // Results helpers
  // ─────────────────────────────────────────────

  isCorrectAnswer(questionIndex: number): boolean {
    const q = this.questions[questionIndex];
    return q.selectedAnswer === q.correctAnswer;
  }

  getCorrectAnswerText(questionIndex: number): string {
    const q = this.questions[questionIndex];
    return q.options[q.correctAnswer];
  }

  getUserAnswerText(questionIndex: number): string {
    const q = this.questions[questionIndex];
    if (q.selectedAnswer !== undefined) {
      return q.options[q.selectedAnswer];
    }
    return 'პასუხი არ არის მონიშნული';
  }

  getTotalPoints(): number {
    return this.questions.reduce((sum, q) => sum + q.points, 0);
  }

  getScorePercentage(): number {
    const total = this.getTotalPoints();
    return total > 0 ? (this.score / total) * 100 : 0;
  }

  getScoreMessage(): string {
    const pct = this.getScorePercentage();
    if (pct >= 90) return 'შესანიშნავი!';
    if (pct >= 70) return 'კარგი შედეგი!';
    if (pct >= 50) return 'არც ისე ცუდად!';
    return 'საჭიროა გაუმჯობესება!';
  }

  isAnswered(questionIndex: number): boolean {
    return this.questions[questionIndex].selectedAnswer !== undefined;
  }

  getQuestionStatus(index: number): string {
    const q = this.questions[index];
    return q.selectedAnswer === undefined ? 'პასუხგაუცემელი' : 'პასუხგაცემული';
  }

  getCurrentDate(): string {
    const date = this.endTime || new Date();
    return this.formatDate(date);
  }

  getStartDate(): string {
    const date = this.startTime || new Date();
    return this.formatDate(date);
  }

  private formatDate(date: Date): string {
    const day     = date.getDate();
    const year    = date.getFullYear();
    const hours   = date.getHours();
    const minutes = date.getMinutes();
    const period  = hours >= 12 ? 'PM' : 'AM';
    const h       = hours > 12 ? hours - 12 : (hours === 0 ? 12 : hours);
    return `${day} ${year}, ${h}:${minutes.toString().padStart(2, '0')} ${period}`;
  }

  getElapsedTime(): string {
    const minutes = Math.floor(this.elapsedSeconds / 60);
    const seconds = this.elapsedSeconds % 60;
    return `${minutes} წუთი ${seconds.toString().padStart(2, '0')} წამი`;
  }

  // ─────────────────────────────────────────────
  // History (localStorage)
  // ─────────────────────────────────────────────

  private loadHistory(): void {
    try {
      const raw = localStorage.getItem('test_english_history');
      this.attemptHistory = raw ? JSON.parse(raw) : [];
    } catch {
      this.attemptHistory = [];
    }
  }

  private saveAttempt(): void {
    const record: AttemptRecord = {
      subject: this.selectedSubject || '',
      subjectName: this.currentSubjectName,
      level: this.selectedLevel || '',
      score: this.score,
      totalPoints: this.getTotalPoints(),
      percentage: this.getScorePercentage(),
      questionsCount: this.questions.length,
      startTime: this.startTime ? this.formatDate(this.startTime) : '',
      endTime: this.endTime ? this.formatDate(this.endTime) : '',
      elapsedSeconds: this.elapsedSeconds
    };
    this.attemptHistory.unshift(record); // ახალი ზემოთ
    localStorage.setItem('test_english_history', JSON.stringify(this.attemptHistory));
  }

  clearHistory(): void {
    this.attemptHistory = [];
    localStorage.removeItem('test_english_history');
  }

  toggleHistoryModal(): void {
    this.showHistoryModal = !this.showHistoryModal;
  }

  getHistoryElapsedTime(seconds: number): string {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m} წუთი ${s.toString().padStart(2, '0')} წამი`;
  }

  // ─────────────────────────────────────────────
  // Lifecycle
  // ─────────────────────────────────────────────

  ngOnDestroy(): void {
    this.clearTimer();
  }
}