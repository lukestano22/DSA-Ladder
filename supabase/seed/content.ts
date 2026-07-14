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

export type SeedDiagram =
  | { kind: 'array_pointers'; values: number[]; pointers: { label: string; index: number }[] }
  | { kind: 'linked_list'; nodes: string[]; pointers?: { label: string; index: number }[] };

export interface SeedQuestion {
  type: QuestionType;
  orderIndex: number;
  prompt: string;
  difficulty: Difficulty;
  leetcodeRef: string | null;
  explanation: string;
  options: SeedOption[] | null;
  solutions: { python: { code: string; blanks: SeedBlank[] } } | null;
  diagram?: SeedDiagram | null;
}

export interface SeedLesson {
  orderIndex: number;
  kind: 'concept' | 'quiz';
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
  track: 'dsa' | 'os';
  orderIndex: number;
  description: string;
  units: SeedUnit[];
}

export const patterns: SeedPattern[] = [
  {
    slug: 'two-pointers',
    name: 'Two Pointers',
    track: 'dsa',
    orderIndex: 2,
    description:
      'Use two indices moving through a structure (often from both ends inward) to solve problems in linear time with constant extra space.',
    units: [
      {
        orderIndex: 1,
        name: 'Two Pointers Basics',
        lessons: [
          {
            orderIndex: 1,
            kind: 'concept',
            title: 'What Is Two Pointers?',
            questions: [
              {
                type: 'concept_slide',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Two Pointers means walking through a sequence with two indices instead of one, usually starting at opposite ends, so you can compare or combine elements without any extra memory.",
                explanation: 'Two indices, one pass, zero extra space.',
                options: null,
                solutions: null,
                diagram: {
                  kind: 'array_pointers',
                  values: [2, 7, 11, 15, 20, 26],
                  pointers: [
                    { label: 'left', index: 0 },
                    { label: 'right', index: 5 },
                  ],
                },
              },
              {
                type: 'concept_slide',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "It works because the array is sorted: moving the left pointer up always increases the sum of the pair you're looking at, and moving the right pointer down always decreases it. That means you never have to double back and check a pair twice.",
                explanation: 'Sorted order turns "search every pair" into "move the one pointer that helps."',
                options: null,
                solutions: null,
                diagram: {
                  kind: 'array_pointers',
                  values: [2, 7, 11, 15, 20, 26],
                  pointers: [
                    { label: 'left', index: 1 },
                    { label: 'right', index: 4 },
                  ],
                },
              },
              {
                type: 'concept_slide',
                orderIndex: 3,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "The pointers keep closing in from both ends until they meet, or until the condition you're checking (like a target sum) is satisfied. Each step rules out one element for good, so the whole array only gets scanned once.",
                explanation: 'Each move permanently shrinks the range left to search.',
                options: null,
                solutions: null,
                diagram: {
                  kind: 'array_pointers',
                  values: [2, 7, 11, 15, 20, 26],
                  pointers: [
                    { label: 'left', index: 2 },
                    { label: 'right', index: 3 },
                  ],
                },
              },
              {
                type: 'concept_slide',
                orderIndex: 4,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "You'll recognize this pattern from cues like: a sorted array, needing to find a pair or triplet, or comparing elements from both ends of a sequence (including a string, for palindrome checks). It runs in O(n) time using O(1) extra space, no hash map required.",
                explanation: 'Sorted + pair-finding + no extra space allowed = reach for two pointers.',
                options: null,
                solutions: null,
                diagram: null,
              },
            ],
          },
          {
            orderIndex: 2,
            kind: 'quiz',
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
            orderIndex: 3,
            kind: 'quiz',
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
    track: 'dsa',
    orderIndex: 3,
    description:
      'Grow and shrink a contiguous window over an array or string to track a running property in linear time instead of re-scanning every subrange.',
    units: [
      {
        orderIndex: 1,
        name: 'Sliding Window Basics',
        lessons: [
          {
            orderIndex: 1,
            kind: 'concept',
            title: 'What Is Sliding Window?',
            questions: [
              {
                type: 'concept_slide',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Sliding Window means tracking a contiguous stretch of an array or string, growing it and shrinking it as you go, instead of re-checking every possible subrange from scratch.",
                explanation: 'One window slides across the data instead of restarting every time.',
                options: null,
                solutions: null,
                diagram: {
                  kind: 'array_pointers',
                  values: [4, 2, 1, 7, 8, 3, 5],
                  pointers: [
                    { label: 'start', index: 1 },
                    { label: 'end', index: 3 },
                  ],
                },
              },
              {
                type: 'concept_slide',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "The end pointer expands the window one step at a time, adding a new element to whatever you're tracking (a sum, a count, a set of characters). When the window breaks a rule, like exceeding a target sum, the start pointer shrinks it from the left until the rule holds again.",
                explanation: 'Expand from the right, contract from the left, only when the rule is broken.',
                options: null,
                solutions: null,
                diagram: {
                  kind: 'array_pointers',
                  values: [4, 2, 1, 7, 8, 3, 5],
                  pointers: [
                    { label: 'start', index: 3 },
                    { label: 'end', index: 4 },
                  ],
                },
              },
              {
                type: 'concept_slide',
                orderIndex: 3,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Because both pointers only ever move forward, and never backward, each element is added to the window once and removed once. That's what keeps the whole scan at O(n), even though it feels like you're checking many subranges.",
                explanation: 'Each pointer sweeps left to right exactly once, so the work stays linear.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 4,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Reach for Sliding Window when you see phrases like \"longest/shortest substring or subarray,\" \"contains at most/exactly k distinct,\" or any question about a contiguous run that has to satisfy some running condition.",
                explanation: 'The keyword to listen for is "contiguous" — window problems are always about a run, not scattered elements.',
                options: null,
                solutions: null,
                diagram: null,
              },
            ],
          },
          {
            orderIndex: 2,
            kind: 'quiz',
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
            orderIndex: 3,
            kind: 'quiz',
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
    track: 'dsa',
    orderIndex: 4,
    description:
      'Move two pointers through a linked structure at different speeds to detect cycles, find midpoints, and solve problems in O(1) extra space.',
    units: [
      {
        orderIndex: 1,
        name: 'Fast & Slow Pointers Basics',
        lessons: [
          {
            orderIndex: 1,
            kind: 'concept',
            title: 'What Is Fast & Slow Pointers?',
            questions: [
              {
                type: 'concept_slide',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Fast & Slow Pointers means walking two pointers through a linked structure at different speeds, usually one step at a time and two steps at a time, instead of using extra memory to remember where you've been.",
                explanation: 'One slow step, one fast double-step, same list, no extra memory.',
                options: null,
                solutions: null,
                diagram: {
                  kind: 'linked_list',
                  nodes: ['4', '8', '15', '16', '23'],
                  pointers: [
                    { label: 'slow', index: 0 },
                    { label: 'fast', index: 0 },
                  ],
                },
              },
              {
                type: 'concept_slide',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "If the list has a cycle, the fast pointer eventually laps the slow one and they land on the same node — like two runners on a loop track. If the list ends cleanly, the fast pointer simply reaches the end first.",
                explanation: 'A meeting point proves a cycle exists; running off the end proves it doesn’t.',
                options: null,
                solutions: null,
                diagram: {
                  kind: 'linked_list',
                  nodes: ['4', '8', '15', '16', '23'],
                  pointers: [
                    { label: 'slow', index: 2 },
                    { label: 'fast', index: 4 },
                  ],
                },
              },
              {
                type: 'concept_slide',
                orderIndex: 3,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "The same trick finds the middle of a list in one pass: when the fast pointer reaches the end, the slow pointer (moving at half the speed) is sitting right in the middle, no need to count the length first.",
                explanation: 'Fast finishes the list exactly when slow finishes half of it.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 4,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Reach for this pattern for linked-list problems that mention cycles, finding a middle node, or detecting a duplicate that behaves like a cycle. It solves in O(n) time using O(1) extra space, no hash set of visited nodes needed.",
                explanation: 'Linked list + cycle or midpoint question = fast & slow pointers.',
                options: null,
                solutions: null,
                diagram: null,
              },
            ],
          },
          {
            orderIndex: 2,
            kind: 'quiz',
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
            orderIndex: 3,
            kind: 'quiz',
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
    track: 'dsa',
    orderIndex: 5,
    description:
      'Repeatedly halve a sorted search range (or a range of candidate answers) to find a target in logarithmic time.',
    units: [
      {
        orderIndex: 1,
        name: 'Binary Search Basics',
        lessons: [
          {
            orderIndex: 1,
            kind: 'concept',
            title: 'What Is Binary Search?',
            questions: [
              {
                type: 'concept_slide',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Binary Search means repeatedly cutting a sorted range in half, instead of scanning it one element at a time, so you find your answer in logarithmic time instead of linear time.",
                explanation: 'Cut the search space in half on every step.',
                options: null,
                solutions: null,
                diagram: {
                  kind: 'array_pointers',
                  values: [2, 5, 8, 12, 16, 23, 38, 45],
                  pointers: [
                    { label: 'lo', index: 0 },
                    { label: 'mid', index: 3 },
                    { label: 'hi', index: 7 },
                  ],
                },
              },
              {
                type: 'concept_slide',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Check the middle element: if it's your target, you're done. If it's too small, the target must be to the right, so you move `lo` past the middle. If it's too big, the target must be to the left, so you move `hi` before the middle.",
                explanation: 'Comparing to the middle tells you which half to throw away.',
                options: null,
                solutions: null,
                diagram: {
                  kind: 'array_pointers',
                  values: [2, 5, 8, 12, 16, 23, 38, 45],
                  pointers: [
                    { label: 'lo', index: 4 },
                    { label: 'mid', index: 5 },
                    { label: 'hi', index: 7 },
                  ],
                },
              },
              {
                type: 'concept_slide',
                orderIndex: 3,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Because every step throws away half of what's left, an array of a million elements takes at most about 20 steps to search, not a million. That's the difference between O(log n) and O(n).",
                explanation: 'Halving repeatedly shrinks even huge inputs to a handful of steps.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 4,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "It's not just for finding a value in a sorted array — the same halving idea applies any time you're searching over a range of possible answers where you can check \"is this answer big enough (or small enough)?\" and get a yes/no. That's called binary search on the answer.",
                explanation: 'Sorted data, or a yes/no check over a range of answers — both are binary search.',
                options: null,
                solutions: null,
                diagram: null,
              },
            ],
          },
          {
            orderIndex: 2,
            kind: 'quiz',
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
            orderIndex: 3,
            kind: 'quiz',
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
    track: 'dsa',
    orderIndex: 6,
    description:
      'Break a problem into overlapping subproblems and build up the answer from smaller, already-solved pieces instead of recomputing them.',
    units: [
      {
        orderIndex: 1,
        name: '1D Dynamic Programming Basics',
        lessons: [
          {
            orderIndex: 1,
            kind: 'concept',
            title: 'What Is Dynamic Programming?',
            questions: [
              {
                type: 'concept_slide',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Dynamic Programming means breaking a problem into smaller subproblems, solving each one exactly once, and reusing those answers instead of recomputing them — the same way you'd remember 5 + 5 = 10 instead of re-adding it every time it comes up.",
                explanation: 'Solve each subproblem once, then reuse the answer.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "It only applies when a problem has overlapping subproblems (the same smaller question gets asked again and again) and optimal substructure (the best overall answer is built from the best answers to those smaller questions). A classic example is Fibonacci: computing fib(5) naively recomputes fib(3) and fib(2) many times over.",
                explanation: 'Look for repeated sub-questions whose best answers combine into the final answer.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 3,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "There are two ways to reuse those answers: memoization, where you write normal recursion but cache each result the first time you compute it, and tabulation, where you fill a table from the smallest subproblem up to the full problem in a loop. Both store the same information, just built top-down versus bottom-up.",
                explanation: 'Top-down recursion with a cache, or bottom-up with a table — same idea either way.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 4,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "You'll recognize a DP problem from phrases like \"count the number of ways,\" \"find the minimum/maximum cost,\" or \"can you reach...\" combined with choices made step by step — think climbing stairs, coin change, or the knapsack problem.",
                explanation: '"Count the ways" or "min/max cost" plus step-by-step choices signals DP.',
                options: null,
                solutions: null,
                diagram: null,
              },
            ],
          },
          {
            orderIndex: 2,
            kind: 'quiz',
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
            orderIndex: 3,
            kind: 'quiz',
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
  {
    slug: 'dsa-fundamentals',
    name: 'DSA Fundamentals',
    track: 'dsa',
    orderIndex: 1,
    description:
      "The prerequisites: what time and space complexity actually mean, and what arrays and linked lists are, before diving into named patterns.",
    units: [
      {
        orderIndex: 1,
        name: 'Foundations',
        lessons: [
          {
            orderIndex: 1,
            kind: 'concept',
            title: 'Complexity, Arrays & Linked Lists',
            questions: [
              {
                type: 'concept_slide',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Time complexity (written as Big-O) describes how the number of steps your code takes grows as the input gets bigger — not the exact time in seconds, just the shape of the growth. Space complexity is the same idea, but for how much extra memory you use.",
                explanation: 'Big-O measures how work scales with input size, not exact speed.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "O(1) means constant, the same number of steps no matter the input size, like reading one array element. O(n) means the steps grow in direct proportion to the input, like scanning every element once. O(n²) means the steps grow with the square of the input, like comparing every element to every other element with a nested loop.",
                explanation: 'O(1) constant, O(n) linear, O(n²) quadratic — each grows differently as input scales.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 3,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "An array stores its elements in one contiguous block of memory, back to back. That's what makes indexing instant, `arr[3]` is a single O(1) jump to a known memory address, but inserting in the middle is slow, O(n), because everything after it has to shift over.",
                explanation: 'Contiguous memory means instant index access, but costly middle-inserts.',
                options: null,
                solutions: null,
                diagram: {
                  kind: 'array_pointers',
                  values: [9, 4, 7, 1, 6],
                  pointers: [{ label: 'arr[3]', index: 3 }],
                },
              },
              {
                type: 'concept_slide',
                orderIndex: 4,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "A linked list instead stores each element in its own node, scattered anywhere in memory, with each node holding a pointer to the next one. Inserting or removing a node is a fast O(1) pointer update, but reaching the 4th element means walking the chain one node at a time, an O(n) walk.",
                explanation: 'Scattered nodes make inserts cheap but force a step-by-step walk to reach any element.',
                options: null,
                solutions: null,
                diagram: {
                  kind: 'linked_list',
                  nodes: ['9', '4', '7', '1', '6'],
                  pointers: [{ label: 'head', index: 0 }],
                },
              },
              {
                type: 'concept_slide',
                orderIndex: 5,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Every pattern you'll learn after this is really just a smarter way to trade off between these costs, arrays vs. linked lists, and time vs. space, for a specific shape of problem. Knowing what O(1) vs O(n) vs O(n²) actually means is what lets you compare two solutions and tell which one is actually better.",
                explanation: 'Every later pattern is a trade-off between these same costs — this is the vocabulary for comparing them.',
                options: null,
                solutions: null,
                diagram: null,
              },
            ],
          },
          {
            orderIndex: 2,
            kind: 'quiz',
            title: 'Big-O & Complexity Basics',
            questions: [
              {
                type: 'complexity',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt: "You access an element of an array by its index, like arr[5]. What's the time complexity?",
                explanation:
                  'Arrays store elements in contiguous memory, so the computer can jump straight to any index with simple arithmetic — no scanning required.',
                options: [
                  {
                    id: 'a',
                    label: 'O(1)',
                    correct: true,
                    explanation:
                      'The computer calculates the exact memory address of arr[5] directly from the starting address and the index — no searching involved, regardless of how big the array is.',
                  },
                  {
                    id: 'b',
                    label: 'O(n)',
                    correct: false,
                    explanation:
                      "That would be true if you had to scan from the start to find position 5 — but array indexing computes the address directly instead.",
                  },
                  {
                    id: 'c',
                    label: 'O(log n)',
                    correct: false,
                    explanation:
                      'Logarithmic time comes from repeatedly halving a search range — plain array indexing does no searching at all.',
                  },
                  {
                    id: 'd',
                    label: 'O(n²)',
                    correct: false,
                    explanation:
                      'This would require nested work over the whole array — a single index lookup does neither.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  'You search for a value in an unsorted array by checking every element one at a time until you find it (or reach the end). What is the time complexity?',
                explanation:
                  'Without any structure to exploit, the worst case is checking every single element once.',
                options: [
                  {
                    id: 'a',
                    label: 'O(n)',
                    correct: true,
                    explanation:
                      "In the worst case (the value is last, or not present at all), you check every one of the n elements exactly once.",
                  },
                  {
                    id: 'b',
                    label: 'O(1)',
                    correct: false,
                    explanation:
                      "This would only be true if you already knew exactly where the value was — an unsorted array gives you no shortcut.",
                  },
                  {
                    id: 'c',
                    label: 'O(log n)',
                    correct: false,
                    explanation:
                      "Logarithmic time requires being able to eliminate half the remaining elements each step — that needs sorted order, which this array doesn't have.",
                  },
                  {
                    id: 'd',
                    label: 'O(n log n)',
                    correct: false,
                    explanation:
                      "That's the cost of sorting the array first — a plain linear scan doesn't sort anything.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 3,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  'You have a sorted array and repeatedly cut the search range in half to find a value (binary search). What is the time complexity?',
                explanation:
                  'Sorted order lets you throw away half the remaining possibilities with every comparison.',
                options: [
                  {
                    id: 'a',
                    label: 'O(log n)',
                    correct: true,
                    explanation:
                      'Each comparison eliminates half the remaining search range, so it takes about log₂(n) steps to narrow n elements down to one.',
                  },
                  {
                    id: 'b',
                    label: 'O(n)',
                    correct: false,
                    explanation:
                      'That would be the cost of checking every element one at a time — halving the range each step is strictly faster.',
                  },
                  {
                    id: 'c',
                    label: 'O(1)',
                    correct: false,
                    explanation:
                      "Constant time would mean the number of steps doesn't grow with n — but bigger arrays still need a few more halving steps.",
                  },
                  {
                    id: 'd',
                    label: 'O(n²)',
                    correct: false,
                    explanation:
                      'This would be far slower than necessary — halving the search range each step never requires this much work.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 4,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  'You have two nested loops, each running n times independently (like comparing every pair of elements in an array). What is the time complexity of the whole thing?',
                explanation:
                  'An outer loop of n iterations, each running an inner loop of n iterations, multiplies to n × n.',
                options: [
                  {
                    id: 'a',
                    label: 'O(n²)',
                    correct: true,
                    explanation:
                      'The inner loop runs n times for every one of the n iterations of the outer loop, giving n × n = n² total operations.',
                  },
                  {
                    id: 'b',
                    label: 'O(n)',
                    correct: false,
                    explanation:
                      'That would be the cost of a single loop — here the inner loop repeats the work n additional times for each outer iteration.',
                  },
                  {
                    id: 'c',
                    label: 'O(2n)',
                    correct: false,
                    explanation:
                      'This would be two separate loops run one after another, not one loop nested inside another.',
                  },
                  {
                    id: 'd',
                    label: 'O(log n)',
                    correct: false,
                    explanation:
                      "Nested loops that both scan the full input are far more work than a search that halves its range — this isn't that.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 5,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  'As n grows very large, which of these time complexities represents the slowest-growing (best) algorithm?',
                explanation:
                  'Comparing growth rates is the whole point of Big-O — smaller-growing functions eventually beat larger-growing ones no matter the constants involved.',
                options: [
                  {
                    id: 'a',
                    label: 'O(log n)',
                    correct: true,
                    explanation:
                      'Logarithmic growth is dramatically slower than linear or quadratic growth — doubling the input barely increases the work at all.',
                  },
                  {
                    id: 'b',
                    label: 'O(n)',
                    correct: false,
                    explanation:
                      'Linear time grows proportionally with input size — slower-growing than O(log n) for large n.',
                  },
                  {
                    id: 'c',
                    label: 'O(n²)',
                    correct: false,
                    explanation:
                      'Quadratic time grows much faster than linear or logarithmic time as n increases — this is the worst of the four here.',
                  },
                  {
                    id: 'd',
                    label: 'O(n log n)',
                    correct: false,
                    explanation:
                      'This grows faster than plain O(n) or O(log n), even though it is still much better than O(n²).',
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 6,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt: 'An algorithm creates a brand new array of size n to store a transformed copy of the input. What is the space complexity?',
                explanation:
                  'Extra memory that scales directly with the input size is O(n) space, separate from whatever the time complexity is.',
                options: [
                  {
                    id: 'a',
                    label: 'O(n)',
                    correct: true,
                    explanation:
                      'The new array holds n elements, so the extra memory used grows in direct proportion to the input size.',
                  },
                  {
                    id: 'b',
                    label: 'O(1)',
                    correct: false,
                    explanation:
                      'Constant space would mean the extra memory used never grows, no matter how large the input — that is not true when a full copy is made.',
                  },
                  {
                    id: 'c',
                    label: 'O(log n)',
                    correct: false,
                    explanation:
                      'Logarithmic space usually comes from recursion depth in divide-and-conquer algorithms, not from storing a full copy of the input.',
                  },
                  {
                    id: 'd',
                    label: 'O(n²)',
                    correct: false,
                    explanation:
                      'This would require storing something like a full grid or table relative to the input — a single copy of the array is just O(n).',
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
                  'An algorithm uses a fixed number of variables (like a couple of counters), never allocating more memory as the input grows. What is the space complexity?',
                explanation:
                  "Extra memory usage that stays the same size no matter how big the input is qualifies as constant, O(1), space.",
                options: [
                  {
                    id: 'a',
                    label: 'O(1)',
                    correct: true,
                    explanation:
                      'A fixed, small number of variables uses the same amount of memory whether the input has 10 elements or 10 million.',
                  },
                  {
                    id: 'b',
                    label: 'O(n)',
                    correct: false,
                    explanation:
                      'That would be true if the extra memory grew with the input — a fixed handful of variables does not.',
                  },
                  {
                    id: 'c',
                    label: 'O(log n)',
                    correct: false,
                    explanation:
                      'This would apply to something like recursion depth in a halving algorithm — a few flat variables involve no such recursion.',
                  },
                  {
                    id: 'd',
                    label: 'O(n log n)',
                    correct: false,
                    explanation:
                      "This is a time complexity typically associated with efficient sorting, not a description of using a few fixed variables.",
                  },
                ],
                solutions: null,
              },
            ],
          },
          {
            orderIndex: 3,
            kind: 'quiz',
            title: 'Arrays & Linked Lists 101',
            questions: [
              {
                type: 'pattern_recognition',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "You need constant-time access to elements by their position (index), and the collection's size won't change often. Which structure fits best?",
                explanation:
                  'Matching the data structure to how you actually need to access it is the first skill in DSA — arrays are the default when you need direct indexed access.',
                options: [
                  {
                    id: 'a',
                    label: 'Array',
                    correct: true,
                    explanation:
                      "Arrays store elements contiguously in memory, so accessing any position by index is O(1) — exactly what's needed here.",
                  },
                  {
                    id: 'b',
                    label: 'Linked List',
                    correct: false,
                    explanation:
                      "A linked list has to walk node by node from the head to reach a given position, making indexed access O(n) instead of O(1).",
                  },
                  {
                    id: 'c',
                    label: 'Hash Map',
                    correct: false,
                    explanation:
                      "A hash map gives fast lookup by key, but it doesn't preserve a simple 0-to-n-1 positional ordering the way an array does.",
                  },
                  {
                    id: 'd',
                    label: 'Stack',
                    correct: false,
                    explanation:
                      'A stack only allows access to the most recently added element (the top) — not arbitrary access by index.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "You need to frequently insert and remove elements from the front of a collection, and don't need random access by index. Which structure fits best?",
                explanation:
                  'Linked lists trade away fast indexed access in exchange for cheap insertion and removal at the ends.',
                options: [
                  {
                    id: 'a',
                    label: 'Linked List',
                    correct: true,
                    explanation:
                      'Adding or removing a node at the front just requires updating a couple of pointers — O(1), with no need to shift any other elements.',
                  },
                  {
                    id: 'b',
                    label: 'Array',
                    correct: false,
                    explanation:
                      'Inserting or removing from the front of an array requires shifting every other element over by one, making it O(n) per operation.',
                  },
                  {
                    id: 'c',
                    label: 'Hash Map',
                    correct: false,
                    explanation:
                      "A hash map is built for key-based lookup, not for maintaining an ordered front-to-back sequence you insert into repeatedly.",
                  },
                  {
                    id: 'd',
                    label: 'Binary Search Tree',
                    correct: false,
                    explanation:
                      "A BST is organized for fast searching by value order, not specifically for cheap front-of-sequence insertion.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 3,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  'Inserting an element at the front of an array of size n requires shifting every existing element over by one position. What is the time complexity?',
                explanation:
                  "Moving every one of the n existing elements is directly proportional to the array's size.",
                options: [
                  {
                    id: 'a',
                    label: 'O(n)',
                    correct: true,
                    explanation:
                      'Every one of the n existing elements has to move one position to make room, so the work scales directly with n.',
                  },
                  {
                    id: 'b',
                    label: 'O(1)',
                    correct: false,
                    explanation:
                      "This would be true for inserting at the END of an array with spare capacity, but inserting at the FRONT forces every element to shift.",
                  },
                  {
                    id: 'c',
                    label: 'O(log n)',
                    correct: false,
                    explanation:
                      'There is no halving happening here — every single element has to be physically moved over.',
                  },
                  {
                    id: 'd',
                    label: 'O(n²)',
                    correct: false,
                    explanation:
                      'Each element only moves once, not once per other element — that keeps this linear, not quadratic.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 4,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  'Inserting a new node at the front of a linked list, given a reference to the head, requires no shifting of other nodes. What is the time complexity?',
                explanation:
                  'Only a couple of pointer updates are needed, regardless of how many nodes come after.',
                options: [
                  {
                    id: 'a',
                    label: 'O(1)',
                    correct: true,
                    explanation:
                      "Creating the new node and pointing it at the old head (then updating the head reference) takes the same small amount of work no matter how long the list is.",
                  },
                  {
                    id: 'b',
                    label: 'O(n)',
                    correct: false,
                    explanation:
                      'This would be true if you had to walk through the list first — inserting at the front with a known head reference skips that entirely.',
                  },
                  {
                    id: 'c',
                    label: 'O(log n)',
                    correct: false,
                    explanation:
                      'There is no halving of a search range involved in just re-pointing a couple of references.',
                  },
                  {
                    id: 'd',
                    label: 'O(n log n)',
                    correct: false,
                    explanation:
                      'This is the complexity of comparison-based sorting, unrelated to a single pointer-update insertion.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'fill_blank',
                orderIndex: 5,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt: 'Complete the function that counts the number of nodes in a singly linked list.',
                explanation:
                  "Walking the list means moving to each node's .next reference until you reach the end (None).",
                options: null,
                solutions: {
                  python: {
                    code: `def length(head):
    count = 0
    current = head
    while current:
        count += 1
        current = {{blank_1}}
    return count`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'current.next',
                        distractors: ['current.next.next', 'head.next', 'current'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 6,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt: 'Complete the function that finds the maximum value in an array.',
                explanation:
                  'Whenever a new element beats the current best, that element becomes the new running best.',
                options: null,
                solutions: {
                  python: {
                    code: `def find_max(arr):
    best = arr[0]
    for num in arr[1:]:
        if num > best:
            {{blank_1}}
    return best`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'best = num',
                        distractors: ['best = arr[0]', 'num = best', 'return num'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 7,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt: 'Complete the function that safely returns the last character of a string.',
                explanation:
                  "Python's negative indexing counts from the end of a sequence, so -1 always refers to the last element regardless of the string's length.",
                options: null,
                solutions: {
                  python: {
                    code: `def last_character(s):
    if len(s) == 0:
        return None
    return s[{{blank_1}}]`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: '-1',
                        distractors: ['len(s)', '0', 'len(s) - 2'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'complexity',
                orderIndex: 8,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt:
                  "Appending an element to the end of Python's built-in list, which keeps some spare capacity for growth. What is the typical time complexity?",
                explanation:
                  'Because the list usually has room at the end already, most appends just write into that spare slot without needing to move anything.',
                options: [
                  {
                    id: 'a',
                    label: 'O(1) on average',
                    correct: true,
                    explanation:
                      "Python's list over-allocates space, so most appends just fill the next free slot — occasionally it has to resize and copy, but averaged over many appends, it works out to O(1) each.",
                  },
                  {
                    id: 'b',
                    label: 'O(n) every time',
                    correct: false,
                    explanation:
                      "This would be true if every single append triggered a full resize and copy — but that only happens occasionally, not on every call.",
                  },
                  {
                    id: 'c',
                    label: 'O(log n)',
                    correct: false,
                    explanation:
                      'There is no halving of a search range involved in adding an element to the end of a list.',
                  },
                  {
                    id: 'd',
                    label: 'O(n²)',
                    correct: false,
                    explanation:
                      'This would only happen if every append triggered work proportional to the list size AND that happened repeatedly in a way that compounds — that is not how dynamic array growth works.',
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
    slug: 'trees-bst',
    name: 'Trees & BSTs',
    track: 'dsa',
    orderIndex: 7,
    description:
      'Traverse and manipulate binary trees and binary search trees using recursive (DFS) or level-by-level (BFS) strategies.',
    units: [
      {
        orderIndex: 1,
        name: 'Trees & BSTs Basics',
        lessons: [
          {
            orderIndex: 1,
            kind: 'concept',
            title: 'What Are Trees & BSTs?',
            questions: [
              {
                type: 'concept_slide',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "A binary tree is made of nodes, where each node points to at most two children, usually called left and right. There's no single \"next\" node like a linked list, once you're at a node, the tree branches.",
                explanation: 'Each node branches into at most two children, not a single next node.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "A Binary Search Tree (BST) adds one rule: for every node, everything in its left subtree is smaller, and everything in its right subtree is bigger. That single rule is what makes searching, inserting, and deleting all roughly O(log n) on a balanced tree, each comparison eliminates one whole subtree.",
                explanation: 'Left is always smaller, right is always bigger — that ordering is what makes search fast.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 3,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "There are two main ways to visit every node: DFS (depth-first search) dives all the way down one branch before backtracking, usually written as simple recursion, while BFS (breadth-first search) visits the tree level by level, using a queue. Which one you pick depends on what the problem is actually asking.",
                explanation: 'DFS dives deep first with recursion; BFS spreads out level by level with a queue.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 4,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Reach for DFS when a question is about a path from root to leaf, or a property of a whole subtree (like its height or sum). Reach for BFS when a question mentions levels directly, like \"the average value at each level\" or \"the rightmost node you'd see at each level.\"",
                explanation: '"Path" or "subtree" questions lean DFS; "level" questions lean BFS.',
                options: null,
                solutions: null,
                diagram: null,
              },
            ],
          },
          {
            orderIndex: 2,
            kind: 'quiz',
            title: 'Spotting the Pattern',
            questions: [
              {
                type: 'pattern_recognition',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: 'LC 104',
                prompt: 'You need to find the maximum depth (height) of a binary tree. Pattern?',
                explanation:
                  "A property defined in terms of a node's children naturally maps onto a recursive DFS traversal.",
                options: [
                  {
                    id: 'a',
                    label: 'Tree DFS (recursive)',
                    correct: true,
                    explanation:
                      "The depth of a node is 1 plus the max depth of its children — a natural recursive (DFS) definition.",
                  },
                  {
                    id: 'b',
                    label: 'Tree BFS (level order)',
                    correct: false,
                    explanation:
                      "BFS also works (count levels), but the recursive DFS definition maps directly onto the problem's structure with less bookkeeping.",
                  },
                  {
                    id: 'c',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      "There's no sorted, ordered range to search over — you're computing a structural property of the whole tree.",
                  },
                  {
                    id: 'd',
                    label: 'Dynamic Programming (1D)',
                    correct: false,
                    explanation:
                      "There's no linear sequence of overlapping subproblems here — this is a tree structure, and the recursion follows its branches directly.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: 'LC 226',
                prompt: 'You need to swap every left and right child in a binary tree (mirror it). Pattern?',
                explanation: 'A transformation applied to every node and its children is a direct recursive DFS.',
                options: [
                  {
                    id: 'a',
                    label: 'Tree DFS (recursive)',
                    correct: true,
                    explanation:
                      "Swap the current node's children, then recursively invert each subtree — a direct recursive definition.",
                  },
                  {
                    id: 'b',
                    label: 'Tree BFS (level order)',
                    correct: false,
                    explanation:
                      "BFS can do this level by level too, but recursion mirrors the tree's natural recursive structure more directly.",
                  },
                  {
                    id: 'c',
                    label: 'Backtracking',
                    correct: false,
                    explanation:
                      "There's no branching search over choices to undo — every node is visited and swapped exactly once.",
                  },
                  {
                    id: 'd',
                    label: 'Two Pointers',
                    correct: false,
                    explanation:
                      "There's no pair of positions converging — you're recursively transforming a tree structure.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 3,
                difficulty: 'medium',
                leetcodeRef: 'LC 102',
                prompt:
                  'You need to return the values of a binary tree grouped level by level, top to bottom. Pattern?',
                explanation: 'Processing all nodes at one depth before the next is the definition of BFS.',
                options: [
                  {
                    id: 'a',
                    label: 'Tree BFS (level order)',
                    correct: true,
                    explanation:
                      'Process nodes level by level using a queue, popping all nodes at the current level before moving to the next.',
                  },
                  {
                    id: 'b',
                    label: 'Tree DFS (recursive)',
                    correct: false,
                    explanation:
                      'DFS can also collect this with extra bookkeeping to track depth, but a queue-based BFS naturally processes one level at a time without that extra tracking.',
                  },
                  {
                    id: 'c',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      "There's no sorted range being searched — you're grouping all nodes by their depth in the tree.",
                  },
                  {
                    id: 'd',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      "There's no contiguous array range being tracked — this is a tree traversal problem.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 4,
                difficulty: 'medium',
                leetcodeRef: 'LC 98',
                prompt:
                  'You need to check whether a binary tree satisfies the BST property (left < node < right) everywhere. Pattern?',
                explanation:
                  'Validating a global ordering constraint needs each node to know the valid range inherited from its ancestors.',
                options: [
                  {
                    id: 'a',
                    label: 'Tree DFS (with bounds)',
                    correct: true,
                    explanation:
                      'Recursively check each node against a valid (min, max) range, narrowing the range as you descend left or right.',
                  },
                  {
                    id: 'b',
                    label: 'Tree BFS (level order)',
                    correct: false,
                    explanation:
                      "Level-order alone doesn't track the ancestor bounds each node must satisfy — the recursive DFS-with-bounds approach does.",
                  },
                  {
                    id: 'c',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      "This isn't searching for a single value — it's verifying a structural ordering property across the whole tree.",
                  },
                  {
                    id: 'd',
                    label: 'Two Pointers',
                    correct: false,
                    explanation:
                      "There's no pair of positions converging — you're recursively validating a range constraint per node.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 5,
                difficulty: 'medium',
                leetcodeRef: 'LC 235',
                prompt: 'You need to find the lowest common ancestor of two nodes in a binary search tree. Pattern?',
                explanation:
                  'BST ordering lets you decide which subtree to descend into without checking both.',
                options: [
                  {
                    id: 'a',
                    label: 'Tree DFS (using BST ordering)',
                    correct: true,
                    explanation:
                      'Use the BST property: if both targets are less than the current node, go left; if both greater, go right; otherwise the current node is the split point (the LCA).',
                  },
                  {
                    id: 'b',
                    label: 'Tree BFS (level order)',
                    correct: false,
                    explanation:
                      "Level order would explore both subtrees without taking advantage of BST ordering to skip one entirely, costing more work than needed.",
                  },
                  {
                    id: 'c',
                    label: 'Binary Search (on an array)',
                    correct: false,
                    explanation:
                      'This is on a tree structure, not a sorted array — the guiding idea is similar, but the specific applied technique is DFS using BST ordering.',
                  },
                  {
                    id: 'd',
                    label: 'Backtracking',
                    correct: false,
                    explanation:
                      "There's no need to explore and undo choices — the BST property directly tells you which single direction to go at each step.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 6,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt: 'You recursively visit every node in a binary tree with n nodes exactly once. What is the time complexity?',
                explanation: 'Visiting each of n nodes exactly once is linear in the number of nodes.',
                options: [
                  {
                    id: 'a',
                    label: 'O(n)',
                    correct: true,
                    explanation: 'Each of the n nodes is visited exactly once, so the total work is linear in n.',
                  },
                  {
                    id: 'b',
                    label: 'O(log n)',
                    correct: false,
                    explanation:
                      'This would apply to a search that skips whole subtrees (like BST search) — visiting every node is not that.',
                  },
                  {
                    id: 'c',
                    label: 'O(n²)',
                    correct: false,
                    explanation:
                      'This would require comparing each node against every other node — a single traversal visits each node just once.',
                  },
                  {
                    id: 'd',
                    label: 'O(n log n)',
                    correct: false,
                    explanation:
                      "There's no sorting or repeated halving happening in a plain traversal that touches each node once.",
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
                  'A recursive DFS traversal of a skewed (linked-list-like) binary tree with n nodes uses the call stack. What is the worst-case space complexity?',
                explanation:
                  "A degenerate tree has no branching, so the recursion depth equals the number of nodes.",
                options: [
                  {
                    id: 'a',
                    label: 'O(n)',
                    correct: true,
                    explanation:
                      "In a skewed tree, each node has only one child, so the recursion goes n levels deep, using O(n) call-stack space in the worst case.",
                  },
                  {
                    id: 'b',
                    label: 'O(log n)',
                    correct: false,
                    explanation:
                      "This would be the recursion depth for a balanced tree, where each level roughly halves the remaining nodes — a skewed tree has no such balance.",
                  },
                  {
                    id: 'c',
                    label: 'O(1)',
                    correct: false,
                    explanation:
                      'Recursive calls each add a frame to the call stack — this is not constant space when the recursion goes n levels deep.',
                  },
                  {
                    id: 'd',
                    label: 'O(n²)',
                    correct: false,
                    explanation:
                      'The call stack only ever holds one frame per level of recursion depth, not a frame per pair of nodes.',
                  },
                ],
                solutions: null,
              },
            ],
          },
          {
            orderIndex: 3,
            kind: 'quiz',
            title: 'Implementing Tree Traversals',
            questions: [
              {
                type: 'fill_blank',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: 'LC 104',
                prompt: 'Complete the recursive solution for the maximum depth of a binary tree.',
                explanation:
                  "A node's depth is one more than the deeper of its two subtrees.",
                options: null,
                solutions: {
                  python: {
                    code: `def max_depth(root):
    if not root:
        return 0
    left = max_depth(root.left)
    right = max_depth(root.right)
    return {{blank_1}}`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: '1 + max(left, right)',
                        distractors: ['max(left, right)', '1 + left + right', 'left + right'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: 'LC 226',
                prompt: 'Complete the recursive solution to invert (mirror) a binary tree.',
                explanation:
                  "Swapping the left and right children (in a single tuple assignment) and recursing on both handles the whole tree.",
                options: null,
                solutions: {
                  python: {
                    code: `def invert_tree(root):
    if not root:
        return None
    root.left, root.right = {{blank_1}}
    invert_tree(root.left)
    invert_tree(root.right)
    return root`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'root.right, root.left',
                        distractors: ['root.left, root.right', 'root.right, root.right', 'None, None'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 3,
                difficulty: 'medium',
                leetcodeRef: 'LC 102',
                prompt: 'Complete the BFS level-order traversal of a binary tree.',
                explanation:
                  'Every child that exists gets pushed onto the queue so it will be processed in its own turn, one level after its parent.',
                options: null,
                solutions: {
                  python: {
                    code: `from collections import deque

def level_order(root):
    if not root:
        return []
    result = []
    queue = deque([root])
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                {{blank_1}}
            if node.right:
                queue.append(node.right)
        result.append(level)
    return result`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'queue.append(node.left)',
                        distractors: ['queue.append(node.right)', 'queue.appendleft(node.left)', 'level.append(node.left)'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 4,
                difficulty: 'medium',
                leetcodeRef: 'LC 98',
                prompt: 'Complete the BST validation using inherited (low, high) bounds.',
                explanation:
                  "Descending left tightens the upper bound to the current node's value; descending right tightens the lower bound.",
                options: null,
                solutions: {
                  python: {
                    code: `def is_valid_bst(root, low=float('-inf'), high=float('inf')):
    if not root:
        return True
    if not (low < root.val < high):
        return False
    return (is_valid_bst(root.left, low, {{blank_1}}) and
            is_valid_bst(root.right, {{blank_2}}, high))`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'root.val',
                        distractors: ['low', 'high', 'root.val - 1'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'root.val',
                        distractors: ['high', 'low', 'root.val + 1'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 5,
                difficulty: 'medium',
                leetcodeRef: 'LC 235',
                prompt: 'Complete the iterative BST lowest-common-ancestor solution.',
                explanation:
                  'As soon as the two targets fall on different sides (or one equals the current node), the current node is the split point.',
                options: null,
                solutions: {
                  python: {
                    code: `def lowest_common_ancestor(root, p, q):
    current = root
    while current:
        if p.val < current.val and q.val < current.val:
            current = {{blank_1}}
        elif p.val > current.val and q.val > current.val:
            current = current.right
        else:
            return {{blank_2}}`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'current.left',
                        distractors: ['current.right', 'current', 'current.left.left'],
                      },
                      {
                        id: 'blank_2',
                        correctToken: 'current',
                        distractors: ['root', 'None', 'current.left'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'pattern_recognition',
                orderIndex: 6,
                difficulty: 'medium',
                leetcodeRef: 'LC 105',
                prompt:
                  "Given a tree's preorder and inorder traversal arrays, you need to rebuild the original binary tree. Pattern?",
                explanation:
                  'The first preorder value tells you the root; inorder tells you which values belong left vs. right of it.',
                options: [
                  {
                    id: 'a',
                    label: 'Tree DFS (recursive construction)',
                    correct: true,
                    explanation:
                      'The first preorder value is always the root; find it in inorder to split left/right subtree ranges, then recurse on each half.',
                  },
                  {
                    id: 'b',
                    label: 'Tree BFS (level order)',
                    correct: false,
                    explanation:
                      "Level order doesn't directly expose the split point between left and right subtrees the way preorder/inorder do.",
                  },
                  {
                    id: 'c',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      "You're not searching a sorted range for a value — you're using traversal properties to reconstruct structure.",
                  },
                  {
                    id: 'd',
                    label: 'Dynamic Programming (1D)',
                    correct: false,
                    explanation:
                      "There's no linear sequence of overlapping subproblems — this is a recursive tree-construction problem.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 7,
                difficulty: 'medium',
                leetcodeRef: 'LC 543',
                prompt:
                  'You need the length of the longest path between any two nodes in a binary tree (the diameter). Pattern?',
                explanation:
                  'Combining left and right subtree depths at each node as you return up the recursion is a post-order DFS shape.',
                options: [
                  {
                    id: 'a',
                    label: 'Tree DFS (post-order)',
                    correct: true,
                    explanation:
                      "At each node, compute the depth of its left and right subtrees; the diameter through that node is the sum of those depths, tracked as you return up the recursion.",
                  },
                  {
                    id: 'b',
                    label: 'Tree BFS (level order)',
                    correct: false,
                    explanation:
                      "BFS naturally tracks depth level by level but doesn't directly combine left/right subtree depths at each node the way a post-order DFS does.",
                  },
                  {
                    id: 'c',
                    label: 'Two Pointers',
                    correct: false,
                    explanation:
                      "There's no pair of positions converging — you're combining recursive results from subtrees.",
                  },
                  {
                    id: 'd',
                    label: 'Dynamic Programming (1D)',
                    correct: false,
                    explanation:
                      "There's no linear array of states here — the recursion follows the tree's branching structure directly.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 8,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt: 'A DFS traversal visits each of the n nodes in a binary tree exactly once, doing O(1) work per node. What is the time complexity?',
                explanation: 'Constant work per node, times n nodes, is linear overall.',
                options: [
                  {
                    id: 'a',
                    label: 'O(n)',
                    correct: true,
                    explanation: 'Each of the n nodes gets a constant amount of work, so the total is linear in n.',
                  },
                  {
                    id: 'b',
                    label: 'O(n²)',
                    correct: false,
                    explanation:
                      'This would require repeated full scans of the tree per node, not a single pass that touches each node once.',
                  },
                  {
                    id: 'c',
                    label: 'O(log n)',
                    correct: false,
                    explanation:
                      'A full traversal visits every node, unlike a BST search which can skip whole subtrees.',
                  },
                  {
                    id: 'd',
                    label: 'O(1)',
                    correct: false,
                    explanation:
                      'The total work still grows with the number of nodes, so it cannot be constant time overall.',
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
    slug: 'backtracking',
    name: 'Backtracking',
    track: 'dsa',
    orderIndex: 8,
    description:
      'Explore a branching space of choices by trying one, recursing, and undoing it to try the next — for enumerating combinations, permutations, and valid arrangements.',
    units: [
      {
        orderIndex: 1,
        name: 'Backtracking Basics',
        lessons: [
          {
            orderIndex: 1,
            kind: 'concept',
            title: 'What Is Backtracking?',
            questions: [
              {
                type: 'concept_slide',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Backtracking means trying one choice, recursing into it as if it were correct, and then undoing that choice to try the next one, exploring every possible path through a decision one branch at a time.",
                explanation: 'Try a choice, recurse, then undo it and try the next one.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Picture it as a tree of decisions: at each node you pick one option, go one level deeper, and if that path leads nowhere useful (or you've explored it fully), you climb back up, remove that choice, and try the next branch instead. That \"undo\" step is what separates backtracking from plain recursion.",
                explanation: 'The undo step is what makes it backtracking instead of just recursion.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 3,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "The real power move is pruning: if you can tell partway through that a path can never lead to a valid answer (say, a sequence already breaks a rule), you stop and back out immediately, instead of wasting time exploring every choice underneath it.",
                explanation: 'Cutting off a bad path early is what keeps backtracking fast enough to be usable.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 4,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Reach for this pattern for problems that ask you to generate all combinations, permutations, or subsets, or to find a valid arrangement under constraints, like placing queens on a board so none attack each other, or solving a Sudoku grid.",
                explanation: '"Generate all" or "find a valid arrangement" problems are the signal for backtracking.',
                options: null,
                solutions: null,
                diagram: null,
              },
            ],
          },
          {
            orderIndex: 2,
            kind: 'quiz',
            title: 'Spotting the Pattern',
            questions: [
              {
                type: 'pattern_recognition',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: 'LC 46',
                prompt: 'You need every possible ordering (permutation) of a list of numbers. Pattern?',
                explanation:
                  'Building a full arrangement one choice at a time, then undoing it to try the next choice, is the core backtracking loop.',
                options: [
                  {
                    id: 'a',
                    label: 'Backtracking',
                    correct: true,
                    explanation:
                      'Build a permutation one element at a time, trying each unused number, and undo (backtrack) the choice after exploring it to try the next option.',
                  },
                  {
                    id: 'b',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      "There's no overlapping subproblem to reuse — each permutation is a distinct arrangement that must be built and explored separately.",
                  },
                  {
                    id: 'c',
                    label: 'Greedy',
                    correct: false,
                    explanation:
                      "There's no single best next choice — you need to explore every valid arrangement, which requires trying and undoing choices.",
                  },
                  {
                    id: 'd',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      "There's no contiguous window here — you're constructing arrangements by exploring and undoing choices.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: 'LC 78',
                prompt: 'You need every possible subset of a set of distinct numbers. Pattern?',
                explanation:
                  'Deciding include-or-exclude for each element, recursively, is a classic backtracking shape.',
                options: [
                  {
                    id: 'a',
                    label: 'Backtracking',
                    correct: true,
                    explanation:
                      'At each element, decide to include it or not, recursing on both choices and undoing the decision as you backtrack.',
                  },
                  {
                    id: 'b',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      "Subsets aren't built from optimal overlapping subproblems — you need to enumerate every combination of include/exclude choices explicitly.",
                  },
                  {
                    id: 'c',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      "There's no sorted range to search over — you're enumerating combinations, not searching for one value.",
                  },
                  {
                    id: 'd',
                    label: 'Two Pointers',
                    correct: false,
                    explanation:
                      "There's no pair of positions converging — you're branching over include/exclude decisions for each element.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 3,
                difficulty: 'medium',
                leetcodeRef: 'LC 39',
                prompt: 'You need every unique combination of numbers (reuse allowed) that sum to a target. Pattern?',
                explanation:
                  'Exploring which candidates to include, with the freedom to reuse and to backtrack from dead ends, is backtracking.',
                options: [
                  {
                    id: 'a',
                    label: 'Backtracking',
                    correct: true,
                    explanation:
                      'Try including each candidate number, recursing with a reduced target, and undo the choice to try the next candidate or skip ahead.',
                  },
                  {
                    id: 'b',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      'DP can count the number of ways, but to list every actual combination you need to explore and backtrack through the choices.',
                  },
                  {
                    id: 'c',
                    label: 'Greedy',
                    correct: false,
                    explanation:
                      'Always picking the largest valid candidate first can miss valid combinations — you need to explore multiple choices and backtrack.',
                  },
                  {
                    id: 'd',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      "There's no contiguous range being tracked — you're exploring combinations of numbers regardless of position.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 4,
                difficulty: 'medium',
                leetcodeRef: 'LC 51',
                prompt: 'You need to place n queens on an n×n board so none attack each other. Pattern?',
                explanation:
                  'Placing one queen per row and retreating when a placement leads to a dead end is a textbook backtracking search.',
                options: [
                  {
                    id: 'a',
                    label: 'Backtracking',
                    correct: true,
                    explanation:
                      'Place a queen in a row, recurse to the next row, and undo (remove) the queen if no valid placement is found further down, trying the next column.',
                  },
                  {
                    id: 'b',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      'There is no reusable optimal-subproblem structure — each placement choice constrains future placements in a way that requires trying and undoing them.',
                  },
                  {
                    id: 'c',
                    label: 'Greedy',
                    correct: false,
                    explanation:
                      "There's no single locally-best column to pick per row that guarantees a full valid solution — you need to backtrack when a placement leads to a dead end.",
                  },
                  {
                    id: 'd',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      "There's no sorted range to search over — you're exploring a branching space of valid placements.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 5,
                difficulty: 'medium',
                leetcodeRef: 'LC 79',
                prompt:
                  'You need to check if a word can be traced through adjacent cells in a grid without reusing a cell. Pattern?',
                explanation:
                  'Trying to extend a path and un-marking a cell if that path fails is a spatial backtracking search.',
                options: [
                  {
                    id: 'a',
                    label: 'Backtracking',
                    correct: true,
                    explanation:
                      "Try extending the path from each matching cell, marking it visited, and undo (unmark) it if that path doesn't lead to the full word.",
                  },
                  {
                    id: 'b',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      'There is no overlapping subproblem to cache — each path attempt depends on which specific cells have already been visited along that path.',
                  },
                  {
                    id: 'c',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      "There's no contiguous window over an array or string — you're exploring paths through a 2D grid.",
                  },
                  {
                    id: 'd',
                    label: 'Two Pointers',
                    correct: false,
                    explanation:
                      "There's no pair of positions converging — you're exploring and undoing path choices through the grid.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 6,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt:
                  'A backtracking solution explores all n! permutations of an array of size n. What is the time complexity (ignoring lower-order factors)?',
                explanation: 'There are exactly n! distinct orderings of n distinct items.',
                options: [
                  {
                    id: 'a',
                    label: 'O(n!)',
                    correct: true,
                    explanation:
                      'There are exactly n! distinct permutations, and generating each one takes some additional work, so the total is bounded by O(n!) (times a polynomial factor).',
                  },
                  {
                    id: 'b',
                    label: 'O(2ⁿ)',
                    correct: false,
                    explanation:
                      'That would be the size of an include/exclude search space (like subsets), not the number of full orderings of n items.',
                  },
                  {
                    id: 'c',
                    label: 'O(n²)',
                    correct: false,
                    explanation:
                      'This vastly undercounts the number of distinct permutations, which grows factorially, not quadratically.',
                  },
                  {
                    id: 'd',
                    label: 'O(n log n)',
                    correct: false,
                    explanation:
                      "That's the complexity of sorting — generating every permutation is a much larger search space than that.",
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
                  'A backtracking solution for subsets tries including or excluding each of n elements. What is the time complexity?',
                explanation: 'Two choices per element, across n elements, multiplies out to 2ⁿ.',
                options: [
                  {
                    id: 'a',
                    label: 'O(2ⁿ)',
                    correct: true,
                    explanation:
                      'Each of the n elements has two choices (include or exclude), so the total number of subsets explored is 2ⁿ.',
                  },
                  {
                    id: 'b',
                    label: 'O(n!)',
                    correct: false,
                    explanation:
                      'Factorial growth corresponds to counting full orderings (permutations), not independent include/exclude choices.',
                  },
                  {
                    id: 'c',
                    label: 'O(n²)',
                    correct: false,
                    explanation:
                      'This vastly undercounts the number of distinct subsets, which grows exponentially, not quadratically.',
                  },
                  {
                    id: 'd',
                    label: 'O(n)',
                    correct: false,
                    explanation:
                      'There are exponentially many subsets of a set of size n, not a number that just grows linearly with n.',
                  },
                ],
                solutions: null,
              },
            ],
          },
          {
            orderIndex: 3,
            kind: 'quiz',
            title: 'Implementing Backtracking',
            questions: [
              {
                type: 'fill_blank',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: 'LC 78',
                prompt: 'Complete the backtracking solution for generating all subsets.',
                explanation:
                  "After exploring with the element included, remove it (undo) before trying the next candidate — that's the 'backtrack' step.",
                options: null,
                solutions: {
                  python: {
                    code: `def subsets(nums):
    result = []
    def backtrack(start, current):
        result.append(current[:])
        for i in range(start, len(nums)):
            current.append(nums[i])
            backtrack(i + 1, current)
            {{blank_1}}
    backtrack(0, [])
    return result`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'current.pop()',
                        distractors: ['current.append(nums[i])', 'return', 'current.pop(0)'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 2,
                difficulty: 'medium',
                leetcodeRef: 'LC 46',
                prompt: 'Complete the backtracking solution for generating all permutations.',
                explanation:
                  'Removing the just-tried element from current after recursing lets the loop try the next candidate in its place.',
                options: null,
                solutions: {
                  python: {
                    code: `def permute(nums):
    result = []
    def backtrack(current, remaining):
        if not remaining:
            result.append(current[:])
            return
        for i in range(len(remaining)):
            current.append(remaining[i])
            backtrack(current, remaining[:i] + remaining[i + 1:])
            {{blank_1}}
    backtrack([], nums)
    return result`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'current.pop()',
                        distractors: ['current.append(remaining[i])', 'return', 'remaining.pop()'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 3,
                difficulty: 'medium',
                leetcodeRef: 'LC 39',
                prompt: 'Complete the backtracking solution for Combination Sum.',
                explanation:
                  'Undoing the last addition after recursing is what lets the loop try the next candidate instead.',
                options: null,
                solutions: {
                  python: {
                    code: `def combination_sum(candidates, target):
    result = []
    def backtrack(start, current, remaining):
        if remaining == 0:
            result.append(current[:])
            return
        if remaining < 0:
            return
        for i in range(start, len(candidates)):
            current.append(candidates[i])
            backtrack(i, current, remaining - candidates[i])
            {{blank_1}}
    backtrack(0, [], target)
    return result`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'current.pop()',
                        distractors: ['current.append(candidates[i])', 'return', 'start += 1'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 4,
                difficulty: 'hard',
                leetcodeRef: 'LC 51',
                prompt: 'Complete the N-Queens backtracking solution (column and diagonal tracking).',
                explanation:
                  "Every set that was added before recursing has to be cleaned up afterward, or later placements would incorrectly think those diagonals are still occupied.",
                options: null,
                solutions: {
                  python: {
                    code: `def solve_n_queens(n):
    count = 0
    cols = set()
    diag1 = set()
    diag2 = set()

    def backtrack(row):
        nonlocal count
        if row == n:
            count += 1
            return
        for col in range(n):
            if col in cols or (row - col) in diag1 or (row + col) in diag2:
                continue
            cols.add(col)
            diag1.add(row - col)
            diag2.add(row + col)
            backtrack(row + 1)
            cols.remove(col)
            {{blank_1}}
            diag2.remove(row + col)
    backtrack(0)
    return count`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'diag1.remove(row - col)',
                        distractors: ['diag1.add(row - col)', 'diag2.remove(row - col)', 'cols.remove(row)'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 5,
                difficulty: 'medium',
                leetcodeRef: 'LC 79',
                prompt: 'Complete the Word Search backtracking solution.',
                explanation:
                  "Restoring the original character after exploring all four directions un-marks the cell so other paths can still use it.",
                options: null,
                solutions: {
                  python: {
                    code: `def exist(board, word):
    rows, cols = len(board), len(board[0])

    def backtrack(r, c, i):
        if i == len(word):
            return True
        if r < 0 or c < 0 or r >= rows or c >= cols or board[r][c] != word[i]:
            return False
        temp = board[r][c]
        board[r][c] = '#'
        found = (backtrack(r + 1, c, i + 1) or backtrack(r - 1, c, i + 1) or
                 backtrack(r, c + 1, i + 1) or backtrack(r, c - 1, i + 1))
        board[r][c] = {{blank_1}}
        return found

    return any(backtrack(r, c, 0) for r in range(rows) for c in range(cols))`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'temp',
                        distractors: ["'#'", 'word[i]', 'None'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'pattern_recognition',
                orderIndex: 6,
                difficulty: 'medium',
                leetcodeRef: 'LC 22',
                prompt: 'You need to generate every valid combination of n pairs of parentheses. Pattern?',
                explanation:
                  'Validity depends on the whole path built so far, which is why you try, recurse, and undo characters.',
                options: [
                  {
                    id: 'a',
                    label: 'Backtracking',
                    correct: true,
                    explanation:
                      "Build the string one character at a time, only adding a '(' if you have some left and a ')' if it wouldn't make the string invalid, undoing each choice as you backtrack.",
                  },
                  {
                    id: 'b',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      'DP can build valid combinations from smaller valid combinations too, but the direct approach of trying and undoing choices is backtracking.',
                  },
                  {
                    id: 'c',
                    label: 'Greedy',
                    correct: false,
                    explanation:
                      "There's no single always-correct next character — validity depends on the full path so far, so you need to explore and backtrack.",
                  },
                  {
                    id: 'd',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      "There's no contiguous window over an existing sequence — you're constructing new strings choice by choice.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 7,
                difficulty: 'medium',
                leetcodeRef: 'LC 17',
                prompt:
                  'Given a string of digits, you need every possible letter combination the digits could represent (like an old phone keypad). Pattern?',
                explanation:
                  'Picking one letter per digit and undoing the choice to try the next is a direct backtracking shape.',
                options: [
                  {
                    id: 'a',
                    label: 'Backtracking',
                    correct: true,
                    explanation:
                      'Pick one letter for the current digit, recurse to the next digit, and undo the choice to try the next letter for the current digit.',
                  },
                  {
                    id: 'b',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      "There's no overlapping optimal-subproblem structure — you need to enumerate every combination explicitly.",
                  },
                  {
                    id: 'c',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      "There's no contiguous range over an array — you're branching over letter choices per digit.",
                  },
                  {
                    id: 'd',
                    label: 'Two Pointers',
                    correct: false,
                    explanation:
                      "There's no pair of positions converging — you're exploring combinations by trying and undoing choices digit by digit.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 8,
                difficulty: 'medium',
                leetcodeRef: 'LC 51',
                prompt:
                  'A backtracking solution for N-Queens places one queen per row, in a column not already used by a previous row (ignoring diagonal conflicts for this estimate). Modeled this way, what is the size of the raw search space before any pruning?',
                explanation:
                  'With one queen per row and no repeated columns, this is exactly the number of ways to assign n distinct columns to n rows.',
                options: [
                  {
                    id: 'a',
                    label: 'O(n!)',
                    correct: true,
                    explanation:
                      'With one queen per row and no column repeats, the raw search space is the number of ways to assign n distinct columns to n rows — exactly n! arrangements, before diagonal pruning cuts many of them out.',
                  },
                  {
                    id: 'b',
                    label: 'O(nⁿ)',
                    correct: false,
                    explanation:
                      'That would be the size of the search space if queens could repeat columns (n independent choices per row) — the distinct-column constraint reduces it to n!.',
                  },
                  {
                    id: 'c',
                    label: 'O(2ⁿ)',
                    correct: false,
                    explanation:
                      "That's the size of a subset-style search space (include/exclude each of n items), not a per-row column assignment problem.",
                  },
                  {
                    id: 'd',
                    label: 'O(n²)',
                    correct: false,
                    explanation:
                      'That is just the size of the board, not the number of ways to place queens on it.',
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
    slug: 'heap-top-k',
    name: 'Heap / Top-K Elements',
    track: 'dsa',
    orderIndex: 9,
    description:
      'Maintain a size-bounded heap to efficiently track the k largest, smallest, or most frequent elements without fully sorting the input.',
    units: [
      {
        orderIndex: 1,
        name: 'Heap Basics',
        lessons: [
          {
            orderIndex: 1,
            kind: 'concept',
            title: 'What Is Heap / Top-K?',
            questions: [
              {
                type: 'concept_slide',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "A heap is a tree-shaped structure that always keeps its smallest (or largest) element instantly accessible at the top, without ever fully sorting the rest of the data.",
                explanation: 'The best element is always on top, ready in O(1) — everything else stays unsorted.',
                options: null,
                solutions: null,
                diagram: {
                  kind: 'array_pointers',
                  values: [3, 9, 6, 21, 14, 8],
                  pointers: [{ label: 'top', index: 0 }],
                },
              },
              {
                type: 'concept_slide',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "To keep only the k largest elements you've seen so far, keep a min-heap of size k: whenever a new element beats the smallest one in the heap, kick that smallest one out and let the new one in. The heap's top is always the weakest of your current \"top k,\" cheap to check and cheap to evict.",
                explanation: 'For top-k largest, a min-heap of size k lets you evict the weakest contender in one step.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 3,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Adding or removing an element from a heap costs O(log n), because the heap only has to fix a single path from top to bottom, not re-sort everything. That's what makes tracking the top k of a huge, constantly-changing stream of n elements cost O(n log k) instead of sorting the whole thing at O(n log n).",
                explanation: 'A heap update only fixes one root-to-leaf path, so it stays cheap even as data streams in.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 4,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Reach for a heap when a problem asks for the \"k largest/smallest,\" \"k most frequent,\" or needs to repeatedly pull the current best item while more items keep arriving, streaming data, a priority queue of tasks, or merging several sorted lists.",
                explanation: '"Top k" or "repeatedly pull the best while more arrive" both point straight at a heap.',
                options: null,
                solutions: null,
                diagram: null,
              },
            ],
          },
          {
            orderIndex: 2,
            kind: 'quiz',
            title: 'Spotting the Pattern',
            questions: [
              {
                type: 'pattern_recognition',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: 'LC 215',
                prompt:
                  'You need to repeatedly find the kth largest element efficiently, better than fully sorting each time. Pattern?',
                explanation:
                  'A size-bounded heap keeps exactly the k best candidates without needing to sort everything.',
                options: [
                  {
                    id: 'a',
                    label: 'Heap (Top-K)',
                    correct: true,
                    explanation:
                      'Maintain a min-heap of size k; the smallest element in that heap is always the kth largest overall, updating in O(log k) per insertion.',
                  },
                  {
                    id: 'b',
                    label: 'Sorting',
                    correct: false,
                    explanation:
                      'Sorting the whole array works but costs O(n log n) every time — a size-k heap keeps a running answer in less overall work when queried repeatedly.',
                  },
                  {
                    id: 'c',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      "There's no sorted range with a simple feasibility check here — you need to track the k largest values seen so far.",
                  },
                  {
                    id: 'd',
                    label: 'Two Pointers',
                    correct: false,
                    explanation:
                      "There's no pair of positions converging — you're maintaining a running set of the top k values.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 2,
                difficulty: 'medium',
                leetcodeRef: 'LC 347',
                prompt: 'You need the k most frequent elements in an array. Pattern?',
                explanation: 'A frequency count feeding a size-k heap is the standard top-k-by-frequency approach.',
                options: [
                  {
                    id: 'a',
                    label: 'Heap (Top-K)',
                    correct: true,
                    explanation:
                      'Count frequencies, then use a heap of size k to keep only the k most frequent elements seen so far.',
                  },
                  {
                    id: 'b',
                    label: 'Sorting',
                    correct: false,
                    explanation:
                      'Sorting all elements by frequency works but costs more than necessary — a size-k heap avoids fully sorting everything.',
                  },
                  {
                    id: 'c',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      "There's no overlapping subproblem here — you're selecting the top k values from a frequency count.",
                  },
                  {
                    id: 'd',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      "There's no contiguous range being tracked — you're selecting the most frequent values across the entire array.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 3,
                difficulty: 'medium',
                leetcodeRef: 'LC 23',
                prompt: 'You need to merge k sorted linked lists into one sorted list. Pattern?',
                explanation:
                  'Repeatedly picking the smallest of several current candidates is exactly what a heap is built for.',
                options: [
                  {
                    id: 'a',
                    label: 'Heap',
                    correct: true,
                    explanation:
                      "Keep the current head of each list in a min-heap; repeatedly pop the smallest, append it to the result, and push that list's next node.",
                  },
                  {
                    id: 'b',
                    label: 'Two Pointers (converging)',
                    correct: false,
                    explanation:
                      'Two pointers work for merging exactly two sorted lists, but with k lists you need to track the smallest of k current candidates at once — that is what a heap is for.',
                  },
                  {
                    id: 'c',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      "There's no overlapping subproblem structure here — you're repeatedly selecting the smallest of several current candidates.",
                  },
                  {
                    id: 'd',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      "There's no single sorted range to search — you're merging multiple already-sorted sequences together.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 4,
                difficulty: 'medium',
                leetcodeRef: 'LC 973',
                prompt: 'You need the k points closest to the origin from a list of points. Pattern?',
                explanation:
                  'A max-heap of size k, evicting the current farthest point, keeps exactly the k closest seen so far.',
                options: [
                  {
                    id: 'a',
                    label: 'Heap (Top-K)',
                    correct: true,
                    explanation:
                      "Maintain a max-heap of size k by distance; if a new point is closer than the heap's current farthest, swap it in.",
                  },
                  {
                    id: 'b',
                    label: 'Sorting',
                    correct: false,
                    explanation:
                      'Sorting all points by distance works but does more work than necessary when you only need the closest k — a size-k heap avoids sorting the rest.',
                  },
                  {
                    id: 'c',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      "There's no sorted range with a monotonic feasibility check — you're tracking the k smallest distances seen so far.",
                  },
                  {
                    id: 'd',
                    label: 'Sliding Window',
                    correct: false,
                    explanation:
                      "There's no contiguous range over an array — you're selecting points based on a computed distance value, not position.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 5,
                difficulty: 'hard',
                leetcodeRef: 'LC 295',
                prompt:
                  'You need to support adding numbers one at a time and finding the median efficiently at any point. Pattern?',
                explanation:
                  'Splitting the data into two balanced halves via two heaps gives O(log n) inserts and O(1) median lookups.',
                options: [
                  {
                    id: 'a',
                    label: 'Two Heaps',
                    correct: true,
                    explanation:
                      'Maintain a max-heap for the lower half and a min-heap for the upper half, keeping them balanced — the median is then at the top of one or both heaps.',
                  },
                  {
                    id: 'b',
                    label: 'Sorting',
                    correct: false,
                    explanation:
                      'Re-sorting after every insertion works but costs O(n log n) each time — two balanced heaps keep insertion and median lookup much cheaper.',
                  },
                  {
                    id: 'c',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      'Binary search could find an insertion point in a sorted structure, but maintaining that sorted structure on every insert is the expensive part — two heaps avoid full re-sorting.',
                  },
                  {
                    id: 'd',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      "There's no overlapping subproblem here — you're maintaining a running structure that supports efficient median queries.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'complexity',
                orderIndex: 6,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt:
                  'You maintain a heap of size k while scanning through n elements, doing a push/pop on the heap for each. What is the overall time complexity?',
                explanation: 'Each of n elements costs O(log k), the height of the size-k heap.',
                options: [
                  {
                    id: 'a',
                    label: 'O(n log k)',
                    correct: true,
                    explanation:
                      'Each of the n elements triggers a heap operation costing O(log k) (since the heap never grows beyond size k), giving O(n log k) overall.',
                  },
                  {
                    id: 'b',
                    label: 'O(n log n)',
                    correct: false,
                    explanation:
                      'That would be the cost of sorting the entire input — keeping the heap bounded to size k is specifically what avoids that.',
                  },
                  {
                    id: 'c',
                    label: 'O(n * k)',
                    correct: false,
                    explanation:
                      "That would be the cost of comparing each element against all k current heap elements directly, rather than using the heap's O(log k) structure.",
                  },
                  {
                    id: 'd',
                    label: 'O(n)',
                    correct: false,
                    explanation:
                      'This ignores the cost of maintaining the heap altogether, which is not constant time per operation.',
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
                  'A min-heap (binary heap) of size k is kept in memory while scanning a much larger input of size n. What is the space complexity?',
                explanation: 'The heap only ever grows to hold k elements, independent of n.',
                options: [
                  {
                    id: 'a',
                    label: 'O(k)',
                    correct: true,
                    explanation:
                      'The heap only ever holds k elements, regardless of how large the input being scanned is.',
                  },
                  {
                    id: 'b',
                    label: 'O(n)',
                    correct: false,
                    explanation:
                      'That would be the cost of storing the entire input — the whole point of a size-k heap is to avoid that.',
                  },
                  {
                    id: 'c',
                    label: 'O(log k)',
                    correct: false,
                    explanation:
                      'Logarithmic space would relate to recursion depth or heap height, not the number of elements actually stored.',
                  },
                  {
                    id: 'd',
                    label: 'O(1)',
                    correct: false,
                    explanation:
                      'The heap does grow to hold k elements — that is not constant regardless of k.',
                  },
                ],
                solutions: null,
              },
            ],
          },
          {
            orderIndex: 3,
            kind: 'quiz',
            title: 'Implementing Heaps',
            questions: [
              {
                type: 'fill_blank',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: 'LC 215',
                prompt: 'Complete the min-heap-of-size-k solution for the kth largest element.',
                explanation:
                  "Once the heap grows past size k, pop the smallest element to discard it — what's left is always the k largest values seen so far, with the kth largest at the top.",
                options: null,
                solutions: {
                  python: {
                    code: `import heapq

def find_kth_largest(nums, k):
    heap = []
    for num in nums:
        heapq.heappush(heap, num)
        if len(heap) > k:
            {{blank_1}}
    return heap[0]`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'heapq.heappop(heap)',
                        distractors: ['heapq.heappush(heap, num)', 'heap.pop()', 'heap.remove(num)'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 2,
                difficulty: 'medium',
                leetcodeRef: 'LC 347',
                prompt: 'Complete the top-k-frequent-elements solution using a heap.',
                explanation:
                  'Pushing (frequency, value) tuples lets the heap order by frequency automatically; keeping the heap size at k leaves exactly the k most frequent elements.',
                options: null,
                solutions: {
                  python: {
                    code: `import heapq
from collections import Counter

def top_k_frequent(nums, k):
    counts = Counter(nums)
    heap = []
    for num, freq in counts.items():
        heapq.heappush(heap, (freq, num))
        if len(heap) > k:
            heapq.heappop(heap)
    return [num for freq, num in {{blank_1}}]`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'heap',
                        distractors: ['counts', 'nums', 'sorted(heap)'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 3,
                difficulty: 'medium',
                leetcodeRef: 'LC 23',
                prompt: 'Complete the merge-k-sorted-lists solution using a heap.',
                explanation:
                  "After popping the smallest current head, push that same list's next node into the heap so it stays in the running for the next-smallest pick.",
                options: null,
                solutions: {
                  python: {
                    code: `import heapq

def merge_k_lists(lists):
    heap = []
    for i, node in enumerate(lists):
        if node:
            heapq.heappush(heap, (node.val, i, node))

    dummy = tail = ListNode()
    while heap:
        val, i, node = heapq.heappop(heap)
        tail.next = node
        tail = tail.next
        if node.next:
            heapq.heappush(heap, (node.next.val, i, {{blank_1}}))
    return dummy.next`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'node.next',
                        distractors: ['node', 'node.next.next', 'dummy'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 4,
                difficulty: 'medium',
                leetcodeRef: 'LC 973',
                prompt: 'Complete the k-closest-points solution using a negated max-heap of size k.',
                explanation:
                  "Negating the distance turns Python's min-heap into an effective max-heap by distance, so popping removes the current farthest point once the heap exceeds size k.",
                options: null,
                solutions: {
                  python: {
                    code: `import heapq

def k_closest(points, k):
    heap = []
    for x, y in points:
        dist = x * x + y * y
        heapq.heappush(heap, (-dist, x, y))
        if len(heap) > k:
            {{blank_1}}
    return [(x, y) for _, x, y in heap]`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'heapq.heappop(heap)',
                        distractors: ['heapq.heappush(heap, (x, y))', 'heap.pop()', 'heap.remove((x,y))'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 5,
                difficulty: 'hard',
                leetcodeRef: 'LC 295',
                prompt: 'Complete the two-heap median-finder solution.',
                explanation:
                  'The small heap stores negated values to act as a max-heap; when it holds the extra middle element, negating its top gives the true median value.',
                options: null,
                solutions: {
                  python: {
                    code: `import heapq

class MedianFinder:
    def __init__(self):
        self.small = []  # max-heap (negated)
        self.large = []  # min-heap

    def add_num(self, num):
        heapq.heappush(self.small, -num)
        heapq.heappush(self.large, -heapq.heappop(self.small))
        if len(self.large) > len(self.small):
            heapq.heappush(self.small, -heapq.heappop(self.large))

    def find_median(self):
        if len(self.small) > len(self.large):
            return {{blank_1}}
        return (-self.small[0] + self.large[0]) / 2`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: '-self.small[0]',
                        distractors: ['self.small[0]', 'self.large[0]', '-self.large[0]'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'pattern_recognition',
                orderIndex: 6,
                difficulty: 'medium',
                leetcodeRef: 'LC 703',
                prompt:
                  'You need to support repeatedly adding numbers to a stream and always being able to report the current kth largest. Pattern?',
                explanation: 'A persistent size-k heap across the whole stream updates the answer incrementally.',
                options: [
                  {
                    id: 'a',
                    label: 'Heap (Top-K)',
                    correct: true,
                    explanation:
                      'Maintain a min-heap of size k across the whole stream; the top of the heap is always the current kth largest after each addition.',
                  },
                  {
                    id: 'b',
                    label: 'Sorting',
                    correct: false,
                    explanation:
                      're-sorting the whole stream after every addition works but is far more expensive than maintaining a size-k heap incrementally.',
                  },
                  {
                    id: 'c',
                    label: 'Binary Search',
                    correct: false,
                    explanation:
                      'There is no static sorted array to search — the data arrives incrementally and the running answer must update as it does.',
                  },
                  {
                    id: 'd',
                    label: 'Two Pointers',
                    correct: false,
                    explanation:
                      "There's no pair of positions converging — you're maintaining a running top-k set as new values arrive.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 7,
                difficulty: 'medium',
                leetcodeRef: 'LC 692',
                prompt: 'You need the k most frequent words in a list, with ties broken alphabetically. Pattern?',
                explanation:
                  'A heap ordered by (frequency, word) naturally handles both the ranking and the tie-break rule.',
                options: [
                  {
                    id: 'a',
                    label: 'Heap (Top-K)',
                    correct: true,
                    explanation:
                      'Count frequencies, then use a heap ordered by (frequency, word) to keep the k best candidates, with the tie-breaking rule built into the comparison.',
                  },
                  {
                    id: 'b',
                    label: 'Sorting',
                    correct: false,
                    explanation:
                      'Sorting all words by frequency and then alphabetically works, but a size-k heap avoids fully sorting words outside the top k.',
                  },
                  {
                    id: 'c',
                    label: 'Backtracking',
                    correct: false,
                    explanation:
                      "There's no branching set of choices to explore and undo — you're selecting the top k values from a frequency count with a tie-break rule.",
                  },
                  {
                    id: 'd',
                    label: 'Dynamic Programming',
                    correct: false,
                    explanation:
                      "There's no overlapping subproblem here — you're selecting the top k frequent words directly from counted frequencies.",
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
                  'You maintain two balanced heaps (each up to size n/2) while processing a stream of n numbers, doing a heap operation for each. What is the overall time complexity?',
                explanation: 'Each of n insertions costs O(log n) to keep the heaps balanced.',
                options: [
                  {
                    id: 'a',
                    label: 'O(n log n)',
                    correct: true,
                    explanation:
                      'Each of the n insertions costs O(log n) to maintain the heaps, so the total across the whole stream is O(n log n).',
                  },
                  {
                    id: 'b',
                    label: 'O(n)',
                    correct: false,
                    explanation:
                      'This ignores the cost of maintaining heap order on every insertion, which is logarithmic, not constant.',
                  },
                  {
                    id: 'c',
                    label: 'O(n²)',
                    correct: false,
                    explanation:
                      'That would be the cost of a naive re-sort or re-scan after every single insertion — heaps avoid that with logarithmic updates.',
                  },
                  {
                    id: 'd',
                    label: 'O(log n)',
                    correct: false,
                    explanation:
                      'This only accounts for a single insertion, not the full stream of n insertions.',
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
    slug: 'os-processes-memory',
    name: 'OS: Processes & Memory',
    track: 'os',
    orderIndex: 1,
    description:
      'The operating-systems fundamentals that come up in interviews: processes vs. threads, virtual memory, and how programs actually run on a machine.',
    units: [
      {
        orderIndex: 1,
        name: 'Processes & Memory',
        lessons: [
          {
            orderIndex: 1,
            kind: 'concept',
            title: 'What Are Processes & Memory?',
            questions: [
              {
                type: 'concept_slide',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "A process is a running program with its own private chunk of memory, files, and resources. A thread is a unit of execution that lives inside a process, threads within the same process share that process's memory, which is what makes them lighter-weight but also riskier to coordinate.",
                explanation: 'Processes get isolated memory; threads inside one process share it.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Switching between processes is expensive, the OS has to save and reload an entire memory context, while switching between threads in the same process is cheap, since the memory doesn't need to move. That trade-off is why a web server might use many threads instead of many processes to handle concurrent requests.",
                explanation: 'Process switches reload memory context; thread switches inside one process don’t.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 3,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Virtual memory gives every process the illusion that it has the whole machine's memory to itself, addresses a program uses (virtual addresses) get translated by the OS and hardware into real physical memory locations behind the scenes. This is what lets two programs both think they own memory address 0x1000 without actually colliding.",
                explanation: 'Virtual addresses are translated to real physical memory, so processes never collide.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 4,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "This translation also enables paging: memory is split into fixed-size chunks (pages), and only the pages a program is actively using need to sit in physical RAM. Pages it isn't using right now can be swapped out to disk, which is how a machine can run programs that, combined, want more memory than it physically has.",
                explanation: 'Paging lets inactive memory get swapped to disk, so total demand can exceed physical RAM.',
                options: null,
                solutions: null,
                diagram: null,
              },
            ],
          },
          {
            orderIndex: 2,
            kind: 'quiz',
            title: 'Processes & Memory Basics',
            questions: [
              {
                type: 'pattern_recognition',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  'A program is loaded into memory and begins executing. What do we call this running instance of the program?',
                explanation:
                  "A process is the OS's fundamental unit of a running program, with its own isolated resources.",
                options: [
                  {
                    id: 'a',
                    label: 'A process',
                    correct: true,
                    explanation:
                      'A process is a running instance of a program, with its own memory space, resources, and execution state.',
                  },
                  {
                    id: 'b',
                    label: 'A thread',
                    correct: false,
                    explanation:
                      'A thread is a unit of execution within a process — a process can contain multiple threads sharing the same memory space.',
                  },
                  {
                    id: 'c',
                    label: 'A thread pool',
                    correct: false,
                    explanation:
                      'A thread pool is a set of reusable worker threads managed together, not the term for a single running program instance.',
                  },
                  {
                    id: 'd',
                    label: 'A kernel module',
                    correct: false,
                    explanation:
                      "A kernel module extends the operating system's kernel itself, not a running user program.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  'Multiple threads within the same process want to run concurrently. What do they share by default?',
                explanation:
                  'Shared memory is exactly what makes threads lighter-weight than separate processes.',
                options: [
                  {
                    id: 'a',
                    label: 'The same memory address space',
                    correct: true,
                    explanation:
                      'Threads within a process share the same memory space (heap, global variables, open files), which is what makes them lightweight compared to processes.',
                  },
                  {
                    id: 'b',
                    label: 'Separate memory address spaces',
                    correct: false,
                    explanation:
                      'Separate memory address spaces is what distinguishes different processes from each other, not threads within the same process.',
                  },
                  {
                    id: 'c',
                    label: 'Nothing — threads are fully isolated',
                    correct: false,
                    explanation:
                      'Full isolation describes separate processes, not threads, which specifically share their memory space by design.',
                  },
                  {
                    id: 'd',
                    label: 'Separate copies of the entire program',
                    correct: false,
                    explanation:
                      "Threads don't duplicate the program's memory — they run within the same process's existing memory.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 3,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "A process tries to access memory it doesn't own or hasn't been allocated. What typically happens?",
                explanation: 'The OS enforces memory protection between processes to prevent this kind of access.',
                options: [
                  {
                    id: 'a',
                    label: 'A segmentation fault (crash)',
                    correct: true,
                    explanation:
                      "The OS's memory protection detects the invalid access and terminates the process with a segmentation fault, protecting other processes and the kernel.",
                  },
                  {
                    id: 'b',
                    label: 'The OS silently allocates it',
                    correct: false,
                    explanation:
                      "The OS doesn't silently grant unauthorized memory access — that would break the isolation between processes.",
                  },
                  {
                    id: 'c',
                    label: 'It reads back all zeros with no error',
                    correct: false,
                    explanation:
                      'Invalid memory access is caught and reported as a fault, not silently returned as zeroed data.',
                  },
                  {
                    id: 'd',
                    label: 'It pauses until that memory is freed elsewhere',
                    correct: false,
                    explanation:
                      "This describes waiting for a resource, which is different from an outright invalid memory access, which is rejected immediately.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 4,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt: 'What is the purpose of virtual memory?',
                explanation:
                  'Virtual memory decouples the addresses a program sees from the actual physical layout of RAM.',
                options: [
                  {
                    id: 'a',
                    label:
                      'Give each process the illusion of a large, contiguous, private address space, independent of physical RAM layout',
                    correct: true,
                    explanation:
                      "Virtual memory maps each process's logical addresses to physical RAM (or disk), giving isolation and simplifying the programming model.",
                  },
                  {
                    id: 'b',
                    label: "Make the CPU's clock run faster",
                    correct: false,
                    explanation:
                      'Virtual memory is about address space management, not CPU clock speed.',
                  },
                  {
                    id: 'c',
                    label: "Store the file system's directory structure",
                    correct: false,
                    explanation:
                      'That describes file system metadata, a different OS subsystem from virtual memory management.',
                  },
                  {
                    id: 'd',
                    label:
                      'Allow multiple processes to share the exact same physical memory addresses without protection',
                    correct: false,
                    explanation:
                      'Virtual memory specifically provides isolation between processes, not unrestricted shared access to the same physical addresses.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 5,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt: 'A system runs out of physical RAM. What can the OS do to keep processes running?',
                explanation: 'Swapping moves less-active memory to disk to free up physical RAM.',
                options: [
                  {
                    id: 'a',
                    label: 'Swap (page) some memory out to disk',
                    correct: true,
                    explanation:
                      'The OS can move less-recently-used memory pages to disk (swap space), freeing physical RAM for active use — at the cost of slower access if that data is needed again.',
                  },
                  {
                    id: 'b',
                    label: 'Immediately terminate the process',
                    correct: false,
                    explanation:
                      "Termination is a last resort, not the OS's first response to memory pressure — swapping is tried first.",
                  },
                  {
                    id: 'c',
                    label: 'Ignore the memory request silently',
                    correct: false,
                    explanation:
                      "The OS actively manages memory pressure through paging rather than silently ignoring allocation requests.",
                  },
                  {
                    id: 'd',
                    label: "Shrink the CPU's clock speed",
                    correct: false,
                    explanation:
                      'CPU clock speed is unrelated to how the OS manages physical memory pressure.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 6,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt: "What's the key difference between a program's stack and heap memory?",
                explanation:
                  'The stack is for automatic, scoped storage; the heap is for storage that outlives a single function call.',
                options: [
                  {
                    id: 'a',
                    label:
                      'The stack stores function call frames and local variables with automatic, LIFO cleanup; the heap stores dynamically allocated memory that persists until explicitly freed',
                    correct: true,
                    explanation:
                      'This is exactly the distinction — the stack unwinds automatically as functions return, while heap memory sticks around until it is explicitly freed (or garbage collected).',
                  },
                  {
                    id: 'b',
                    label: 'The stack is always slower to access than the heap',
                    correct: false,
                    explanation:
                      'In practice the stack is typically faster to allocate from than the heap, not slower — but the defining difference is lifetime and management, not raw speed.',
                  },
                  {
                    id: 'c',
                    label: 'The heap is used only by the operating system, never by user programs',
                    correct: false,
                    explanation:
                      'User programs routinely allocate heap memory (e.g. via malloc or an object constructor) — it is not OS-exclusive.',
                  },
                  {
                    id: 'd',
                    label: 'There is no meaningful difference between them',
                    correct: false,
                    explanation:
                      'They serve genuinely different purposes: automatic scoped storage (stack) versus long-lived dynamic storage (heap).',
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 7,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt: 'Two separate processes need to exchange data. Which of these is a valid way for them to do it?',
                explanation:
                  "Because processes don't share memory, the OS has to provide explicit channels for them to communicate.",
                options: [
                  {
                    id: 'a',
                    label: 'Pipes, message queues, or shared memory segments provided by the OS',
                    correct: true,
                    explanation:
                      'Because processes have separate memory spaces, they need OS-provided mechanisms like pipes, message queues, sockets, or shared memory segments to exchange data.',
                  },
                  {
                    id: 'b',
                    label: "Directly reading each other's stack variables",
                    correct: false,
                    explanation:
                      "Separate processes have isolated memory spaces — one process cannot directly read another's stack without an OS-provided mechanism.",
                  },
                  {
                    id: 'c',
                    label: "Directly calling each other's in-memory functions",
                    correct: false,
                    explanation:
                      'A process cannot invoke a function living in another process\'s isolated address space without going through the OS.',
                  },
                  {
                    id: 'd',
                    label: 'They cannot communicate under any circumstances',
                    correct: false,
                    explanation:
                      'Inter-process communication is a well-supported OS feature, not an impossibility.',
                  },
                ],
                solutions: null,
              },
            ],
          },
          {
            orderIndex: 3,
            kind: 'quiz',
            title: 'Memory & Processes in Practice',
            questions: [
              {
                type: 'fill_blank',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt: 'Complete the code so a shared counter is safely incremented from multiple threads.',
                explanation:
                  'Acquiring the same lock object before modifying shared state ensures only one thread can increment the counter at a time, preventing a race condition.',
                options: null,
                solutions: {
                  python: {
                    code: `import threading

counter = 0
lock = threading.Lock()

def increment():
    global counter
    for _ in range(100000):
        with {{blank_1}}:
            counter += 1`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'lock',
                        distractors: ['threading.Lock()', 'counter', 'None'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 2,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt: 'Complete the code that distinguishes parent and child process after forking.',
                explanation:
                  "os.fork() returns 0 in the newly created child process, and the child's actual process ID in the parent process — this is how the same code path can distinguish which process it's running in.",
                options: null,
                solutions: {
                  python: {
                    code: `import os

pid = os.fork()
if pid == {{blank_1}}:
    print("This is the child process")
else:
    print(f"This is the parent process, child pid is {pid}")`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: '0',
                        distractors: ['1', '-1', 'None'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 3,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt: 'Complete the thread-safe producer/consumer code using a Queue.',
                explanation:
                  "A thread-safe Queue's get() method blocks until an item is available, safely handing off data between producer and consumer threads without a manual lock.",
                options: null,
                solutions: {
                  python: {
                    code: `import queue

q = queue.Queue()

def producer():
    for i in range(5):
        q.put(i)

def consumer():
    while True:
        item = {{blank_1}}
        if item is None:
            break
        print(item)`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'q.get()',
                        distractors: ['q.put()', 'q.pop()', 'q[0]'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 4,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt: 'Complete the code so both tasks acquire shared locks in a consistent order, avoiding deadlock.',
                explanation:
                  'Deadlock from circular waiting is avoided when every thread acquires shared locks in the same consistent order — here, always lock_a before lock_b.',
                options: null,
                solutions: {
                  python: {
                    code: `import threading

lock_a = threading.Lock()
lock_b = threading.Lock()

def task_1():
    with lock_a:
        with lock_b:
            do_work()

def task_2():
    # Always acquire in the same order as task_1 to avoid deadlock.
    with {{blank_1}}:
        with lock_b:
            do_work()`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'lock_a',
                        distractors: ['lock_b', 'threading.Lock()', 'lock_a, lock_b'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 5,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt: 'Complete the code so each worker process shares the same counter across process boundaries.',
                explanation:
                  'multiprocessing.Value creates a piece of memory shared across process boundaries — passing the Value object itself (not just its current value) lets each process read and modify the same shared memory.',
                options: null,
                solutions: {
                  python: {
                    code: `from multiprocessing import Process, Value

def add_one(shared_counter):
    shared_counter.value += 1

if __name__ == '__main__':
    counter = Value('i', 0)
    processes = [Process(target=add_one, args=({{blank_1}},)) for _ in range(4)]
    for p in processes:
        p.start()
    for p in processes:
        p.join()`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'counter',
                        distractors: ['counter.value', '0', "Value('i', 0)"],
                      },
                    ],
                  },
                },
              },
              {
                type: 'pattern_recognition',
                orderIndex: 6,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt:
                  'A process is waiting for a lock held by another process, which is in turn waiting for a lock held by the first process. What is this called?',
                explanation: 'A circular wait where nobody can proceed is the definition of deadlock.',
                options: [
                  {
                    id: 'a',
                    label: 'Deadlock',
                    correct: true,
                    explanation:
                      'Two (or more) processes each waiting on a resource held by the other, with neither able to proceed, is the definition of deadlock.',
                  },
                  {
                    id: 'b',
                    label: 'Starvation',
                    correct: false,
                    explanation:
                      'Starvation is when a process is repeatedly denied a resource it needs, not necessarily due to a circular wait.',
                  },
                  {
                    id: 'c',
                    label: 'Race condition',
                    correct: false,
                    explanation:
                      'A race condition is when the outcome depends on the timing of unsynchronized access, not on a circular waiting deadlock.',
                  },
                  {
                    id: 'd',
                    label: 'Thrashing',
                    correct: false,
                    explanation:
                      'Thrashing is when a system spends most of its time swapping memory pages instead of doing useful work, a different problem from deadlock.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 7,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt:
                  'A system is spending almost all its time swapping pages in and out of memory instead of executing processes. What is this called?',
                explanation: 'Excessive paging that crowds out real work is called thrashing.',
                options: [
                  {
                    id: 'a',
                    label: 'Thrashing',
                    correct: true,
                    explanation:
                      "Thrashing occurs when there's too little physical memory for the active working set, causing constant paging activity instead of real progress.",
                  },
                  {
                    id: 'b',
                    label: 'Deadlock',
                    correct: false,
                    explanation:
                      'Deadlock is processes stuck waiting on each other, not memory constantly being swapped in and out.',
                  },
                  {
                    id: 'c',
                    label: 'Starvation',
                    correct: false,
                    explanation:
                      'Starvation is a resource-access fairness problem, not specifically excessive memory paging.',
                  },
                  {
                    id: 'd',
                    label: 'Context switching',
                    correct: false,
                    explanation:
                      'Context switching is the normal act of the CPU switching between processes — thrashing specifically refers to excessive memory paging overhead.',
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
                  'A context switch between processes involves saving and restoring CPU registers and process state. Which of these is a direct cost of context switching?',
                explanation:
                  'The CPU time spent on the switch itself is time not spent running any process at all.',
                options: [
                  {
                    id: 'a',
                    label: 'CPU time spent saving/restoring state instead of running processes',
                    correct: true,
                    explanation:
                      "Every context switch has real overhead — the CPU cycles spent saving and restoring state are cycles not spent making progress on any process's actual work.",
                  },
                  {
                    id: 'b',
                    label: 'Permanent loss of the process\'s data',
                    correct: false,
                    explanation:
                      'A context switch preserves the process\'s state so it can resume correctly later — it does not lose its data.',
                  },
                  {
                    id: 'c',
                    label: 'Increased disk space usage',
                    correct: false,
                    explanation:
                      'Context switching is a CPU/memory-state operation, not something that consumes additional disk space.',
                  },
                  {
                    id: 'd',
                    label: 'No cost — context switches are effectively free',
                    correct: false,
                    explanation:
                      'Context switches have measurable overhead, which is why operating systems try to minimize unnecessary switching.',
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
    slug: 'os-concurrency-scheduling',
    name: 'OS: Concurrency & Scheduling',
    track: 'os',
    orderIndex: 2,
    description:
      'How operating systems coordinate multiple threads safely and decide which process runs next.',
    units: [
      {
        orderIndex: 1,
        name: 'Concurrency & Scheduling',
        lessons: [
          {
            orderIndex: 1,
            kind: 'concept',
            title: 'What Are Concurrency & Scheduling?',
            questions: [
              {
                type: 'concept_slide',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Concurrency means multiple threads make progress on overlapping time periods, whether or not they're literally running at the same instant. When two threads read and write the same shared data without coordination, you get a race condition, the final result depends on the unpredictable order the threads happened to run in.",
                explanation: 'A race condition is when uncoordinated shared access makes the outcome depend on timing luck.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "A lock (or mutex) fixes this by letting only one thread into a piece of code, a critical section, at a time. Any other thread that wants in has to wait until the lock is released, which guarantees shared data is only ever touched by one thread at once.",
                explanation: 'A lock lets only one thread touch shared data at a time; everyone else waits.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 3,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Locks introduce a new danger: deadlock. If thread A holds lock 1 and waits for lock 2, while thread B holds lock 2 and waits for lock 1, neither can ever proceed, they're stuck waiting on each other forever. Avoiding deadlock usually means always acquiring locks in the same, consistent order.",
                explanation: 'Deadlock is two threads each waiting on a lock the other one holds — a permanent standstill.',
                options: null,
                solutions: null,
                diagram: null,
              },
              {
                type: 'concept_slide',
                orderIndex: 4,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt:
                  "Separately, the OS scheduler decides which of many ready processes or threads actually gets the CPU next, and for how long. Different scheduling strategies trade off fairness, responsiveness, and throughput differently, for example, round-robin gives every process a small fixed time slice in turn, which keeps things responsive but isn't always the most efficient use of the CPU.",
                explanation: 'The scheduler picks who runs next; different strategies trade off fairness vs. efficiency.',
                options: null,
                solutions: null,
                diagram: null,
              },
            ],
          },
          {
            orderIndex: 2,
            kind: 'quiz',
            title: 'Concurrency & Scheduling Basics',
            questions: [
              {
                type: 'pattern_recognition',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt: 'Multiple threads increment a shared counter without any synchronization. What can go wrong?',
                explanation:
                  'Unsynchronized access to shared, mutable state is the definition of a race condition.',
                options: [
                  {
                    id: 'a',
                    label: 'A race condition, where updates can be lost or corrupted',
                    correct: true,
                    explanation:
                      "Two threads reading and writing the counter at overlapping times can overwrite each other's updates, silently losing increments.",
                  },
                  {
                    id: 'b',
                    label: 'Nothing — integer increments are always thread-safe',
                    correct: false,
                    explanation:
                      "Incrementing usually involves a read, add, and write as separate steps under the hood — those steps can interleave unsafely between threads.",
                  },
                  {
                    id: 'c',
                    label: 'The program will always crash immediately',
                    correct: false,
                    explanation:
                      "This kind of bug typically corrupts the result silently rather than crashing — that's part of what makes race conditions hard to catch.",
                  },
                  {
                    id: 'd',
                    label: 'The counter will automatically synchronize itself',
                    correct: false,
                    explanation:
                      'Shared variables do not self-synchronize — that is exactly what a lock or other synchronization primitive is needed for.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 2,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt: 'What is a mutex used for?',
                explanation: 'Mutual exclusion is exactly what "mutex" is short for.',
                options: [
                  {
                    id: 'a',
                    label: 'Ensuring only one thread can access a critical section of code at a time',
                    correct: true,
                    explanation:
                      'A mutex (mutual exclusion lock) is acquired before entering a critical section and released after, so only one thread can be inside at once.',
                  },
                  {
                    id: 'b',
                    label: 'Speeding up thread creation',
                    correct: false,
                    explanation:
                      'A mutex is a synchronization tool for safe shared access, not a mechanism for creating threads faster.',
                  },
                  {
                    id: 'c',
                    label: 'Allocating memory for a new process',
                    correct: false,
                    explanation:
                      'Memory allocation is handled separately by the OS or a memory allocator, not by a mutex.',
                  },
                  {
                    id: 'd',
                    label: 'Deciding which process runs next on the CPU',
                    correct: false,
                    explanation:
                      "That's the job of the CPU scheduler, a different OS component from a mutex.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 3,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt:
                  'A CPU scheduler gives every process a small, fair slice of CPU time before moving to the next one, cycling through repeatedly. What scheduling algorithm is this?',
                explanation: 'Cycling through processes with fixed time slices is the definition of Round Robin.',
                options: [
                  {
                    id: 'a',
                    label: 'Round Robin',
                    correct: true,
                    explanation:
                      'Round Robin gives each process a fixed time quantum in turn, cycling back to the start of the queue — a simple, fair way to share the CPU.',
                  },
                  {
                    id: 'b',
                    label: 'First-Come First-Served',
                    correct: false,
                    explanation:
                      'First-Come First-Served runs each process to completion in arrival order, without cycling through fixed time slices.',
                  },
                  {
                    id: 'c',
                    label: 'Shortest Job First',
                    correct: false,
                    explanation:
                      'Shortest Job First always picks the process with the smallest estimated run time next, not a fixed rotating time slice.',
                  },
                  {
                    id: 'd',
                    label: 'Priority Scheduling',
                    correct: false,
                    explanation:
                      "Priority scheduling picks the highest-priority process next, rather than cycling fairly through all processes.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 4,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt:
                  'A CPU scheduler always runs whichever ready process has the shortest estimated run time next. What scheduling algorithm is this?',
                explanation: 'This is the defining rule of Shortest Job First scheduling.',
                options: [
                  {
                    id: 'a',
                    label: 'Shortest Job First (SJF)',
                    correct: true,
                    explanation:
                      'SJF minimizes average waiting time by always running the process expected to finish quickest next.',
                  },
                  {
                    id: 'b',
                    label: 'Round Robin',
                    correct: false,
                    explanation:
                      'Round Robin gives every process the same fixed time slice in turn, regardless of how long each is estimated to take.',
                  },
                  {
                    id: 'c',
                    label: 'First-Come First-Served',
                    correct: false,
                    explanation:
                      'First-Come First-Served runs processes strictly in arrival order, not by estimated run time.',
                  },
                  {
                    id: 'd',
                    label: 'Multilevel Feedback Queue',
                    correct: false,
                    explanation:
                      "This is a more complex scheme that adjusts a process's priority over time — the simple 'always shortest next' rule described here is SJF.",
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 5,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt:
                  'A low-priority process never gets CPU time because higher-priority processes keep arriving. What is this called?',
                explanation: 'Indefinitely being denied a needed resource is the definition of starvation.',
                options: [
                  {
                    id: 'a',
                    label: 'Starvation',
                    correct: true,
                    explanation:
                      'Starvation is when a process is repeatedly passed over and never gets the resource (here, CPU time) it needs to make progress.',
                  },
                  {
                    id: 'b',
                    label: 'Deadlock',
                    correct: false,
                    explanation:
                      'Deadlock is a circular wait between processes, not one process being repeatedly deprioritized by a scheduler.',
                  },
                  {
                    id: 'c',
                    label: 'Thrashing',
                    correct: false,
                    explanation:
                      'Thrashing is excessive memory paging overhead, a different problem from CPU scheduling fairness.',
                  },
                  {
                    id: 'd',
                    label: 'Preemption',
                    correct: false,
                    explanation:
                      'Preemption is the act of interrupting a running process to run another — starvation is the unfair long-term outcome for a specific process.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 6,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt: "What's the difference between concurrency and parallelism?",
                explanation:
                  'Concurrency is about structure (dealing with many things at once); parallelism is about execution (doing many things at the exact same instant).',
                options: [
                  {
                    id: 'a',
                    label:
                      'Concurrency is structuring a program to handle multiple tasks that can be in progress at once (possibly interleaved on one core); parallelism is actually executing multiple tasks at the same instant on multiple cores',
                    correct: true,
                    explanation:
                      'A single-core CPU can still be concurrent by interleaving tasks, but true parallelism requires multiple execution units running simultaneously.',
                  },
                  {
                    id: 'b',
                    label: 'They are exactly the same thing',
                    correct: false,
                    explanation:
                      'The distinction matters in practice: you can have concurrency without parallelism (interleaved on one core), but not the reverse.',
                  },
                  {
                    id: 'c',
                    label: 'Concurrency requires multiple CPUs; parallelism does not',
                    correct: false,
                    explanation:
                      "This has it backwards — concurrency can happen on a single core via interleaving, while true parallelism specifically requires multiple cores.",
                  },
                  {
                    id: 'd',
                    label: 'Parallelism only applies to single-threaded programs',
                    correct: false,
                    explanation:
                      'Parallelism specifically involves multiple threads or processes executing at the same instant — it is not a single-threaded concept.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 7,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt:
                  'Why might a multi-threaded program that worked fine on a single core suddenly misbehave on a multi-core CPU?',
                explanation:
                  'True simultaneous execution on separate cores can expose race conditions that single-core interleaving never triggered.',
                options: [
                  {
                    id: 'a',
                    label:
                      'Threads can genuinely execute simultaneously on different cores, exposing race conditions on shared data that single-core interleaving might not have triggered',
                    correct: true,
                    explanation:
                      'On a single core, the OS interleaves threads at fairly predictable points; on multiple cores, truly simultaneous access to shared data can hit timing windows that never occurred before.',
                  },
                  {
                    id: 'b',
                    label: "Multi-core CPUs don't support threads",
                    correct: false,
                    explanation:
                      'Multi-core CPUs support threads fine — the issue is that true parallel execution surfaces timing bugs that single-core interleaving happened to hide.',
                  },
                  {
                    id: 'c',
                    label: 'Threads always run in a fixed, predictable order regardless of the number of cores',
                    correct: false,
                    explanation:
                      "Thread execution order is not guaranteed even on one core, and multiple cores make truly simultaneous access possible, which is precisely the new risk.",
                  },
                  {
                    id: 'd',
                    label: 'This situation can never actually happen',
                    correct: false,
                    explanation:
                      'This is a well-known real class of bugs — race conditions that only appear under true multi-core parallelism.',
                  },
                ],
                solutions: null,
              },
            ],
          },
          {
            orderIndex: 3,
            kind: 'quiz',
            title: 'Implementing Concurrency Control',
            questions: [
              {
                type: 'fill_blank',
                orderIndex: 1,
                difficulty: 'easy',
                leetcodeRef: null,
                prompt: 'Complete the code so a withdrawal safely updates a shared balance.',
                explanation:
                  'Withdrawing money should subtract the amount from the balance, and doing it inside the lock prevents two concurrent withdrawals from corrupting the balance.',
                options: null,
                solutions: {
                  python: {
                    code: `import threading

balance = 100
lock = threading.Lock()

def withdraw(amount):
    global balance
    with lock:
        if balance >= amount:
            balance {{blank_1}} amount`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: '-=',
                        distractors: ['+=', '=', '*='],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 2,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt: 'Complete the producer/consumer code using a condition variable.',
                explanation:
                  'After adding an item, the producer notifies any waiting consumer threads that new data is available, waking them from condition.wait().',
                options: null,
                solutions: {
                  python: {
                    code: `import threading

condition = threading.Condition()
items = []

def producer():
    with condition:
        items.append(1)
        {{blank_1}}

def consumer():
    with condition:
        while not items:
            condition.wait()
        items.pop()`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'condition.notify()',
                        distractors: ['condition.wait()', 'condition.acquire()', 'items.append(1)'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 3,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt: 'Complete the Round Robin scheduling simulation.',
                explanation:
                  "If the process still has remaining work after its time slice, it goes to the back of the queue to wait for its next turn — that's the defining behavior of round robin.",
                options: null,
                solutions: {
                  python: {
                    code: `from collections import deque

def round_robin(processes, quantum):
    queue = deque(processes)
    order = []
    while queue:
        process = queue.popleft()
        order.append(process.name)
        process.remaining -= quantum
        if process.remaining > 0:
            {{blank_1}}
    return order`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'queue.append(process)',
                        distractors: ['queue.appendleft(process)', 'queue.append(process.name)', 'return order'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 4,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt: 'Complete the code using a thread pool to fetch URLs concurrently.',
                explanation:
                  'executor.map takes the function itself (not a call to it) and applies it across the iterable of urls, running up to 4 at a time concurrently.',
                options: null,
                solutions: {
                  python: {
                    code: `from concurrent.futures import ThreadPoolExecutor

def fetch(url):
    return download(url)

with ThreadPoolExecutor(max_workers=4) as executor:
    results = list(executor.map({{blank_1}}, urls))`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'fetch',
                        distractors: ['fetch()', 'urls', 'executor'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'fill_blank',
                orderIndex: 5,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt: 'Complete the code so every call to add() is actually protected by the same lock.',
                explanation:
                  'Reusing the same lock instance for every call to add() is what actually provides mutual exclusion — creating a brand new Lock() each time would give every call its own lock, protecting nothing.',
                options: null,
                solutions: {
                  python: {
                    code: `import threading

lock = threading.Lock()
total = 0

def add(value):
    global total
    with {{blank_1}}:
        total += value`,
                    blanks: [
                      {
                        id: 'blank_1',
                        correctToken: 'lock',
                        distractors: ['threading.Lock()', 'total', 'value'],
                      },
                    ],
                  },
                },
              },
              {
                type: 'pattern_recognition',
                orderIndex: 6,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt:
                  'A scheduler wants to avoid starvation while still giving priority to important processes, so it gradually increases the priority of processes that have waited a long time. What is this technique called?',
                explanation: 'Gradually raising priority based on wait time is called aging.',
                options: [
                  {
                    id: 'a',
                    label: 'Aging',
                    correct: true,
                    explanation:
                      "Aging increases a waiting process's priority over time, eventually guaranteeing it will run and preventing indefinite starvation.",
                  },
                  {
                    id: 'b',
                    label: 'Preemption',
                    correct: false,
                    explanation:
                      'Preemption is interrupting a running process to run another — it does not by itself describe gradually raising a waiting process\'s priority.',
                  },
                  {
                    id: 'c',
                    label: 'Thrashing',
                    correct: false,
                    explanation:
                      'Thrashing is excessive memory paging overhead, unrelated to priority adjustment in scheduling.',
                  },
                  {
                    id: 'd',
                    label: 'Context switching',
                    correct: false,
                    explanation:
                      'Context switching is the mechanical act of swapping which process is running, not a policy for adjusting priorities over time.',
                  },
                ],
                solutions: null,
              },
              {
                type: 'pattern_recognition',
                orderIndex: 7,
                difficulty: 'medium',
                leetcodeRef: null,
                prompt:
                  'A process is interrupted mid-execution so the CPU can run a different, higher-priority process, with the first process resumed later. What is this called?',
                explanation: 'Forcibly interrupting a running process to run another is preemption.',
                options: [
                  {
                    id: 'a',
                    label: 'Preemption',
                    correct: true,
                    explanation:
                      "Preemptive scheduling allows the OS to interrupt a running process's time slice to give the CPU to a higher-priority process.",
                  },
                  {
                    id: 'b',
                    label: 'Starvation',
                    correct: false,
                    explanation:
                      'Starvation is a process never getting to run at all, not a single instance of being interrupted and resumed later.',
                  },
                  {
                    id: 'c',
                    label: 'Deadlock',
                    correct: false,
                    explanation:
                      'Deadlock is processes stuck waiting on each other, unrelated to a scheduler interrupting a running process.',
                  },
                  {
                    id: 'd',
                    label: 'Aging',
                    correct: false,
                    explanation:
                      "Aging is gradually raising a waiting process's priority over time, not the act of interrupting a currently running one.",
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
                  'If context switches happen very frequently with very short time slices, what is the main downside?',
                explanation:
                  'Every switch has fixed overhead, so more frequent switches mean more time lost to that overhead relative to actual work.',
                options: [
                  {
                    id: 'a',
                    label: 'A larger fraction of total time goes to context-switching overhead instead of actual process work',
                    correct: true,
                    explanation:
                      'Very short time slices mean the CPU spends proportionally more time saving/restoring state and less time actually making progress on any process.',
                  },
                  {
                    id: 'b',
                    label: 'The processes will produce incorrect results',
                    correct: false,
                    explanation:
                      'Context switching frequency affects performance and fairness, not the correctness of the results a process computes.',
                  },
                  {
                    id: 'c',
                    label: 'Memory usage decreases',
                    correct: false,
                    explanation:
                      'Context-switch frequency is a CPU time/overhead concern, not something that directly reduces memory usage.',
                  },
                  {
                    id: 'd',
                    label: 'There is no downside — more frequent switching is always better',
                    correct: false,
                    explanation:
                      'This is why real schedulers tune time-slice length carefully — switching too often wastes CPU time on overhead rather than useful work.',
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
