import { Difficulty } from '../../core/models/learner.models';

export interface PracticeQuestion {
  readonly id: string;
  readonly topic: string;
  readonly difficulty: Difficulty;
  readonly question: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
  readonly explanation: string;
}

export const PRACTICE_QUESTIONS: readonly PracticeQuestion[] = [
  {
    id: 'math-derivative-1', topic: 'Calculus', difficulty: 2,
    question: 'What is a derivative?',
    options: ['The limit of a rate of change', 'The area under a curve', 'A constant value'],
    correctIndex: 0,
    explanation: 'A derivative describes the instantaneous rate at which a function changes.',
  },
  {
    id: 'http-auth-1', topic: 'HTTP authentication', difficulty: 1,
    question: 'What does HTTP 401 mean?',
    options: ['Not Found', 'Unauthorized', 'Internal Server Error'],
    correctIndex: 1,
    explanation: 'HTTP 401 means the request lacks valid authentication credentials.',
  },
  {
    id: 'math-slope', topic: 'Calculus', difficulty: 1,
    question: 'A line rises 6 units as you move 3 units to the right. What is its slope?',
    options: ['18', '1/2', '2'],
    correctIndex: 2,
    explanation: 'Divide the change in height by the change in horizontal position. The slope is 6 ÷ 3 = 2.',
  },
  {
    id: 'math-constant', topic: 'Calculus', difficulty: 1,
    question: 'What is the rate of change of a function that always equals 7?',
    options: ['0', '1', '7'],
    correctIndex: 0,
    explanation: 'The output stays at 7 for every input, so its change over every interval is zero.',
  },
  {
    id: 'math-power-rule', topic: 'Calculus', difficulty: 2,
    question: 'For f(x) = x³, what is the slope of the tangent line at x = 2?',
    options: ['6', '8', '12'],
    correctIndex: 2,
    explanation: 'The power rule gives f′(x) = 3x². At x = 2, the slope is 3 × 4 = 12.',
  },
  {
    id: 'math-chain-rule', topic: 'Calculus', difficulty: 3,
    question: 'For f(x) = (x² + 1)³, which expression gives f′(x)?',
    options: ['3(x² + 1)²', '6x(x² + 1)²', '6x(x² + 1)³'],
    correctIndex: 1,
    explanation: 'The chain rule multiplies the outer derivative 3(x² + 1)² by the inner derivative 2x.',
  },
  {
    id: 'math-turning-point', topic: 'Calculus', difficulty: 3,
    question: 'A differentiable function has a negative derivative just left of x = 4 and a positive derivative just right of it. What occurs at x = 4?',
    options: ['A local maximum', 'A local minimum', 'A vertical asymptote'],
    correctIndex: 1,
    explanation: 'The function decreases toward x = 4 and increases after it, so its value there is a local minimum.',
  },
  {
    id: 'http-identity', topic: 'HTTP authentication', difficulty: 1,
    question: 'Which question does authentication answer for a web service?',
    options: ['How long should the browser cache this page?', 'May this user edit the document?', 'Who is making this request?'],
    correctIndex: 2,
    explanation: 'Authentication establishes identity. The service can then use authorization rules to decide what that identity may do.',
  },
  {
    id: 'http-forbidden', topic: 'HTTP authentication', difficulty: 2,
    question: 'A signed-in student opens a page reserved for teachers. Which status code indicates that the server understood the request and refuses access?',
    options: ['403 Forbidden', '401 Unauthorized', '500 Internal Server Error'],
    correctIndex: 0,
    explanation: 'A 403 response can indicate that the server recognizes the student but the student lacks the required permission.',
  },
  {
    id: 'http-credentials-header', topic: 'HTTP authentication', difficulty: 2,
    question: 'In HTTP Bearer authentication, which request header ordinarily carries the access token?',
    options: ['Accept', 'Authorization', 'WWW-Authenticate'],
    correctIndex: 1,
    explanation: 'The client sends the Bearer scheme and its access token in the Authorization request header.',
  },
  {
    id: 'http-challenge', topic: 'HTTP authentication', difficulty: 3,
    question: 'A service returns 401 for a protected resource. Which response header tells the client which authentication scheme it can use?',
    options: ['Content-Type', 'Authorization', 'WWW-Authenticate'],
    correctIndex: 2,
    explanation: 'WWW-Authenticate carries a challenge that names an accepted scheme, such as Basic or Bearer.',
  },
  {
    id: 'http-expired-token', topic: 'HTTP authentication', difficulty: 3,
    question: 'A client receives a 401 response indicating that its Bearer access token has expired. Which action addresses the cause?',
    options: ['Obtain a valid access token and retry the request', 'Resend the same token in a new request', 'Request a different response format'],
    correctIndex: 0,
    explanation: 'The service no longer accepts the expired credential. The client needs a valid access token before it retries.',
  },
];
