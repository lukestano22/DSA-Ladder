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
];
