import type { Difficulty, QuestionType } from '../../app/types';

export interface SeedOption {
  id: string;
  label: string;
  correct: boolean;
  explanation: string;
}

export interface SeedBlank {
  id: string;
  correctToken: string;
  distractors: string[];
}

export interface SeedQuestion {
  type: QuestionType;
  orderIndex: number;
  prompt: string;
  difficulty: Difficulty;
  leetcodeRef: string | null;
  explanation: string;
  options: SeedOption[] | null;
  solutions: { python: { code: string; blanks: SeedBlank[] } } | null;
}

export interface SeedLesson {
  orderIndex: number;
  title: string;
  questions: SeedQuestion[];
}

export interface SeedUnit {
  orderIndex: number;
  name: string;
  lessons: SeedLesson[];
}

export interface SeedPattern {
  slug: string;
  name: string;
  orderIndex: number;
  description: string;
  units: SeedUnit[];
}

export const patterns: SeedPattern[] = [
  {
    slug: 'two-pointers',
    name: 'Two Pointers',
    orderIndex: 1,
    description:
      'Use two indices moving through a structure (often from both ends inward) to solve problems in linear time with constant extra space.',
    units: [
      {
        orderIndex: 1,
        name: 'Two Pointers Basics',
        lessons: [
          {
            orderIndex: 1,
            title: 'Spotting the Pattern',
            questions: [
              {
                type: 'pattern_recognition',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: 'LC 167',
                prompt:
                  "You're given a sorted array of integers and need to find two numbers that add up to a target. Which pattern fits best?",
                explanation:
                  'Sorted input + looking for a pair is the classic two-pointer signal: start pointers at both ends and move the one that gets you closer to the target.',
                options: [
                  {
                    id: 'a',
                    label: 'Two Pointers',
                    correct: true,
                    explanation:
                      "Since the array is already sorted, moving one pointer from each end lets you converge on the target sum in O(n) time without extra space.",
                  },
                  {
                    id: 'b',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      "Sliding window tracks a contiguous subarray or substring under a constraint — there's no fixed window here.",
                  },
                  {
                    id: 'c',
                    label: 'Hash Map',
                    correct: false,
                    explanation:
                      "A hash map works on an unsorted array, but it costs O(n) space — the sorted input is a strong hint that two pointers is the intended O(1)-space solution.",
                  },
                  {
                    id: 'd',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      "Binary search finds a single target in a sorted array — it doesn't naturally handle searching for a pair.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: 'LC 125',
                prompt:
                  "Given a string, you need to check if it reads the same forwards and backwards, ignoring non-alphanumeric characters and case. What's the right approach?",
                explanation:
                  'Palindrome checks are a textbook two-pointer use case — one pointer starts at the front, one at the back, and they move toward each other.',
                options: [
                  {
                    id: 'a',
                    label: 'Two Pointers',
                    correct: true,
                    explanation:
                      'Compare characters from both ends moving inward — exactly the two-pointer convergence pattern.',
                  },
                  {
                    id: 'b',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      'DP is overkill for a single palindrome check — there is no overlapping subproblem structure to exploit.',
                  },
                  {
                    id: 'c',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      "There's no variable-size window or constraint being tracked — you're comparing fixed positions.",
                  },
                  {
                    id: 'd',
                    label: 'Stack',
                    correct: false,
                    explanation:
                      'A stack could reverse the string, but comparing pointers from both ends is simpler and uses O(1) extra space.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 3,
                difficulty: 'medium',
                leetcodeRef: 'LC 11',
                prompt:
                  'You have an array of heights representing vertical lines. You need to find two lines that, together with the x-axis, form the container holding the most water. Best pattern?',
                explanation:
                  "Whenever you're optimizing over pairs of endpoints in an array, and moving one side can only help, that's two pointers.",
                options: [
                  {
                    id: 'a',
                    label: 'Two Pointers',
                    correct: true,
                    explanation:
                      'Start with the widest container (both ends) and move the shorter line inward — each move either finds a better height or is provably worse.',
                  },
                  {
                    id: 'b',
                    label: 'Brute force over every pair',
                    correct: false,
                    explanation:
                      'This works but is O(n²) — two pointers gets you to O(n), which is the pattern being tested here.',
                  },
                  {
                    id: 'c',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      "The window here isn't tracking a running sum or count under a constraint — it's about maximizing area between two boundaries.",
                  },
                  {
                    id: 'd',
                    label: 'Greedy without pointers',
                    correct: false,
                    explanation:
                      "The greedy insight (move the shorter line) is exactly what powers the two-pointer approach — they aren't separate strategies here.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 4,
                difficulty: 'easy',
                leetcodeRef: 'LC 283',
                prompt:
                  'You need to move all zeroes in an array to the end while keeping the relative order of the non-zero elements, in-place. Which pattern applies?',
                explanation:
                  "Fast/slow pointers are a two-pointer variant used for in-place partitioning — very common for 'move or remove elements in-place' problems.",
                options: [
                  {
                    id: 'a',
                    label: 'Two Pointers (fast/slow)',
                    correct: true,
                    explanation:
                      'A slow pointer marks where the next non-zero should go; a fast pointer scans ahead looking for non-zero values to swap in.',
                  },
                  {
                    id: 'b',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      "There's no contiguous range being tracked under a size or sum constraint — this is a partitioning problem.",
                  },
                  {
                    id: 'c',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      'Binary search needs sorted, comparable structure — this problem is about in-place partitioning, not searching.',
                  },
                  {
                    id: 'd',
                    label: 'Recursion',
                    correct: false,
                    explanation:
                      'Recursion would add call-stack overhead for a problem naturally solved with a single linear pass.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 5,
                difficulty: 'medium',
                leetcodeRef: 'LC 42',
                prompt:
                  'Given an array representing an elevation map, you need to compute how much rainwater it can trap. What is the most efficient pattern?',
                explanation:
                  'Trapping Rain Water is a harder two-pointer problem — the key insight is you only need to know the smaller of the two side maxes to compute water at the current position.',
                options: [
                  {
                    id: 'a',
                    label: 'Two Pointers',
                    correct: true,
                    explanation:
                      'Track a running max height from the left and right ends — moving the pointer on the side with the smaller max lets you compute trapped water in one O(n) pass.',
                  },
                  {
                    id: 'b',
                    label: 'Dynamic Programming with max-left/max-right arrays',
                    correct: false,
                    explanation:
                      'This also works in O(n) time but needs O(n) extra space — two pointers gets you O(1) space, which is why it is the pattern being tested here.',
                  },
                  {
                    id: 'c',
                    label: 'Monotonic Stack',
                    correct: false,
                    explanation:
                      'A monotonic stack solves this too, but it is a different (more complex) pattern than two pointers.',
                  },
                  {
                    id: 'd',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      "There's no fixed or variable window being tracked — this is a running comparison between two boundary pointers.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 6,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  'You use two pointers starting at opposite ends of a sorted array of size n, moving one pointer inward each iteration until they meet. What is the time complexity?',
                explanation:
                  "The hallmark of two pointers is that the total number of pointer moves is bounded by n, giving linear time even though it 'looks like' two loops.",
                options: [
                  {
                    id: 'a',
                    label: 'O(n)',
                    correct: true,
                    explanation:
                      'Each iteration moves at least one pointer inward by one step, and the pointers can move at most n steps combined before meeting.',
                  },
                  {
                    id: 'b',
                    label: 'O(n log n)',
                    correct: false,
                    explanation:
                      "That's the complexity of sorting the array first, not the two-pointer scan itself.",
                  },
                  {
                    id: 'c',
                    label: 'O(n²)',
                    correct: false,
                    explanation:
                      'That would be true if you re-scanned the array for each element, but two pointers avoids that by only ever moving inward.',
                  },
                  {
                    id: 'd',
                    label: 'O(1)',
                    correct: false,
                    explanation:
                      "Constant time would mean the work doesn't grow with input size — but two pointers can still scan across the whole array.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 7,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  'You reverse an array in-place using two pointers that swap elements and move toward the center. What is the space complexity?',
                explanation:
                  'In-place two-pointer swaps are the standard way to get O(1) space for array reversal and similar transformations.',
                options: [
                  {
                    id: 'a',
                    label: 'O(1)',
                    correct: true,
                    explanation:
                      "You're only swapping elements within the existing array using a constant number of index variables.",
                  },
                  {
                    id: 'b',
                    label: 'O(n)',
                    correct: false,
                    explanation:
                      'That would be the cost of creating a reversed copy of the array — in-place swapping avoids that.',
                  },
                  {
                    id: 'c',
                    label: 'O(log n)',
                    correct: false,
                    explanation:
                      'Logarithmic space usually comes from recursion depth in divide-and-conquer algorithms — there is no recursion here.',
                  },
                  {
                    id: 'd',
                    label: 'O(n log n)',
                    correct: false,
                    explanation:
                      "This isn't a time complexity question, and as a space bound it doesn't correspond to anything happening in this algorithm.",
                  },
                ],
                solutions: null,
              },
            ],
          },
          {
            orderIndex: 2,
            title: 'Implementing Two Pointers',
            questions: [
              {
                type: 'fill_blank',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: 'LC 167',
                prompt: 'Complete the two-pointer search for a pair that sums to the target.',
                explanation:
                  'When the current sum is too small, you need a bigger value — move the left pointer up. When it is too big, move the right pointer down.',
                options: null,
                solutions: {
                  python: {
                    code: `def two_sum(numbers, target):
    left, right = 0, len(numbers) - 1
    while left < right:
        current_sum = numbers[left] + numbers[right]
        if current_sum == target:
            return [left + 1, right + 1]
        elif current_sum < target:
            {{blank_1}}
        else:
            {{blank_2}}
    return []`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'left += 1',
                        distractors: ['right += 1', 'left -= 1', 'return []'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'right -= 1',
                        distractors: ['left += 1', 'right += 1', 'break'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: 'LC 125',
                prompt: 'Complete the palindrome check that skips non-alphanumeric characters.',
                explanation:
                  'Skip non-alphanumeric characters from both sides, then compare case-insensitively — any mismatch means it is not a palindrome, and each successful match advances both pointers inward.',
                options: null,
                solutions: {
                  python: {
                    code: `def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        while left < right and not s[left].isalnum():
            left += 1
        while left < right and not s[right].isalnum():
            right -= 1
        if s[left].lower() != s[right].lower():
            {{blank_1}}
        left += 1
        {{blank_2}}
    return True`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'return False',
                        distractors: ['continue', 'break', 'return True'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'right -= 1',
                        distractors: ['left += 1', 'right += 1', 'pass'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 3,
                difficulty: 'medium',
                leetcodeRef: 'LC 11',
                prompt: 'Complete the container-with-most-water solution.',
                explanation:
                  'Always move the pointer at the shorter line inward — keeping the shorter line can never produce a taller container, so moving it is the only move that could improve the result.',
                options: null,
                solutions: {
                  python: {
                    code: `def max_area(height):
    left, right = 0, len(height) - 1
    best = 0
    while left < right:
        width = right - left
        current_height = min(height[left], height[right])
        best = max(best, width * current_height)
        if height[left] < height[right]:
            {{blank_1}}
        else:
            {{blank_2}}
    return best`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'left += 1',
                        distractors: ['right -= 1', 'left -= 1', 'return best'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'right -= 1',
                        distractors: ['left += 1', 'right += 1', 'break'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 4,
                difficulty: 'easy',
                leetcodeRef: 'LC 283',
                prompt: 'Complete the in-place move-zeroes solution.',
                explanation:
                  'Swapping nums[slow] and nums[fast] moves the next non-zero value into place; slow only advances when a swap happens, which is what pushes zeroes toward the end.',
                options: null,
                solutions: {
                  python: {
                    code: `def move_zeroes(nums):
    slow = 0
    for fast in range(len(nums)):
        if nums[fast] != 0:
            nums[slow], nums[fast] = {{blank_1}}
            {{blank_2}}`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'nums[fast], nums[slow]',
                        distractors: [
                          'nums[slow], nums[fast]',
                          'nums[fast], nums[fast]',
                          '0, nums[slow]',
                        ],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'slow += 1',
                        distractors: ['fast += 1', 'slow -= 1', 'return nums'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 5,
                difficulty: 'medium',
                leetcodeRef: 'LC 42',
                prompt: 'Complete the trapping-rain-water two-pointer solution.',
                explanation:
                  'Whichever side has the smaller running max determines how much water the current column can hold — that column’s water is the gap between its own height and the max seen so far on that side.',
                options: null,
                solutions: {
                  python: {
                    code: `def trap(height):
    left, right = 0, len(height) - 1
    left_max, right_max = 0, 0
    water = 0
    while left < right:
        if height[left] < height[right]:
            left_max = max(left_max, height[left])
            water += {{blank_1}}
            left += 1
        else:
            right_max = max(right_max, height[right])
            water += {{blank_2}}
            right -= 1
    return water`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'left_max - height[left]',
                        distractors: [
                          'right_max - height[left]',
                          'height[left] - left_max',
                          'left_max',
                        ],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'right_max - height[right]',
                        distractors: [
                          'left_max - height[right]',
                          'height[right] - right_max',
                          'right_max',
                        ],
                      },
                    ],
                  },
                },
              },
              {
                type: 'pattern_recognition',
                orderIndex: 6,
                difficulty: 'medium',
                leetcodeRef: 'LC 15',
                prompt:
                  'You need to find all unique triplets in an array that sum to zero. After sorting the array, what is the most efficient pattern to find the remaining two numbers for each fixed first element?',
                explanation:
                  '3Sum is a great example of layering two pointers inside an outer loop — sort first, fix one value, then two-pointer the rest.',
                options: [
                  {
                    id: 'a',
                    label: 'Two Pointers',
                    correct: true,
                    explanation:
                      'Fix one element, then use two pointers on the rest of the sorted array to find pairs that complete the target sum.',
                  },
                  {
                    id: 'b',
                    label: 'Hash set for every pair',
                    correct: false,
                    explanation:
                      'This works but needs extra space per fixed element; two pointers achieves the same result in-place once the array is sorted.',
                  },
                  {
                    id: 'c',
                    label: 'Backtracking over all triplets',
                    correct: false,
                    explanation:
                      'Backtracking all combinations is O(n³) or worse — sorting plus two pointers brings this down to O(n²).',
                  },
                  {
                    id: 'd',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      "There's no contiguous subarray constraint here — you're searching for arbitrary pairs, not a contiguous range.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 7,
                difficulty: 'easy',
                leetcodeRef: 'LC 344',
                prompt:
                  'You need to reverse an array of characters in-place with O(1) extra space. Which pattern fits?',
                explanation:
                  'In-place reversal is one of the simplest two-pointer patterns: swap the outermost pair, then move both pointers inward.',
                options: [
                  {
                    id: 'a',
                    label: 'Two Pointers',
                    correct: true,
                    explanation:
                      'Swap characters from both ends moving toward the middle — no extra array needed.',
                  },
                  {
                    id: 'b',
                    label: 'Recursion with a new array',
                    correct: false,
                    explanation:
                      'Recursion could reverse the string but building a new array costs O(n) space, defeating the in-place requirement.',
                  },
                  {
                    id: 'c',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      "There's no variable window or constraint being tracked — this is a straightforward endpoint swap.",
                  },
                  {
                    id: 'd',
                    label: 'Stack',
                    correct: false,
                    explanation:
                      'Pushing every character onto a stack and popping does reverse it, but costs O(n) extra space versus O(1) for two pointers.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 8,
                difficulty: 'medium',
                leetcodeRef: 'LC 15',
                prompt:
                  '3Sum sorts the array (O(n log n)) then, for each of the n elements, runs a two-pointer scan across the rest of the array (O(n)). What is the overall time complexity?',
                explanation:
                  'n elements times an O(n) two-pointer scan = O(n²), which dominates the O(n log n) sort — this is the standard 3Sum complexity.',
                options: [
                  {
                    id: 'a',
                    label: 'O(n²)',
                    correct: true,
                    explanation:
                      'The outer loop over n elements times an O(n) two-pointer scan dominates the O(n log n) sort, giving O(n²) overall.',
                  },
                  {
                    id: 'b',
                    label: 'O(n log n)',
                    correct: false,
                    explanation:
                      "That's only the cost of the initial sort — it doesn't account for the nested two-pointer scan.",
                  },
                  {
                    id: 'c',
                    label: 'O(n³)',
                    correct: false,
                    explanation:
                      'That would be the cost of a brute-force triple nested loop — the two-pointer inner scan avoids the third loop.',
                  },
                  {
                    id: 'd',
                    label: 'O(n)',
                    correct: false,
                    explanation:
                      'Linear time is not achievable here since you need to check pairs for every fixed element, which is inherently more than a single pass.',
                  },
                ],
                solutions: null,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'sliding-window',
    name: 'Sliding Window',
    orderIndex: 2,
    description:
      'Grow and shrink a contiguous window over an array or string to track a running property in linear time instead of re-scanning every subrange.',
    units: [
      {
        orderIndex: 1,
        name: 'Sliding Window Basics',
        lessons: [
          {
            orderIndex: 1,
            title: 'Spotting the Pattern',
            questions: [
              {
                type: 'pattern_recognition',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: 'LC 3',
                prompt:
                  'You need to find the length of the longest substring without repeating characters. Which pattern fits best?',
                explanation:
                  'Expanding and shrinking a window while tracking what it currently contains is the signature of sliding window.',
                options: [
                  {
                    id: 'a',
                    label: 'Sliding Window',
                    correct: true,
                    explanation:
                      'Expand the window by moving the right pointer, and shrink from the left whenever a repeat is found — this tracks the best contiguous substring in one pass.',
                  },
                  {
                    id: 'b',
                    label: 'Two Pointers (converging)',
                    correct: false,
                    explanation:
                      'Converging pointers work for sorted-array pair problems, not for tracking a contiguous substring that grows and shrinks.',
                  },
                  {
                    id: 'c',
                    label: 'Hash Map alone',
                    correct: false,
                    explanation:
                      "A hash map is part of the solution (tracking character positions), but by itself it doesn't define how to scan the string — sliding window is the scanning strategy that uses it.",
                  },
                  {
                    id: 'd',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      "There's no need to build up answers from overlapping subproblems here — a single expanding/shrinking window already finds the answer in one linear pass.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: 'LC 209',
                prompt:
                  "Given an array of positive integers and a target sum, you need to find the length of the smallest contiguous subarray whose sum is at least the target. What's the pattern?",
                explanation:
                  'Growing a window to satisfy a condition, then shrinking it to find the tightest fit, is the sliding-window minimize-a-window variant.',
                options: [
                  {
                    id: 'a',
                    label: 'Sliding Window',
                    correct: true,
                    explanation:
                      'Expand the window to grow the sum, then shrink from the left as soon as the sum meets the target, tracking the smallest window seen.',
                  },
                  {
                    id: 'b',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      "Binary search could check 'is there a valid window of length k' but sliding window finds the answer directly in one pass without that extra layer.",
                  },
                  {
                    id: 'c',
                    label: 'Two Pointers (converging)',
                    correct: false,
                    explanation:
                      "This isn't about converging from both ends of a sorted structure — it's about growing and shrinking one contiguous window.",
                  },
                  {
                    id: 'd',
                    label: 'Prefix Sums',
                    correct: false,
                    explanation:
                      "Prefix sums can compute any subarray sum in O(1), but you'd still need a window strategy to search efficiently — sliding window does both at once.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 3,
                difficulty: 'medium',
                leetcodeRef: 'LC 424',
                prompt:
                  'You can replace up to k characters in a string. You need the length of the longest substring of all-the-same character achievable. Pattern?',
                explanation:
                  "Tracking a window's internal composition (a frequency count) while growing and shrinking it is a more advanced sliding-window use case.",
                options: [
                  {
                    id: 'a',
                    label: 'Sliding Window',
                    correct: true,
                    explanation:
                      'Grow the window and track the count of the most frequent character in it; shrink whenever (window size minus most-frequent count) exceeds k.',
                  },
                  {
                    id: 'b',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      "There's no need to build up overlapping subproblem answers — a single window scan with a frequency count already tracks the best answer.",
                  },
                  {
                    id: 'c',
                    label: 'Two Pointers (converging)',
                    correct: false,
                    explanation:
                      "The pointers here both move forward (a window), not converging from opposite ends — that's the sliding-window variant of two pointers, not the classic converging one.",
                  },
                  {
                    id: 'd',
                    label: 'Backtracking',
                    correct: false,
                    explanation:
                      'Backtracking would explore every replacement choice explicitly — far more expensive than tracking window validity directly.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 4,
                difficulty: 'easy',
                leetcodeRef: 'LC 567',
                prompt:
                  'You need to check if a string contains any permutation of a shorter pattern string as a contiguous substring. Pattern?',
                explanation:
                  'A fixed-size window sliding across the string is a common sliding-window variant when the target length is already known.',
                options: [
                  {
                    id: 'a',
                    label: 'Sliding Window (fixed-size)',
                    correct: true,
                    explanation:
                      'Slide a window the same length as the pattern across the string, comparing character-frequency counts at each position.',
                  },
                  {
                    id: 'b',
                    label: 'Hash Map alone',
                    correct: false,
                    explanation:
                      'A frequency map is the comparison tool, but sliding a fixed-size window across the string is what makes the scan efficient.',
                  },
                  {
                    id: 'c',
                    label: 'Sorting',
                    correct: false,
                    explanation:
                      "Sorting each window's substring to compare would cost extra time per window — comparing frequency counts incrementally is faster and is the sliding-window approach.",
                  },
                  {
                    id: 'd',
                    label: 'Backtracking',
                    correct: false,
                    explanation:
                      "There's no branching decision to explore — just a fixed-size window scanning past the string once.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 5,
                difficulty: 'medium',
                leetcodeRef: 'LC 76',
                prompt:
                  'You need the smallest substring of s that contains every character of t (including duplicates). Pattern?',
                explanation:
                  'Expanding until valid, then shrinking while still valid, is the general template for hardest sliding-window problems.',
                options: [
                  {
                    id: 'a',
                    label: 'Sliding Window',
                    correct: true,
                    explanation:
                      "Expand the window until it contains all required characters, then shrink from the left while it's still valid, tracking the smallest valid window.",
                  },
                  {
                    id: 'b',
                    label: 'Two Pointers (converging)',
                    correct: false,
                    explanation:
                      'Converging pointers assume a sorted or symmetric structure — this is about growing/shrinking a substring window, the sliding-window variant of two pointers.',
                  },
                  {
                    id: 'c',
                    label: 'Backtracking',
                    correct: false,
                    explanation:
                      'Trying every substring combination would be far too slow — sliding window finds the answer in linear time.',
                  },
                  {
                    id: 'd',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      "There's no monotonic property to binary search over here — window validity depends on character counts, not a simple threshold.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 6,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  'A sliding window algorithm scans a string of length n, where each character is added to the window once and removed from the window at most once. What is the time complexity?',
                explanation:
                  'The hallmark of sliding window is that total pointer movement is bounded by the input size, giving linear time.',
                options: [
                  {
                    id: 'a',
                    label: 'O(n)',
                    correct: true,
                    explanation:
                      'Each character enters and leaves the window at most once, so the total work across the whole scan is bounded by 2n, i.e. O(n).',
                  },
                  {
                    id: 'b',
                    label: 'O(n²)',
                    correct: false,
                    explanation:
                      'That would be the cost of checking every possible window explicitly — sliding window avoids that by reusing work from the previous position.',
                  },
                  {
                    id: 'c',
                    label: 'O(n log n)',
                    correct: false,
                    explanation:
                      "That's the complexity of sorting-based approaches — sliding window doesn't sort anything, it just scans linearly.",
                  },
                  {
                    id: 'd',
                    label: 'O(1)',
                    correct: false,
                    explanation:
                      "The work still scales with the size of the input string, so it can't be constant time.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 7,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  'A sliding window solution tracks character counts using a fixed-size array (e.g. 26 lowercase letters) instead of a general hash map. What is the space complexity?',
                explanation:
                  'Space bounded by a constant alphabet size, not by the input length, is O(1).',
                options: [
                  {
                    id: 'a',
                    label: 'O(1)',
                    correct: true,
                    explanation:
                      'The array size is bounded by the alphabet size, a constant, regardless of how long the input string is.',
                  },
                  {
                    id: 'b',
                    label: 'O(n)',
                    correct: false,
                    explanation:
                      'That would be true if the auxiliary storage grew with the input length — a fixed-size 26-element array does not.',
                  },
                  {
                    id: 'c',
                    label: 'O(log n)',
                    correct: false,
                    explanation:
                      "Logarithmic space isn't relevant here — there's no recursive call stack or halving structure being tracked.",
                  },
                  {
                    id: 'd',
                    label: 'O(26ⁿ)',
                    correct: false,
                    explanation:
                      "This isn't an exponential problem — we're storing a constant number of counters, not enumerating combinations.",
                  },
                ],
                solutions: null,
              },
            ],
          },
          {
            orderIndex: 2,
            title: 'Implementing Sliding Window',
            questions: [
              {
                type: 'fill_blank',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: 'LC 3',
                prompt: 'Complete the sliding window solution for the longest substring without repeating characters.',
                explanation:
                  "Shrink from the left while there's a duplicate, removing each character as the window passes it; the current window size is always right minus left plus one.",
                options: null,
                solutions: {
                  python: {
                    code: `def length_of_longest_substring(s):
    seen = set()
    left = 0
    longest = 0
    for right in range(len(s)):
        while s[right] in seen:
            seen.remove(s[left])
            {{blank_1}}
        seen.add(s[right])
        longest = max(longest, {{blank_2}})
    return longest`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'left += 1',
                        distractors: ['right += 1', 'left -= 1', 'break'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'right - left + 1',
                        distractors: ['right - left', 'left - right + 1', 'longest + 1'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: 'LC 209',
                prompt: 'Complete the minimum-size sliding window solution.',
                explanation:
                  "Once the window's sum meets the target, record its size, then shrink from the left (subtracting that value) to look for a smaller valid window.",
                options: null,
                solutions: {
                  python: {
                    code: `def min_sub_array_len(target, nums):
    left = 0
    total = 0
    best = float('inf')
    for right in range(len(nums)):
        total += nums[right]
        while total >= target:
            best = min(best, right - left + 1)
            total -= nums[left]
            {{blank_1}}
    return best if best != float('inf') else 0`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'left += 1',
                        distractors: ['right += 1', 'left -= 1', 'return best'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 3,
                difficulty: 'easy',
                leetcodeRef: 'LC 567',
                prompt: 'Complete the fixed-size sliding window check for a permutation of s1 inside s2.',
                explanation:
                  "Slide the fixed-size window forward one character at a time, adding the new character and removing the one that just fell out of the window, then compare counts to the target.",
                options: null,
                solutions: {
                  python: {
                    code: `def check_inclusion(s1, s2):
    from collections import Counter
    window_size = len(s1)
    target = Counter(s1)
    window = Counter(s2[:window_size])
    if window == target:
        return True
    for i in range(window_size, len(s2)):
        window[s2[i]] += 1
        window[s2[i - window_size]] -= 1
        if window[s2[i - window_size]] == 0:
            del window[s2[i - window_size]]
        if {{blank_1}}:
            return True
    return {{blank_2}}`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'window == target',
                        distractors: ['window != target', 'window is target', 'len(window) == window_size'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'False',
                        distractors: ['True', 'None', '0'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 4,
                difficulty: 'medium',
                leetcodeRef: 'LC 643',
                prompt: 'Complete the fixed-size sliding window solution for the maximum average subarray of length k.',
                explanation:
                  'Each step adds the newly included element and subtracts the one that fell out of the fixed-size window, keeping the running sum in O(1) per step.',
                options: null,
                solutions: {
                  python: {
                    code: `def find_max_average(nums, k):
    window_sum = sum(nums[:k])
    best = window_sum
    for i in range(k, len(nums)):
        window_sum += nums[i] - nums[i - k]
        best = {{blank_1}}
    return best / k`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'max(best, window_sum)',
                        distractors: ['min(best, window_sum)', 'best + window_sum', 'window_sum'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 5,
                difficulty: 'hard',
                leetcodeRef: 'LC 76',
                prompt: 'Complete the minimum window substring solution.',
                explanation:
                  "Once the window contains every needed character, shrink it from the left as far as possible while still valid, record it if it's the smallest seen, then release one more character to keep searching.",
                options: null,
                solutions: {
                  python: {
                    code: `def min_window(s, t):
    from collections import Counter
    need = Counter(t)
    missing = len(t)
    left = start = end = 0
    for right, char in enumerate(s, 1):
        if need[char] > 0:
            missing -= 1
        need[char] -= 1
        if missing == 0:
            while left < right and need[s[left]] < 0:
                need[s[left]] += 1
                {{blank_1}}
            if end == 0 or right - left < end - start:
                start, end = left, right
            need[s[left]] += 1
            missing += 1
            {{blank_2}}
    return s[start:end]`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'left += 1',
                        distractors: ['right += 1', 'left -= 1', 'break'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'left += 1',
                        distractors: ['right += 1', 'missing -= 1', 'return s[start:end]'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'pattern_recognition',
                orderIndex: 6,
                difficulty: 'medium',
                leetcodeRef: 'LC 1004',
                prompt:
                  'You can flip at most k zeros to ones in a binary array. You need the longest resulting run of consecutive ones. Pattern?',
                explanation:
                  "Tracking how many 'invalid' elements (zeros) are currently inside a growing/shrinking window is a common sliding-window shape.",
                options: [
                  {
                    id: 'a',
                    label: 'Sliding Window',
                    correct: true,
                    explanation:
                      'Grow the window and count zeros inside it; shrink from the left whenever the zero count exceeds k — the window size at each step is a candidate answer.',
                  },
                  {
                    id: 'b',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      "There's no need to store overlapping subproblem results — one pass with a growing/shrinking window already tracks the best run.",
                  },
                  {
                    id: 'c',
                    label: 'Prefix Sums alone',
                    correct: false,
                    explanation:
                      'Prefix sums could count zeros in a range in O(1), but you still need a window strategy to decide which range to check — that is sliding window.',
                  },
                  {
                    id: 'd',
                    label: 'Two Pointers (converging)',
                    correct: false,
                    explanation:
                      'This is the growing-window variant of two pointers (sliding window), not two pointers converging from opposite ends.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 7,
                difficulty: 'medium',
                leetcodeRef: 'LC 438',
                prompt:
                  'You need every starting index where a permutation of a pattern string p appears as a substring of s. Pattern?',
                explanation:
                  'Scanning every fixed-length position with an incrementally-updated frequency count is a fixed-size sliding-window problem.',
                options: [
                  {
                    id: 'a',
                    label: 'Sliding Window (fixed-size)',
                    correct: true,
                    explanation:
                      'Slide a window the length of p across s, comparing character-frequency counts at each position and recording matches.',
                  },
                  {
                    id: 'b',
                    label: 'Backtracking',
                    correct: false,
                    explanation:
                      "There's no need to explore character arrangements explicitly — comparing frequency counts across a sliding window finds every match directly.",
                  },
                  {
                    id: 'c',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      "There's no sorted or monotonic property to search over — you need to check every position, which a sliding window does in one linear pass.",
                  },
                  {
                    id: 'd',
                    label: 'Hash Map alone',
                    correct: false,
                    explanation:
                      'A frequency map is the comparison tool, but sliding a fixed-size window across the string is what makes checking every position efficient.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 8,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt:
                  'A sliding window solution uses a hash map to track character counts inside the window, scanning a string of length n. What is the overall time complexity?',
                explanation:
                  'Constant-time hash map updates per character, over a linear scan, gives linear overall time.',
                options: [
                  {
                    id: 'a',
                    label: 'O(n)',
                    correct: true,
                    explanation:
                      'Each character is added to and removed from the hash map at most once as the window slides, and hash map operations are O(1) on average, giving linear overall time.',
                  },
                  {
                    id: 'b',
                    label: 'O(n²)',
                    correct: false,
                    explanation:
                      "That would be the cost of recomputing the window's contents from scratch at every position — sliding window avoids that by updating incrementally.",
                  },
                  {
                    id: 'c',
                    label: 'O(n log n)',
                    correct: false,
                    explanation:
                      "There's no sorting or comparison-based ordering happening here — updates to the hash map are constant-time on average.",
                  },
                  {
                    id: 'd',
                    label: 'O(k) where k is the window size',
                    correct: false,
                    explanation:
                      'The window size affects the space used, not the total time, since the window still has to slide across the entire string of length n.',
                  },
                ],
                solutions: null,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'fast-slow-pointers',
    name: 'Fast & Slow Pointers',
    orderIndex: 3,
    description:
      'Move two pointers through a linked structure at different speeds to detect cycles, find midpoints, and solve problems in O(1) extra space.',
    units: [
      {
        orderIndex: 1,
        name: 'Fast & Slow Pointers Basics',
        lessons: [
          {
            orderIndex: 1,
            title: 'Spotting the Pattern',
            questions: [
              {
                type: 'pattern_recognition',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: 'LC 141',
                prompt:
                  'You need to determine whether a linked list contains a cycle, using O(1) extra space. Pattern?',
                explanation:
                  "A pointer moving twice as fast as another is the classic signal for fast/slow (Floyd's) pointer problems.",
                options: [
                  {
                    id: 'a',
                    label: 'Fast & Slow Pointers',
                    correct: true,
                    explanation:
                      "Move one pointer one step at a time and another two steps at a time — if there's a cycle, the fast pointer will eventually lap the slow one.",
                  },
                  {
                    id: 'b',
                    label: 'Hash Set of visited nodes',
                    correct: false,
                    explanation:
                      'This also detects a cycle, but costs O(n) space — fast/slow pointers achieve the same result in O(1) space, which is the intended technique here.',
                  },
                  {
                    id: 'c',
                    label: 'Two Pointers (converging)',
                    correct: false,
                    explanation:
                      "Converging pointers assume a linear structure with two ends — a linked list cycle has no 'end' to converge toward.",
                  },
                  {
                    id: 'd',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      "There's no sorted or ordered structure to search over — you're detecting a structural property (a cycle), not searching for a value.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: 'LC 202',
                prompt:
                  'You repeatedly replace a number with the sum of the squares of its digits. You need to know if this process reaches 1 or loops forever. Pattern?',
                explanation:
                  'Any repeated transformation that might loop forever can be modeled as an implicit linked list and checked for a cycle.',
                options: [
                  {
                    id: 'a',
                    label: 'Fast & Slow Pointers',
                    correct: true,
                    explanation:
                      'Treat each transformation as a step in an implicit linked list; run a slow pointer one step and a fast pointer two steps to detect a cycle without extra memory.',
                  },
                  {
                    id: 'b',
                    label: 'Hash Set of seen values',
                    correct: false,
                    explanation:
                      'This also works and is simpler to write, but costs O(n) space — fast/slow pointers detect the same cycle in O(1) space.',
                  },
                  {
                    id: 'c',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      "There's no reusable subproblem structure here — you're simulating a sequence and checking whether it cycles, which is a cycle-detection problem.",
                  },
                  {
                    id: 'd',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      "There's no sorted range to search over — the digit-square-sum sequence isn't monotonic.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 3,
                difficulty: 'easy',
                leetcodeRef: 'LC 876',
                prompt:
                  'You need to find the middle node of a singly linked list in one pass, without knowing its length in advance. Pattern?',
                explanation:
                  'Finding a midpoint without a length lookup ahead of time is a signature fast/slow pointer use case.',
                options: [
                  {
                    id: 'a',
                    label: 'Fast & Slow Pointers',
                    correct: true,
                    explanation:
                      'Move a slow pointer one step and a fast pointer two steps at a time — when the fast pointer reaches the end, the slow pointer is at the middle.',
                  },
                  {
                    id: 'b',
                    label: 'Two Pointers (converging)',
                    correct: false,
                    explanation:
                      "Converging pointers need to start from both ends, which requires knowing the list's length first — fast/slow finds the middle in a single pass without that.",
                  },
                  {
                    id: 'c',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      'Binary search needs random access by index — a singly linked list only supports sequential traversal.',
                  },
                  {
                    id: 'd',
                    label: 'Recursion with a counter',
                    correct: false,
                    explanation:
                      'This works but needs either two passes or extra stack space — fast/slow pointers find the middle in one pass with O(1) space.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 4,
                difficulty: 'medium',
                leetcodeRef: 'LC 142',
                prompt:
                  'Given a linked list that may contain a cycle, you need to return the node where the cycle begins. Pattern?',
                explanation:
                  "The meeting-point math of fast/slow traversal extends beyond simple cycle detection to finding the cycle's start.",
                options: [
                  {
                    id: 'a',
                    label: 'Fast & Slow Pointers',
                    correct: true,
                    explanation:
                      "After the fast and slow pointers meet inside the cycle, resetting one pointer to the head and advancing both one step at a time will meet exactly at the cycle's start.",
                  },
                  {
                    id: 'b',
                    label: 'Hash Set of visited nodes',
                    correct: false,
                    explanation:
                      'Tracking visited nodes also finds the cycle start, but costs O(n) space — the fast/slow pointer technique finds it in O(1) space using the meeting-point property.',
                  },
                  {
                    id: 'c',
                    label: 'Two Pointers (converging)',
                    correct: false,
                    explanation:
                      "There's no sorted or bounded structure to converge across — this relies on the specific meeting-point math of fast/slow traversal.",
                  },
                  {
                    id: 'd',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      "There's no overlapping subproblem to build up — this is a pointer-traversal cycle-detection problem.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 5,
                difficulty: 'medium',
                leetcodeRef: 'LC 234',
                prompt:
                  'You need to check if a singly linked list reads the same forwards and backwards, ideally in O(1) extra space. Pattern?',
                explanation:
                  'Combining a middle-finding step with a reversal is a common fast/slow pointer technique for linked-list palindrome problems.',
                options: [
                  {
                    id: 'a',
                    label: 'Fast & Slow Pointers',
                    correct: true,
                    explanation:
                      'Use fast/slow pointers to find the middle, reverse the second half in place, then compare it against the first half.',
                  },
                  {
                    id: 'b',
                    label: 'Two Pointers (converging)',
                    correct: false,
                    explanation:
                      "Converging pointers work great on arrays with random access, but a singly linked list can't be indexed from the end without extra space or a middle-finding step first.",
                  },
                  {
                    id: 'c',
                    label: 'Stack',
                    correct: false,
                    explanation:
                      'Pushing every node onto a stack lets you compare in reverse order, but costs O(n) space — finding the middle and reversing half the list achieves O(1) space instead.',
                  },
                  {
                    id: 'd',
                    label: 'Recursion',
                    correct: false,
                    explanation:
                      'Recursing to the end and comparing on the way back also uses O(n) call-stack space — that defeats the O(1) space goal.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 6,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  'Two pointers traverse a linked list of length n — one advancing one node per step, the other two nodes per step — until they meet or the fast pointer reaches the end. What is the time complexity?',
                explanation:
                  'The fast/slow technique only ever makes a single combined pass through the list.',
                options: [
                  {
                    id: 'a',
                    label: 'O(n)',
                    correct: true,
                    explanation:
                      'The fast pointer can traverse the list at most a small constant number of times before either reaching the end or meeting the slow pointer, so the total work is linear in n.',
                  },
                  {
                    id: 'b',
                    label: 'O(n²)',
                    correct: false,
                    explanation:
                      'That would be true if you re-scanned the list for every node — the fast/slow technique only ever makes a single combined pass.',
                  },
                  {
                    id: 'c',
                    label: 'O(log n)',
                    correct: false,
                    explanation:
                      "There's no halving of the search space here — both pointers move forward through the list at fixed step sizes.",
                  },
                  {
                    id: 'd',
                    label: 'O(1)',
                    correct: false,
                    explanation:
                      "The amount of work still grows with the length of the list, so it isn't constant time.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 7,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "The fast/slow pointer technique for cycle detection uses only two pointer variables, regardless of the linked list's length. What is the space complexity?",
                explanation:
                  'A constant number of pointer variables, independent of input size, is O(1).',
                options: [
                  {
                    id: 'a',
                    label: 'O(1)',
                    correct: true,
                    explanation:
                      'Only a fixed, constant number of pointer variables are used no matter how long the list is.',
                  },
                  {
                    id: 'b',
                    label: 'O(n)',
                    correct: false,
                    explanation:
                      'That would be the cost of storing every visited node (e.g. in a hash set) — fast/slow pointers avoid that extra storage entirely.',
                  },
                  {
                    id: 'c',
                    label: 'O(log n)',
                    correct: false,
                    explanation:
                      "Logarithmic space usually comes from recursion depth in divide-and-conquer algorithms — there's no recursion here.",
                  },
                  {
                    id: 'd',
                    label: 'O(n log n)',
                    correct: false,
                    explanation:
                      "This isn't a time complexity question, and as a space bound it doesn't correspond to anything happening in this algorithm.",
                  },
                ],
                solutions: null,
              },
            ],
          },
          {
            orderIndex: 2,
            title: 'Implementing Fast & Slow Pointers',
            questions: [
              {
                type: 'fill_blank',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: 'LC 141',
                prompt: 'Complete the fast/slow pointer cycle detection. Assume each node has .val and .next.',
                explanation:
                  "The fast pointer gains one extra step on the slow pointer every iteration, so if there's a cycle, they're guaranteed to land on the same node eventually.",
                options: null,
                solutions: {
                  python: {
                    code: `def has_cycle(head):
    slow = head
    fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if {{blank_1}}:
            return True
    return {{blank_2}}`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'slow == fast',
                        distractors: ['slow is None', 'fast is None', 'slow.val == fast.val'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'False',
                        distractors: ['True', 'None', 'slow'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: 'LC 876',
                prompt: 'Complete the fast/slow pointer solution for finding the middle node.',
                explanation:
                  'The slow pointer advances one node per step while the fast pointer advances two — when the fast pointer runs out of list, the slow pointer is sitting on the middle node.',
                options: null,
                solutions: {
                  python: {
                    code: `def middle_node(head):
    slow = head
    fast = head
    while fast and fast.next:
        slow = {{blank_1}}
        fast = {{blank_2}}
    return slow`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'slow.next',
                        distractors: ['slow.next.next', 'fast.next', 'slow'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'fast.next.next',
                        distractors: ['fast.next', 'slow.next', 'fast'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 3,
                difficulty: 'medium',
                leetcodeRef: 'LC 202',
                prompt: 'Complete the fast/slow pointer solution for detecting a Happy Number cycle.',
                explanation:
                  'The fast pointer applies the digit-square-sum transformation twice per step; if the sequence loops instead of reaching 1, the fast and slow values will collide inside that loop.',
                options: null,
                solutions: {
                  python: {
                    code: `def is_happy(n):
    def next_value(x):
        total = 0
        while x > 0:
            digit = x % 10
            total += digit * digit
            x //= 10
        return total

    slow = n
    fast = next_value(n)
    while fast != 1 and slow != fast:
        slow = next_value(slow)
        fast = next_value({{blank_1}})
    return {{blank_2}}`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'next_value(fast)',
                        distractors: ['next_value(slow)', 'fast', 'slow'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'fast == 1',
                        distractors: ['slow == 1', 'fast == slow', 'True'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 4,
                difficulty: 'medium',
                leetcodeRef: 'LC 142',
                prompt: 'Complete the solution for finding the start of a cycle in a linked list.',
                explanation:
                  'Once the pointers meet, resetting one to the head and advancing both one step at a time makes them meet again exactly at the start of the cycle — a property of the distance math involved.',
                options: null,
                solutions: {
                  python: {
                    code: `def detect_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            pointer = head
            while pointer != slow:
                pointer = pointer.next
                {{blank_1}}
            return pointer
    return {{blank_2}}`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'slow = slow.next',
                        distractors: ['fast = fast.next', 'pointer = pointer.next.next', 'slow = fast.next'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'None',
                        distractors: ['head', 'False', 'slow'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 5,
                difficulty: 'medium',
                leetcodeRef: 'LC 234',
                prompt: 'Complete the palindrome linked list check, after the second half has already been reversed.',
                explanation:
                  'After finding the middle with fast/slow pointers and reversing the second half, comparing the two halves node by node checks the palindrome property in O(1) extra space.',
                options: null,
                solutions: {
                  python: {
                    code: `def is_palindrome(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

    second_half = reverse_list(slow)
    first_half = head
    while second_half:
        if first_half.val != second_half.val:
            return {{blank_1}}
        first_half = first_half.next
        second_half = {{blank_2}}
    return True`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'False',
                        distractors: ['True', 'None', '0'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'second_half.next',
                        distractors: ['second_half.next.next', 'first_half.next', 'second_half'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'pattern_recognition',
                orderIndex: 6,
                difficulty: 'medium',
                leetcodeRef: 'LC 143',
                prompt:
                  'You need to reorder a linked list so the first, last, second, and second-to-last nodes alternate, in place. Pattern?',
                explanation:
                  'Finding the middle is often the first step in more elaborate linked-list restructuring problems.',
                options: [
                  {
                    id: 'a',
                    label: 'Fast & Slow Pointers',
                    correct: true,
                    explanation:
                      'Find the middle with fast/slow pointers, reverse the second half, then merge the two halves by alternating nodes.',
                  },
                  {
                    id: 'b',
                    label: 'Two Pointers (converging)',
                    correct: false,
                    explanation:
                      'Converging pointers on an array work well here in spirit, but a singly linked list needs the middle found first — that is the fast/slow pointer step this problem starts with.',
                  },
                  {
                    id: 'c',
                    label: 'Stack',
                    correct: false,
                    explanation:
                      'Pushing every node onto a stack lets you access from the end, but costs O(n) space — finding the middle and reversing half the list keeps this at O(1) extra space.',
                  },
                  {
                    id: 'd',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      "There's no overlapping subproblem to build up — this is a pointer-manipulation and list-restructuring problem.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 7,
                difficulty: 'medium',
                leetcodeRef: 'LC 19',
                prompt: 'You need to remove the nth node from the end of a linked list in one pass. Pattern?',
                explanation:
                  'A pair of pointers moving together with a fixed gap is a close relative of the fast/slow pointer family.',
                options: [
                  {
                    id: 'a',
                    label: 'Fast & Slow Pointers',
                    correct: true,
                    explanation:
                      'Advance a fast pointer n steps ahead first, then move both pointers together — when the fast pointer reaches the end, the slow pointer is right before the node to remove.',
                  },
                  {
                    id: 'b',
                    label: 'Two Pointers (converging)',
                    correct: false,
                    explanation:
                      'This uses two pointers moving in the same direction with a fixed gap between them, not pointers converging from opposite ends — that is the fast/slow pointer family.',
                  },
                  {
                    id: 'c',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      "There's no sorted or ordered value to search for — you're locating a position by counting nodes from the end.",
                  },
                  {
                    id: 'd',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      "There's no overlapping subproblem here — a single pass with a gapped pair of pointers finds the target node directly.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 8,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  'Finding the middle of a linked list of length n with fast/slow pointers, then reversing the second half (length n/2), then comparing both halves. What is the overall time complexity?',
                explanation:
                  'Adding several linear passes together is still linear overall.',
                options: [
                  {
                    id: 'a',
                    label: 'O(n)',
                    correct: true,
                    explanation:
                      'Each step — finding the middle, reversing half the list, and comparing — takes time proportional to n, and adding several linear passes together is still O(n) overall.',
                  },
                  {
                    id: 'b',
                    label: 'O(n²)',
                    correct: false,
                    explanation:
                      'That would be true if, for instance, you searched the whole list again for every node — each phase here is a single linear pass.',
                  },
                  {
                    id: 'c',
                    label: 'O(n log n)',
                    correct: false,
                    explanation:
                      "There's no sorting or divide-and-conquer recursion happening — every phase is a straightforward linear scan.",
                  },
                  {
                    id: 'd',
                    label: 'O(log n)',
                    correct: false,
                    explanation:
                      'Logarithmic time would mean the work shrinks geometrically — but every node still needs to be visited a constant number of times.',
                  },
                ],
                solutions: null,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'binary-search',
    name: 'Binary Search',
    orderIndex: 4,
    description:
      'Repeatedly halve a sorted search range (or a range of candidate answers) to find a target in logarithmic time.',
    units: [
      {
        orderIndex: 1,
        name: 'Binary Search Basics',
        lessons: [
          {
            orderIndex: 1,
            title: 'Spotting the Pattern',
            questions: [
              {
                type: 'pattern_recognition',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: 'LC 704',
                prompt:
                  'You need to find the index of a target value in a sorted array of distinct integers, faster than checking every element. Pattern?',
                explanation:
                  "Sorted input plus 'find a value' is the most direct binary-search signal.",
                options: [
                  {
                    id: 'a',
                    label: 'Binary Search',
                    correct: true,
                    explanation:
                      "Sorted input plus 'find a value' is the classic signal — repeatedly halving the search range gets you to O(log n).",
                  },
                  {
                    id: 'b',
                    label: 'Two Pointers (converging)',
                    correct: false,
                    explanation:
                      'Two pointers converging from both ends works for finding pairs, not for narrowing down a single search range by comparing to a midpoint.',
                  },
                  {
                    id: 'c',
                    label: 'Linear Scan',
                    correct: false,
                    explanation:
                      "Scanning every element works but is O(n) — the sorted input is a strong hint that binary search's O(log n) is the intended approach.",
                  },
                  {
                    id: 'd',
                    label: 'Hash Map',
                    correct: false,
                    explanation:
                      "A hash map gives O(1) lookup on unsorted data, but building it costs O(n) and doesn't use the fact the array is already sorted.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 2,
                difficulty: 'medium',
                leetcodeRef: 'LC 33',
                prompt:
                  'A sorted array has been rotated at an unknown pivot. You need to find a target value in O(log n) time. Pattern?',
                explanation:
                  'One half of a rotated sorted array is always still sorted — a key insight for modified binary search.',
                options: [
                  {
                    id: 'a',
                    label: 'Binary Search (modified)',
                    correct: true,
                    explanation:
                      'At each midpoint, one half of the array is still guaranteed to be sorted — you can decide which half to search in based on that, keeping the O(log n) halving.',
                  },
                  {
                    id: 'b',
                    label: 'Linear Scan',
                    correct: false,
                    explanation:
                      "This works in O(n) but throws away the sorted structure entirely — a modified binary search preserves the O(log n) benefit despite the rotation.",
                  },
                  {
                    id: 'c',
                    label: 'Two Pointers (converging)',
                    correct: false,
                    explanation:
                      'Converging pointers assume both ends are directly comparable to the target in a simple sorted order, which rotation breaks — you need the modified midpoint logic of binary search instead.',
                  },
                  {
                    id: 'd',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      "There's no overlapping subproblem structure here — this is a single search guided by comparing against a midpoint.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 3,
                difficulty: 'medium',
                leetcodeRef: 'LC 153',
                prompt:
                  'A sorted array has been rotated at an unknown pivot, with no duplicates. You need to find the minimum element in O(log n) time. Pattern?',
                explanation:
                  'Comparing the midpoint to a boundary value to decide which half to keep is a core binary-search move.',
                options: [
                  {
                    id: 'a',
                    label: 'Binary Search',
                    correct: true,
                    explanation:
                      'Compare the midpoint to the rightmost element to decide which half contains the rotation point (and therefore the minimum), halving the search range each time.',
                  },
                  {
                    id: 'b',
                    label: 'Linear Scan',
                    correct: false,
                    explanation:
                      "Scanning finds the minimum in O(n), but the sorted-and-rotated structure is a strong hint that binary search's O(log n) is intended.",
                  },
                  {
                    id: 'c',
                    label: 'Two Pointers (converging)',
                    correct: false,
                    explanation:
                      "There's no pair of values being matched here — you're narrowing down a single point (the rotation), which is what binary search's midpoint comparisons do.",
                  },
                  {
                    id: 'd',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      "There's no contiguous range being tracked under a size or sum constraint — this is about narrowing a search range by comparison.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 4,
                difficulty: 'easy',
                leetcodeRef: 'LC 74',
                prompt:
                  'You have a matrix where each row is sorted and the first element of each row is greater than the last element of the previous row. You need to find a target value efficiently. Pattern?',
                explanation:
                  'A matrix with this row/column ordering property is effectively one long sorted array.',
                options: [
                  {
                    id: 'a',
                    label: 'Binary Search',
                    correct: true,
                    explanation:
                      'Treat the matrix as one long sorted array (via index math) and binary search across it directly in O(log(rows × cols)).',
                  },
                  {
                    id: 'b',
                    label: 'Linear Scan',
                    correct: false,
                    explanation:
                      'Scanning every cell works but is O(rows × cols) — the fact that the whole matrix is effectively sorted is a strong hint that binary search applies.',
                  },
                  {
                    id: 'c',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      "There's no contiguous subrange being grown or shrunk here — you're searching a sorted structure for one value.",
                  },
                  {
                    id: 'd',
                    label: 'Two Pointers (converging)',
                    correct: false,
                    explanation:
                      'Starting from a corner and eliminating a row or column per step is a valid alternative technique, but treating the matrix as flattened and sorted is the direct binary-search approach.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 5,
                difficulty: 'hard',
                leetcodeRef: 'LC 875',
                prompt:
                  'You need to find the minimum eating speed k such that Koko can finish all banana piles within h hours. Pattern?',
                explanation:
                  "When feasibility of a candidate answer is monotonic, you can binary search over the answer itself rather than the input.",
                options: [
                  {
                    id: 'a',
                    label: 'Binary Search (on the answer)',
                    correct: true,
                    explanation:
                      'The feasibility of a given speed k is monotonic — if k works, every larger speed also works — so you can binary search over possible speeds instead of searching over the piles.',
                  },
                  {
                    id: 'b',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      "There's no overlapping subproblem here — you're searching a range of possible answers for the smallest one that satisfies a feasibility check.",
                  },
                  {
                    id: 'c',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      "There's no contiguous subarray being tracked — you're searching over a range of possible speed values, not a range of the input array.",
                  },
                  {
                    id: 'd',
                    label: 'Greedy',
                    correct: false,
                    explanation:
                      "There's no single greedy choice that directly gives the answer — you need to check feasibility across a range of candidate speeds, which binary search narrows down efficiently.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 6,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt: 'You repeatedly halve a search range of size n until it narrows to a single element. What is the time complexity?',
                explanation:
                  'Halving a range repeatedly takes a logarithmic number of steps.',
                options: [
                  {
                    id: 'a',
                    label: 'O(log n)',
                    correct: true,
                    explanation:
                      'Each comparison eliminates half of the remaining search range, so it takes about log₂(n) steps to narrow n elements down to one.',
                  },
                  {
                    id: 'b',
                    label: 'O(n)',
                    correct: false,
                    explanation:
                      'That would be the cost of checking each element one at a time — halving the range each step is strictly faster.',
                  },
                  {
                    id: 'c',
                    label: 'O(n log n)',
                    correct: false,
                    explanation:
                      "That's the complexity of comparison-based sorting — a single binary search doesn't sort anything, it just narrows a range.",
                  },
                  {
                    id: 'd',
                    label: 'O(1)',
                    correct: false,
                    explanation:
                      "Constant time would mean the number of steps doesn't grow with n — but larger ranges still need more halving steps (just growing very slowly, logarithmically).",
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 7,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt:
                  'Binary search on the answer checks feasibility for a candidate value, where each feasibility check costs O(m), across a search range of size n. What is the overall time complexity?',
                explanation:
                  'Multiply the number of candidates checked by the cost of each check.',
                options: [
                  {
                    id: 'a',
                    label: 'O(m log n)',
                    correct: true,
                    explanation:
                      'There are about log n candidate values checked (from halving the range), and each check costs O(m), so the total work is O(m log n).',
                  },
                  {
                    id: 'b',
                    label: 'O(n * m)',
                    correct: false,
                    explanation:
                      'That would be the cost of checking every candidate value individually — binary search only checks about log n of them.',
                  },
                  {
                    id: 'c',
                    label: 'O(log n)',
                    correct: false,
                    explanation:
                      'This ignores the cost of the feasibility check itself, which is done at every step of the search.',
                  },
                  {
                    id: 'd',
                    label: 'O(m)',
                    correct: false,
                    explanation:
                      'This ignores that the feasibility check is repeated at each step of the binary search, not just once.',
                  },
                ],
                solutions: null,
              },
            ],
          },
          {
            orderIndex: 2,
            title: 'Implementing Binary Search',
            questions: [
              {
                type: 'fill_blank',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: 'LC 704',
                prompt: 'Complete the classic binary search template.',
                explanation:
                  'If the middle value is too small, the target must be to the right, so move the left bound past it; if too large, move the right bound before it.',
                options: null,
                solutions: {
                  python: {
                    code: `def search(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            {{blank_1}}
        else:
            {{blank_2}}
    return -1`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'left = mid + 1',
                        distractors: ['right = mid - 1', 'left = mid', 'right = mid'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'right = mid - 1',
                        distractors: ['left = mid + 1', 'right = mid', 'left = mid'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 2,
                difficulty: 'medium',
                leetcodeRef: 'LC 33',
                prompt: 'Complete the modified binary search for a rotated sorted array.',
                explanation:
                  "Whichever half [left, mid] or [mid, right] is sorted, check if the target falls in that sorted half's range — if it does, search there, otherwise search the other half.",
                options: null,
                solutions: {
                  python: {
                    code: `def search_rotated(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        if nums[left] <= nums[mid]:
            if nums[left] <= target < nums[mid]:
                right = mid - 1
            else:
                {{blank_1}}
        else:
            if nums[mid] < target <= nums[right]:
                left = mid + 1
            else:
                {{blank_2}}
    return -1`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'left = mid + 1',
                        distractors: ['right = mid - 1', 'left = mid', 'right = mid'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'right = mid - 1',
                        distractors: ['left = mid + 1', 'right = mid', 'left = mid'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 3,
                difficulty: 'medium',
                leetcodeRef: 'LC 153',
                prompt: 'Complete the binary search for the minimum of a rotated sorted array.',
                explanation:
                  'If the middle is greater than the rightmost element, the minimum must be to the right of it; otherwise the minimum is at or before the middle, so keep mid in range.',
                options: null,
                solutions: {
                  python: {
                    code: `def find_min(nums):
    left, right = 0, len(nums) - 1
    while left < right:
        mid = (left + right) // 2
        if nums[mid] > nums[right]:
            {{blank_1}}
        else:
            {{blank_2}}
    return nums[left]`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'left = mid + 1',
                        distractors: ['right = mid - 1', 'left = mid', 'right = mid'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'right = mid',
                        distractors: ['left = mid', 'right = mid - 1', 'left = mid + 1'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 4,
                difficulty: 'hard',
                leetcodeRef: 'LC 875',
                prompt: 'Complete the binary-search-on-the-answer solution for Koko eating bananas.',
                explanation:
                  "If a given speed finishes in time, it might still be more than necessary, so keep it as a candidate and search slower speeds; if it's too slow, rule it out and search faster speeds.",
                options: null,
                solutions: {
                  python: {
                    code: `import math

def min_eating_speed(piles, h):
    def hours_needed(speed):
        return sum(math.ceil(pile / speed) for pile in piles)

    left, right = 1, max(piles)
    while left < right:
        mid = (left + right) // 2
        if hours_needed(mid) <= h:
            {{blank_1}}
        else:
            {{blank_2}}
    return left`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'right = mid',
                        distractors: ['left = mid', 'right = mid - 1', 'left = mid + 1'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'left = mid + 1',
                        distractors: ['right = mid - 1', 'left = mid', 'right = mid'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 5,
                difficulty: 'medium',
                leetcodeRef: 'LC 34',
                prompt: 'Complete the binary search for the leftmost (first) occurrence of a target in a sorted array.',
                explanation:
                  'Even after finding a match, keep searching the left half for an earlier occurrence — recording the match each time you find one further left.',
                options: null,
                solutions: {
                  python: {
                    code: `def find_first(nums, target):
    left, right = 0, len(nums) - 1
    result = -1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            result = mid
            {{blank_1}}
        elif nums[mid] < target:
            left = mid + 1
        else:
            {{blank_2}}
    return result`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'right = mid - 1',
                        distractors: ['left = mid + 1', 'right = mid', 'left = mid'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'right = mid - 1',
                        distractors: ['left = mid + 1', 'right = mid', 'left = mid'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'pattern_recognition',
                orderIndex: 6,
                difficulty: 'medium',
                leetcodeRef: 'LC 162',
                prompt:
                  'You need to find any local peak in an array (an element greater than both neighbors) in O(log n) time. Pattern?',
                explanation:
                  "Comparing a midpoint to a neighbor to decide which half must contain the answer is a core binary-search move, even without a fully sorted array.",
                options: [
                  {
                    id: 'a',
                    label: 'Binary Search',
                    correct: true,
                    explanation:
                      'Compare the midpoint to its neighbor — if the slope is increasing, a peak must exist to the right; if decreasing, one must exist to the left, halving the search range each time.',
                  },
                  {
                    id: 'b',
                    label: 'Linear Scan',
                    correct: false,
                    explanation:
                      'Scanning finds a peak in O(n), but the fact that you only need any local peak (not the global maximum) is a strong hint that halving the range with binary search works.',
                  },
                  {
                    id: 'c',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      "There's no overlapping subproblem to build up — comparing the midpoint to a neighbor directly tells you which half must contain a peak.",
                  },
                  {
                    id: 'd',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      'There is no contiguous range being grown or shrunk — this is about narrowing down a search range by comparison, like classic binary search.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 7,
                difficulty: 'hard',
                leetcodeRef: 'LC 4',
                prompt: 'You need to find the median of two sorted arrays in O(log(min(m, n))) time. Pattern?',
                explanation:
                  'Binary searching over a partition point, instead of over values directly, is an advanced binary-search variant.',
                options: [
                  {
                    id: 'a',
                    label: 'Binary Search (on a partition)',
                    correct: true,
                    explanation:
                      'Binary search over the smaller array to find a partition point where the combined left and right halves of both arrays balance correctly — this achieves logarithmic time instead of merging.',
                  },
                  {
                    id: 'b',
                    label: 'Two Pointers (converging)',
                    correct: false,
                    explanation:
                      'Merging with two pointers finds the median in O(m + n), which is correct but does not hit the required O(log(min(m, n))) — binary searching the partition point does.',
                  },
                  {
                    id: 'c',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      "There's no overlapping subproblem structure here — this is a search for the correct partition index, guided by comparisons.",
                  },
                  {
                    id: 'd',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      "There's no contiguous range being tracked — you're searching for a specific split point across two sorted arrays.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 8,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  'You binary search for the leftmost occurrence of a target in a sorted array of size n, continuing to search left even after finding a match. What is the time complexity?',
                explanation:
                  'Continuing to search after a match still halves the range each step.',
                options: [
                  {
                    id: 'a',
                    label: 'O(log n)',
                    correct: true,
                    explanation:
                      'Each step still halves the search range regardless of whether a match was found, so the total number of steps remains logarithmic in n.',
                  },
                  {
                    id: 'b',
                    label: 'O(n)',
                    correct: false,
                    explanation:
                      'That would be true if you had to scan past every duplicate one at a time — halving the range still applies even when searching for the first occurrence.',
                  },
                  {
                    id: 'c',
                    label: 'O(n log n)',
                    correct: false,
                    explanation:
                      "There's no sorting happening in the search itself — the array is assumed to already be sorted.",
                  },
                  {
                    id: 'd',
                    label: 'O(log² n)',
                    correct: false,
                    explanation:
                      'There is no nested binary search happening here — it is a single pass of range-halving with an extra bookkeeping step, not two layers of search.',
                  },
                ],
                solutions: null,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'dynamic-programming',
    name: 'Dynamic Programming',
    orderIndex: 5,
    description:
      'Break a problem into overlapping subproblems and build up the answer from smaller, already-solved pieces instead of recomputing them.',
    units: [
      {
        orderIndex: 1,
        name: '1D Dynamic Programming Basics',
        lessons: [
          {
            orderIndex: 1,
            title: 'Spotting the Pattern',
            questions: [
              {
                type: 'pattern_recognition',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: 'LC 70',
                prompt:
                  'You can climb 1 or 2 steps at a time, and need to count how many distinct ways there are to reach the top of an n-step staircase. Pattern?',
                explanation:
                  'A count built from the sum of counts of two smaller versions of the same problem is a classic DP recurrence.',
                options: [
                  {
                    id: 'a',
                    label: 'Dynamic Programming',
                    correct: true,
                    explanation:
                      'The number of ways to reach step n is the sum of the ways to reach step n-1 and step n-2 — a classic overlapping-subproblem recurrence.',
                  },
                  {
                    id: 'b',
                    label: 'Backtracking',
                    correct: false,
                    explanation:
                      'Enumerating every path explicitly recomputes the same sub-counts repeatedly — dynamic programming reuses those sub-counts instead of recomputing them.',
                  },
                  {
                    id: 'c',
                    label: 'Greedy',
                    correct: false,
                    explanation:
                      "There's no single 'best' choice at each step that leads to the correct total count — you need to combine the counts from smaller subproblems.",
                  },
                  {
                    id: 'd',
                    label: 'Two Pointers',
                    correct: false,
                    explanation:
                      'There is no pair of positions being compared or converged — this is about building up a count from smaller versions of the same problem.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 2,
                difficulty: 'medium',
                leetcodeRef: 'LC 198',
                prompt:
                  'You want to maximize the total value of non-adjacent houses you can rob from a row of houses. Pattern?',
                explanation:
                  'Choosing between "include this item" and "skip it" at each step, based on smaller results, is a common DP shape.',
                options: [
                  {
                    id: 'a',
                    label: 'Dynamic Programming',
                    correct: true,
                    explanation:
                      'At each house, the best result either includes this house (plus the best from two houses back) or skips it (keeping the best from one house back) — an overlapping-subproblem recurrence.',
                  },
                  {
                    id: 'b',
                    label: 'Greedy',
                    correct: false,
                    explanation:
                      'Always robbing the highest-value house next does not account for how that choice blocks or unblocks future houses — you need to compare both choices at each step, which DP does.',
                  },
                  {
                    id: 'c',
                    label: 'Backtracking',
                    correct: false,
                    explanation:
                      'Trying every combination of robbed/skipped houses explores exponentially many possibilities — DP reuses overlapping results to avoid that.',
                  },
                  {
                    id: 'd',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      "There's no contiguous range being tracked under a size or sum constraint — this is about combining best-so-far results from smaller subproblems.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 3,
                difficulty: 'medium',
                leetcodeRef: 'LC 322',
                prompt:
                  'Given coin denominations and a target amount, you need the fewest coins to make that amount. Pattern?',
                explanation:
                  'Combining optimal answers for smaller amounts into the answer for a larger amount is a textbook DP recurrence.',
                options: [
                  {
                    id: 'a',
                    label: 'Dynamic Programming',
                    correct: true,
                    explanation:
                      'The fewest coins for amount a is 1 plus the fewest coins for (a minus coin), minimized over every coin — a recurrence built from smaller amounts.',
                  },
                  {
                    id: 'b',
                    label: 'Greedy',
                    correct: false,
                    explanation:
                      'Always using the largest coin first works for some coin systems but fails for others — DP guarantees the optimal answer regardless of which denominations are given.',
                  },
                  {
                    id: 'c',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      "There's no sorted range of answers with a simple feasibility check here — you need to combine optimal results for smaller amounts.",
                  },
                  {
                    id: 'd',
                    label: 'Two Pointers',
                    correct: false,
                    explanation:
                      "There's no pair of positions being compared — this is about building up the best answer for each amount from smaller amounts.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 4,
                difficulty: 'medium',
                leetcodeRef: 'LC 300',
                prompt: 'You need the length of the longest strictly increasing subsequence in an array. Pattern?',
                explanation:
                  'Building each position\'s best result from every valid earlier position is a common (if quadratic) DP shape.',
                options: [
                  {
                    id: 'a',
                    label: 'Dynamic Programming',
                    correct: true,
                    explanation:
                      'The longest increasing subsequence ending at index i is 1 plus the best subsequence ending at any earlier smaller element — built up from smaller subproblems.',
                  },
                  {
                    id: 'b',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      "A subsequence doesn't have to be contiguous, so there's no contiguous window to grow or shrink — this needs to compare against all earlier smaller elements.",
                  },
                  {
                    id: 'c',
                    label: 'Two Pointers',
                    correct: false,
                    explanation:
                      'There is no pair of positions converging — you are comparing each element against every valid earlier one to build up the best-length-ending-here value.',
                  },
                  {
                    id: 'd',
                    label: 'Greedy',
                    correct: false,
                    explanation:
                      'Always extending the current subsequence greedily can miss a better arrangement — DP (or a patience-sorting variant) is needed to guarantee correctness.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 5,
                difficulty: 'easy',
                leetcodeRef: 'LC 53',
                prompt:
                  "You need to find the contiguous subarray with the largest sum (Kadane's algorithm). Pattern?",
                explanation:
                  'Deciding at each position whether to extend a running result or start fresh is a simple one-step DP recurrence.',
                options: [
                  {
                    id: 'a',
                    label: 'Dynamic Programming',
                    correct: true,
                    explanation:
                      'The best sum ending at index i is either the element alone or itself plus the best sum ending at i-1, whichever is larger — a one-step recurrence.',
                  },
                  {
                    id: 'b',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      'A sliding window works well when all values are non-negative, but with negative numbers allowed, you need the DP recurrence to decide whether to extend or restart the running sum.',
                  },
                  {
                    id: 'c',
                    label: 'Two Pointers',
                    correct: false,
                    explanation:
                      'There is no pair of positions converging from two ends — this is about deciding, at each position, whether to extend the running subarray or start fresh.',
                  },
                  {
                    id: 'd',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      'There is no sorted range or monotonic feasibility check here — you are building up the best running sum position by position.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 6,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "A 1D dynamic programming solution computes n states, where each state's transition looks at a constant number of previous states. What is the time complexity?",
                explanation:
                  'Constant work per state, times n states, is linear overall.',
                options: [
                  {
                    id: 'a',
                    label: 'O(n)',
                    correct: true,
                    explanation:
                      'Computing each of the n states does a constant amount of work, so the total time is proportional to n.',
                  },
                  {
                    id: 'b',
                    label: 'O(n²)',
                    correct: false,
                    explanation:
                      "That would be true if each state's transition looked back at all previous states — a constant-size transition keeps this linear.",
                  },
                  {
                    id: 'c',
                    label: 'O(2ⁿ)',
                    correct: false,
                    explanation:
                      'Exponential time is what naive recursion without memoization would cost by recomputing overlapping subproblems — DP avoids that by storing each state\'s answer once.',
                  },
                  {
                    id: 'd',
                    label: 'O(log n)',
                    correct: false,
                    explanation:
                      'There is no halving of the problem happening — every one of the n states needs to be computed.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 7,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  'A 1D DP solution only ever needs the previous two computed states to calculate the next one (like Climbing Stairs). What is the best achievable space complexity?',
                explanation:
                  'When only a fixed number of prior states matter, you can drop the full table for a couple of rolling variables.',
                options: [
                  {
                    id: 'a',
                    label: 'O(1)',
                    correct: true,
                    explanation:
                      "Since only the last two values are ever needed, they can be stored in two variables instead of a full array — a 'rolling' DP that doesn't grow with n.",
                  },
                  {
                    id: 'b',
                    label: 'O(n)',
                    correct: false,
                    explanation:
                      "That's the space cost of storing the full DP array — but since only the last two entries are ever read, you can drop the rest and use O(1) space instead.",
                  },
                  {
                    id: 'c',
                    label: 'O(log n)',
                    correct: false,
                    explanation:
                      "Logarithmic space isn't relevant here — there's no recursion depth or halving structure involved.",
                  },
                  {
                    id: 'd',
                    label: 'O(n²)',
                    correct: false,
                    explanation:
                      'This is not a 2D DP table — only a constant number of previous states are needed at any point.',
                  },
                ],
                solutions: null,
              },
            ],
          },
          {
            orderIndex: 2,
            title: 'Implementing Dynamic Programming',
            questions: [
              {
                type: 'fill_blank',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: 'LC 70',
                prompt: 'Complete the rolling (O(1) space) Climbing Stairs solution.',
                explanation:
                  'The number of ways to reach the next step is the sum of the ways to reach the two steps before it — a rolling pair of variables avoids needing a full array.',
                options: null,
                solutions: {
                  python: {
                    code: `def climb_stairs(n):
    if n <= 2:
        return n
    prev2, prev1 = 1, 2
    for _ in range(3, n + 1):
        current = {{blank_1}}
        prev2 = prev1
        prev1 = {{blank_2}}
    return prev1`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'prev1 + prev2',
                        distractors: ['prev1 - prev2', 'prev1 * prev2', 'prev2'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'current',
                        distractors: ['prev2', 'prev1 + 1', 'current + prev1'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 2,
                difficulty: 'medium',
                leetcodeRef: 'LC 198',
                prompt: 'Complete the rolling House Robber solution.',
                explanation:
                  'At each house, the best total either skips this house (keeping the best from before) or robs it (adding to the best from two houses back) — rolling forward the last two bests.',
                options: null,
                solutions: {
                  python: {
                    code: `def rob(nums):
    prev2, prev1 = 0, 0
    for num in nums:
        current = max(prev1, prev2 + num)
        prev2 = prev1
        prev1 = {{blank_1}}
    return {{blank_2}}`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'current',
                        distractors: ['prev2', 'num', 'current + prev2'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'prev1',
                        distractors: ['prev2', 'current', '0'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 3,
                difficulty: 'easy',
                leetcodeRef: 'LC 53',
                prompt: "Complete Kadane's algorithm for the maximum subarray sum.",
                explanation:
                  'At each position, either extend the running subarray or start a fresh one from this element, whichever gives a bigger sum, then track the best seen so far.',
                options: null,
                solutions: {
                  python: {
                    code: `def max_sub_array(nums):
    best = nums[0]
    current = nums[0]
    for num in nums[1:]:
        current = max(num, current + num)
        best = {{blank_1}}
    return best`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'max(best, current)',
                        distractors: ['min(best, current)', 'best + current', 'current'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 4,
                difficulty: 'medium',
                leetcodeRef: 'LC 322',
                prompt: 'Complete the bottom-up Coin Change DP solution.',
                explanation:
                  'For each amount, try every coin that fits and take the best (fewest-coins) result from the remaining amount, plus one for the coin just used.',
                options: null,
                solutions: {
                  python: {
                    code: `def coin_change(coins, amount):
    dp = [0] + [float('inf')] * amount
    for a in range(1, amount + 1):
        for coin in coins:
            if coin <= a:
                dp[a] = min(dp[a], {{blank_1}})
    return dp[amount] if dp[amount] != float('inf') else {{blank_2}}`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'dp[a - coin] + 1',
                        distractors: ['dp[a - coin]', 'dp[a] + 1', 'dp[coin] + 1'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: '-1',
                        distractors: ['0', 'amount', "float('inf')"],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 5,
                difficulty: 'medium',
                leetcodeRef: 'LC 300',
                prompt: 'Complete the O(n²) DP solution for the longest increasing subsequence.',
                explanation:
                  "For each element, check every earlier smaller element and extend its best subsequence length by one; the answer is the best value found across all positions, not just the last.",
                options: null,
                solutions: {
                  python: {
                    code: `def length_of_lis(nums):
    dp = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], {{blank_1}})
    return {{blank_2}}`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'dp[j] + 1',
                        distractors: ['dp[i] + 1', 'dp[j]', 'dp[i]'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'max(dp)',
                        distractors: ['dp[-1]', 'dp[0]', 'sum(dp)'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'pattern_recognition',
                orderIndex: 6,
                difficulty: 'medium',
                leetcodeRef: 'LC 152',
                prompt:
                  'You need the contiguous subarray with the largest product, where the array can contain negative numbers. Pattern?',
                explanation:
                  'Tracking two running states (a max and a min) instead of one is a common twist on simple 1D DP.',
                options: [
                  {
                    id: 'a',
                    label: 'Dynamic Programming',
                    correct: true,
                    explanation:
                      'Because a negative number can flip a small product into a large one, you need to track both the running maximum and minimum products ending at each position — a two-state recurrence.',
                  },
                  {
                    id: 'b',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      'A window cannot easily handle the sign-flipping behavior of products with negative numbers — you need to carry forward both a running max and min, which is the DP approach here.',
                  },
                  {
                    id: 'c',
                    label: 'Two Pointers',
                    correct: false,
                    explanation:
                      'There is no pair of positions converging — this is about updating running best/worst products position by position.',
                  },
                  {
                    id: 'd',
                    label: 'Greedy',
                    correct: false,
                    explanation:
                      'Greedily taking the locally largest product at each step misses cases where a negative number later flips a very negative running product into the best answer — tracking both max and min (DP) handles this correctly.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 7,
                difficulty: 'hard',
                leetcodeRef: 'LC 91',
                prompt:
                  'A string of digits can be decoded into letters (1=A, 2=B, ... 26=Z). You need to count the total number of ways to decode it. Pattern?',
                explanation:
                  "Combining counts from a couple of smaller prefixes is a common string-based DP shape.",
                options: [
                  {
                    id: 'a',
                    label: 'Dynamic Programming',
                    correct: true,
                    explanation:
                      'The number of ways to decode up to position i depends on whether the last one or two digits form valid codes, combining results from smaller prefixes — an overlapping-subproblem recurrence.',
                  },
                  {
                    id: 'b',
                    label: 'Backtracking',
                    correct: false,
                    explanation:
                      'Exploring every possible split into 1- or 2-digit codes explicitly recomputes the same prefix counts repeatedly — DP reuses those counts instead.',
                  },
                  {
                    id: 'c',
                    label: 'Greedy',
                    correct: false,
                    explanation:
                      'There is no single locally-best choice between splitting off one or two digits — both options can lead to valid full decodings, so you need to combine counts from both, which DP does.',
                  },
                  {
                    id: 'd',
                    label: 'Two Pointers',
                    correct: false,
                    explanation:
                      'There is no pair of positions converging — this is about building up a count of ways from smaller prefixes of the string.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 8,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "A DP solution for Coin Change builds a table of size 'amount', and for each entry tries every one of 'm' coin denominations. What is the overall time complexity?",
                explanation:
                  'Multiply the size of the table by the work done per entry.',
                options: [
                  {
                    id: 'a',
                    label: 'O(amount * m)',
                    correct: true,
                    explanation:
                      "Filling each of the 'amount' table entries requires trying all m coins, so the total work is the product of the two.",
                  },
                  {
                    id: 'b',
                    label: 'O(amount + m)',
                    correct: false,
                    explanation:
                      'This would be true only if each table entry took constant time regardless of the number of coins — but every coin has to be checked for every amount.',
                  },
                  {
                    id: 'c',
                    label: 'O(2^amount)',
                    correct: false,
                    explanation:
                      'Exponential time is what naive recursion without memoization would cost — building the table bottom-up avoids recomputing overlapping subproblems.',
                  },
                  {
                    id: 'd',
                    label: 'O(m log amount)',
                    correct: false,
                    explanation:
                      'There is no halving of the amount range happening — every amount from 1 up to the target is computed directly.',
                  },
                ],
                solutions: null,
              },
            ],
          },
        ],
      },
    ],
  },
];
