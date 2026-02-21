-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 11, 2026 at 07:11 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `placement_prep_ai`
--

-- --------------------------------------------------------

--
-- Table structure for table `assessment_results`
--

CREATE TABLE `assessment_results` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `aptitude_score` int(11) DEFAULT NULL,
  `coding_score` int(11) DEFAULT NULL,
  `cs_basics_score` int(11) DEFAULT NULL,
  `communication_score` int(11) DEFAULT NULL,
  `detailed_feedback` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`detailed_feedback`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `assessment_results`
--

INSERT INTO `assessment_results` (`id`, `user_id`, `aptitude_score`, `coding_score`, `cs_basics_score`, `communication_score`, `detailed_feedback`, `created_at`) VALUES
(14, 19, 20, 100, 40, 95, '{\"aptitude\": \"The candidate scored 1 out of 5 on the aptitude section. They correctly answered the number series question but struggled with coding/decoding, speed/distance, logical inference, and percentage-based problems. This indicates a significant gap in general quantitative and logical reasoning abilities. (Note: Questions 1 and 5 had potential ambiguities in their provided correct answers, but even with this taken into account, the overall performance indicates a strong need for improvement in these areas.)\", \"coding\": \"The candidate provided excellent solutions for both coding problems. For \'Merge Two Sorted Lists\', the implementation correctly uses the optimal dummy node and two-pointer approach, demonstrating a strong understanding of linked lists and iterative merging with optimal O(N+M) time and O(1) space complexity. For \'Longest Substring Without Repeating Characters\', the candidate accurately applied the sliding window technique with an `unordered_map`, resulting in an efficient O(N) time and O(min(N, M)) space solution. The code is clean, readable, well-structured, and includes effective self-testing for the second problem. This demonstrates strong practical coding skills and algorithm design capabilities.\", \"cs\": \"The candidate scored 2 out of 5 on the CS Basics section. They correctly identified the average time complexity for hash table lookups (O(1)) and the fundamental difference between processes and threads. However, there are significant knowledge gaps in other areas. They confused Quick Sort\'s characteristics with Merge Sort, misunderstood the primary purpose of a mutex (attributing it to memory allocation instead of mutual exclusion), and confused the Isolation property with Atomicity in ACID transactions. This suggests a need to strengthen foundational computer science knowledge in data structures & algorithms (especially sorting complexities), operating systems, and database principles.\", \"communication\": \"The candidate demonstrated excellent communication skills. The STAR method answer was exemplary, providing a clear situation, task, detailed actions taken (including analysis, specific technical fixes, optimization, and team communication), and a positive, measurable result. This effectively showcased problem-solving, technical depth, and teamwork. The self-introduction was confident, well-structured, and persuasive, clearly outlining key technical skills (React, Python, databases, ML), practical project experience, and soft skills like adaptability and collaboration. Overall, the candidate articulates thoughts clearly and professionally.\"}', '2026-02-11 14:09:13'),
(15, 20, 0, 0, 100, 0, '{\"aptitude\": \"The candidate failed to correctly answer a basic simple interest calculation question. This indicates a gap in fundamental quantitative reasoning or attention to detail regarding financial calculations. For Simple Interest (SI) = (P * R * T) / 100, with P=1000, R=10%, T=1 year, the SI should be (1000 * 10 * 1) / 100 = 100.\", \"coding\": \"No valid code was provided for either the FizzBuzz problem or the second, unknown problem. The \'F\' placeholders strongly suggest either a complete failure to attempt the problems, a lack of understanding of the problem statements, or an issue with the assessment system that prevented code submission. As presented, there is no evidence of any coding ability.\", \"cs\": \"The candidate correctly identified RAM as \'Memory\'. This demonstrates a basic, foundational understanding of computer components, though the sample size is very limited.\", \"communication\": \"No transcript was provided for evaluation, indicated by the \'F\' placeholders. Therefore, no assessment of the candidate\'s communication skills (verbal articulation, problem-solving discussion, clarity of thought) can be made based on this assessment.\"}', '2026-02-11 15:28:16'),
(16, 20, 0, 0, 0, 0, '{\"aptitude\": \"The candidate\'s performance in the Aptitude section was very poor. Only one question was attempted, and the answer provided (\'100\' for a question expecting a single digit) was incorrect. All other questions were left unanswered. This indicates a significant lack of foundational skills in quantitative reasoning, logical deduction, verbal aptitude, and general problem-solving.\", \"coding\": \"No valid code was provided for either of the coding problems. The repeated \'1\' character suggests a placeholder or an incomplete submission. Without any code to evaluate, it\'s impossible to assess the candidate\'s coding proficiency, problem-solving approach, or understanding of language constructs for the given problems.\", \"cs\": \"The candidate scored 0 in the CS Basics section, answering all five questions incorrectly. This demonstrates a fundamental lack of understanding in core computer science concepts, including: the definition of Polymorphism in OOP (confusing it with Inheritance), the performance characteristics of HashMaps vs. TreeMaps, the ACID properties of database transactions (identifying an ACID property as \'not an ACID property\'), the primary purpose of Garbage Collection, and the distinction between a Process and a Thread in operating systems.\", \"communication\": \"The \'transcript\' for the Communication section consists entirely of placeholder \'f\' characters. This provides no material to evaluate verbal communication skills, clarity, technical articulation, or ability to convey ideas. It suggests a missing or unreadable submission for this crucial section.\"}', '2026-02-11 16:55:30'),
(17, 21, 0, 0, 0, 0, '{\"error\": \"429 You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://ai.google.dev/gemini-api/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. \\n* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash\\nPlease retry in 1.339659424s. [links {\\n  description: \\\"Learn more about Gemini API quotas\\\"\\n  url: \\\"https://ai.google.dev/gemini-api/docs/rate-limits\\\"\\n}\\n, violations {\\n  quota_metric: \\\"generativelanguage.googleapis.com/generate_content_free_tier_requests\\\"\\n  quota_id: \\\"GenerateRequestsPerDayPerProjectPerModel-FreeTier\\\"\\n  quota_dimensions {\\n    key: \\\"model\\\"\\n    value: \\\"gemini-2.5-flash\\\"\\n  }\\n  quota_dimensions {\\n    key: \\\"location\\\"\\n    value: \\\"global\\\"\\n  }\\n  quota_value: 20\\n}\\n, retry_delay {\\n  seconds: 1\\n}\\n]\"}', '2026-02-11 18:09:45');

-- --------------------------------------------------------

--
-- Table structure for table `backup_plans`
--

CREATE TABLE `backup_plans` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `plan_json` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`plan_json`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `badges`
--

CREATE TABLE `badges` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `icon_icon` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `career_advice`
--

CREATE TABLE `career_advice` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `advice_json` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`advice_json`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `completed_tasks`
--

CREATE TABLE `completed_tasks` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `day_number` int(11) DEFAULT NULL,
  `task_description` varchar(255) DEFAULT NULL,
  `completed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `completed_tasks`
--

INSERT INTO `completed_tasks` (`id`, `user_id`, `day_number`, `task_description`, `completed_at`) VALUES
(25, 20, 1, 'Number Systems: Divisibility rules, remainders, unit digits.', '2026-02-11 17:41:31'),
(26, 20, 1, 'Array basics: Declaration, initialization, traversal. Problems: Find min/max in array, sum of elements.', '2026-02-11 17:41:53'),
(27, 20, 1, 'OOPS Introduction: Classes, Objects, Attributes, Methods. Differentiate between procedural and object-oriented programming.', '2026-02-11 17:42:00'),
(28, 20, 1, 'Craft a 30-second \'Tell me about yourself\' elevator pitch.', '2026-02-11 17:42:34');

-- --------------------------------------------------------

--
-- Table structure for table `daily_quests`
--

CREATE TABLE `daily_quests` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `quest_date` date DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `type` varchar(50) DEFAULT NULL,
  `target_count` int(11) DEFAULT 1,
  `current_count` int(11) DEFAULT 0,
  `reward_xp` int(11) DEFAULT 20,
  `is_completed` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `daily_quests`
--

INSERT INTO `daily_quests` (`id`, `user_id`, `quest_date`, `description`, `type`, `target_count`, `current_count`, `reward_xp`, `is_completed`) VALUES
(25, 19, '2026-02-11', 'Complete 1 Aptitude Practice', 'aptitude', 1, 0, 20, 0),
(26, 19, '2026-02-11', 'Solve 3 Coding Problems', 'coding', 3, 0, 50, 0),
(27, 19, '2026-02-11', 'Finish 1 Mock Interview', 'interview', 1, 0, 100, 0),
(28, 20, '2026-02-11', 'Complete 1 Aptitude Practice', 'aptitude', 1, 0, 20, 0),
(29, 20, '2026-02-11', 'Solve 3 Coding Problems', 'coding', 3, 0, 50, 0),
(30, 20, '2026-02-11', 'Finish 1 Mock Interview', 'interview', 1, 0, 100, 0);

-- --------------------------------------------------------

--
-- Table structure for table `interviews`
--

CREATE TABLE `interviews` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `topic` varchar(255) DEFAULT NULL,
  `score` int(11) DEFAULT 0,
  `feedback` text DEFAULT NULL,
  `chat_log` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`chat_log`)),
  `completed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `study_plans`
--

CREATE TABLE `study_plans` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `plan_json` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`plan_json`)),
  `generated_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `study_plans`
--

INSERT INTO `study_plans` (`id`, `user_id`, `plan_json`, `generated_at`) VALUES
(10, 19, '{\"readiness_score\": 50, \"weeks\": [{\"days\": [{\"day_number\": 1, \"theme\": \"Python Basics & Intro to Data Structures\", \"tasks\": {\"aptitude\": {\"desc\": \"Number Series & Coding-Decoding: Practice 10-15 problems.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Python basics review: Data types, control flow, functions, basic I/O. Solve 2 easy problems (e.g., \'Two Sum\', \'Contains Duplicate\' on LeetCode equivalent platforms) using Python.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Operating Systems (OS) Introduction: What is an OS, types, basic functions, kernel vs user mode.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Prepare a 30-second self-introduction. Practice delivering it confidently in front of a mirror.\", \"time\": \"20 min\"}}}, {\"day_number\": 2, \"theme\": \"Arrays & Time/Space Complexity\", \"tasks\": {\"aptitude\": {\"desc\": \"Analogies & Classification: Work through 10-15 practice questions.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Arrays: Understand fixed vs dynamic arrays. Analyze Time and Space Complexity (Big O notation) for array operations. Solve 2 easy/medium array problems (e.g., \'Maximum Subarray\', \'Rotate Array\').\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"OS: Process Management: Define process vs thread, process states, Process Control Block (PCB).\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Practice answering \'Tell me about yourself\'. Structure it as present, past, future (1-2 minutes).\", \"time\": \"20 min\"}}}, {\"day_number\": 3, \"theme\": \"Strings & Hashing Fundamentals\", \"tasks\": {\"aptitude\": {\"desc\": \"Direction Sense: Solve 5-7 complex problems.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Strings: Basic operations (concatenation, slicing, searching). Introduction to Hash Maps/Sets (dictionaries in Python). Solve 2 easy/medium string problems (e.g., \'Valid Anagram\', \'Longest Common Prefix\').\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"OS: CPU Scheduling Algorithms: Study FCFS, SJF, Priority, Round Robin and their characteristics.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Identify 3 core strengths and 3 areas for development. Prepare concise examples for each using the STAR method.\", \"time\": \"20 min\"}}}, {\"day_number\": 4, \"theme\": \"Basic Recursion & Linked Lists Intro\", \"tasks\": {\"aptitude\": {\"desc\": \"Blood Relations: Tackle 5-7 challenging problems.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Recursion: Understand base cases and recursive steps. Practice simple recursive problems (e.g., factorial, Fibonacci). Linked Lists: Create a singly linked list, basic traversal.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Database Management Systems (DBMS) Introduction: What is DBMS, advantages, types, ACID properties.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Practice explaining a recent technical challenge you faced and how you overcame it, focusing on clarity for a non-technical audience.\", \"time\": \"20 min\"}}}, {\"day_number\": 5, \"theme\": \"Linked List Operations & Pointers\", \"tasks\": {\"aptitude\": {\"desc\": \"Data Sufficiency (basic): Practice 5-7 problems on various topics.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Linked Lists: Implement insertion, deletion, searching. Master the Two-pointer technique for linked lists (e.g., \'Middle of the Linked List\', \'Detect Cycle in Linked List\'). Solve 2 medium problems.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"DBMS: Entity-Relationship (ER) Model: Understand entities, attributes, relationships, cardinality.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Practice active listening by summarizing a technical podcast episode or a complex news article. Focus on key takeaways.\", \"time\": \"20 min\"}}}, {\"day_number\": 6, \"theme\": \"Stacks & Queues\", \"tasks\": {\"aptitude\": {\"desc\": \"Seating Arrangements (linear & circular): Solve 2-3 complex puzzles.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Stacks: Implement using Python lists. Explore applications (e.g., \'Valid Parentheses\', \'Next Greater Element\'). Queues: Implement using Python `collections.deque`. Solve 2 medium problems.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Computer Networks Introduction: OSI model layers and their primary functions. TCP/IP model overview.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Formulate 3-5 insightful questions to ask an interviewer about the company culture, team dynamics, or role responsibilities.\", \"time\": \"20 min\"}}}, {\"day_number\": 7, \"theme\": \"Weekly Review & Focused Practice\", \"tasks\": {\"aptitude\": {\"desc\": \"Mixed aptitude questions: Solve 10-15 problems covering all topics from the week.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Review all solved problems from the week. Attempt 3 new medium problems covering Arrays, Strings, Linked Lists, Stacks, Queues under timed conditions.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Review all OS, DBMS, Networks concepts covered this week. Create flashcards or concise notes for quick recall.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Practice delivering your \'Tell me about yourself\' and a structured answer to \'Why Microsoft?\'. Record yourself and identify areas for improvement.\", \"time\": \"20 min\"}}}]}, {\"days\": [{\"day_number\": 8, \"theme\": \"Advanced Linked Lists & Doubly/Circular LL\", \"tasks\": {\"aptitude\": {\"desc\": \"Cubes and Dice: Understand basic concepts and solve 5-7 problems.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Advanced Linked List problems: Merge two sorted lists, Reverse a linked list in groups, Remove Nth node from end. Introduction to Doubly and Circular Linked Lists.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"OS: Synchronization: Concepts of critical section, mutexes, semaphores. Readers-Writers problem.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Behavioral: Practice \'Tell me about a time you failed\' using the STAR method. Focus on lessons learned.\", \"time\": \"20 min\"}}}, {\"day_number\": 9, \"theme\": \"Binary Trees - Traversal & Properties\", \"tasks\": {\"aptitude\": {\"desc\": \"Clocks & Calendars: Practice 5-7 typical problems.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Binary Trees: Create tree nodes, implement Inorder, Preorder, Postorder traversals (recursive and iterative). Understand tree properties (height, depth). Solve 2 medium tree problems.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"DBMS: Normalization (1NF, 2NF, 3NF, BCNF): Understand the importance and rules for each normal form.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Behavioral: Practice \'Tell me about a time you had a conflict with a team member\' using STAR. Emphasize resolution.\", \"time\": \"20 min\"}}}, {\"day_number\": 10, \"theme\": \"Binary Search Trees (BST) & Heaps\", \"tasks\": {\"aptitude\": {\"desc\": \"Venn Diagrams: Solve 5-7 problems involving 2-3 categories.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Binary Search Trees: Insertion, deletion, search, validation. Heaps: Max-heap and Min-heap implementation (using `heapq` in Python). Solve 2 medium problems (e.g., \'Kth Smallest Element in a BST\').\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Computer Networks: TCP vs UDP: Key differences, use cases, header formats.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Product Sense: Choose a common Microsoft product (e.g., Teams, OneDrive) and list 3 features you would improve or add and why.\", \"time\": \"20 min\"}}}, {\"day_number\": 11, \"theme\": \"Graph Theory Introduction - Representation & BFS\", \"tasks\": {\"aptitude\": {\"desc\": \"Statement & Conclusion: Practice 5-7 questions focusing on logical inference.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Graphs: Adjacency list/matrix representation. Breadth-First Search (BFS) algorithm for traversal and shortest path on unweighted graphs. Solve 1-2 medium graph problems.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"OS: Deadlocks: Conditions for deadlock, prevention, avoidance, detection, and recovery mechanisms.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Behavioral: Practice \'How do you handle pressure or stressful situations?\' using STAR. Show resilience.\", \"time\": \"20 min\"}}}, {\"day_number\": 12, \"theme\": \"Graph Theory - DFS & Topological Sort\", \"tasks\": {\"aptitude\": {\"desc\": \"Puzzles (Grid-based): Solve 1-2 medium grid puzzles.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Graphs: Depth-First Search (DFS) algorithm. Applications like cycle detection. Topological Sort for Directed Acyclic Graphs (DAGs). Solve 1-2 medium/hard graph problems.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"DBMS: Transactions: Properties (ACID), concurrency control (locking, timestamping).\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Product Sense: \'Design an alarm clock for the blind\'. Brainstorm user needs and core features.\", \"time\": \"20 min\"}}}, {\"day_number\": 13, \"theme\": \"Sorting Algorithms Review\", \"tasks\": {\"aptitude\": {\"desc\": \"Critical Reasoning: Analyze short arguments and identify assumptions or conclusions.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Sorting Algorithms: Review Bubble, Selection, Insertion, Merge Sort, Quick Sort. Implement Merge Sort and Quick Sort from scratch. Analyze their time complexities. Solve 1 medium sorting problem.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Computer Networks: Routing Algorithms: Distance Vector, Link State. Understand IP addressing basics.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Explain \'Polymorphism\' in OOP to a non-technical person. Focus on clear analogies.\", \"time\": \"20 min\"}}}, {\"day_number\": 14, \"theme\": \"Weekly Review & Mock Coding Session\", \"tasks\": {\"aptitude\": {\"desc\": \"Mixed aptitude questions: Solve 10-15 problems covering this week\'s topics.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Timed Coding Session: Attempt 3 medium-hard problems (randomly selected from covered topics) within 60 minutes. Analyze performance and areas for improvement.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Consolidate knowledge of OS, DBMS, Networks topics covered this week. Revisit weak areas.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Behavioral Mock Interview: Ask a friend or mentor to conduct a short behavioral interview (2-3 questions) and provide feedback.\", \"time\": \"20 min\"}}}]}, {\"days\": [{\"day_number\": 15, \"theme\": \"Greedy Algorithms & Divide and Conquer\", \"tasks\": {\"aptitude\": {\"desc\": \"Inequalities: Practice 10-15 problems.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Greedy Algorithms: Understand when to apply. Solve problems like Activity Selection, Coin Change (greedy approach), Fractional Knapsack. Divide and Conquer paradigm (e.g., Binary Search).\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Object-Oriented Programming (OOP) Principles: Encapsulation, Abstraction, Inheritance, Polymorphism with Python examples.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Product Sense: \'Design a system to match mentors with mentees\'. Focus on user flow and core features.\", \"time\": \"20 min\"}}}, {\"day_number\": 16, \"theme\": \"Dynamic Programming Intro - Memoization\", \"tasks\": {\"aptitude\": {\"desc\": \"Permutations & Combinations: Work through 7-10 problems.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Dynamic Programming (DP) Introduction: Overlapping subproblems, optimal substructure. Memoization (top-down DP). Solve classical problems like Fibonacci sequence, Climbing Stairs.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"OS: Memory Management: Paging, segmentation, virtual memory concepts, demand paging.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Technical Communication: Whiteboard a simple algorithm (e.g., BFS/DFS). Practice explaining thought process and edge cases.\", \"time\": \"20 min\"}}}, {\"day_number\": 17, \"theme\": \"Dynamic Programming - Tabulation\", \"tasks\": {\"aptitude\": {\"desc\": \"Probability: Solve 7-10 problems involving basic probability and conditional probability.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Dynamic Programming: Tabulation (bottom-up DP). Solve problems like \'House Robber\', \'Longest Common Subsequence\' using tabulation. Compare with memoization.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"DBMS: Indexing: Types of indexes (B-tree, Hash), their purpose, and performance implications.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Behavioral: \'Describe a time you demonstrated leadership\'. Use the STAR method, focusing on impact.\", \"time\": \"20 min\"}}}, {\"day_number\": 18, \"theme\": \"Shortest Path Algorithms (Dijkstra)\", \"tasks\": {\"aptitude\": {\"desc\": \"Data Interpretation (Tables & Bar Charts): Analyze 2-3 complex datasets.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Graphs: Dijkstra\'s Algorithm for shortest path on weighted graphs. Implement using a priority queue. Solve 1-2 medium/hard problems.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Computer Networks: DNS (Domain Name System): How it works, recursive vs iterative queries.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Product Sense: \'Improve the search functionality of a specific Microsoft product (e.g., Excel)\'. Think about user scenarios.\", \"time\": \"20 min\"}}}, {\"day_number\": 19, \"theme\": \"Minimum Spanning Tree (Prim/Kruskal) & Disjoint Set Union\", \"tasks\": {\"aptitude\": {\"desc\": \"Series Completion (Alphanumeric): Practice 10-15 problems.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Graphs: Prim\'s and Kruskal\'s Algorithms for Minimum Spanning Tree (MST). Introduction to Disjoint Set Union (DSU) data structure and its applications.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"OS: File Systems: Concepts of files, directories, file allocation methods.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Behavioral: \'Describe a time you had to adapt to a major change\'. Use STAR, highlighting flexibility.\", \"time\": \"20 min\"}}}, {\"day_number\": 20, \"theme\": \"Backtracking Algorithms\", \"tasks\": {\"aptitude\": {\"desc\": \"Logical Deduction: Analyze complex statements and draw valid conclusions.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Backtracking: Understand the explore/backtrack paradigm. Solve problems like N-Queens, Sudoku Solver, Combination Sum, Permutations. Focus on recursion tree visualization.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"DBMS: Stored Procedures, Triggers, Views: Understand their purpose and usage in database management.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Technical Communication: Explain the \'Binary Search\' algorithm on a whiteboard. Cover time complexity and pre-requisites.\", \"time\": \"20 min\"}}}, {\"day_number\": 21, \"theme\": \"Weekly Review & Advanced Coding Practice\", \"tasks\": {\"aptitude\": {\"desc\": \"Mixed aptitude questions: Solve 10-15 problems from various categories, focusing on speed and accuracy.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Solve 3-4 challenging medium/hard problems from this week\'s topics (DP, Graphs, Backtracking) under timed constraints. Focus on optimizing solutions.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Review OOP principles and advanced OS/DBMS/Networks topics. Prepare for potential interview questions.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Product Sense Mock: Choose a new product idea and pitch it in 5 minutes, followed by 10 minutes of Q&A from a friend/mentor.\", \"time\": \"20 min\"}}}]}, {\"days\": [{\"day_number\": 22, \"theme\": \"Advanced Dynamic Programming - Knapsack\", \"tasks\": {\"aptitude\": {\"desc\": \"Seating Arrangements (complex): Solve 2-3 very challenging seating puzzles.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Dynamic Programming: Knapsack Problem (0/1 Knapsack, Unbounded Knapsack). Understand state definitions and transitions. Solve 2-3 hard problems.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Introduction to System Design: Key principles (scalability, availability, consistency, fault tolerance). Trade-offs.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Behavioral: \'Tell me about a time you had to make a difficult decision.\' Use STAR, emphasizing decision-making process.\", \"time\": \"20 min\"}}}, {\"day_number\": 23, \"theme\": \"Advanced Dynamic Programming - Grid/Path\", \"tasks\": {\"aptitude\": {\"desc\": \"Coding-Decoding (advanced patterns): Solve 7-10 complex problems.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Dynamic Programming: Grid DP problems (e.g., \'Unique Paths\', \'Minimum Path Sum\'). Focus on typical DP patterns and space optimization.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"System Design Components: Load balancers (L4 vs L7), Caching (strategies, eviction policies).\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Technical Communication: Explain the difference between \'Process\' and \'Thread\' to someone with basic computer knowledge.\", \"time\": \"20 min\"}}}, {\"day_number\": 24, \"theme\": \"Graph Algorithms - Bellman-Ford & Floyd-Warshall\", \"tasks\": {\"aptitude\": {\"desc\": \"Syllogisms (complex): Practice 5-7 intricate syllogism problems.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Graphs: Bellman-Ford (for negative weights) and Floyd-Warshall (All-Pairs Shortest Path). Understand their complexities and use cases. Solve 1-2 hard graph problems.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Computer Networks: HTTPS/SSL/TLS: How secure communication works, digital certificates.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Product Sense: \'How would you improve the onboarding experience for a new user on a Microsoft product like GitHub Copilot?\'\", \"time\": \"20 min\"}}}, {\"day_number\": 25, \"theme\": \"Tries (Prefix Trees) & Advanced String Algorithms\", \"tasks\": {\"aptitude\": {\"desc\": \"Data Interpretation (Pie Charts & Line Graphs): Analyze 2-3 datasets.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Tries: Implementation for prefix searching. Advanced string algorithms (e.g., KMP for pattern matching, Rabin-Karp). Solve 2 medium/hard string problems.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"OS: Concurrency Control: Locks, semaphores, monitors, atomic operations. Producer-Consumer problem.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Behavioral: \'Describe a project you are most proud of\'. Use STAR, highlighting your specific contributions and challenges.\", \"time\": \"20 min\"}}}, {\"day_number\": 26, \"theme\": \"Bit Manipulation & Math for Coding\", \"tasks\": {\"aptitude\": {\"desc\": \"Puzzles (floor-based, sequence-based): Solve 2-3 challenging puzzles.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Bit Manipulation: Basic operations (AND, OR, XOR, NOT, shifts). Applications (e.g., check even/odd, power of 2, count set bits). Mathematical concepts: GCD, LCM, Prime numbers (Sieve of Eratosthenes).\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"System Design: Database types (SQL vs NoSQL), Replication, Sharding. Consistency models (Eventual, Strong).\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Technical Communication: Explain \'Recursion vs Iteration\' with pros and cons, using examples.\", \"time\": \"20 min\"}}}, {\"day_number\": 27, \"theme\": \"Advanced Data Structures & Interview Puzzles\", \"tasks\": {\"aptitude\": {\"desc\": \"Logical Puzzles: Tackle 2-3 brain-teaser puzzles (e.g., river crossing, logic grids).\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Review problems involving advanced data structures (Fenwick tree, Segment tree concepts). Solve 2-3 interview puzzles that require clever data structure usage or mathematical insight.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Distributed Systems concepts: CAP Theorem, Consensus Algorithms (Paxos/Raft - conceptual understanding).\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Product Design Case Study: \'Design a ride-sharing app for kids\'. Focus on safety, parental control, and user experience.\", \"time\": \"20 min\"}}}, {\"day_number\": 28, \"theme\": \"Weekly Review & Coding Contest Simulation\", \"tasks\": {\"aptitude\": {\"desc\": \"Comprehensive aptitude test: Take a full-length online aptitude test (20-30 questions) to gauge readiness.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Participate in a 1-hour coding contest (e.g., LeetCode contest simulation) covering various topics. Focus on problem-solving speed and accuracy.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Review and consolidate all CS fundamentals and System Design concepts learned so far. Identify any remaining weak areas.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Full Mock Behavioral Interview: Get a friend/mentor to conduct a 20-minute behavioral interview, covering various aspects and providing detailed feedback.\", \"time\": \"20 min\"}}}]}, {\"days\": [{\"day_number\": 29, \"theme\": \"System Design: API Design & Microservices\", \"tasks\": {\"aptitude\": {\"desc\": \"Guesstimates (basic): Practice estimating market size or user numbers for simple scenarios.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Review common coding patterns. Practice problems that combine multiple data structures or algorithms. Focus on edge cases and constraints. Solve 2 hard problems.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"System Design: RESTful API design principles, idempotency, authentication. Introduction to Microservices architecture.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Practice answering \'Why do you want to work at Microsoft?\' research specific products, values, or initiatives that resonate with you.\", \"time\": \"20 min\"}}}, {\"day_number\": 30, \"theme\": \"System Design: Storage & Databases\", \"tasks\": {\"aptitude\": {\"desc\": \"Verbal Reasoning: Sentence correction and completion practice.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Revisit past problems. Try to optimize solutions for time/space complexity further. Consider alternative approaches. Solve 2 problems from a \'blind 75\' list.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"System Design: Deep dive into SQL vs NoSQL. Explore various NoSQL databases (MongoDB, Cassandra, Redis) and their use cases. Sharding strategies.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Product Sense: \'How would you measure the success of a new feature in Microsoft Word?\' Define key metrics.\", \"time\": \"20 min\"}}}, {\"day_number\": 31, \"theme\": \"System Design: Caching & CDN\", \"tasks\": {\"aptitude\": {\"desc\": \"Critical Reasoning: Analyze complex arguments and evaluate evidence.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Solve 2 hard problems focusing on graph algorithms or advanced DP. Pay attention to efficient data structures and Pythonic solutions.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"System Design: Advanced Caching techniques (client-side, server-side, distributed). Content Delivery Networks (CDNs) - how they work, benefits.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Behavioral: \'Tell me about a time you had to persuade someone to your point of view.\' Use STAR, focusing on communication and influence.\", \"time\": \"20 min\"}}}, {\"day_number\": 32, \"theme\": \"System Design: Message Queues & Distributed Systems\", \"tasks\": {\"aptitude\": {\"desc\": \"Advanced Puzzles: Solve 1-2 very difficult logical puzzles.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Practice problems related to Tree/Graph traversals with complex conditions. Focus on using Python\'s built-in libraries effectively. Solve 2 hard problems.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"System Design: Message Queues (Kafka, RabbitMQ) for asynchronous communication. Distributed transactions vs eventual consistency.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Technical Communication: Practice \'whiteboarding\' a System Design for a simplified version of a Microsoft service (e.g., image upload service).\", \"time\": \"20 min\"}}}, {\"day_number\": 33, \"theme\": \"System Design: Security & Scalability\", \"tasks\": {\"aptitude\": {\"desc\": \"Guesstimates (advanced): Practice complex guesstimation problems (e.g., \'How many WhatsApp messages are sent in Delhi in a day?\').\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Focus on problems that test data structure choice and algorithm efficiency. Practice problems from Microsoft\'s interview archives (if available publicly). Solve 2 hard problems.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"System Design: Security best practices (authentication, authorization, encryption). Scalability patterns (horizontal vs vertical scaling, stateless services).\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Product Sense: \'Imagine you are a PM for Microsoft Edge. How would you increase its market share against Chrome?\'\", \"time\": \"20 min\"}}}, {\"day_number\": 34, \"theme\": \"Behavioral Interview Prep & Microsoft Culture\", \"tasks\": {\"aptitude\": {\"desc\": \"Puzzles (Microsoft specific): Research and solve common Microsoft interview puzzles (e.g., \'How would you weigh an airplane without scales?\').\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Target common Microsoft-style coding questions. Focus on problems that test string manipulation, arrays, linked lists, and trees with a focus on clean, robust code. Solve 2 hard problems.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Microsoft Culture & Technologies: Research Microsoft\'s core values, recent innovations, and cloud services (Azure). Understand their focus on AI, open source, etc.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Behavioral Interview Deep Dive: Prepare answers for \'Tell me about a time you showed initiative\', \'How do you handle ambiguity?\', \'What\'s your biggest accomplishment?\'. Refine STAR stories.\", \"time\": \"20 min\"}}}, {\"day_number\": 35, \"theme\": \"Weekly Review & Full Mock Interview\", \"tasks\": {\"aptitude\": {\"desc\": \"Mixed aptitude review: Take a final 20-minute section from an online aptitude test, targeting areas identified as weaker.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Practice 1-2 hard problems from a diverse set of topics. Focus on explaining your thought process clearly and writing bug-free code quickly.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"System Design Case Study Review: Go through 1-2 common system design interview questions (e.g., \'Design Twitter\', \'Design Netflix\') and sketch out components.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"FULL MOCK INTERVIEW (Technical + Behavioral + Product Sense): Arrange a 60-minute mock interview with a peer, mentor, or professional coach, simulating a real interview experience.\", \"time\": \"20 min\"}}}]}, {\"days\": [{\"day_number\": 36, \"theme\": \"Interview Strategy & Resume Refinement\", \"tasks\": {\"aptitude\": {\"desc\": \"Revisit any aptitude topics where performance was low during mock tests. Practice 10-15 targeted questions.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Focus on optimizing existing solutions and understanding various constraints (time, memory). Solve 1-2 challenging problems, focusing on problem decomposition and efficient implementation.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Review common CS interview questions that bridge theory and practice (e.g., \'How does a web browser work?\').\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Resume Walkthrough: Practice explaining your resume concisely, highlighting key achievements and aligning them with target role requirements at Microsoft.\", \"time\": \"20 min\"}}}, {\"day_number\": 37, \"theme\": \"Problem Solving Patterns & Debugging\", \"tasks\": {\"aptitude\": {\"desc\": \"Logical Reasoning: Practice advanced inference and decision-making questions.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Identify and categorize common problem-solving patterns (e.g., sliding window, two pointers, BFS/DFS templates). Practice debugging skills by intentionally introducing errors and fixing them.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Deep Dive: Asynchronous Programming (callbacks, promises, async/await concepts).\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Situation-based questions: \'What would you do if you received conflicting instructions from two managers?\' Use STAR method.\", \"time\": \"20 min\"}}}, {\"day_number\": 38, \"theme\": \"System Design Review & Microsoft Case Studies\", \"tasks\": {\"aptitude\": {\"desc\": \"Guesstimates: Research and practice 2-3 specific Microsoft-style guesstimation questions.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Solve 1-2 \'design-oriented\' coding problems (e.g., implement a LRU Cache, design a simple text editor). Focus on object-oriented design and modularity.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Review 2-3 common system design interview questions often asked at Microsoft (e.g., \'Design Microsoft Teams chat\', \'Design OneDrive\').\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Product Sense: \'Improve the experience of sharing files in Microsoft Office products.\' Consider different user groups.\", \"time\": \"20 min\"}}}, {\"day_number\": 39, \"theme\": \"Behavioral & Leadership Principles Review\", \"tasks\": {\"aptitude\": {\"desc\": \"Quantitative Aptitude: Focus on percentages, profit/loss, and time/work problems.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Practice solving complex problems under strict time limits, simulating interview pressure. Focus on articulating your thought process throughout.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Review core concepts of cloud computing (IaaS, PaaS, SaaS) and basic Azure services (VMs, Blob Storage, Functions).\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Microsoft Leadership Principles: Research Microsoft\'s values and leadership principles. Align your STAR stories to these principles.\", \"time\": \"20 min\"}}}, {\"day_number\": 40, \"theme\": \"Final Coding Polish & Algorithm Variation\", \"tasks\": {\"aptitude\": {\"desc\": \"Mixed aptitude: Solve 10-15 random problems to maintain mental agility.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Re-solve difficult problems or explore variations of solved problems. Focus on alternative data structures or algorithmic approaches (e.g., recursion vs iteration, different DP states).\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Prepare to explain trade-offs between different system design choices (e.g., consistency vs availability).\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Interview Questions for Interviewer: Prepare a robust list of insightful questions to ask at the end of interviews, demonstrating genuine interest and critical thinking.\", \"time\": \"20 min\"}}}, {\"day_number\": 41, \"theme\": \"Pre-Interview Mental Prep & Final Review\", \"tasks\": {\"aptitude\": {\"desc\": \"Light review of quick mental math tricks and common formula recall. Don\'t stress new problems.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Quick review of fundamental data structures and algorithms. Practice 1-2 easy/medium problems to build confidence, focusing on clean code and clear explanation.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Skim through high-level concepts of OS, DBMS, Networks, and System Design. Focus on knowing \'what\' and \'why\' rather than \'how\' at this stage.\", \"time\": \"20 min\"}, \"communication\": {\"desc\": \"Mental preparation: Visualize a successful interview. Practice power posing. Relax and remind yourself of your progress.\", \"time\": \"20 min\"}}}, {\"day_number\": 42, \"theme\": \"Relax & Reflect\", \"tasks\": {\"aptitude\": {\"desc\": \"No aptitude study today. Rest your mind.\", \"time\": \"0 min\"}, \"coding\": {\"desc\": \"No coding today. Engage in a relaxing activity to clear your head before interviews.\", \"time\": \"0 min\"}, \"cs\": {\"desc\": \"No CS study today. Take a break from technical content.\", \"time\": \"0 min\"}, \"communication\": {\"desc\": \"Review key points from your notes or flashcards for 10-15 minutes, then switch to a relaxing activity. Get good rest.\", \"time\": \"20 min\"}}}]}]}', '2026-02-11 14:01:32');
INSERT INTO `study_plans` (`id`, `user_id`, `plan_json`, `generated_at`) VALUES
(11, 20, '{\"readiness_score\": 65, \"weeks\": [{\"week_number\": 1, \"theme\": \"Foundations: Arrays, Strings & OOPS Basics\", \"days\": [{\"day_number\": 1, \"theme\": \"Introduction & Array Basics\", \"tasks\": {\"aptitude\": {\"desc\": \"Number Systems: Divisibility rules, remainders, unit digits.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Array basics: Declaration, initialization, traversal. Problems: Find min/max in array, sum of elements.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"OOPS Introduction: Classes, Objects, Attributes, Methods. Differentiate between procedural and object-oriented programming.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Craft a 30-second \'Tell me about yourself\' elevator pitch.\", \"time\": \"15 min\"}}}, {\"day_number\": 2, \"theme\": \"Time/Space Complexity & Array Manipulations\", \"tasks\": {\"aptitude\": {\"desc\": \"Percentages: Basic calculations, increase/decrease, successive changes.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Time & Space Complexity (Big O Notation) introduction. Problems: Reverse an array, rotate array by k positions.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Operating Systems (OS) Introduction: Types of OS, Kernels (monolithic vs microkernel), User vs Kernel mode.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Practice answering \'Why Wipro?\' - research company values and projects.\", \"time\": \"15 min\"}}}, {\"day_number\": 3, \"theme\": \"String Manipulation & OOPS Encapsulation\", \"tasks\": {\"aptitude\": {\"desc\": \"Ratios & Proportions: Direct/Inverse variation, combined ratios.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"String basics: Immutability, common methods. Problems: Palindrome check, count vowels/consonants.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"OOPS: Encapsulation - definition, implementation using getters/setters in Java.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Describe a simple feature of a software you use daily (e.g., search bar functionality).\", \"time\": \"15 min\"}}}, {\"day_number\": 4, \"theme\": \"Sliding Window & OS Processes\", \"tasks\": {\"aptitude\": {\"desc\": \"Series Completion: Number series, alphabet series, mixed series.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Sliding Window technique (fixed size). Problem: Maximum sum subarray of size K.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"OS: Processes - Process Control Block (PCB), Process states (New, Ready, Running, Waiting, Terminated).\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Practice explaining a technical term in simple words (e.g., \'What is an algorithm?\').\", \"time\": \"15 min\"}}}, {\"day_number\": 5, \"theme\": \"Two Pointers & OOPS Constructors\", \"tasks\": {\"aptitude\": {\"desc\": \"Blood Relations: Family tree problems, identifying relationships.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Two Pointers technique. Problem: Check if an array is sorted, remove duplicates from sorted array.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"OOPS: Constructors - Default, parameterized, constructor overloading. \'this\' keyword.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Listen to a short tech news podcast and summarize the main points in 2-3 sentences.\", \"time\": \"15 min\"}}}, {\"day_number\": 6, \"theme\": \"Weekly Review & Mixed Practice\", \"tasks\": {\"aptitude\": {\"desc\": \"Mixed practice questions covering Number Systems, Percentages, Ratios, Series.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Solve 2-3 mixed easy-level problems from Arrays & Strings (e.g., contains duplicate, longest common prefix).\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Quick review of all OOPS and OS topics covered this week. Make flashcards for key terms.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Record yourself explaining \'What is an Array?\' and \'What is an Object?\' - focus on clarity and conciseness.\", \"time\": \"15 min\"}}}, {\"day_number\": 7, \"theme\": \"Rest & Light Revision\", \"tasks\": {\"aptitude\": {\"desc\": \"Solve some online brain teasers or logic puzzles.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Revisit one challenging problem from the week and try to optimize your solution or understand alternative approaches.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Read a blog post or watch a video on a Java concept you found interesting this week.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Watch a TED Talk on communication skills or effective presentation. Reflect on key takeaways.\", \"time\": \"15 min\"}}}]}, {\"week_number\": 2, \"theme\": \"Linked Lists, Recursion & OOPS Inheritance/Polymorphism\", \"days\": [{\"day_number\": 8, \"theme\": \"Linked List Basics\", \"tasks\": {\"aptitude\": {\"desc\": \"Profit & Loss: Basic concepts, CP, SP, profit/loss percentage.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Linked List Introduction: Nodes, Head, Tail. Traversal, Insertion at head/tail/specific position.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"OOPS: Inheritance - types of inheritance in Java, \'super\' keyword, method overriding.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Describe a time you faced a challenge and how you overcame it (STAR method prep).\", \"time\": \"15 min\"}}}, {\"day_number\": 9, \"theme\": \"More Linked Lists & Recursion Intro\", \"tasks\": {\"aptitude\": {\"desc\": \"Time & Work: Basic problems, efficiency concepts.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Linked List Problems: Deletion of a node, searching for an element, reversing a linked list (iterative).\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Recursion: Basic concept, base case, recursive step. Factorial, Fibonacci series (recursive implementations).\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Practice \'What are your strengths and weaknesses?\' with concrete examples.\", \"time\": \"15 min\"}}}, {\"day_number\": 10, \"theme\": \"Doubly Linked Lists & Recursion Problems\", \"tasks\": {\"aptitude\": {\"desc\": \"Data Interpretation (DI): Bar graphs, pie charts - basic analysis.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Doubly Linked List: Introduction, insertion, deletion. Recursion problems: Sum of digits, power of a number.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"OOPS: Polymorphism - Method overloading vs. method overriding, runtime vs. compile time polymorphism.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Explain \'What is an IDE?\' to a non-technical person.\", \"time\": \"15 min\"}}}, {\"day_number\": 11, \"theme\": \"Circular Linked Lists & OS Threads\", \"tasks\": {\"aptitude\": {\"desc\": \"Pipes & Cisterns: Similar to Time & Work, involving filling/emptying.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Circular Linked List: Introduction, basic operations. Recursion problems: Tower of Hanoi.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"OS: Threads - User-level vs. Kernel-level threads, benefits of multithreading.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Participate in a group discussion (online forum or with friends) on a casual topic.\", \"time\": \"15 min\"}}}, {\"day_number\": 12, \"theme\": \"Abstract Classes, Interfaces & Divide and Conquer\", \"tasks\": {\"aptitude\": {\"desc\": \"Averages: Simple averages, weighted averages.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Introduction to Divide and Conquer. Problems: Merge Sort (conceptual understanding, pseudocode).\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"OOPS: Abstraction - Abstract classes, interfaces. Difference between abstract class and interface.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Role-play: You are explaining the benefits of Java to a client who only knows Python.\", \"time\": \"15 min\"}}}, {\"day_number\": 13, \"theme\": \"Weekly Review & Design Patterns Intro\", \"tasks\": {\"aptitude\": {\"desc\": \"Mixed practice: Profit/Loss, Time/Work, Averages.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Solve 2-3 mixed problems: Linked List (remove Nth node from end), Recursion (permutations of a string - easier version).\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Quick review of OOPS (Inheritance, Polymorphism, Abstraction) and Recursion. Introduction to basic design patterns (e.g., Singleton - conceptual).\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Prepare a 2-minute explanation of a simple data structure (e.g., Linked List) for a technical audience.\", \"time\": \"15 min\"}}}, {\"day_number\": 14, \"theme\": \"Rest & Conceptual Reinforcement\", \"tasks\": {\"aptitude\": {\"desc\": \"Practice verbal reasoning: Synonyms, Antonyms, Sentence Correction.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Read about different ways to implement Merge Sort and Quick Sort. Understand their time/space complexities.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Explore Java\'s `java.lang.Object` class and its methods (`equals`, `hashCode`, `toString`).\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Watch an interview with a software engineer and identify key communication skills they demonstrate.\", \"time\": \"15 min\"}}}]}, {\"week_number\": 3, \"theme\": \"Stacks, Queues, Hashing & DBMS SQL\", \"days\": [{\"day_number\": 15, \"theme\": \"Stacks & DBMS Basics\", \"tasks\": {\"aptitude\": {\"desc\": \"Permutations & Combinations: Basic formulas, arrangement, selection.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Stacks: LIFO principle, array vs. linked list implementation. Problems: Valid Parentheses.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Database Management Systems (DBMS) Intro: What is DBMS, advantages, types (Relational, NoSQL - conceptual).\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Practice active listening by summarizing a friend\'s/family member\'s story without interruption.\", \"time\": \"15 min\"}}}, {\"day_number\": 16, \"theme\": \"Queues & Basic SQL Queries\", \"tasks\": {\"aptitude\": {\"desc\": \"Probability: Basic probability, coin toss, dice roll problems.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Queues: FIFO principle, array vs. linked list implementation. Problems: Implement a queue using stacks.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"DBMS: SQL basics - SELECT, FROM, WHERE, ORDER BY. Practice simple queries.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Explain \'What is a Stack?\' and \'What is a Queue?\' with real-world analogies.\", \"time\": \"15 min\"}}}, {\"day_number\": 17, \"theme\": \"Hashing & SQL Aggregate Functions\", \"tasks\": {\"aptitude\": {\"desc\": \"Syllogisms: All, Some, No statements - basic Venn diagrams.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Hashing: Hash functions, collision resolution (chaining, open addressing). Problems: Find frequency of elements using HashMap.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"DBMS: SQL Aggregate functions (COUNT, SUM, AVG, MIN, MAX), GROUP BY, HAVING.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Practice articulating \'Why did you choose computer science/engineering?\'\", \"time\": \"15 min\"}}}, {\"day_number\": 18, \"theme\": \"Stack/Queue Applications & SQL Joins\", \"tasks\": {\"aptitude\": {\"desc\": \"Clocks & Calendars: Angle between hands, days of the week problems.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Applications of Stacks/Queues: Next Greater Element (Stack), Rotten Oranges (Queue/BFS).\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"DBMS: SQL Joins - INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL JOIN. Practice join queries.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Describe a time you worked in a team and your role. Use the STAR method.\", \"time\": \"15 min\"}}}, {\"day_number\": 19, \"theme\": \"Hash Set/Map Problems & DBMS Normalization\", \"tasks\": {\"aptitude\": {\"desc\": \"Directions & Distances: Relative directions, shortest path problems.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"HashMap/HashSet problems: Longest consecutive sequence, find common elements in two arrays.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"DBMS: Normalization - 1NF, 2NF, 3NF (definitions and examples).\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Prepare to answer \'Where do you see yourself in 5 years?\' aligning with your dream role.\", \"time\": \"15 min\"}}}, {\"day_number\": 20, \"theme\": \"Weekly Review & SQL DDL/DML\", \"tasks\": {\"aptitude\": {\"desc\": \"Mixed practice: P&C, Probability, Syllogisms.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Solve 2-3 medium-level problems on Stacks, Queues, or Hashing (e.g., LRU Cache concept, Kth largest element).\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Review Stacks, Queues, Hashing. DBMS: DDL (CREATE, ALTER, DROP) vs. DML (INSERT, UPDATE, DELETE).\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Mock interview session (self-recorded or with a peer) focusing on behavioral questions.\", \"time\": \"15 min\"}}}, {\"day_number\": 21, \"theme\": \"Rest & Deeper Dive into SQL\", \"tasks\": {\"aptitude\": {\"desc\": \"Attempt a full-length aptitude test section (e.g., Quantitative or Logical Reasoning) online.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Explore advanced data structures like Deque (Double-ended Queue) and its use cases.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Practice more complex SQL queries involving subqueries or common table expressions (CTEs).\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Read articles on common interview mistakes and how to avoid them.\", \"time\": \"15 min\"}}}]}, {\"week_number\": 4, \"theme\": \"Trees, Sorting & Advanced DBMS\", \"days\": [{\"day_number\": 22, \"theme\": \"Tree Basics & Merge/Quick Sort\", \"tasks\": {\"aptitude\": {\"desc\": \"Geometry: Basic formulas for area, perimeter, volume of 2D/3D shapes.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Trees Intro: Root, node, leaf, parent, child. Binary Tree, Binary Search Tree (BST) concepts. Merge Sort implementation.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"DBMS: Transactions - ACID properties (Atomicity, Consistency, Isolation, Durability).\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Prepare a 1-minute explanation of your favorite programming language (Java) and why.\", \"time\": \"15 min\"}}}, {\"day_number\": 23, \"theme\": \"Tree Traversals & Quick Sort\", \"tasks\": {\"aptitude\": {\"desc\": \"Data Sufficiency: Understanding which statements are sufficient to answer a question.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Tree Traversals: Inorder, Preorder, Postorder (recursive implementations). Quick Sort implementation.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"DBMS: Concurrency Control - Locking protocols (2PL - Two-Phase Locking), Deadlock.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Practice answering \'What are your career goals?\' connecting to product companies.\", \"time\": \"15 min\"}}}, {\"day_number\": 24, \"theme\": \"BST Operations & Networking Basics\", \"tasks\": {\"aptitude\": {\"desc\": \"Coding-Decoding: Letter coding, number coding, mixed coding.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"BST Operations: Insertion, Deletion (basic case), Search. Check if a binary tree is a BST.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Computer Networking: OSI Model - 7 layers, functions of each layer (conceptual).\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Explain \'What is a Binary Search Tree?\' to someone with basic coding knowledge.\", \"time\": \"15 min\"}}}, {\"day_number\": 25, \"theme\": \"Heaps (Priority Queues) & Networking Protocols\", \"tasks\": {\"aptitude\": {\"desc\": \"Analogy: Word analogies, number analogies.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Heaps: Min-Heap, Max-Heap principles. Priority Queue implementation using Heap (Java\'s `PriorityQueue`).\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Networking: TCP/IP Model - 4 layers, key protocols (TCP, UDP, IP).\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Practice how to ask clarifying questions during a technical problem-solving scenario.\", \"time\": \"15 min\"}}}, {\"day_number\": 26, \"theme\": \"AVL/Red-Black Trees (Conceptual) & Indexing\", \"tasks\": {\"aptitude\": {\"desc\": \"Logical Deduction: Deriving conclusions from given statements (e.g., ranking).\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"AVL Trees / Red-Black Trees: Conceptual understanding (self-balancing properties), no implementation.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"DBMS: Indexing - B-tree, B+ tree (conceptual), advantages of indexing.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Research Wipro\'s recent projects/innovations and formulate questions to ask an interviewer.\", \"time\": \"15 min\"}}}, {\"day_number\": 27, \"theme\": \"Weekly Review & Advanced Networking\", \"tasks\": {\"aptitude\": {\"desc\": \"Mixed practice: Geometry, Data Sufficiency, Coding-Decoding.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Solve 2-3 medium-level problems on Trees/BST (e.g., LCA of BST, validate BST, Kth smallest element in BST).\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Review Trees, Heaps, DBMS (Transactions, Indexing), Networking (OSI, TCP/IP). Explore HTTP/HTTPS.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Simulate a quick technical interview with a peer, focusing on explaining a tree traversal algorithm.\", \"time\": \"15 min\"}}}, {\"day_number\": 28, \"theme\": \"Rest & Project Exploration\", \"tasks\": {\"aptitude\": {\"desc\": \"Read about different types of logical fallacies to improve critical thinking.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Explore how sorting algorithms are used in real-world applications (e.g., database indexing, search engines).\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Research different types of databases (MySQL, PostgreSQL, MongoDB, Cassandra) and their use cases.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Watch a presentation on system design or software architecture. Note how complex ideas are simplified.\", \"time\": \"15 min\"}}}]}, {\"week_number\": 5, \"theme\": \"Graphs, Dynamic Programming Intro & System Design Basics\", \"days\": [{\"day_number\": 29, \"theme\": \"Graph Representation & BFS/DFS\", \"tasks\": {\"aptitude\": {\"desc\": \"Series Completion (Advanced): Complex patterns, missing terms.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Graphs Intro: Adjacency Matrix, Adjacency List representation. BFS (Breadth-First Search) implementation.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"OS: Memory Management - Paging, Segmentation, Virtual Memory (conceptual).\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Explain \'What is a Graph?\' and its common representations with examples.\", \"time\": \"15 min\"}}}, {\"day_number\": 30, \"theme\": \"Graph Traversal Problems & DP Intro\", \"tasks\": {\"aptitude\": {\"desc\": \"Odd One Out: Identify the dissimilar item from a group (numbers, letters, words).\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"DFS (Depth-First Search) implementation. Graph problems: Find connected components, cycle detection (undirected graph). Dynamic Programming (DP) Intro: Overlapping subproblems, optimal substructure. Fibonacci (DP solution).\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"OS: Deadlocks - Conditions for deadlock, prevention, avoidance, detection, recovery.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Practice \'What motivates you?\' aligning with problem-solving and innovation in product companies.\", \"time\": \"15 min\"}}}, {\"day_number\": 31, \"theme\": \"Minimum Spanning Trees & DP Problems\", \"tasks\": {\"aptitude\": {\"desc\": \"Seating Arrangement: Linear and circular arrangements with conditions.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Minimum Spanning Tree (MST): Kruskal\'s or Prim\'s algorithm (conceptual understanding, pseudocode). DP problems: Coin Change (number of ways).\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"System Design Basics: What is system design? Key concepts: Scalability, Latency, Throughput (conceptual).\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Describe a time you demonstrated leadership or initiative in a project.\", \"time\": \"15 min\"}}}, {\"day_number\": 32, \"theme\": \"Shortest Path Algorithms & DP Applications\", \"tasks\": {\"aptitude\": {\"desc\": \"Logical Connectives: And, Or, Not, If-Then, If and Only If.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Shortest Path: Dijkstra\'s algorithm (conceptual). DP problems: Longest Common Subsequence (LCS) - basic understanding.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"System Design: Load Balancing, Caching (conceptual).\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Role-play: Explaining a technical problem you solved to a non-technical manager.\", \"time\": \"15 min\"}}}, {\"day_number\": 33, \"theme\": \"Topological Sort & Backtracking\", \"tasks\": {\"aptitude\": {\"desc\": \"Cubes & Dice: Unfolding cubes, painted cube problems.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Topological Sort (for DAGs). Introduction to Backtracking: N-Queens problem (conceptual).\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"System Design: Database types for scale (SQL vs NoSQL revisited for design context).\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Prepare a 2-minute \'pitch\' for a product idea you have, focusing on user needs and benefits.\", \"time\": \"15 min\"}}}, {\"day_number\": 34, \"theme\": \"Weekly Review & Design Considerations\", \"tasks\": {\"aptitude\": {\"desc\": \"Mixed practice: Advanced Series, Odd One Out, Seating Arrangement.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Solve 2-3 medium-hard problems on Graphs or DP (e.g., number of islands, staircase problem, knapsack (0/1 conceptual)).\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Review Graphs, DP, OS (Memory, Deadlocks). System Design: Trade-offs (consistency vs. availability).\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Conduct a mock technical interview (self-recorded) on a Graph traversal problem.\", \"time\": \"15 min\"}}}, {\"day_number\": 35, \"theme\": \"Rest & Advanced DSA Concepts\", \"tasks\": {\"aptitude\": {\"desc\": \"Read about advanced puzzle-solving techniques for competitive exams.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Explore concepts like Fenwick Trees (BIT) or Segment Trees (conceptual for product companies).\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Research microservices architecture vs. monolithic architecture in system design.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Watch a panel discussion on product management or software engineering challenges.\", \"time\": \"15 min\"}}}]}, {\"week_number\": 6, \"theme\": \"Comprehensive Review & Interview Preparation\", \"days\": [{\"day_number\": 36, \"theme\": \"DSA Full Revision (Easy/Medium)\", \"tasks\": {\"aptitude\": {\"desc\": \"Full-length mock aptitude test (Quantitative section).\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Solve 3-4 mixed easy/medium DSA problems from LeetCode/HackerRank covering Arrays, Strings, Linked Lists.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Quick review of OOPS concepts with emphasis on real-world examples in Java.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Practice \'Tell me about a time you failed\' using the STAR method.\", \"time\": \"15 min\"}}}, {\"day_number\": 37, \"theme\": \"DSA Full Revision (Medium/Hard)\", \"tasks\": {\"aptitude\": {\"desc\": \"Full-length mock aptitude test (Logical Reasoning section).\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Solve 2-3 mixed medium/hard DSA problems covering Trees, Graphs, DP.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Review OS fundamentals: Processes, Threads, Memory Management.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Practice explaining your most complex project from your resume.\", \"time\": \"15 min\"}}}, {\"day_number\": 38, \"theme\": \"CS Fundamentals & Behavioral Prep\", \"tasks\": {\"aptitude\": {\"desc\": \"Full-length mock aptitude test (Verbal Ability section).\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Code optimization practice: Take an existing solution and improve its time/space complexity.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Review DBMS (SQL, Normalization, Transactions) and Networking (OSI, TCP/IP, HTTP).\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Research common HR questions for Wipro and product companies, prepare concise answers.\", \"time\": \"15 min\"}}}, {\"day_number\": 39, \"theme\": \"Mock Interview Simulation 1 (Technical)\", \"tasks\": {\"aptitude\": {\"desc\": \"Review common aptitude trick questions and shortcuts.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Conduct a full 60-minute mock technical interview (peer or self-recorded) focusing on DSA problem-solving.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Focus on Java-specific interview questions (e.g., \'final\' keyword, garbage collection, collections framework).\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Review your mock interview recording. Identify areas for improvement in problem articulation and thought process.\", \"time\": \"15 min\"}}}, {\"day_number\": 40, \"theme\": \"Mock Interview Simulation 2 (System Design/Behavioral)\", \"tasks\": {\"aptitude\": {\"desc\": \"Solve a mixed set of high-difficulty aptitude questions.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Focus on a small project or feature implementation (e.g., design a simple \'To-Do\' list backend).\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"System Design basics review: Components of a scalable system (front-end, back-end, database, caching, load balancing).\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Conduct a mock interview focusing on behavioral questions and basic system design scenario (\'Design Twitter timeline\').\", \"time\": \"15 min\"}}}, {\"day_number\": 41, \"theme\": \"Final Review & Confidence Building\", \"tasks\": {\"aptitude\": {\"desc\": \"Quick revision of formulas and important concepts across all aptitude sections.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Go through your notes on frequently asked DSA patterns. Re-solve 2-3 problems you struggled with earlier.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Read through concise summaries of OOPS, OS, DBMS, Networking, and System Design fundamentals.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Practice positive affirmations. Visualize a successful interview. Ensure your questions for the interviewer are ready.\", \"time\": \"15 min\"}}}, {\"day_number\": 42, \"theme\": \"Rest, Recharge & Strategy\", \"tasks\": {\"aptitude\": {\"desc\": \"Light reading, no strenuous problem-solving. Focus on mental relaxation.\", \"time\": \"20 min\"}, \"coding\": {\"desc\": \"Review fundamental data structures visually or conceptually, without coding. Focus on high-level understanding.\", \"time\": \"60 min\"}, \"cs\": {\"desc\": \"Browse current tech news or interesting articles, unrelated to direct study. Stay updated, but relaxed.\", \"time\": \"45 min\"}, \"communication\": {\"desc\": \"Review your resume and LinkedIn profile. Prepare to articulate your experience clearly. Get a good night\'s sleep.\", \"time\": \"15 min\"}}}]}]}', '2026-02-11 15:27:06'),
(12, 21, '{\"weeks\": [], \"error\": \"429 You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://ai.google.dev/gemini-api/docs/rate-limits. To monitor your current usage, head to: https://ai.dev/rate-limit. \\n* Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, model: gemini-2.5-flash\\nPlease retry in 43.473765598s. [links {\\n  description: \\\"Learn more about Gemini API quotas\\\"\\n  url: \\\"https://ai.google.dev/gemini-api/docs/rate-limits\\\"\\n}\\n, violations {\\n  quota_metric: \\\"generativelanguage.googleapis.com/generate_content_free_tier_requests\\\"\\n  quota_id: \\\"GenerateRequestsPerDayPerProjectPerModel-FreeTier\\\"\\n  quota_dimensions {\\n    key: \\\"model\\\"\\n    value: \\\"gemini-2.5-flash\\\"\\n  }\\n  quota_dimensions {\\n    key: \\\"location\\\"\\n    value: \\\"global\\\"\\n  }\\n  quota_value: 20\\n}\\n, retry_delay {\\n  seconds: 43\\n}\\n]\"}', '2026-02-11 18:09:03');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `degree` varchar(255) DEFAULT NULL,
  `branch` varchar(255) DEFAULT NULL,
  `year` varchar(50) DEFAULT NULL,
  `dream_role` varchar(255) DEFAULT NULL,
  `target_companies` text DEFAULT NULL,
  `skills` text DEFAULT NULL,
  `study_hours` int(11) DEFAULT 2,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `password_hash` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `degree`, `branch`, `year`, `dream_role`, `target_companies`, `skills`, `study_hours`, `created_at`, `password_hash`) VALUES
(19, 'zenith', 'zenith@gmail.com', '4 Year', 'CS', NULL, 'Product companies', 'Microsoft', 'Python', 2, '2026-02-11 13:59:54', 'scrypt:32768:8:1$CXSAEBdp6xJC5M2T$6185d6f8e44d5c8fc2d5a191c4ed0bb283c3ee28e6740891a9d69003bdda89b00acc7e13fe8eb979ff48771233d4555ad9bbf62492623493aac391bdbf7f12ef'),
(20, 'jenith', 'ijenith5@gmail.com', '4 Year', 'CSE', NULL, 'Product companies', 'Wipro', 'Java', 3, '2026-02-11 15:25:46', 'scrypt:32768:8:1$jVGom5XyQXEhe8Lj$c04b0a16f9b130f6744d71ac0f374e3d7d19036f9696dc6c9c69b3a6d6a74def2c094fd326c03dfbe33718289be796a60d464e67b5d0953938138bee60cf90f0'),
(21, 'jeni', 'jeni@gmail.com', '4 Year', 'CSE', NULL, 'Service companies', 'Infosys', 'Python', 2, '2026-02-11 18:08:44', 'scrypt:32768:8:1$1Bk0hSx0A3DYX6P0$2fa17026f30c8a2222a5aa23b232a1f38de4ab8d84e08d2ddf1ca4618f64a819a6146a7fc471fbe107b8ab380f3b6f365a416509783626e4e269e0b37b6518bd');

-- --------------------------------------------------------

--
-- Table structure for table `user_badges`
--

CREATE TABLE `user_badges` (
  `user_id` int(11) NOT NULL,
  `badge_id` int(11) NOT NULL,
  `earned_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `user_stats`
--

CREATE TABLE `user_stats` (
  `user_id` int(11) NOT NULL,
  `streak` int(11) DEFAULT 0,
  `last_activity_date` date DEFAULT NULL,
  `total_xp` int(11) DEFAULT 0,
  `current_level` int(11) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user_stats`
--

INSERT INTO `user_stats` (`user_id`, `streak`, `last_activity_date`, `total_xp`, `current_level`) VALUES
(19, 0, NULL, 100, 2),
(20, 0, NULL, 200, 3),
(21, 0, NULL, 100, 2);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `assessment_results`
--
ALTER TABLE `assessment_results`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `backup_plans`
--
ALTER TABLE `backup_plans`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `badges`
--
ALTER TABLE `badges`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `career_advice`
--
ALTER TABLE `career_advice`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `completed_tasks`
--
ALTER TABLE `completed_tasks`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `daily_quests`
--
ALTER TABLE `daily_quests`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `interviews`
--
ALTER TABLE `interviews`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `study_plans`
--
ALTER TABLE `study_plans`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `user_badges`
--
ALTER TABLE `user_badges`
  ADD PRIMARY KEY (`user_id`,`badge_id`),
  ADD KEY `badge_id` (`badge_id`);

--
-- Indexes for table `user_stats`
--
ALTER TABLE `user_stats`
  ADD PRIMARY KEY (`user_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `assessment_results`
--
ALTER TABLE `assessment_results`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT for table `backup_plans`
--
ALTER TABLE `backup_plans`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `badges`
--
ALTER TABLE `badges`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `career_advice`
--
ALTER TABLE `career_advice`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `completed_tasks`
--
ALTER TABLE `completed_tasks`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=29;

--
-- AUTO_INCREMENT for table `daily_quests`
--
ALTER TABLE `daily_quests`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=31;

--
-- AUTO_INCREMENT for table `interviews`
--
ALTER TABLE `interviews`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `study_plans`
--
ALTER TABLE `study_plans`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `assessment_results`
--
ALTER TABLE `assessment_results`
  ADD CONSTRAINT `assessment_results_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `backup_plans`
--
ALTER TABLE `backup_plans`
  ADD CONSTRAINT `backup_plans_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `career_advice`
--
ALTER TABLE `career_advice`
  ADD CONSTRAINT `career_advice_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `completed_tasks`
--
ALTER TABLE `completed_tasks`
  ADD CONSTRAINT `completed_tasks_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `daily_quests`
--
ALTER TABLE `daily_quests`
  ADD CONSTRAINT `daily_quests_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `interviews`
--
ALTER TABLE `interviews`
  ADD CONSTRAINT `interviews_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `study_plans`
--
ALTER TABLE `study_plans`
  ADD CONSTRAINT `study_plans_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `user_badges`
--
ALTER TABLE `user_badges`
  ADD CONSTRAINT `user_badges_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `user_badges_ibfk_2` FOREIGN KEY (`badge_id`) REFERENCES `badges` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `user_stats`
--
ALTER TABLE `user_stats`
  ADD CONSTRAINT `user_stats_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
