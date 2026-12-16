(()=>{
'use strict';
const PORTABLE=false,ASSETS={"blackout.svg":"assets/blackout.svg","byte.svg":"assets/byte.svg","follow.svg":"assets/follow.svg","inbox.svg":"assets/inbox.svg","mark.svg":"assets/mark.svg","satellite.svg":"assets/satellite.svg"};
const DATA={"books":{"start":{"title":"Amazon Leo SDE II","sections":[["Overview","<p>Imagine an interviewer puts this on the screen: three status reports arrive in the order A, B, A. Which station reported twice first? Today you might point to the last A. By Day 3 you'll teach Python to find it, by Day 7 you'll handle a whole stream, and by Day 19 you'll decide what should happen if a million reports are delivered twice. That progression—from a hand example to code to a production decision—is how this course works.<\/p>"],["Your first 15 minutes","<ol><li>Start <a href=\"#play:signal\" data-go=\"play:signal\">Signal Run<\/a>. Follow the directed links and try two different routes. Name what you optimized each time.<\/li><li>Open your <a href=\"#notebook:role\" data-go=\"notebook:role\">job-fit page<\/a> and write one sentence about a real responsibility you want. Leave out sensitive details.<\/li><li>Try the <a href=\"#place\" data-go=\"place\">placement problems<\/a>. Pick a starting day that targets the first unfamiliar idea. You can jump to any day.<\/li><li>Open <a href=\"#lab:01\" data-go=\"lab:01\">Lab 01<\/a>, predict the result at 20 and run a first Python test. A failed test gives you a small example to change. If you are using the portable edition, download the exercise and run it with Python 3.10 or newer.<\/li><\/ol>"],["What a month can change","<p>If you have never written a line of code, start at Day 1 and plan to repeat weeks as needed. If you're an experienced engineer learning Python, take the diagnostic below, then use the extra time for design and personal examples. An interview is a performance sample; an SDE II résumé also needs evidence of engineering responsibility. Two public Leo SDE II descriptions illustrate the variation. A customer-facing backend posting asks for five years in specified areas and emphasizes API integration. An antenna-team posting asks for three years of professional development and two years of design experience, and describes embedded Linux and device work. Check the requisition you will actually apply for. No course can guarantee an offer or supply those years of ownership. <a href=\"https://www.amazon.jobs/en/jobs/10592730/software-development-engineer-ii-amazon-leo\" target=\"_blank\" rel=\"noreferrer noopener\">Backend SDE II, job 10592730<\/a> · <a href=\"https://www.amazon.jobs/en/jobs/10589504/software-development-engineer-ii-leo-antenna-team\" target=\"_blank\" rel=\"noreferrer noopener\">Antenna SDE II, job 10589504<\/a><\/p>"],["The interview you're practicing for","<div class=\"tablewrap\"><table>\n<thead>\n<tr class=\"header\">\n<th>Stage<\/th>\n<th>What Amazon describes<\/th>\n<th>How to rehearse here<\/th>\n<\/tr>\n<\/thead>\n<tbody>\n<tr class=\"odd\">\n<td>Application and recruiter contact<\/td>\n<td>The published SDE II process starts with the application. Your invitation and team determine the details.<\/td>\n<td>Match your real work to a posting, write a project introduction, and check language and scope. Use the application exercise below and Days 25 and 29.<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Online assessment (OA)<\/td>\n<td>Two coding questions in 90 minutes, plus design scenarios and a work-style survey. Two official pages give different estimates for the latter sections. The dedicated OA page puts them around 15 and 10 minutes and says only coding is timed. The interview overview lists 20 and 8 minutes.<\/td>\n<td>Day 14 builds pacing. Day 27 supplies an original three-part assessment. Follow your invitation for duration, allowed tools, language, and submission details.<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Interview loop<\/td>\n<td>The SDE II guide describes four 55-minute conversations, Leadership Principles, syntactically correct coding, and at least one software system design question.<\/td>\n<td>Days 8–13 cover coding and code design. Days 15–21 teach system design. Days 22–26 develop behavioral evidence. Day 28 blends them into four rehearsals.<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>After the interviews<\/td>\n<td>The public guide describes an interview outcome after the loop. Your recruiter handles next steps.<\/td>\n<td>Day 30 covers questions, logistics, and a private debrief while the experience is fresh.<\/td>\n<\/tr>\n<\/tbody>\n<\/table><\/div><p>The practice questions, scoring thresholds, and allocation of subjects across the four rounds are original course choices. The optional technical call on Day 29 is preparation for a team-specific conversation. <a href=\"https://amazon.jobs/content/en/how-we-hire/sde-ii-interview-prep\" target=\"_blank\" rel=\"noreferrer noopener\">Amazon SDE II interview guide<\/a> · <a href=\"https://amazon.jobs/content/en/how-we-hire/sde-ii-oa-prep\" target=\"_blank\" rel=\"noreferrer noopener\">Dedicated SDE II online assessment guide<\/a><\/p>"],["Three questions to place yourself","<p>Give yourself eight minutes with paper and a blank editor. Keep your answers to compare on Day 30.<\/p><ol type=\"1\">\n<li>Can you write a function that returns how many readings are below 10? For <code>[8, 10, 3]<\/code> the answer is <code>2<\/code>. Say what an empty list returns.<\/li>\n<li>A client sends the same write twice after a timeout. Can you explain why that can happen and how you would keep its effect from happening twice?<\/li>\n<li>Can you tell a 90-second story about a decision you personally made, who it affected, and what evidence showed the outcome?<\/li>\n<\/ol><details><summary>Review after your attempt<\/summary><p>For question 1, initialize a counter to zero, visit each reading and increment it only when the value is strictly below 10. Zero is also the empty answer. For question 2, the first write may have committed while the reply was lost. A stable request identity and an atomic check/write can turn a retry into a replay of the first result. For question 3, name your own decision, acknowledge other contributors and quote a real observation. If the first prompt felt unfamiliar, do the full foundations sequence. If you solved it, try the Day 7 gate before giving yourself credit for the week. If you have little work history, begin the <a href=\"#book:workshop:0\" data-go=\"book:workshop:0\">station inbox project workshop<\/a> on Day 3. You will build its durable version on Days 13–19, discuss trade-offs on Days 21 and 25, and rehearse an honest project story on Day 29.<\/p><\/details>"],["A realistic daily session","<p>Reserve about three focused hours on a normal study day. Spend 15 minutes reproducing yesterday's idea from memory, 45 reading and tracing the worked example, 60 implementing a fresh problem, 30 testing and explaining aloud, and 30 on a design sketch, project, or story. Day 28 needs around four and a half hours with breaks. Day 30 is intentionally light. If you have 90 minutes, keep the retrieval, the worked trace, one independent attempt, and the error log. Carry the extra drills to a second pass. A timed gate is a diagnostic even when you miss it.<\/p><p>Start one small story note on Day 1. On Days 4, 8, 12, 16, and 20, add one incident from your own work, coursework, volunteering, or projects. Use this prompt: “What did someone need, what did I decide, what changed, and what can I verify?” This gives you raw material to interview on Day 22.<\/p>"],["Match a real application to the curriculum","<p>Copy three responsibilities from your target posting into the worksheet. Beside each, give one real artifact, decision, or result you could defend under follow-up. For “operating reliable services,” a useful bullet structure is “When [failure affected these users], I [made this change], and [this comparison or observation] showed the effect.” If you measured no percentages, give an observable before and after. Mark each gap honestly and assign it to a course day. Ask the recruiter which language the live coding and OA support, what design depth this team emphasizes, and whether there is a separate technical conversation. Practice in Python throughout this course and use the posting's production language for any team-specific requirements.<\/p>"],["How to tell that learning stuck","<p>Solve with the answer closed. If you use a hint, record which one and attempt the exercise again the next day from a blank file. After a success, change one boundary condition and predict the result before running the code. For a design, trace a single request, then make one component fail. For a story, have a friend interrupt with “How do you know?” Record whether your answer supplies evidence. The checkpoints on Days 7, 14, 21, and 28–30 each ask for something observable. A useful error log entry is “I marked nodes visited after dequeuing; the diamond graph enqueued node D twice. Tomorrow I'll trace discovery time with an empty queue.” It tells you exactly what to practice next.<\/p>"]]},"day-01":{"title":"Run your first Python program","sections":[["Overview","<p><strong>Today’s outcome.<\/strong> Turn a plain-English rule into a program and test both sides of a boundary. You need a computer, Python 3, a text editor and a place to save plain-text files. Use fictional telemetry records throughout this week. All units and thresholds belong to these exercises.<\/p>"],["From a file to an answer","<p>A terminal is a window where you type a command and press Return or Enter to run it. On macOS open Terminal from Spotlight. On Linux open Terminal from your applications menu. On Windows open PowerShell from Start. Check the version with <code>python3 --version<\/code> on macOS/Linux or <code>py -3 --version<\/code> on Windows. A response like <code>Python 3.12.4<\/code> means the command worked. Use Python 3.10 or newer for the course lab. If your computer already runs a suitable version as <code>python --version<\/code>, you can use <code>python<\/code> in the commands below. Windows and macOS installers are available from <a href=\"https://www.python.org/downloads/\" target=\"_blank\" rel=\"noreferrer noopener\">Python’s downloads page<\/a>. On Linux, install Python 3 with your distribution’s package manager if needed. After an installation, open a fresh terminal and check the version again.<\/p><p>For today's standalone exercise, enter the following two commands, one line at a time, in that terminal:<\/p><pre class=\"text\"><code>mkdir interview-course\ncd interview-course<\/code><\/pre><p>The first creates a practice folder in your current location. The second makes it the folder your commands will use. Type <code>pwd<\/code> for its full path (this also works in PowerShell). Save the following program as a plain-text file named <code>day01.py<\/code> in that folder, using your editor’s Save As command. If you use TextEdit on macOS, choose <strong>Format → Make Plain Text<\/strong> first. In Windows Notepad, select <strong>All files<\/strong> in the Save As dialog so that it keeps the <code>.py<\/code> ending. Copy only the lines of code.<\/p><pre class=\"python\"><code>limit_ms = 500\ntext = input(\"Delay in milliseconds: \")\ndelay_ms = int(text)\n\nif delay_ms &lt; 0:\n    label = \"invalid\"\nelif delay_ms &gt;= limit_ms:\n    label = \"late\"\nelse:\n    label = \"on time\"\n\nprint(label)<\/code><\/pre><p>Return to the same terminal in the practice folder. Run <code>python3 day01.py<\/code> on macOS or Linux or <code>py -3 day01.py<\/code> on Windows. Enter <code>500<\/code> and press Return. You should see <code>late<\/code>. Run it again with <code>499<\/code>. If the terminal reports that the file cannot be opened, check that the terminal and the editor show the same folder and that your file ends in <code>.py<\/code>, not <code>.py.txt<\/code>. If you see a <code>&gt;&gt;&gt;<\/code> prompt, you are inside Python’s interactive shell. Enter <code>exit()<\/code> to return to the terminal before running the file command.<\/p><p>Read the file from the top down. A variable gives a value a name. The single equals sign binds that name to the result on its right. <code>\"500\"<\/code> is text, while <code>500<\/code> is an integer. <code>input<\/code> returns text, even when you type digits. <code>int<\/code> converts that text to an integer. Our contract assumes whole-number input. If you enter <code>five<\/code>, look at the last line of the error report. <code>ValueError<\/code> identifies the failed conversion, and the preceding lines point to the source line.<\/p><p>An <code>if<\/code> expression makes a decision. A test such as <code>delay_ms &gt;= limit_ms<\/code> produces either <code>True<\/code> or <code>False<\/code>. Python runs the indented body of the first matching branch, then continues after the whole chain. Indent each body four spaces. The tests <code>==<\/code> and <code>!=<\/code> mean equal and unequal. Arithmetic uses <code>+<\/code>, <code>-<\/code>, <code>*<\/code>, and <code>/<\/code>. Use <code>//<\/code> for integer floor division and <code>%<\/code> for a remainder.<\/p>"],["Trace it, then change it","<p>Draw three columns labeled input, first true test, and output. Fill them for <code>-1<\/code>, <code>0<\/code>, <code>499<\/code>, and <code>500<\/code> without running Python. Your last column should read <code>invalid<\/code>, <code>on time<\/code>, <code>on time<\/code>, <code>late<\/code>. Now change <code>&gt;=<\/code> to <code>&gt;<\/code>. Predict exactly which result changes. Run all four inputs. The discrepant case tells you why boundary examples belong in an interview before you write the main logic.<\/p>"],["Independent exercise · classify a battery reading","<p>Accept an integer percentage. Outside 0 through 100 inclusive, print <code>invalid<\/code>. From 0 through 19 print <code>low<\/code>. From 20 through 79 print <code>normal<\/code>. From 80 through 100 print <code>high<\/code>. Example inputs <code>-5, 19, 20, 80, 101<\/code> should produce <code>invalid, low, normal, high, invalid<\/code> in separate runs. Before typing, identify the pairs of values on opposite sides of each transition. <strong>Hint:<\/strong> once a branch handles a smaller value, the next branch inherits that information.<\/p><details class=\"exercise-key\"><summary>Check your reasoning<\/summary><pre class=\"python\"><code>percent = int(input(\"Battery percentage: \"))\nif percent &lt; 0 or percent &gt; 100:\n    print(\"invalid\")\nelif percent &lt; 20:\n    print(\"low\")\nelif percent &lt; 80:\n    print(\"normal\")\nelse:\n    print(\"high\")<\/code><\/pre>\n<p>Lab 01 supplies the input and checks a returned value. Replace the starter’s <code>raise NotImplementedError<\/code> with your branch chain. Indent the chain four spaces beneath <code>def battery_label(percent):<\/code> and each branch body four more. Replace each <code>print(\"…\")<\/code> with a return such as <code>return \"invalid\"<\/code>. Leave out interactive input. Run the checks and compare the first failing example. Day 3 explains functions and tests in detail.<\/p>\n<p>The first decision rejects anything outside the valid range. Reaching the last body means the value passed the range check and failed both upper-bound checks, so it lies in 80 through 100. Add tests at 0, 79, and 100. For an already-parsed, bounded-size integer this uses a fixed number of decisions and variables. Later we will call that constant time and constant extra space.<\/p>\n<p><strong>Transfer.<\/strong> A download is <code>complete<\/code> if received bytes equal expected bytes, <code>partial<\/code> if fewer were received, and <code>invalid<\/code> if either value is negative or received exceeds expected. Write the checks in order. The invalid condition is <code>received &lt; 0 or expected &lt; 0 or received &gt; expected<\/code>; the next test is <code>received == expected<\/code>; the final branch is partial. Explain why <code>(0, 0)<\/code> is complete under this contract. Finish by teaching someone what changes if you put the equality check first and both inputs are negative.<\/p>\n<\/details>"]]},"day-02":{"title":"Turn a stream of readings into a result","sections":[["Overview","<p><strong>Today’s outcome.<\/strong> Use a loop to maintain a running answer. Open a new <code>day02.py<\/code>. For practice through the rest of the course, it is fine to assign inputs directly in the file. Changing them and rerunning the file makes a short experiment repeatable.<\/p>"],["Lists, strings and loops","<p>A list holds values in order. In <code>readings = [8, 12, 12, 3]<\/code>, <code>readings[0]<\/code> is 8 and <code>readings[-1]<\/code> is 3. <code>len(readings)<\/code> is 4. Valid nonnegative indices run from 0 through 3. The expression <code>readings[1:3]<\/code> creates a list with elements at positions 1 and 2. A string such as <code>\"OK\"<\/code> also has order and indexing. Strings cannot be changed in place. Lists can, for example with <code>readings.append(9)<\/code>. A list can be empty, written <code>[]<\/code>. Indexing an empty list raises <code>IndexError<\/code>, while iterating over it completes without executing the body.<\/p><p>Suppose each delay of at least 10 counts as late. Compute both the count and the positions of late readings.<\/p><pre class=\"python\"><code>readings = [8, 12, 12, 3]\nlate_count = 0\nlate_positions = []\nfor position, delay in enumerate(readings):\n    if delay &gt;= 10:\n        late_count += 1\n        late_positions.append(position)\nprint(late_count, late_positions)  # 2 [1, 2]<\/code><\/pre><p><code>enumerate<\/code> supplies an index and an item on every iteration. The first iteration visits position 0 and delay 8. It changes nothing. The second visits position 1 and delay 12, adds one to the counter and appends 1. The third appends 2. At every step, the counter equals the number of late readings seen so far. A statement like that is a <strong>loop invariant<\/strong>. If it holds before the first iteration, remains true after each update, and implies the answer at the end, you can explain why the loop works.<\/p><p><strong>Guided practice.<\/strong> Replace the input with <code>[]<\/code> and predict the result. Then use <code>[10]<\/code>, the smallest boundary example. Remove <code>late_count<\/code> entirely and get the same printed count using <code>len(late_positions)<\/code>. Next change the question to request only a count. In that version, keeping the list wastes memory. Say out loud which information the output actually requires.<\/p>"],["Independent exercise · longest healthy run","<p>Given a string containing only <code>H<\/code> for healthy and <code>D<\/code> for degraded, return the length of the longest unbroken stretch of <code>H<\/code>. For now print the answer, so you can focus on the loop. The characters must be adjacent. <code>\"HHDHHH\"<\/code> gives 3, <code>\"DDD\"<\/code> gives 0, and the empty string gives 0. Before reading on, try to solve it using just two integers. <strong>Hint:<\/strong> distinguish the length of the healthy run ending here from the best length seen anywhere.<\/p><details class=\"exercise-key\"><summary>Check your reasoning<\/summary><pre class=\"python\"><code>events = \"HHDHHH\"\ncurrent = 0\nbest = 0\nfor status in events:\n    if status == \"H\":\n        current += 1\n        best = max(best, current)\n    else:\n        current = 0\nprint(best)<\/code><\/pre>\n<p>In the lab version, use <code>def longest_healthy_run(events):<\/code>. Indent the counters and loop beneath it and finish the function with <code>return best<\/code>. The caller supplies the string. For this input, <code>current<\/code> takes values 1, 2, 0, 1, 2, 3. The corresponding values of <code>best<\/code> are 1, 2, 2, 2, 2, 3. The reset breaks a run at exactly the right moment. If you update the best score only when you see a <code>D<\/code>, a run at the end vanishes. Check <code>\"HH\"<\/code> to expose that bug. With <em>n<\/em> characters we examine <em>n<\/em> items, and use two counters regardless of input length. This gives linear time and constant auxiliary space under the usual interview model for counters.<\/p>\n<p><strong>Transfer.<\/strong> Report the starting index of the earliest longest healthy run as well as its length. For <code>\"DHHDDHH\"<\/code>, return the pair <code>(1, 2)<\/code>. For a string with no healthy characters return <code>(None, 0)<\/code>; Python uses <code>None<\/code> to mean there is no index. Iterate with <code>enumerate<\/code>. Start with <code>best_start = None<\/code>. On each healthy character, increase <code>current<\/code>. If <code>current &gt; best<\/code>, save <code>best = current<\/code> and <code>best_start = position - current + 1<\/code>. A strict comparison keeps the earliest equal-length answer. For practice, draw the trace for <code>\"HHDDHHH\"<\/code> and verify that the last run wins with <code>(4, 3)<\/code>.<\/p>\n<\/details>"]]},"day-03":{"title":"Write a function, then choose what to remember","sections":[["Overview","<p><strong>Today’s outcome.<\/strong> Return a value that another program can test, use a dictionary or set for fast lookups, and explain the cost of your choice.<\/p>"],["A reusable contract","<p>A function gives a calculation a name. Inputs come through parameters. A <code>return<\/code> ends the function immediately and sends a result back to the caller. Printing a value displays it; an automated judge usually compares the returned value. Here is a function that counts the number of records from each station.<\/p><pre class=\"python\"><code>def count_by_station(stations):\n    counts = {}\n    for station in stations:\n        counts[station] = counts.get(station, 0) + 1\n    return counts\n\nassert count_by_station([\"A\", \"B\", \"A\"]) == {\"A\": 2, \"B\": 1}\nassert count_by_station([]) == {}<\/code><\/pre><p>An assertion asks Python to check that its expression is true. In an ordinary run, a passing assertion is silent, and a failed one raises <code>AssertionError<\/code>. Change the expected count of A to 3, run the file, read the reported line, then restore 2.<\/p><p>A dictionary stores key/value pairs. A string works as a key. <code>counts.get(station, 0)<\/code> returns the current count or 0 if the station is new. The left side stores the incremented count. Trace the dictionary after each event: <code>{\"A\": 1}<\/code>, then <code>{\"A\": 1, \"B\": 1}<\/code>, then <code>{\"A\": 2, \"B\": 1}<\/code>. A set stores only distinct keys. Create an empty set with <code>set()<\/code>; an empty pair of braces creates a dictionary. Use <code>item in seen<\/code> to ask whether a key exists and <code>seen.add(item)<\/code> to remember it.<\/p>"],["Estimate work before you code","<p>Big O describes how a cost grows as the input grows. Let <em>n<\/em> mean the number of identifiers and <em>u<\/em> the number of distinct identifiers. Checking every earlier item for a match can require 0 + 1 + … + (<em>n<\/em> − 1) comparisons, which grows quadratically, written O(n²). Doubling <em>n<\/em> roughly quadruples that work. One pass with expected constant-time set membership uses O(n) expected time and O(u) extra space. These hash-table bounds assume typical hashing and bounded-size keys. In an interview, say when an assumption matters. Doubling the number of long strings and doubling their length are different changes.<\/p><p><strong>Guided practice.<\/strong> Write a function with parameter <code>stations<\/code> that returns <code>len(set(stations))<\/code>, the count of distinct stations. For <code>[\"A\", \"A\", \"B\", \"B\", \"B\"]<\/code>, predict 2. Does that set alone retain enough information to tell which station appeared most often? Return to the dictionary example and point to the line that stores the missing information.<\/p>"],["Independent exercise · first repeated identifier","<p>Process a list of strings from left to right. Return the first identifier whose <strong>second occurrence<\/strong> you encounter, or <code>None<\/code> if everything is unique. In <code>[\"A\", \"B\", \"B\", \"A\"]<\/code>, the answer is <code>\"B\"<\/code>. A frequency-only solution that picks the first list item with frequency two would incorrectly choose <code>\"A\"<\/code>. Write the function, test an immediate repetition and a no-repeat case, then explain where you place the membership check.<\/p><details class=\"exercise-key\"><summary>Check your reasoning<\/summary><pre class=\"python\"><code>def first_repeated(ids):\n    seen = set()\n    for item in ids:\n        if item in seen:\n            return item\n        seen.add(item)\n    return None\n\nassert first_repeated([\"A\", \"B\", \"B\", \"A\"]) == \"B\"\nassert first_repeated([\"Z\", \"Z\"]) == \"Z\"\nassert first_repeated([\"solo\"]) is None\nassert first_repeated([]) is None<\/code><\/pre>\n<p>Before processing an item, <code>seen<\/code> contains exactly the earlier identifiers. A membership hit therefore witnesses a second occurrence. Since we return immediately on the first hit, every earlier position was unique when visited. If you swap the add and the check, the first item matches itself. Worst-case traversal visits every item, taking O(n) expected time and O(u) auxiliary space. An early return can make a particular run shorter.<\/p>\n<p><strong>Transfer.<\/strong> Return the indices of the first and second appearances of the first repeated identifier. For <code>[\"A\", \"B\", \"B\", \"A\"]<\/code> return <code>(1, 2)<\/code>; for <code>[]<\/code> return <code>None<\/code>. Use <code>first_index = {}<\/code> and <code>for i, item in enumerate(ids)<\/code>. If the item is present, return <code>(first_index[item], i)<\/code>. Otherwise set <code>first_index[item] = i<\/code>. Return <code>None<\/code> after the loop. Write three assertions, including one with a repeated empty string. Empty strings are valid keys under this contract, so presence must use membership, not the truth value of the identifier or its saved index.<\/p>\n<\/details><div class=\"inline-lab\"><p><strong>Project milestone<\/strong> · Sketch the three outcomes of a write and model the inbox with a dictionary. <a href=\"#book:workshop:1\" data-go=\"book:workshop:1\">Workshop step 1 · Decide what a report means<\/a>.<\/p><\/div>"]]},"day-04":{"title":"Move two pointers without losing a solution","sections":[["Overview","<p><strong>Today’s outcome.<\/strong> Explain why an algorithm may safely skip possibilities. This is the difference between reproducing a memorized loop and adapting it when the interviewer changes a condition.<\/p>"],["Pointers from opposite ends","<p>Given sorted ascending integers, find two different positions with sum equal to a target. Return their zero-based indices as a pair, or <code>None<\/code>. A brute-force search tests every pair, taking O(n²) time. Sorting is already part of this problem’s input contract. That order lets us discard possibilities:<\/p><pre class=\"python\"><code>def pair_sum_sorted(numbers, target):\n    left = 0\n    right = len(numbers) - 1\n    while left &lt; right:\n        total = numbers[left] + numbers[right]\n        if total == target:\n            return (left, right)\n        if total &lt; target:\n            left += 1\n        else:\n            right -= 1\n    return None<\/code><\/pre><p>On <code>[1, 3, 6, 9]<\/code> with target 9, the ends sum to 10. Pairing 9 with anything farther right than the 1 would only increase the sum, so discard 9. Now 1 + 6 is 7. Pairing 1 with anything smaller than 6 cannot reach 9, so discard 1. Finally 3 + 6 is 9. Every step removes an endpoint permanently or returns a solution. Each removal preserves every still-possible answer. That gives O(n) time and O(1) auxiliary space. The strict loop test prevents reusing a single element twice. Try <code>[3]<\/code> and target 6, then <code>[3, 3]<\/code> and target 6.<\/p>"],["A growing and shrinking window","<p>A <strong>window<\/strong> is a consecutive slice of the input. Use two indices to describe it without copying the slice. For a fixed-length window, you can often subtract the outgoing value and add the incoming value. For example, three consecutive delays in <code>[2, 5, 1, 3]<\/code> start with sum 8. Shift one place right and the new sum is 8 − 2 + 3 = 9. For a variable-length window, write down its rule first. If adding an item breaks the rule, shrinking must eventually restore it. An approach that assumes all values are positive may break when negative values are allowed.<\/p>"],["Independent exercise · at most k distinct identifiers","<p>Implement <code>longest_at_most_k(ids, k)<\/code>. Return the length of the longest contiguous slice with at most <em>k<\/em> distinct identifiers. Return 0 for empty input or for <em>k<\/em> ≤ 0. For <code>[\"A\", \"B\", \"A\", \"C\", \"C\"]<\/code> with <em>k<\/em> = 2, the answer is 3. Try a brute-force description first. Enumerating every starting position and growing a fresh valid window can take quadratic time. Reuse the work from the previous ending position. <strong>Hint:<\/strong> the window needs counts, because removing a single A might leave another A inside it.<\/p><details class=\"exercise-key\"><summary>Check your reasoning<\/summary><pre class=\"python\"><code>def longest_at_most_k(ids, k):\n    if k &lt;= 0:\n        return 0\n    left = 0\n    best = 0\n    counts = {}\n    for right, item in enumerate(ids):\n        counts[item] = counts.get(item, 0) + 1\n        while len(counts) &gt; k:\n            outgoing = ids[left]\n            counts[outgoing] -= 1\n            if counts[outgoing] == 0:\n                del counts[outgoing]\n            left += 1\n        best = max(best, right - left + 1)\n    return best<\/code><\/pre>\n<p>When C first arrives in the example, the window holds A twice, B once and C once. Removing the first A still leaves three distinct keys. Removing B leaves just A and C, restoring validity. A single <code>if<\/code> in place of <code>while<\/code> could leave an invalid window. A key with count zero must disappear or <code>len(counts)<\/code> will exaggerate the number of distinct items. After shrinking, <code>left<\/code> is the earliest valid start for this ending position. Updating <code>best<\/code> then considers the longest valid span ending at every position. Each item enters once and exits at most once. Expected time is O(n), despite the nested loop. The dictionary holds at most the smaller of <em>n<\/em> and <em>k<\/em> + 1 distinct keys. Test <code>[\"A\", \"A\"]<\/code> with <em>k<\/em> = 1 and <code>[\"A\"]<\/code> with <em>k<\/em> = 0.<\/p>\n<p><strong>Transfer.<\/strong> Return the largest sum of exactly three consecutive numbers, or <code>None<\/code> if fewer than three are available. Start with the sum of the first three as both <code>running<\/code> and <code>best<\/code>. For each <code>i<\/code> from 3 through the final index, add <code>numbers[i] - numbers[i - 3]<\/code>, then update <code>best<\/code>. For <code>[-8, -3, -2, -4]<\/code>, the result is <code>-9<\/code>. Initializing the best to zero would incorrectly invent an empty window. Explain why the fixed-window change works even with negative inputs.<\/p>\n<\/details>"]]},"day-05":{"title":"Sort intervals and search for a boundary","sections":[["Overview","<p><strong>Today’s outcome.<\/strong> Recognize two ways order helps. Sorting can bring related records together. Binary search can locate the first value satisfying a condition in an already ordered collection.<\/p>"],["Merge booked intervals","<p>A fictional station reserves half-open intervals <code>[start, end)<\/code>: the start is included and the end is excluded. Require each interval to have <code>start &lt; end<\/code>. For this exercise merge intervals with positive overlap and keep adjacent intervals separate. Thus <code>(2, 5)<\/code> and <code>(5, 8)<\/code> describe two bookings. Define that rule aloud. It determines one character in the code.<\/p><pre class=\"python\"><code>def merge_overlaps(intervals):\n    merged = []\n    for start, end in sorted(intervals):\n        if merged and start &lt; merged[-1][1]:\n            old_start, old_end = merged[-1]\n            merged[-1] = (old_start, max(old_end, end))\n        else:\n            merged.append((start, end))\n    return merged<\/code><\/pre><p>Python sorts these pairs by first field, breaking ties by the second. <code>sorted<\/code> makes a new list, preserving the input. In the test <code>merged and ...<\/code>, Python checks the second condition only when <code>merged<\/code> has an element. After sorting <code>[(8, 10), (1, 6), (3, 4), (6, 9)]<\/code>, the visits are <code>(1, 6), (3, 4), (6, 9), (8, 10)<\/code>. A contained interval does not shorten the first result, because we take the larger end. The 6-start interval touches the previous one and starts a new result. The last interval overlaps it. The output is <code>[(1, 6), (6, 10)]<\/code>. After each step only the final merged interval can overlap the next one, since starts increase. Sorting takes O(n log n) time in the worst case; the scan takes O(n). The sorted copy and result require O(n) space.<\/p><p><strong>Guided practice.<\/strong> Change the overlap question to “coalesce any blocks of uninterrupted reserved time,” including touching intervals. Which comparison changes? Replacing <code>&lt;<\/code> with <code>&lt;=<\/code> merges touching coverage. Show the two outputs on <code>[(1, 2), (2, 3)]<\/code>. Neither convention replaces a clear contract.<\/p>"],["Independent exercise · earliest compatible contact","<p>Implement <code>next_contact(starts, ready)<\/code>. A list contains sorted contact start times, including possible duplicates. Return the first <strong>index<\/strong> whose time is at least <code>ready<\/code>, or <code>None<\/code> if no start qualifies. For <code>[2, 5, 5, 11]<\/code> and readiness 5, return 1. A linear scan works. Now reduce the number of comparisons by about half of the remaining range on each step, even when several times are equal. <strong>Hint:<\/strong> at a suitable midpoint, remember that an earlier suitable index may still exist.<\/p><details class=\"exercise-key\"><summary>Check your reasoning<\/summary><pre class=\"python\"><code>def next_contact(starts, ready):\n    lo = 0\n    hi = len(starts)\n    while lo &lt; hi:\n        mid = (lo + hi) // 2\n        if starts[mid] &lt; ready:\n            lo = mid + 1\n        else:\n            hi = mid\n    if lo == len(starts):\n        return None\n    return lo<\/code><\/pre>\n<p>Initially no positions are ruled out. Everything before <code>lo<\/code> is known to be too early. Everything at or after <code>hi<\/code> within the list is known to qualify. If the midpoint is too early, sorting proves that every earlier item is also too early. Move <code>lo<\/code> past the midpoint. Otherwise store the midpoint as the new qualifying boundary <code>hi<\/code>. For our example, <code>(lo, hi)<\/code> visits <code>(0, 4), (0, 2), (0, 1), (1, 1)<\/code>. At termination the boundaries meet at the first qualifying index or the list length. This also handles empty input without indexing it. Time is O(log n) for a nonempty indexed sequence and extra space is O(1). A library equivalent is <code>bisect_left(starts, ready)<\/code> followed by the same end check.<\/p>\n<p><strong>Test your understanding.<\/strong> For the four starts above, readiness values 0, 6 and 12 should yield indices 0, 3 and <code>None<\/code>. Why would returning on the first equality fail? At the initial midpoint we find time 5 at index 2, while index 1 already qualifies. What happens if you set <code>lo = mid<\/code> when it is too early? A one-element range can repeat forever.<\/p>\n<p><strong>Transfer.<\/strong> Find the earliest contact strictly after readiness, keeping the same return convention. Now a value equal to readiness belongs to the “too early or equal” region. Change <code>starts[mid] &lt; ready<\/code> to <code>starts[mid] &lt;= ready<\/code>. For readiness 5, the result becomes 3. Trace the one-element input <code>[5]<\/code> with readiness 5. If a follow-up introduces unsorted input and requests the original index, sorting silently changes the positions; clarify whether “first” means earliest time or earliest original position before choosing an approach.<\/p>\n<\/details>"]]},"day-06":{"title":"Match the order of the work to a data structure","sections":[["Overview","<p><strong>Today’s outcome.<\/strong> Use a stack for nested work, a queue for arrival order and a linked list when a program gives you nodes and links. Draw tiny examples before implementing them.<\/p>"],["Stack and queue","<p>A stack gives the most recently added item back first. Use a Python list with <code>append<\/code> and <code>pop<\/code> at the end. Imagine suspending an outer task while you handle an inner one. When the inner task ends, the most recently suspended task resumes first. A queue returns the oldest item first. Use <code>collections.deque<\/code> with <code>append<\/code> and <code>popleft<\/code>. Example:<\/p><pre class=\"python\"><code>from collections import deque\n\npending = deque([\"upload\", \"report\"])\npending.append(\"refresh\")\nassert pending.popleft() == \"upload\"\nassert list(pending) == [\"report\", \"refresh\"]<\/code><\/pre><p>Appending to a Python list takes amortized O(1) time, because occasional resizes copy items. Removing from the end is also amortized O(1). Removing a list’s first element takes O(n) because subsequent elements move over. A deque supports constant-time operations at either end. If the queue can be empty, check it before removing anything. Try a paper trace with arrivals A then B, one removal, arrival C, and a second removal. A queue returns A then B. A stack returns B then C.<\/p>"],["Independent exercise · validate nested brackets","<p>Implement <code>valid_brackets(text)<\/code>. Input contains only the six bracket characters <code>()[]{}<\/code>. Return <code>True<\/code> if every opener closes in the correct order with a matching type. The empty string is valid. Examples: <code>\"{[]}\"<\/code> is valid, <code>\"([)]\"<\/code> is invalid, and <code>\"(\"<\/code> is invalid. Counting the opening and closing characters of each type misses the ordering error in the second example. <strong>Hint:<\/strong> if the next character closes something, which still-open bracket is it allowed to close?<\/p><details class=\"exercise-key\"><summary>Compare your solution<\/summary><pre class=\"python\"><code>def valid_brackets(text):\n    expected_open = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}\n    pending = []\n    for char in text:\n        if char in \"([{\":\n            pending.append(char)\n        elif not pending or pending.pop() != expected_open[char]:\n            return False\n    return not pending<\/code><\/pre>\n<p>Before each character, <code>pending<\/code> holds exactly the unmatched openers in encounter order. Closing requires the top item to match. Python evaluates <code>or<\/code> from left to right, so an empty stack immediately produces failure without calling <code>pop()<\/code>. After all characters the stack must also be empty. For <code>\"([)]\"<\/code>, the top is <code>\"[\"<\/code> when <code>\")\"<\/code> arrives, so the function fails immediately. Test <code>\"]\"<\/code>, <code>\"()[]\"<\/code> and <code>\"((\"<\/code>. Worst-case time is O(n), and all-open input creates O(n) auxiliary stack space.<\/p>\n<\/details>"],["Guided construction · reverse a linked list","<p>A node stores a value and a link to its successor. The head is a reference to the first node. A final node links to <code>None<\/code>. The following class defines a new type; its constructor <code>__init__<\/code> runs when you create a node. The parameter <code>self<\/code> is the particular node being initialized. In the example <code>b = a<\/code> would bind two names to the same object. Updating that object through either name is visible through the other.<\/p><pre class=\"python\"><code>class Node:\n    def __init__(self, value, next_node=None):\n        self.value = value\n        self.next = next_node\n\ndef reverse_list(head):\n    previous = None\n    current = head\n    while current is not None:\n        following = current.next\n        current.next = previous\n        previous = current\n        current = following\n    return previous\n\ntail = Node(\"B\")\nhead = Node(\"A\", tail)\nnew_head = reverse_list(head)\nassert new_head is tail\nassert tail.next is head\nassert head.next is None<\/code><\/pre><p>Trace A → B → C on paper. In iteration one, save B, point A’s link to <code>None<\/code>, then advance the two names. Now A is the reversed portion and B → C is the portion still to visit. Saving <code>following<\/code> before rewriting the link preserves access to the remainder. Each iteration moves one node from the untouched suffix to the reversed prefix. At the end <code>previous<\/code> is the new head. We assume an acyclic input. The reversal takes O(n) time and O(1) auxiliary space and changes the input links. The original head object still exists as the new tail. An empty head returns <code>None<\/code>. A one-node list returns the same node.<\/p><p><strong>Transfer.<\/strong> Find the middle of a finite acyclic list in one pass. For an even length, return the second of its two middle nodes. Set <code>slow = fast = head<\/code>. While <code>fast is not None and fast.next is not None<\/code>, move slow one link and fast two. Return slow. After <em>j<\/em> iterations slow has moved <em>j<\/em> positions and fast has advanced twice as far. Try lengths zero through four, recording the zero-based middle index. The expected answers are no node, 0, 1, 1, and 2. Explain why checking only <code>fast<\/code> could still attempt <code>None.next<\/code>.<\/p>"]]},"day-07":{"title":"Run a first timed coding interview","sections":[["Overview","<p><strong>Today’s outcome.<\/strong> Turn a vague prompt into a contract, solve it aloud, test it with purpose, and decide which foundation needs more practice. A clock measures where your reasoning stalls. Keep the worked solution covered until the timer rings.<\/p>"],["Before the timer · debug two small programs","<p>A debugging loop starts with the smallest failing input, predicts what should happen, observes where the state first diverges, and changes one thing. This is faster than editing several lines and rerunning the original large case.<\/p><p>A teammate wrote this audit of failed records. Read it and find the smallest input on which it overlooks a failure.<\/p><pre class=\"python\"><code>def failure_count(statuses):\n    count = 0\n    for i in range(1, len(statuses)):\n        if statuses[i] == \"fail\":\n            count += 1\n    return count<\/code><\/pre><p><code>[\"fail\"]<\/code> should return 1 and returns 0. <code>range(start, stop)<\/code> includes the start and excludes the stop. The first index is 0. A repair is <code>for status in statuses:<\/code> followed by <code>if status == \"fail\":<\/code>. Add <code>[]<\/code> and <code>[\"fail\", \"ok\", \"fail\"]<\/code> to verify the behavior.<\/p><p>Next, consider <code>if first_index.get(item): return first_index[item]<\/code> when <code>first_index = {\"A\": 0}<\/code> and <code>item = \"A\"<\/code>. Predict which branch runs. An integer 0 is false in a condition, so the saved position is ignored. Use <code>if item in first_index:<\/code> to ask the correct question. Empty strings and empty containers also evaluate to false. Distinguish presence from the truth value of the stored object.<\/p>"],["Timed problem · longest unique span","<p>You have <strong>35 minutes<\/strong>. A service receives a sequence of string identifiers. Return the length of the longest contiguous sequence with no repeated identifier. For <code>[\"A\", \"B\", \"B\", \"A\", \"C\"]<\/code> the answer is 3 from <code>[\"B\", \"A\", \"C\"]<\/code>. For an empty list return 0. Use the signature <code>longest_unique_span(ids)<\/code>. You may rely on average constant-time dictionary operations. Tell your interviewer if your solution stores identifiers.<\/p><ul>\n<li><strong>Minutes 0–5.<\/strong> Restate what contiguous means. Derive one normal case and one boundary case. Ask whether the interviewer needs a length or the actual slice, and whether identifiers may be empty strings.<\/li>\n<li><strong>Minutes 5–10.<\/strong> Give a correct baseline and its cost. For each start, a fresh set can grow until a duplicate appears. Explain what repeated work this baseline performs on an all-distinct input.<\/li>\n<li><strong>Minutes 10–25.<\/strong> Pick the minimum state that allows the left edge of the window to advance. State what the window represents, then code without consulting earlier lessons.<\/li>\n<li><strong>Minutes 25–35.<\/strong> Trace a tricky case, test the empty input and an all-equal input, and give complexity. Record the first part where you got stuck.<\/li>\n<\/ul><details class=\"exercise-key\"><summary>Review after the timer<\/summary><pre class=\"python\"><code>def longest_unique_span(ids):\n    last_seen = {}\n    left = 0\n    best = 0\n    for right, item in enumerate(ids):\n        if item in last_seen:\n            left = max(left, last_seen[item] + 1)\n        last_seen[item] = right\n        best = max(best, right - left + 1)\n    return best\n\nassert longest_unique_span([]) == 0\nassert longest_unique_span([\"A\", \"A\", \"A\"]) == 1\nassert longest_unique_span([\"A\", \"B\", \"B\", \"A\", \"C\"]) == 3\nassert longest_unique_span([\"\", \"A\", \"\"]) == 2<\/code><\/pre>\n<p>At each step, the window from <code>left<\/code> through <code>right<\/code> contains unique identifiers. A prior occurrence <strong>within<\/strong> the window forces its left edge just past that occurrence. A prior occurrence <strong>outside<\/strong> the window imposes no new condition. Taking the maximum enforces both rules. On <code>[\"A\", \"B\", \"B\", \"A\"]<\/code> the left boundary is 2 after the second B. The old A was at 0, so a blind assignment to 0 + 1 would move left backwards and incorrectly count a repeated B. Another correct solution keeps a set for the current window, evicting the leftmost identifier until the duplicate is gone. One pass using last-seen positions takes O(n) expected time and O(u) auxiliary space for <em>u<\/em> distinct keys.<\/p>\n<p><strong>Score and repair.<\/strong> Award one point each for clarifying the return value, producing a correct baseline with cost, stating the invariant, passing the four cases above plus an all-distinct case, and explaining time and auxiliary space. At 4–5 points with correct code, continue and re-solve in 48 hours. At 2–3 points, repeat the Day 4 window trace and retry on new identifiers before advancing the window problems. At 0–1, spend an extra session on Days 2 and 3, then solve by enumerating all starting positions. This score is a practice checkpoint.<\/p>\n<p><strong>Transfer.<\/strong> Return the earliest starting index and length of a longest unique span, with <code>(None, 0)<\/code> for empty input. Save <code>best_start = left<\/code> whenever the current length <strong>strictly exceeds<\/strong> the old best. Return <code>(best_start, best)<\/code>. For <code>[\"A\", \"B\", \"A\", \"C\", \"B\"]<\/code> both spans beginning at 1 and 2 have length three; return <code>(1, 3)<\/code>. Finish your review with a two-sentence explanation of the bug you were closest to writing and the exact input that would expose it.<\/p>\n<\/details><div class=\"inline-lab\"><p><strong>Project milestone<\/strong> · Trace a duplicate, a conflict and a late event against your dictionary. <a href=\"#book:workshop:1\" data-go=\"book:workshop:1\">Workshop step 1 · Decide what a report means<\/a>.<\/p><\/div>"]]},"day-08":{"title":"Trees, recursion, and worklists","sections":[["Overview","<p><strong>Today's goal.<\/strong> Given a new tree problem, explain what one function call promises to return. Then choose whether to visit a whole branch or a whole level first.<\/p>"],["Build a tree you can touch","<figure class=\"diagram\"><span class=\"figlabel\">Figure 01 · Four-node binary tree<\/span><svg aria-hidden=\"true\" focusable=\"false\" width=\"105pt\" height=\"163pt\" viewbox=\"0.00 0.00 105.40 163.40\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n<g id=\"fig01-graph0\" class=\"graph\" transform=\"scale(1 1) rotate(0) translate(7.2 156.2)\">\n<title>G<\/title>\n\n<g id=\"fig01-node1\" class=\"node\">\n<title>A<\/title>\n<ellipse fill=\"#e3efe5\" stroke=\"#528070\" cx=\"45.5\" cy=\"-132.5\" rx=\"16.5\" ry=\"16.5\"><\/ellipse>\n<text text-anchor=\"middle\" x=\"45.5\" y=\"-129.7\" font-family=\"DejaVu Sans\" font-size=\"11.00\" fill=\"#133e34\">A<\/text>\n<\/g>\n\n<g id=\"fig01-node2\" class=\"node\">\n<title>B<\/title>\n<ellipse fill=\"#e3efe5\" stroke=\"#528070\" cx=\"16.5\" cy=\"-74.5\" rx=\"16.5\" ry=\"16.5\"><\/ellipse>\n<text text-anchor=\"middle\" x=\"16.5\" y=\"-71.7\" font-family=\"DejaVu Sans\" font-size=\"11.00\" fill=\"#133e34\">B<\/text>\n<\/g>\n\n<g id=\"fig01-edge1\" class=\"edge\">\n<title>A-&gt;B<\/title>\n<path fill=\"none\" stroke=\"#59726d\" d=\"M38.18,-117.37C34.79,-110.82 30.7,-102.92 26.99,-95.75\"><\/path>\n<polygon fill=\"#59726d\" stroke=\"#59726d\" points=\"28.96,-94.38 23.72,-89.43 24.73,-96.57 28.96,-94.38\"><\/polygon>\n<\/g>\n\n<g id=\"fig01-node3\" class=\"node\">\n<title>C<\/title>\n<ellipse fill=\"#e3efe5\" stroke=\"#528070\" cx=\"74.5\" cy=\"-74.5\" rx=\"16.5\" ry=\"16.5\"><\/ellipse>\n<text text-anchor=\"middle\" x=\"74.5\" y=\"-71.7\" font-family=\"DejaVu Sans\" font-size=\"11.00\" fill=\"#133e34\">C<\/text>\n<\/g>\n\n<g id=\"fig01-edge2\" class=\"edge\">\n<title>A-&gt;C<\/title>\n<path fill=\"none\" stroke=\"#59726d\" d=\"M52.82,-117.37C56.21,-110.82 60.3,-102.92 64.01,-95.75\"><\/path>\n<polygon fill=\"#59726d\" stroke=\"#59726d\" points=\"66.27,-96.57 67.28,-89.43 62.04,-94.38 66.27,-96.57\"><\/polygon>\n<\/g>\n\n<g id=\"fig01-node4\" class=\"node\">\n<title>D<\/title>\n<ellipse fill=\"#e3efe5\" stroke=\"#528070\" cx=\"16.5\" cy=\"-16.5\" rx=\"16.5\" ry=\"16.5\"><\/ellipse>\n<text text-anchor=\"middle\" x=\"16.5\" y=\"-13.7\" font-family=\"DejaVu Sans\" font-size=\"11.00\" fill=\"#133e34\">D<\/text>\n<\/g>\n\n<g id=\"fig01-edge3\" class=\"edge\">\n<title>B-&gt;D<\/title>\n<path fill=\"none\" stroke=\"#59726d\" d=\"M16.5,-57.9C16.5,-52.32 16.5,-45.91 16.5,-39.87\"><\/path>\n<polygon fill=\"#59726d\" stroke=\"#59726d\" points=\"18.88,-39.82 16.5,-33.02 14.12,-39.82 18.88,-39.82\"><\/polygon>\n<\/g>\n<\/g>\n<\/svg>\n<figcaption>A has children B and C. B has one child, D. Heights count nodes here. Distances in the nearest-leaf exercise count edges.<\/figcaption><\/figure><p>A node contains a value and references to other nodes. In a binary tree, each node has up to two children. The root is the starting node. A leaf has no children. In this rooted tree there is exactly one path from the root to each node. Build this example and draw its four circles on paper.<\/p><pre class=\"python\"><code>class Node:\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right\n\nroot = Node(\"A\", Node(\"B\", Node(\"D\")), Node(\"C\"))\nassert root.left.left.value == \"D\"<\/code><\/pre><p>Suppose you want the height, measured in nodes along the longest root-to-leaf path. For an empty tree, the answer is zero. If someone handed you the left and right heights, all that remains is to take the larger height and add one for the current node. Recursion lets the same function deliver each smaller answer.<\/p><pre class=\"python\"><code>def height(node):\n    if node is None:\n        return 0\n    left_height = height(node.left)\n    right_height = height(node.right)\n    return 1 + max(left_height, right_height)\n\nassert height(root) == 3<\/code><\/pre><p>Trace just the left branch. The call on A pauses for B. B pauses for D. D receives two zeros and returns one. B receives one and zero and returns two. A still needs the result for C, which is one. A returns three. Every call owns its own local variables. This traversal is depth-first search (DFS). It finishes a branch before visiting its sibling. The function visits each of the n nodes once, so time is O(n). It uses O(h) active calls for height h. A single long chain can exceed Python's recursion limit.<\/p>"],["Walk one level at a time","<p>Breadth-first search (BFS) uses a queue. Add the root. Remove the oldest node and append its children. In our example the queue changes from [A] to [B, C] to [C, D]. Removing a node proves that its depth is no greater than the depth of any node waiting behind it. Use a deque so removing from the front takes constant time.<\/p><pre class=\"python\"><code>from collections import deque\n\ndef level_order(root):\n    if root is None:\n        return []\n    queue = deque([root])\n    values = []\n    while queue:\n        node = queue.popleft()\n        values.append(node.value)\n        if node.left is not None:\n            queue.append(node.left)\n        if node.right is not None:\n            queue.append(node.right)\n    return values\n\nassert level_order(root) == [\"A\", \"B\", \"C\", \"D\"]<\/code><\/pre><p><strong>Guided change.<\/strong> Create a separate example named <code>extended = Node(\"A\", Node(\"B\", Node(\"D\")), Node(\"C\", None, Node(\"E\")))<\/code>. Keep <code>root<\/code> as originally defined for the checks below. Predict how <code>height(extended)<\/code> and <code>level_order(extended)<\/code> differ from the first run. The height stays three. The traversal becomes A, B, C, D, E. Remember that returning all values costs O(n) space even when the queue is small.<\/p>"],["Independent exercise — Nearest leaf","<p>Implement <code>nearest_leaf_depth(root)<\/code>. Count <strong>edges<\/strong> from root to leaf. Return <code>None<\/code> for an empty tree. On the original tree the answer is 1, because C is a leaf. A single node has depth 0. A chain of four nodes has nearest leaf depth 3. Write your solution before reading the next paragraph.<\/p><p><strong>Hint.<\/strong> A missing child is an empty reference. A leaf is an existing node with two missing children. In a left-only chain, confusing these two definitions gives the wrong answer immediately.<\/p><details class=\"exercise-key\"><summary>See the worked answer<\/summary><p><strong>Walkthrough and answer.<\/strong> Put a depth beside each queued node. Its children belong to the next depth. The first leaf removed is nearest because the queue processes depths in increasing order.<\/p>\n<pre class=\"python\"><code>def nearest_leaf_depth(root):\n    if root is None:\n        return None\n    queue = deque([(root, 0)])\n    while queue:\n        node, depth = queue.popleft()\n        if node.left is None and node.right is None:\n            return depth\n        for child in (node.left, node.right):\n            if child is not None:\n                queue.append((child, depth + 1))\n\nassert nearest_leaf_depth(root) == 1\nassert nearest_leaf_depth(Node(\"x\", Node(\"y\"))) == 1\nassert nearest_leaf_depth(None) is None<\/code><\/pre>\n<p>Worst-case time is O(n). Temporary space is O(w), where w is the largest level width. <strong>Transfer.<\/strong> Return every level as a separate list. At the start of each outer iteration, capture the current queue length and remove exactly that many nodes. Check for the original tree using <code>[[\"A\"], [\"B\", \"C\"], [\"D\"]]<\/code>. <strong>Exit check.<\/strong> Explain why the height example returns three and the nearest-leaf example returns one. Your explanation should mention both the chosen path and the unit.<\/p>\n<\/details><p><strong>Lab 08.<\/strong> Transfer the level-by-level traversal into <code>level_values(root)<\/code>. The lab represents a node as a three-item list <code>[value, left, right]<\/code>. For example, <code>[7, [2, None, None], None]<\/code> represents a root 7 with a single left child 2 and should return <code>[[7], [2]]<\/code>. Unpack a nonempty node with <code>value, left, right = node<\/code>. Preserve one result list per level.<\/p>"]]},"day-09":{"title":"Graphs and shortest routes","sections":[["Overview","<p><strong>Today's goal.<\/strong> Given a map of possible connections, find a shortest route, handle cycles, and explain precisely what “shortest” means.<\/p>"],["Turn a map into Python data","<p>A graph contains vertices (things) and edges (connections). An adjacency list stores the outgoing neighbors of each vertex. The following toy map is directed. A link from A to B alone promises no link from B to A. The tuple values also give us a consistent order when routes tie.<\/p><pre class=\"python\"><code>links = {\n    \"A\": (\"B\", \"C\"),\n    \"B\": (\"A\", \"D\"),\n    \"C\": (\"D\",),\n    \"D\": (\"E\",),\n    \"E\": (),\n}<\/code><\/pre><p>If you carry over tree DFS unchanged, A can send you to B, B can send you to A, and the search can continue forever. Mark each vertex as seen <strong>when you add it<\/strong> to the worklist. Two earlier vertices can both point to D. Marking D on discovery keeps a single pending copy. Choose a list as a stack when all you need is reachability. It removes the most recently added item first.<\/p><pre class=\"python\"><code>def reachable(graph, start):\n    stack = [start]\n    seen = {start}\n    while stack:\n        here = stack.pop()\n        for nxt in graph.get(here, ()):\n            if nxt not in seen:\n                seen.add(nxt)\n                stack.append(nxt)\n    return seen\n\nassert reachable(links, \"C\") == {\"C\", \"D\", \"E\"}<\/code><\/pre><p>A route with the fewest edges needs another promise. Explore all one-hop routes before any two-hop route, then two-hop routes before any three-hop route. A FIFO queue gives this order. Store the predecessor that first discovered each vertex and the queue can hold just vertex names.<\/p><pre class=\"python\"><code>from collections import deque\n\ndef shortest_route(graph, start, goal):\n    queue = deque([start])\n    parent = {start: None}\n    while queue:\n        here = queue.popleft()\n        if here == goal:\n            route = []\n            while here is not None:\n                route.append(here)\n                here = parent[here]\n            return route[::-1]\n        for nxt in graph.get(here, ()):\n            if nxt not in parent:\n                parent[nxt] = here\n                queue.append(nxt)\n    return None\n\nassert shortest_route(links, \"A\", \"E\") == [\"A\", \"B\", \"D\", \"E\"]\nassert shortest_route(links, \"C\", \"C\") == [\"C\"]\nassert shortest_route(links, \"E\", \"A\") is None<\/code><\/pre><p>The slice <code>route[::-1]<\/code> creates a list in the reverse order. Our contract accepts string names and treats an absent adjacency entry as a vertex with no outgoing edges. Trace the discovery order from A. B and C enter at depth one. B discovers D at depth two. C sees that D already has a parent. D discovers E at depth three. Following parents from E gives E, D, B, A. Reverse once to recover the route. For V reachable vertices and E outgoing edges examined, time is O(V + E), and auxiliary space is O(V). Copying the whole route at every discovery can make a long chain expensive.<\/p>"],["Independent exercise — Several starting stations","<p>Write <code>hop_distances(graph, starts)<\/code> to return a dictionary of the minimum number of hops <strong>from any<\/strong> listed start. Include reachable vertices only. Duplicate starts are allowed. Using the directed links A→B, A→C, B→A, B→D, C→D, D→E and starts [\"B\", \"E\", \"B\"], expect {\"B\": 0, \"E\": 0, \"A\": 1, \"D\": 1, \"C\": 2}. With no starts, expect {}.<\/p><p><strong>Hint.<\/strong> Imagine placing a token on each starting station at time zero. After one tick each token can move across one link. Think about which items belong in the queue before the first tick.<\/p><details class=\"exercise-key\"><summary>Compare your solution<\/summary><pre class=\"python\"><code>def hop_distances(graph, starts):\n    distance = dict.fromkeys(starts, 0)\n    queue = deque(distance)\n    while queue:\n        here = queue.popleft()\n        for nxt in graph.get(here, ()):\n            if nxt not in distance:\n                distance[nxt] = distance[here] + 1\n                queue.append(nxt)\n    return distance\n\nassert hop_distances(links, [\"B\", \"E\", \"B\"]) == {\n    \"B\": 0, \"E\": 0, \"A\": 1, \"D\": 1, \"C\": 2\n}<\/code><\/pre>\n<p><code>dict.fromkeys(starts, 0)<\/code> creates a dictionary with one entry per distinct start, each mapped to zero. Iterating over a dictionary yields its keys, so <code>deque(distance)<\/code> starts with those distinct names. All initial vertices enter before the first expansion. Thus each first arrival has the smallest distance from the entire starting set. With S input starts, the cost is O(S + V + E) time and O(V) space. <strong>Transfer.<\/strong> If A→B takes 100 milliseconds and A→C→B takes two milliseconds total, which answer does BFS return? One hop, A→B. For minimum travel time with nonnegative weights, prioritize the smallest <em>accumulated<\/em> travel time and relax an edge whenever it improves the known time. This is Dijkstra's algorithm. <strong>Exit check.<\/strong> Give an example where DFS returns a longer first route. Then explain why a visited set alone cannot reconstruct any route.<\/p>\n<\/details><p><strong>Lab 09.<\/strong> In <code>shortest_hops(links, source, target)<\/code>, the caller wants a single edge count. The endpoints may be identical or absent from the adjacency dictionary. Use the source at distance zero, return its distance when you reach the target, and return <code>-1<\/code> if the search ends first. Test an identical endpoint and a directed edge in reverse.<\/p>"]]},"day-10":{"title":"Dependencies and cycles","sections":[["Overview","<p><strong>Today's goal.<\/strong> Given tasks with prerequisites, return an executable order or explain why none exists. Practice specifying input direction and tie handling aloud.<\/p>"],["Read the edge in the right direction","<p>Suppose “load configuration” must happen before “start receiver.” Represent that relation as (load, start) and draw an arrow from load to start. A valid global order places the source of every arrow before its destination. This is a topological order. Several orders can satisfy the same requirements. A directed cycle makes them impossible. Try ordering calibrate before validate and validate before calibrate on paper.<\/p><p>Count how many prerequisites each task still needs. This number is its remaining indegree. Initially, a task with zero indegree is ready. After completing a task, decrement the count of each direct dependent. The moment a dependent reaches zero, its final prerequisite has completed. Our contract accepts a list of distinct task names and edges referring to those tasks. Repeated edges express the same dependency, so we deduplicate them.<\/p><pre class=\"python\"><code>from collections import deque\n\ndef dependency_order(tasks, edges):\n    outgoing = {task: [] for task in tasks}\n    remaining = {task: 0 for task in tasks}\n    for source, dest in dict.fromkeys(edges):\n        outgoing[source].append(dest)\n        remaining[dest] += 1\n\n    ready = deque(task for task in tasks if remaining[task] == 0)\n    result = []\n    while ready:\n        done = ready.popleft()\n        result.append(done)\n        for nxt in outgoing[done]:\n            remaining[nxt] -= 1\n            if remaining[nxt] == 0:\n                ready.append(nxt)\n    return result if len(result) == len(tasks) else None\n\ntasks = [\"load\", \"log\", \"start\", \"verify\"]\nedges = [(\"load\", \"start\"), (\"start\", \"verify\"), (\"log\", \"verify\")]\nassert dependency_order(tasks, edges) == [\"load\", \"log\", \"start\", \"verify\"]\nassert dependency_order([\"a\"], [(\"a\", \"a\")]) is None\nassert dependency_order([], []) == []<\/code><\/pre><p>The expression <code>{task: [] for task in tasks}<\/code> is a dictionary comprehension. Read it as “for each task, store a new empty list under that key.” A generator such as <code>task for task in tasks if remaining[task] == 0<\/code> supplies just the names that pass its test. Follow the trace. The initial counts in task order are 0, 0, 1, 2. Removing load releases start and leaves log in front of it. Removing log lowers verify to one. Removing start releases verify. If the queue empties early, every unfinished task still needs another unfinished task. Following unmet prerequisites must eventually repeat a vertex in a finite graph. That repetition proves a cycle exists. Some unfinished tasks can be downstream from the cycle as well.<\/p><p><strong>Guided change.<\/strong> Add an isolated task “report,” then check that it appears exactly once. Test orders using two properties. Every task must appear once and, for each edge, the source position must precede the destination position. An exact list assertion is appropriate when input order and the tie policy are part of the contract. Runtime is O(V + E) for V tasks and E input edge pairs, with expected constant-time hash operations. The adjacency structures and queue take O(V + E) space.<\/p>"],["Independent exercise — How many installation rounds?","<p>Each task takes one round. You have unlimited workers, and tasks released during one round may start in the following round. Return the minimum number of rounds, zero for no work, or <code>None<\/code> for a cycle. For the four-task example, load and log take round one, start takes round two, verify takes round three.<\/p><p><strong>Hint.<\/strong> A queue can hold tasks from two different rounds while the loop is running. Capture the number currently ready before starting each round. For this exercise reuse the contract and graph construction from the worked example.<\/p><details class=\"exercise-key\"><summary>Compare your solution<\/summary><pre class=\"python\"><code>def installation_rounds(tasks, edges):\n    outgoing = {task: [] for task in tasks}\n    remaining = dict.fromkeys(tasks, 0)\n    for source, dest in dict.fromkeys(edges):\n        outgoing[source].append(dest)\n        remaining[dest] += 1\n    ready = deque(task for task in tasks if remaining[task] == 0)\n    rounds = completed = 0\n    while ready:\n        for _ in range(len(ready)):\n            done = ready.popleft()\n            completed += 1\n            for nxt in outgoing[done]:\n                remaining[nxt] -= 1\n                if remaining[nxt] == 0:\n                    ready.append(nxt)\n        rounds += 1\n    return rounds if completed == len(tasks) else None\n\nassert installation_rounds(tasks, edges) == 3\nassert installation_rounds([\"x\", \"y\"], []) == 1\nassert installation_rounds([\"x\", \"y\"], [(\"x\", \"y\"), (\"y\", \"x\")]) is None<\/code><\/pre>\n<p>The start of each round includes every task eligible at that instant. Starting all of them immediately is optimal because workers are unlimited and doing work earlier cannot delay a dependent. Time and space have the same bounds as before. <strong>Transfer.<\/strong> Give two examples in which the round calculation needs to change. A fixed worker limit introduces competition among ready tasks. Varying durations means different finish times within a round. <strong>Exit check.<\/strong> Why would a loop that drains the whole queue before incrementing the round count report one round for a chain? Show where newly released tasks get consumed.<\/p>\n<\/details><p><strong>Lab 10.<\/strong> The exercise <code>can_finish(count, edges)<\/code> numbers jobs from 0 to count − 1 and asks for a Boolean. Each edge is a two-item <strong>list<\/strong>, and the supplied input has unique edges. Iterate with <code>for source, dest in edges:<\/code>. A list cannot be a dictionary key, so passing these lists to <code>dict.fromkeys(edges)<\/code> would fail. Include the jobs with no edges when comparing the completed count with the total.<\/p>"]]},"day-11":{"title":"Heaps and priority queues","sections":[["Overview","<p><strong>Today's goal.<\/strong> Use a heap to keep only the strongest k observations or to merge sorted feeds. Say what the smallest item <em>means<\/em> before choosing what to push.<\/p>"],["A data structure with one cheap question","<p>Imagine a stream of millions of signal scores. You want the three largest scores, including equal scores from different observations. Sorting every score would cost O(n log n) time and retain all n values. Instead keep the best three seen so far. The only question when a new score arrives is whether it beats the weakest score you chose. A min-heap puts the smallest value at index zero. Its internal list is partly ordered. For a node at index i, its children, when present, have indices 2i+1 and 2i+2, and each child is at least as large. The remaining positions are not a sorted sequence.<\/p><p>Python's <code>heapq.heappush<\/code> inserts and <code>heappop<\/code> removes the smallest. Each operation repairs at most one path through a heap of height O(log k). Looking at <code>heap[0]<\/code> takes O(1). When the heap is full and the new score beats its root, <code>heapreplace<\/code> removes the root and inserts the new score.<\/p><pre class=\"python\"><code>import heapq\n\ndef largest_scores(scores, k):\n    if k &lt; 0:\n        raise ValueError(\"k must be nonnegative\")\n    if k == 0:\n        return []\n    best = []\n    for score in scores:\n        if len(best) &lt; k:\n            heapq.heappush(best, score)\n        elif score &gt; best[0]:\n            heapq.heapreplace(best, score)\n    return sorted(best, reverse=True)\n\nassert largest_scores([8, 3, 7, 9, 7], 3) == [9, 8, 7]\nassert largest_scores([-3, -2], 8) == [-2, -3]<\/code><\/pre><p>Trace just the <strong>contents<\/strong>, ignoring internal order. After 8, 3, 7 they are {3, 7, 8}. The score 9 replaces 3. The final 7 equals the weakest chosen score, so keeping the existing 7 gives the correct multiset. The invariant is simple enough to prove by induction. After each item, the heap contains the largest min(k, items seen) scores. For m = min(n, k), scanning and final sorting take O(n log(m + 1)) time when k is positive, with O(m) retained scores. If the caller only wants the kth largest, once at least k values have arrived, the root itself is the answer.<\/p>"],["Independent exercise — Merge several sorted feeds","<p>Given a list of sorted integer timestamp lists, return all timestamps in order, preserving duplicates. Some feeds may be empty. For [[1, 8], [], [1, 4, 9]], expect [1, 1, 4, 8, 9]. Sorting a concatenated list is a working baseline. Exploit existing order to reduce the number of candidates you compare.<\/p><p><strong>Hint.<\/strong> The next global minimum must be the first unread value of at least one feed. Place one item per nonempty feed in the heap. What two pieces of information let you fetch that feed's next item?<\/p><details class=\"exercise-key\"><summary>Compare your solution<\/summary><pre class=\"python\"><code>def merge_feeds(feeds):\n    heap = [(feed[0], i, 0) for i, feed in enumerate(feeds) if feed]\n    heapq.heapify(heap)\n    merged = []\n    while heap:\n        value, source, index = heapq.heappop(heap)\n        merged.append(value)\n        next_index = index + 1\n        if next_index &lt; len(feeds[source]):\n            next_value = feeds[source][next_index]\n            heapq.heappush(heap, (next_value, source, next_index))\n    return merged\n\nassert merge_feeds([[1, 8], [], [1, 4, 9]]) == [1, 1, 4, 8, 9]\nassert merge_feeds([[], []]) == []<\/code><\/pre>\n<p>The tuple compares by timestamp, then source, then index. Distinct source indexes settle ties without comparing payload objects. For the example the initial candidates are the two 1s. Popping the first makes 8 a candidate. The other 1 is still smaller, so it comes out next and exposes 4. For F feeds, H nonempty feeds and N total items, the cost is O(F + N log(H + 1)) time and O(H) auxiliary space, plus O(N) for the result. A generator can <code>yield value<\/code> on each pop so the caller can consume results incrementally.<\/p>\n<p><strong>Transfer.<\/strong> Consider a priority queue of (priority, job) pairs in which job is a custom object. Equal priorities make Python try to compare the objects. Add a strictly increasing integer between priority and job to break ties and preserve insertion order. <strong>Exit check.<\/strong> Why is scanning the heap's internal list incorrect for sorted output? Draw a legal heap [1, 7, 3] and read its list order aloud.<\/p>\n<\/details><p><strong>Lab 11.<\/strong> Adapt the ranked-score example to <code>largest_latencies(samples, k)<\/code>. The contract treats any <code>k &lt;= 0<\/code> as an empty result. Write a test with negative k before reusing the heap logic. Duplicate latency readings remain separate observations.<\/p>"]]},"day-12":{"title":"Backtracking and dynamic programming","sections":[["Overview","<p><strong>Today's goal.<\/strong> Turn a choice into a recurrence. Decide which information distinguishes subproblems and recognize when repeated computation can be reused.<\/p>"],["First enumerate the choices","<p>A traveler at position zero wants to finish at n. Each jump advances one or two positions. For n = 3, the legal sequences are [1, 1, 1], [1, 2], and [2, 1]. To list them, choose a jump, explore all completions, then undo the choice so a sibling branch starts with the same history. This is backtracking.<\/p><pre class=\"python\"><code>def jump_sequences(n):\n    answers = []\n    path = []\n\n    def visit(remaining):\n        if remaining == 0:\n            answers.append(path.copy())\n            return\n        for step in (1, 2):\n            if step &lt;= remaining:\n                path.append(step)\n                visit(remaining - step)\n                path.pop()\n\n    visit(n)\n    return answers\n\nassert jump_sequences(3) == [[1, 1, 1], [1, 2], [2, 1]]<\/code><\/pre><p>Suppose you append <code>path<\/code> itself into answers. Every saved reference points to the same list that you later empty. The copies preserve each finished sequence. There can be exponentially many sequences, so listing them all requires exponential work for large n. For an input of zero there is one successful sequence, the empty sequence. This base case also makes counting work.<\/p><p>If the question asks for the <strong>number<\/strong> of sequences, two recursive calls with the same remaining distance have the same answer, regardless of how they got there. Define ways(t) as the number of ways to travel exactly t positions. The final jump has length one or two, splitting all valid paths into disjoint groups. Thus ways(t) = ways(t−1) + ways(t−2), with ways(0) = 1 and ways(1) = 1. Dynamic programming computes a value per distinct state. Memoization saves recursive answers as they are needed. Tabulation computes smaller states first.<\/p><pre class=\"python\"><code>def count_jumps(n):\n    if n &lt; 0:\n        raise ValueError(\"n must be nonnegative\")\n    if n == 0:\n        return 1\n    previous, current = 1, 1\n    for distance in range(2, n + 1):\n        previous, current = current, previous + current\n    return current\n\nassert [count_jumps(n) for n in range(6)] == [1, 1, 2, 3, 5, 8]<\/code><\/pre><p>The two variables at the start of iteration t hold ways(t−2) and ways(t−1). Assignment evaluates both right-hand expressions before updating either variable. Time is O(n) additions and space is O(1) integer slots. For very large n the exact integers themselves grow. A different objective changes the recurrence. If a jump lands at position t with entry cost fee[t], then the cheapest way to land there costs fee[t] + min(cost[t−1], cost[t−2]) once both predecessors exist. Define start and first-landing costs separately.<\/p>"],["Independent exercise — A board with blocked locations","<p>Count paths from top-left to bottom-right in a rectangular board. You may move only right or down. A dot is open and a hash is blocked. An empty board or blocked start/end yields zero. For [\"...\", \".#.\", \"...\"], expect two. For [\".\"], expect one. First draw a table and annotate what each cell means <strong>in one sentence<\/strong>.<\/p><p><strong>Hint.<\/strong> A reachable open cell can get paths from above and the left. These groups have different final steps. Keep the start as a separate base case because it has no predecessor.<\/p><details class=\"exercise-key\"><summary>Compare your solution<\/summary><pre class=\"python\"><code>def board_paths(board):\n    if not board or not board[0]:\n        return 0\n    rows, cols = len(board), len(board[0])\n    ways = [[0] * cols for _ in range(rows)]\n    for row in range(rows):\n        for col in range(cols):\n            if board[row][col] == \"#\":\n                continue\n            if row == 0 and col == 0:\n                ways[row][col] = 1\n                continue\n            above = ways[row - 1][col] if row &gt; 0 else 0\n            left = ways[row][col - 1] if col &gt; 0 else 0\n            ways[row][col] = above + left\n    return ways[-1][-1]\n\nassert board_paths([\"...\", \".#.\", \"...\"]) == 2\nassert board_paths([\".#\", \"..\"]) == 1\nassert board_paths([\"#\"]) == 0\nassert board_paths([]) == 0<\/code><\/pre>\n<p>The sample rows of the filled table are [1, 1, 1], [1, 0, 1], [1, 1, 2]. O(rows × cols) additions and table slots suffice. Building a two-dimensional table as <code>[[0] * cols] * rows<\/code> aliases the rows, so changing a cell also changes other rows. <strong>Transfer.<\/strong> Sketch a one-row version. Immediately before column c updates, the old entry at c comes from above and the updated entry at c−1 comes from the left. A blocked cell must reset its old entry to zero. <strong>Exit check.<\/strong> Explain why a count can merge histories that path enumeration must keep distinct.<\/p>\n<\/details><p><strong>Lab 12.<\/strong> In <code>min_packets(sizes, target)<\/code>, each positive size is reusable and the objective is the fewest packets for an exact sum. Let <code>best[t]<\/code> mean the fewest packets that form total t. Set <code>best[0] = 0<\/code> and give unreachable totals an initial value larger than any feasible answer, such as <code>target + 1<\/code>. For each t, try each size s ≤ t with reachable t − s and consider <code>1 + best[t - s]<\/code>. Return <code>-1<\/code> if the target is still unreachable. Try sizes [1, 3, 4] and target 6. Choosing 4 first takes three packets, while 3 + 3 takes two.<\/p>"]]},"day-13":{"title":"Design an interface and keep its promises","sections":[["Overview","<p><strong>Today's goal.<\/strong> Implement a small stateful class whose behavior survives updates, capacity limits, and repeated calls. Interviewers can ask a caller-facing question such as “what happens on a miss?” before asking about your data structure.<\/p>"],["Model behavior as a sequence of calls","<p>An ordinary dictionary maps a key to a value. A bounded cache also needs an eviction rule. In a least-recently-used (LRU) cache, reading or writing a key makes it the newest key. When capacity is exceeded, discard the oldest key. Decide what one public method call means. Here keys are hashable, values may be any Python object, a miss raises KeyError, negative capacity raises ValueError, and zero capacity retains nothing. We are modeling calls from one thread.<\/p><p>With capacity two, put A, put B, get A, put C. List the keys from oldest to newest after every call. The states are [A], [A, B], [B, A], [A, C]. B is evicted. Rewriting an existing key must also update recency. At the end of every public call, each stored key appears once and the capacity bound holds. These statements are the class invariants.<\/p><pre class=\"python\"><code>from collections import OrderedDict\n\nclass LRUCache:\n    def __init__(self, capacity):\n        if capacity &lt; 0:\n            raise ValueError(\"capacity must be nonnegative\")\n        self.capacity = capacity\n        self._items = OrderedDict()\n\n    def get(self, key):\n        value = self._items[key]\n        self._items.move_to_end(key)\n        return value\n\n    def put(self, key, value):\n        self._items[key] = value\n        self._items.move_to_end(key)\n        if len(self._items) &gt; self.capacity:\n            self._items.popitem(last=False)\n\ncache = LRUCache(2)\ncache.put(\"A\", None)\ncache.put(\"B\", 7)\nassert cache.get(\"A\") is None\ncache.put(\"C\", 8)\ntry:\n    cache.get(\"B\")\nexcept KeyError:\n    pass\nelse:\n    raise AssertionError(\"B should have been evicted\")<\/code><\/pre><p>OrderedDict can move a known key to an end and remove the oldest key efficiently. Lookup, movement, insertion and eviction are O(1) on average for standard hashable keys. Storage is O(capacity) entries. If asked to build these operations yourself, use a dictionary from key to linked-list node, and a doubly linked list for recency. Moving a known node means reconnecting its immediate predecessor and successor before attaching it at the newest end. Removing the oldest also requires deleting that node's key from the dictionary. A plain list makes deleting a key in the middle linear time.<\/p><p><strong>Guided test.<\/strong> Write a call sequence that detects a cache which fails to refresh on <em>overwrite<\/em>. With capacity two, put A, put B, overwrite A, put C. A must contain the new value, and B must be absent. Test zero capacity separately. Returning <code>None<\/code> on a miss would be ambiguous if <code>None<\/code> were also a valid value, hence the explicit exception.<\/p>"],["Independent exercise — Detect recent duplicates","<p>Implement <code>RecentEvents(window).observe(event_id)<\/code>. Return True when that ID appeared in the <strong>previous window observations<\/strong>. Record the new observation whether the answer is True or False. Window counts observations, including repeats. Event IDs are hashable. Reject negative windows. For window 2 and the inputs A, A, B, A, C, A, expect False, True, False, True, False, True. For window zero, always return False.<\/p><p><strong>Hint.<\/strong> Which particular old observation expires when adding a new one? Can a set tell you whether a second copy of the expired value remains? Track a queue of individual observations and a count per ID.<\/p><details class=\"exercise-key\"><summary>Compare your solution<\/summary><pre class=\"python\"><code>from collections import Counter, deque\n\nclass RecentEvents:\n    def __init__(self, window):\n        if window &lt; 0:\n            raise ValueError(\"window must be nonnegative\")\n        self.window = window\n        self._recent = deque()\n        self._counts = Counter()\n\n    def observe(self, event_id):\n        repeated = event_id in self._counts\n        self._recent.append(event_id)\n        self._counts[event_id] += 1\n        if len(self._recent) &gt; self.window:\n            expired = self._recent.popleft()\n            self._counts[expired] -= 1\n            if self._counts[expired] == 0:\n                del self._counts[expired]\n        return repeated\n\nevents = RecentEvents(2)\nassert [events.observe(x) for x in \"AABACA\"] == [\n    False, True, False, True, False, True\n]\nassert RecentEvents(0).observe(\"x\") is False<\/code><\/pre>\n<p>Answer the membership question before recording the new ID, or every event will match itself. The queue retains the most recent observations in order. The count dictionary contains exactly their positive multiplicities. Expected time per call is O(1) and space is O(window + 1). <strong>Transfer.<\/strong> What changes if the window is “last ten seconds”? You need event timestamps, an expiration boundary, a clock or input-order contract, and a policy for late events. With monotonic timestamps, several observations may expire in one call. <strong>Exit check.<\/strong> Explain why rereading a cache key refreshes recency, while a duplicate-event lookup must still record another occurrence.<\/p>\n<\/details><p><strong>Lab 13.<\/strong> Adapt eviction and recency to the function <code>cache_reads(capacity, operations)<\/code>. Here every stored value is an integer. Collect one output per get, using <code>None<\/code> for a miss. A miss leaves the order alone. Test two gets around a put to distinguish a miss from reading the stored value zero. Read the starter’s operation format before writing the adapter.<\/p><div class=\"inline-lab\"><p><strong>Project milestone<\/strong> · Define the Inbox interface and add one failing test. <a href=\"#book:workshop:2\" data-go=\"book:workshop:2\">Workshop step 2 · Survive a restart<\/a>.<\/p><\/div>"]]},"day-14":{"title":"Two-problem coding rehearsal","sections":[["Overview","<p><strong>Today's goal.<\/strong> Produce two complete solutions from a blank editor under one timer. Give partial work a fair assessment and identify the exact skill to revisit. These are original practice problems. The 90-minute timer is a course exercise.<\/p>"],["Set the timer before reading the answers","<p>Use minutes 0–5 to read both contracts and choose an order. Spend 35 minutes on your first task and 35 on your second. Reserve 15 minutes to test, fix, and write bounds. For each problem, type a small example first. When stuck, write the simplest correct approach you can explain, then identify the most expensive repeated operation. Cover the walkthroughs until time expires. After the timer ends, try explaining your solution aloud in two minutes. Beat Byte doesn’t record audio. To hear yourself again, make your own private recording. You can also review a timed transcript or practice with a partner.<\/p><p><strong>Task A — Balanced reporting windows.<\/strong> Implement <code>count_windows(changes, target)<\/code>. A reporting window is a nonempty contiguous slice of a list of integer changes. Return the number of windows whose sum equals target. Negative numbers and zeros are legal. For <code>[2, -2, 2]<\/code> and target 2, expect 3. The two single 2s and the whole list qualify. For [0, 0] and target 0, expect 3. For [] expect 0. Aim to handle 100,000 items without nested scans.<\/p><p><strong>Task B — Largest service area.<\/strong> Implement <code>largest_area(grid)<\/code> for a rectangular list of strings containing \"1\" and \"0\". Neighboring 1 cells belong to the same area when they share an edge. Return the largest area size and preserve the input. For [\"1100\", \"0101\", \"0011\"], expect 3. The top-left group and lower-right group each contain three cells. For [\"10\", \"01\"], expect 1. For an empty grid or a grid with no 1s, expect 0. Avoid recursion-depth failures on a long thin area.<\/p><details class=\"exercise-key\"><summary>Debrief A — Count earlier boundaries<\/summary><p>The baseline takes each start, moves the end rightward, and updates a running sum. That takes O(n²) time even with incremental sums. A sliding window that shrinks when its sum exceeds the target fails when later negative numbers can reduce it. Instead, define a prefix sum at each <strong>boundary<\/strong> between items. For boundaries i and j with i &lt; j, their difference prefix[j] − prefix[i] is the sum from item i up to but excluding item j. For each ending boundary, count earlier prefixes equal to current − target.<\/p>\n<pre class=\"python\"><code>def count_windows(changes, target):\n    counts = {0: 1}\n    total = matches = 0\n    for change in changes:\n        total += change\n        matches += counts.get(total - target, 0)\n        counts[total] = counts.get(total, 0) + 1\n    return matches\n\nassert count_windows([2, -2, 2], 2) == 3\nassert count_windows([0, 0], 0) == 3\nassert count_windows([], 0) == 0\nassert count_windows([3, -5, 1], -4) == 1<\/code><\/pre>\n<p>For <code>[2, -2, 2]<\/code>, totals are 2, 0, 2. Prior prefixes of value total − 2 appear 1, 0, 2 times respectively. Initialize the sum-zero boundary before the first item so starts at index zero are counted. Query before recording the current boundary so zero-length windows never count. Expected time O(n), space O(n). A set would lose multiplicities, which breaks the all-zero example.<\/p>\n<\/details><details class=\"exercise-key\"><summary>Debrief B — Account for every component once<\/summary><p>Treat a 1 cell as a vertex and each legal neighbor as an edge. The outside scan starts a new traversal only at an unseen 1. During that traversal, mark a cell as seen as soon as you put it on the stack. The number of removals gives the component size.<\/p>\n<pre class=\"python\"><code>def largest_area(grid):\n    if not grid or not grid[0]:\n        return 0\n    rows, cols = len(grid), len(grid[0])\n    seen = set()\n    largest = 0\n    for row in range(rows):\n        for col in range(cols):\n            if grid[row][col] != \"1\" or (row, col) in seen:\n                continue\n            stack = [(row, col)]\n            seen.add((row, col))\n            size = 0\n            while stack:\n                r, c = stack.pop()\n                size += 1\n                for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n                    nr, nc = r + dr, c + dc\n                    if 0 &lt;= nr &lt; rows and 0 &lt;= nc &lt; cols:\n                        cell = (nr, nc)\n                        if grid[nr][nc] == \"1\" and cell not in seen:\n                            seen.add(cell)\n                            stack.append(cell)\n            largest = max(largest, size)\n    return largest\n\nassert largest_area([\"1100\", \"0101\", \"0011\"]) == 3\nassert largest_area([\"10\", \"01\"]) == 1\nassert largest_area([\"000\"]) == 0\nassert largest_area([\"1\" * 2000]) == 2000<\/code><\/pre>\n<p>The outside loop may touch a cell after a traversal has finished, but each 1 enters a stack once. Thus time and worst-case auxiliary space are O(rows × cols). Checking bounds before indexing prevents Python's negative indexes from accidentally connecting opposite edges.<\/p>\n<\/details>"],["Score your work and choose a repair","<p>For <strong>each task<\/strong>, score five items from 0 to 2. The items are contract and examples, correct approach and invariant, runnable implementation, boundary tests, and complexity explanation. Give 2 for independently demonstrated within time, 1 for partially demonstrated or fixed with a hint, and 0 for missing. Record both scores out of 10 and the first minute at which progress stopped. An 8/10 on each with runnable code is the course's rehearsal target. It is a study benchmark.<\/p><p><strong>Repair and retest.<\/strong> If A failed, write down all boundary sums for [0, 0, 1] and explain every match for target zero (three). If B failed, trace [\"101\"] and prove the isolated endpoints cannot meet by wrapping around the row. If timing failed, retry each outline with a six-minute cap before writing code. <strong>Transfer.<\/strong> For A, collect the earliest index per prefix instead of frequencies to return the longest matching window length. For B, count completed traversals to return the number of components. Try one variation from a blank file tomorrow and put the result in your error log.<\/p><p><strong>Labs 14 and 15.<\/strong> The prefix-sum task appears as <code>count_total(readings, target)<\/code>. For the service-area task, test <code>largest_area<\/code> with the sample assertions above. Then implement its variation <code>count_regions(grid)<\/code> in lab 15. It supplies integer cells 0 and 1 in rows and asks how many components exist. Compare each cell with the integer 1. A single connected row of three occupied cells has area three and forms one component.<\/p>"]]},"day-15":{"title":"Trace one request and give the service a measurable goal","sections":[["Overview","<p><strong>Outcome.<\/strong> By the end of today you can turn a vague request into a drawing, a capacity estimate and a promise you can measure. You need paper, a pencil and a timer. A service is a program another program can ask to do work. System design starts when one program needs to coordinate storage, communication or work across machines.<\/p>"],["Start at the person using it","<p>Imagine a support agent opening a terminal-health dashboard. Ask what decision the agent needs to make. Suppose the answer is, “Tell a customer the last time their terminal checked in.” That gives you a write operation (record a check-in) and a read operation (retrieve the latest one). The agent also needs its age because an hour-old healthy reading could mislead them. Historical graphs, anomaly detection and remote control can wait. These are fictional product decisions you and your practice partner can change.<\/p><p>A requirement says what someone must be able to do. A service-level indicator (SLI) is a measurement, such as the fraction of valid reads that succeed. A service-level objective (SLO) sets a target and a time window. Try “99.9% of authorized, well-formed reads succeed over a rolling 30 days” and “95% of successful reads finish within 200 ms, measured at the service edge, each day.” Keeping errors and success latency visible separately prevents a fast error from looking like a great response. Write down who measures freshness too. A fast read of stale data can meet the latency objective and still hurt the customer.<\/p>"],["Follow a single check-in","<p>Draw four boxes: terminal, service endpoint, storage and dashboard. A terminal sends an identifier, event time and sequence number. The endpoint validates identity and input, writes a record and acknowledges it. Define an acknowledgment as a commitment to a particular action, here a completed storage write. The dashboard later asks for the latest record. Ask what happens if the network loses the acknowledgment. The terminal may retry a write that already succeeded. Keep that question on the drawing for Day 17.<\/p><p>Draw an arrow for each request and return. A component belongs on the drawing when you can name the problem it solves. If one server cannot handle all requests, several copies can run the same code behind a load balancer that distributes calls. Durable state in shared storage lets a replacement server answer the next request. A synchronized wave of traffic or one overloaded database can still slow every copy.<\/p>"],["Work the numbers with units","<p>Suppose 12,000 terminals each send one 500-byte record every 30 seconds. Average ingestion is <code>12,000 / 30 = 400 records/s<\/code>. At a 5× burst, plan for <code>2,000 records/s<\/code>. Average payload arriving each second is <code>400 × 500 = 200,000 bytes/s<\/code>. One day brings <code>200,000 × 86,400 = 17.28 GB<\/code> in decimal units. Seven days is <code>120.96 GB<\/code> before indexes, replicas, framing or compression. Use average traffic for storage if the burst is short. Ask how long the peak lasts before you size a buffer. These estimates guide a choice between keeping only current state and retaining every event.<\/p><p>For latency, sort 20 observations: nineteen take 80 ms, one takes 2,000 ms. With the nearest-rank definition, p95 is the 19th sample, or 80 ms. The maximum exposes the remaining slow request. A percentile describes the observations in a window and does not promise every customer will see that time. Measure the actual end-to-end distribution. Adding the p95 of three components generally does not give the p95 of their sum.<\/p>"],["Practice and check","<p>A practice fleet of 18,000 terminals reports once per minute. Each report is 1 KB (1,000 bytes). Bursts reach 4× average. On paper, compute average write rate, peak rate and three days of raw data. Then decide whether a separate latest-value table is worthwhile if all reads ask for one terminal.<\/p><details class=\"exercise-key\"><summary>See the worked answer<\/summary><p><strong>Answer.<\/strong> Average <code>300/s<\/code>, peak <code>1,200/s<\/code>, raw <code>300 × 1,000 × 259,200 = 77.76 GB<\/code>. A database keyed by terminal ID with one current row per terminal serves the read directly. If history is also required, you can start with an indexed history table and measure read cost before maintaining a second representation. State what counts as “latest” when an old report arrives late.<\/p>\n<\/details><p><strong>Speak for two minutes.<\/strong> Explain what the support agent sees when a device has never checked in, then when it last checked in yesterday. Pass when a listener can repeat your customer goal, your read and write paths, one objective with units and your largest uncertainty.<\/p>"]]},"day-16":{"title":"Choose an API, data model and index from the questions people ask","sections":[["Overview","<p><strong>Outcome.<\/strong> Design a small service another team could call. You will specify one request, predict the database work it triggers and decide where stale data is tolerable. An API is the contract between caller and service. A table is a collection of records with named fields. A primary key identifies one record. An index is an additional structure kept in an order or arrangement that makes a particular lookup cheaper.<\/p>"],["Work backward from two reads","<p>Design a repair-ticket service. An agent opens a ticket, looks up a ticket by ID and lists recent tickets for their organization. Sketch <code>POST /tickets<\/code> accepting a terminal ID and description and returning a ticket ID plus status <code>open<\/code>. Derive the organization from the authenticated caller and verify access to the terminal. <code>GET /tickets/{id}<\/code> returns one authorized ticket. <code>GET /tickets?limit=20&amp;cursor=...<\/code> returns a page and a continuation cursor. Agree on a maximum page size and validation errors. A retryable create will need the stable request token taught tomorrow.<\/p><p>A first table has columns <code>id<\/code>, <code>org_id<\/code>, <code>terminal_id<\/code>, <code>created_at<\/code>, <code>status<\/code>, <code>description<\/code> and <code>version<\/code>. A primary-key lookup serves a point read. Without an index for the recent list, the database might inspect many unrelated rows and sort the matches. A composite index on <code>(org_id, created_at DESC, id DESC)<\/code> groups an organization's records and puts its newest entries first. The ID breaks ties when two tickets share a timestamp. Every index consumes disk and adds work on writes, so explain which read pays for it.<\/p><pre class=\"sql\"><code>SELECT id, created_at, status\nFROM tickets\nWHERE org_id = :org\n  AND (created_at, id) &lt; (:last_time, :last_id)\nORDER BY created_at DESC, id DESC\nLIMIT 20;<\/code><\/pre><p>This is illustrative SQL for a database that supports tuple comparison. The first page omits the cursor condition. Bind the parameters through the database driver. Wrap the last pair as an opaque cursor and validate it against the caller's query on reuse. Suppose the first page ends at <code>(10:30, 48)<\/code>. A ticket at <code>(10:30, 47)<\/code> belongs on the next page. Using only <code>created_at &lt; 10:30<\/code> would skip it. Newer insertions can appear on a fresh traversal. If users need a fixed snapshot, make that an explicit requirement and offer snapshot reads where supported.<\/p>"],["Keep a promise when two people update at once","<p>Two agents load ticket version 4 and both click “claim.” A read followed by an unconditional write can let both think they own it. Use one conditional update that sets the assignee and advances the version only where <code>version = 4<\/code> and the ticket is still unclaimed. Only one request can change that row under the database's atomic update semantics. Report a conflict to the other caller. If you also require an audit entry, save the status change and audit row in a single transaction. A transaction commits its changes together or rolls them back together. Demonstrate the failure you prevent: otherwise a crash could leave a closed ticket with no record of who closed it.<\/p><p>A relational database is a straightforward starting point here because constraints, transactions and several query shapes matter. A partitioned key-value store also suits many independent point reads and writes at scale. You would design an extra access path for listing recent tickets and verify its consistency and cost. Pick a specific requirement that would justify that complexity.<\/p>"],["Trace a cache hit and a stale read","<p>A cache saves a reusable answer closer to the caller. On a miss, read the database, store the value with an expiry and return it. On a hit, return the cached value after checking authorization. After an update, invalidate the cached entry. An in-flight old read could refill the cache after invalidation, so expiry bounds stale residence under stated timing assumptions. For an agent who must see their own claim immediately, return the committed record in the write response and use a strongly consistent read for a subsequent critical check. Cache routing and tenant isolation must preserve the authorization contract.<\/p><p><strong>Practice.<\/strong> A dashboard now lists only open tickets for one terminal, newest first. Propose the index, ownership check and one cache decision. <strong>Answer.<\/strong> <code>(org_id, terminal_id, status, created_at DESC, id DESC)<\/code> matches those equality filters followed by the sort order. Authenticate the agent, check access and constrain the query to their organization. Start without a list cache because open tickets change frequently. Add caching only if observed demand and acceptable staleness justify the invalidation work.<\/p><p><strong>Speak for three minutes.<\/strong> Have a partner change the requirement to “show every update on a ticket.” Add an append-only history table keyed by ticket ID and a stable event order. Explain how the transaction keeps the current ticket and history consistent. Pass when you can name one index you would build and one you would postpone, with a reason for each.<\/p><div class=\"inline-lab\"><p><strong>Project milestone<\/strong> · Move the reports to SQLite and make the restart test pass. <a href=\"#book:workshop:2\" data-go=\"book:workshop:2\">Workshop step 2 · Survive a restart<\/a>.<\/p><\/div>"]]},"day-17":{"title":"Queue work, handle redelivery and explain event order","sections":[["Overview","<p><strong>Outcome.<\/strong> Follow one accepted job all the way to a visible result, including a crash in the middle. A queue holds work until a consumer can process it. The producer adds messages; a consumer receives them. An acknowledgment tells the queue it may retire a message. A log instead keeps records for a retention window and consumers track their position. Both can decouple a fast producer from slower workers, with different replay and ordering contracts.<\/p>"],["Follow one job through a failure","<figure class=\"diagram outbox\"><span class=\"figlabel\">Figure 02 · One atomic write, later publication<\/span><svg aria-hidden=\"true\" focusable=\"false\" width=\"516pt\" height=\"111pt\" viewbox=\"0.00 0.00 516.40 111.40\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n<g id=\"fig02-graph0\" class=\"graph\" transform=\"scale(1 1) rotate(0) translate(7.2 104.2)\">\n<title>G<\/title>\n\n<g id=\"fig02-node1\" class=\"node\">\n<title>request<\/title>\n<path fill=\"#e3efe5\" stroke=\"#528070\" d=\"M70,-66C70,-66 12,-66 12,-66 6,-66 0,-60 0,-54 0,-54 0,-42 0,-42 0,-36 6,-30 12,-30 12,-30 70,-30 70,-30 76,-30 82,-36 82,-42 82,-42 82,-54 82,-54 82,-60 76,-66 70,-66\"><\/path>\n<text text-anchor=\"middle\" x=\"41\" y=\"-45.2\" font-family=\"DejaVu Sans\" font-size=\"11.00\" fill=\"#133e34\">Create job<\/text>\n<\/g>\n\n<g id=\"fig02-node2\" class=\"node\">\n<title>tx<\/title>\n<path fill=\"#e3efe5\" stroke=\"#528070\" d=\"M215,-66C215,-66 121,-66 121,-66 115,-66 109,-60 109,-54 109,-54 109,-42 109,-42 109,-36 115,-30 121,-30 121,-30 215,-30 215,-30 221,-30 227,-36 227,-42 227,-42 227,-54 227,-54 227,-60 221,-66 215,-66\"><\/path>\n<text text-anchor=\"middle\" x=\"168\" y=\"-45.2\" font-family=\"DejaVu Sans\" font-size=\"11.00\" fill=\"#133e34\">Commit together<\/text>\n<\/g>\n\n<g id=\"fig02-edge1\" class=\"edge\">\n<title>request-&gt;tx<\/title>\n<path fill=\"none\" stroke=\"#59726d\" d=\"M82.24,-48C88.42,-48 94.94,-48 101.51,-48\"><\/path>\n<polygon fill=\"#59726d\" stroke=\"#59726d\" points=\"101.83,-50.38 108.63,-48 101.83,-45.62 101.83,-50.38\"><\/polygon>\n<\/g>\n\n<g id=\"fig02-node3\" class=\"node\">\n<title>job<\/title>\n<path fill=\"#e3efe5\" stroke=\"#528070\" d=\"M319,-97C319,-97 278,-97 278,-97 272,-97 266,-91 266,-85 266,-85 266,-73 266,-73 266,-67 272,-61 278,-61 278,-61 319,-61 319,-61 325,-61 331,-67 331,-73 331,-73 331,-85 331,-85 331,-91 325,-97 319,-97\"><\/path>\n<text text-anchor=\"middle\" x=\"298.5\" y=\"-76.2\" font-family=\"DejaVu Sans\" font-size=\"11.00\" fill=\"#133e34\">Job row<\/text>\n<\/g>\n\n<g id=\"fig02-edge2\" class=\"edge\">\n<title>tx-&gt;job<\/title>\n<path fill=\"none\" stroke=\"#59726d\" d=\"M227.23,-62.05C238.03,-64.65 249.04,-67.31 259.06,-69.73\"><\/path>\n<polygon fill=\"#59726d\" stroke=\"#59726d\" points=\"258.65,-72.08 265.82,-71.36 259.77,-67.45 258.65,-72.08\"><\/polygon>\n<\/g>\n\n<g id=\"fig02-node4\" class=\"node\">\n<title>outbox<\/title>\n<path fill=\"#e3efe5\" stroke=\"#528070\" d=\"M331,-36C331,-36 266,-36 266,-36 260,-36 254,-30 254,-24 254,-24 254,-12 254,-12 254,-6 260,0 266,0 266,0 331,0 331,0 337,0 343,-6 343,-12 343,-12 343,-24 343,-24 343,-30 337,-36 331,-36\"><\/path>\n<text text-anchor=\"middle\" x=\"298.5\" y=\"-15.2\" font-family=\"DejaVu Sans\" font-size=\"11.00\" fill=\"#133e34\">Outbox row<\/text>\n<\/g>\n\n<g id=\"fig02-edge3\" class=\"edge\">\n<title>tx-&gt;outbox<\/title>\n<path fill=\"none\" stroke=\"#59726d\" d=\"M227.23,-34.4C233.77,-32.88 240.39,-31.33 246.82,-29.83\"><\/path>\n<polygon fill=\"#59726d\" stroke=\"#59726d\" points=\"247.62,-32.09 253.7,-28.22 246.54,-27.45 247.62,-32.09\"><\/polygon>\n<\/g>\n\n<g id=\"fig02-node5\" class=\"node\">\n<title>queue<\/title>\n<path fill=\"#e3efe5\" stroke=\"#528070\" d=\"M490,-36C490,-36 409,-36 409,-36 403,-36 397,-30 397,-24 397,-24 397,-12 397,-12 397,-6 403,0 409,0 409,0 490,0 490,0 496,0 502,-6 502,-12 502,-12 502,-24 502,-24 502,-30 496,-36 490,-36\"><\/path>\n<text text-anchor=\"middle\" x=\"449.5\" y=\"-15.2\" font-family=\"DejaVu Sans\" font-size=\"11.00\" fill=\"#133e34\">Durable queue<\/text>\n<\/g>\n\n<g id=\"fig02-edge4\" class=\"edge\">\n<title>outbox-&gt;queue<\/title>\n<path fill=\"none\" stroke=\"#59726d\" d=\"M343.4,-18C357.92,-18 374.31,-18 389.75,-18\"><\/path>\n<polygon fill=\"#59726d\" stroke=\"#59726d\" points=\"389.97,-20.38 396.77,-18 389.97,-15.62 389.97,-20.38\"><\/polygon>\n<text text-anchor=\"middle\" x=\"370\" y=\"-20.8\" font-family=\"DejaVu Sans\" font-size=\"9.00\"> relay <\/text>\n<\/g>\n<\/g>\n<\/svg><div class=\"flow-map\"><span>Create job<\/span><span>Commit together<\/span><div class=\"flow-pair\"><b>Job row<\/b><b>Outbox row<\/b><\/div><span>Relay publishes the outbox row<\/span><span>Durable queue<\/span><\/div>\n<figcaption>The job and outbox rows commit together. If publication succeeds and marking the row fails, the relay may publish again.<\/figcaption><\/figure><p>A support tool requests a daily usage report. Generating it can take a minute. Have the caller submit <code>POST /reports<\/code> with a stable request token, receive <code>202 Accepted<\/code> and a job ID after durable acceptance, then read <code>GET /reports/{job_id}<\/code> until the job is <code>ready<\/code> or <code>failed<\/code>. A <code>202<\/code> means the work was accepted; the status endpoint reports whether it ultimately succeeded. An HTTP timeout leaves the caller uncertain which step happened.<\/p><p>Writing a job row and then separately sending a message leaves a gap. If the process crashes between operations, the job exists but nobody runs it. A transactional outbox addresses that gap. In one database transaction, save the job and a “report requested” outbox row. A relay reads pending outbox rows, publishes each to a durable queue, then marks it as published. If it crashes after publishing and before marking, publication can repeat. This is why consumers must handle duplicates even with reliable storage.<\/p><p>Walk through job <code>J7<\/code>. Worker A computes its report. It updates the database result and commits, then crashes before acknowledging the queue message. A visibility timeout or lease expires and worker B gets <code>J7<\/code>. A safe consumer checks or conditionally commits the outcome under the same job key, then acknowledges. For a small result within the database, make the result and <code>ready<\/code> state one transaction, with one winning conditional transition. Two workers may both compute, but only one publishes the logical result. A separate “seen” flag written before the result could instead discard real work after a crash. An external side effect requires its own idempotency contract or a recovery procedure.<\/p>"],["Use identity to express intent","<p>Idempotency means repeating the same logical operation has the same intended effect. The caller generates one token per intended report, reusing it on retries. Store <code>(caller_id, token)<\/code> with the request fingerprint and job ID under a uniqueness constraint. Match the token and input to return the same job. If the input differs, report a conflict. Two intentionally requested reports get different tokens even if their filters match. Choose a retention period that covers the documented retry horizon. After expiry, explain how the effect may change.<\/p>"],["Choose the scope of ordering","<p>A partition is a subset of records assigned to the same logical stream or storage shard. If you hash <code>terminal_id<\/code> to choose a partition, the same terminal goes to the same partition for a stable mapping; independent terminals can progress separately. Append order concerns when the broker recorded events. The network may deliver device sequence 12 before sequence 11. If you maintain a latest-state view, use a conditional update that accepts a newer sequence for that device. A device that resets its sequence counter needs a comparable generation or another explicit reset protocol. If you must execute every transition in order, buffer gaps for a bounded time and define a recovery policy. One busy terminal can dominate its partition, so monitor per-partition traffic and lag.<\/p><p><strong>Practice.<\/strong> A queue receives 150 jobs/s and processes 120/s for four minutes. Then input returns to 80/s and workers can sustain 140/s. Calculate the backlog added and recovery time, assuming an initially empty queue and constant rates. Choose a metric to tell a waiting customer whether recovery is on track.<\/p><details class=\"exercise-key\"><summary>See the worked answer<\/summary><p><strong>Answer.<\/strong> The excess is <code>30/s × 240 s = 7,200 jobs<\/code>. During recovery, net drain is <code>140 − 80 = 60/s<\/code>, so clearing the extra work takes <code>120 s<\/code>. Track age of the oldest pending job and end-to-end job duration. A large queue full of cheap fresh work may be healthier than a small queue with one very old stuck job. Track repeated failures separately and move irrecoverable inputs to a quarantine queue with an owner and replay policy.<\/p>\n<\/details><p><strong>Speak for three minutes.<\/strong> Point to the precise instant a client is entitled to hear “accepted,” then the instant a worker can acknowledge. Have a partner cut power immediately after each instant. Pass when you can locate the durable evidence of the request and show which actions can repeat safely.<\/p><div class=\"inline-lab\"><p><strong>Project milestone<\/strong> · Verify that a repeated request changes stored state only once. <a href=\"#book:workshop:3\" data-go=\"book:workshop:3\">Workshop step 3 · Lose the reply on purpose<\/a>.<\/p><\/div>"]]},"day-18":{"title":"Keep a slow dependency from taking the service down","sections":[["Overview","<p><strong>Outcome.<\/strong> Diagnose a customer-visible slowdown using evidence, then describe one mitigation you can safely reverse. Reliability means reasoning about time, capacity and repeated work. A slow call keeps resources occupied. More outstanding calls can fill connection pools and turn a partial dependency slowdown into a system-wide outage.<\/p>"],["Spend a deadline like a budget","<p>Suppose the dashboard has a 600 ms end-to-end deadline. Reserve 100 ms for front-end work and returning the answer. The downstream call, delays and any retries together get at most 500 ms. If the first attempt consumes 220 ms and a retry delay consumes 60 ms, at most 220 ms remains in the downstream budget. Propagate the deadline to the next service and use a monotonic clock to measure elapsed time within a process. A timeout tells you when you stopped waiting. The other service might already have committed the operation.<\/p><p>Classify a failure before retrying. An invalid input usually needs a corrected request. A temporary connection failure on an idempotent operation may warrant a retry if time and capacity remain. Exponential backoff grows the delay between attempts; jitter randomizes the delay so recovering clients do not all return at once. Cap attempts, total elapsed time and aggregate retry load. Two service layers that each make three total attempts can cause up to nine calls to the deepest dependency for one user action. Pick the layer that understands the operation and budget to own the retry policy. For further reading, see the <a href=\"https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/\" target=\"_blank\" rel=\"noreferrer noopener\">Amazon Builders' Library article on timeouts, retries and jitter<\/a>.<\/p>"],["Keep a boundary small enough to recover","<p>Backpressure means making producers slow down when consumers lack capacity. Bound worker concurrency to protect a connection pool. When a queue reaches its safe high-water mark, throttle low-priority work and return an explicit retryable status or defer it to durable storage. Put a per-customer limit on expensive queries so one customer cannot use the whole budget. If stale data is acceptable, show the last successful result with its timestamp. A status page must also show when it last updated. Otherwise an old green banner can hide real trouble.<\/p><p>Check the capacity arithmetic. A database handles about 1,000 queries/s. A burst offers 900 original queries/s. If half of those requests retry once, the database faces up to <code>900 + 450 = 1,350<\/code> queries/s while the underlying problem persists. Throwing more application workers at this bottleneck can deepen the backlog. A temporary retry cap and per-tenant admission limit can buy recovery time. Measure the actual arrival pattern and root cause before increasing steady-state capacity.<\/p>"],["Investigate a specific incident","<p>At 14:03 dashboard p95 climbs from 100 ms to 900 ms. Error rates remain low; connection-pool wait time rises; database CPU is flat. Ask what changed, which customers or endpoints are affected and whether the storage service itself slowed down. Traces capture the duration of stages for individual requests. A slow trace shows 780 ms waiting for a pooled connection and 20 ms executing SQL. This localizes the delay but leaves the cause open. Check pool occupancy, connection hold time and recent releases. Suppose the newest release holds connections during a slow external call. Roll back that release if compatible, confirm pool wait and end-to-end latency recover, then shorten the transaction and add a regression test. Record the customer impact and the measurement that proved recovery.<\/p><p>A metric summarizes a population over time. A structured log records an event, such as “job rejected” with a reason. A trace connects work for one operation across components. Include request identifiers to correlate evidence. Keep tokens and sensitive payloads out of logs. Authenticate callers to establish their identity and authorize each action on its resource. For example, a valid support-agent login still requires an organization check before reading a customer's ticket. Encrypt transport and restrict a worker's permissions to the resource types it needs.<\/p><p><strong>Practice.<\/strong> A queue's oldest age grows from 5 seconds to 2 minutes. Messages arrive at 500/s. Workers complete 300/s. Their CPU is low, their database calls are slow, and the database is saturated. Choose an immediate action, an unsafe guess and one verification.<\/p><details class=\"exercise-key\"><summary>See the worked answer<\/summary><p><strong>Answer.<\/strong> Rate-limit optional producers or defer bulk traffic, protect critical work and examine costly database calls. Raising worker concurrency without headroom could overwhelm the database further. To verify recovery, check that available completion capacity exceeds admitted arrivals, oldest age falls over time and customer-facing latency improves. A shrinking queue accompanied by lost events is another failure, so track accepted work through its terminal outcome.<\/p>\n<\/details><p><strong>Speak for two minutes.<\/strong> Tell the incident story in order: user symptom, narrowing evidence, mitigation, verification, prevention. Pass when you can identify one observation that would make you abandon your initial diagnosis.<\/p>"]]},"day-19":{"title":"Design a ground telemetry service from a blank page","sections":[["Overview","<p><strong>Outcome.<\/strong> Deliver a complete design that accepts device measurements, keeps history and answers an operator promptly. The device counts, targets and architecture are invented for practice. Start with a blank sheet and use the model only after attempting your own drawing.<\/p>"],["Agree on the contract","<p>A ground receiver forwards terminal measurements whenever connectivity permits. An operator needs the latest status and the last hour of readings for one terminal. Preserve raw accepted events for 30 days. An event can be delayed, duplicated or delivered out of order. Require authorized access per fleet. Acknowledge receipt after a durable append to the ingestion log under its configured replica policy. Assume one region with multiple independent failure zones and a five-second p95 target from acceptance to query visibility during normal traffic. Distinguish this delay from time spent offline before arrival. Ask whether region loss is in scope; for this exercise it is a documented risk.<\/p>"],["Size the critical paths","<p>100,000 terminals × one 400-byte event every 10 s gives <code>10,000 events/s<\/code> average and <code>4 MB/s<\/code> of raw payload. At a 5× reconnect peak, ingestion must accommodate <code>50,000/s<\/code> and <code>20 MB/s<\/code>. Thirty days raw is <code>4,000,000 × 86,400 × 30 = 10.368 TB<\/code> in decimal units, before replication, envelopes, indexes and compression. A one-hour query returns roughly <code>3,600 / 10 = 360<\/code> readings per continuously reporting terminal. No query-rate assumption has been supplied. If 300 operators poll one latest status every five seconds, that adds about 60 reads/s, excluding bursts. These numbers favor optimizing the write path and keeping point/range reads narrow.<\/p>"],["Draw the path and walk one event","<figure class=\"diagram ingestion\"><span class=\"figlabel\">Figure 03 · Ingestion and independent reads<\/span><svg aria-hidden=\"true\" focusable=\"false\" width=\"320pt\" height=\"294pt\" viewbox=\"0.00 0.00 319.90 294.40\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n<g id=\"fig03-graph0\" class=\"graph\" transform=\"scale(1 1) rotate(0) translate(7.2 287.2)\">\n<title>G<\/title>\n\n<g id=\"fig03-node1\" class=\"node\">\n<title>receiver<\/title>\n<path fill=\"#e3efe5\" stroke=\"#528070\" d=\"M199,-280C199,-280 110,-280 110,-280 104,-280 98,-274 98,-268 98,-268 98,-256 98,-256 98,-250 104,-244 110,-244 110,-244 199,-244 199,-244 205,-244 211,-250 211,-256 211,-256 211,-268 211,-268 211,-274 205,-280 199,-280\"><\/path>\n<text text-anchor=\"middle\" x=\"154.5\" y=\"-259.2\" font-family=\"DejaVu Sans\" font-size=\"11.00\" fill=\"#133e34\">Ground receiver<\/text>\n<\/g>\n\n<g id=\"fig03-node2\" class=\"node\">\n<title>ingest<\/title>\n<path fill=\"#e3efe5\" stroke=\"#528070\" d=\"M211.5,-219C211.5,-219 97.5,-219 97.5,-219 91.5,-219 85.5,-213 85.5,-207 85.5,-207 85.5,-195 85.5,-195 85.5,-189 91.5,-183 97.5,-183 97.5,-183 211.5,-183 211.5,-183 217.5,-183 223.5,-189 223.5,-195 223.5,-195 223.5,-207 223.5,-207 223.5,-213 217.5,-219 211.5,-219\"><\/path>\n<text text-anchor=\"middle\" x=\"154.5\" y=\"-198.2\" font-family=\"DejaVu Sans\" font-size=\"11.00\" fill=\"#133e34\">Authorize + validate<\/text>\n<\/g>\n\n<g id=\"fig03-edge1\" class=\"edge\">\n<title>receiver-&gt;ingest<\/title>\n<path fill=\"none\" stroke=\"#59726d\" d=\"M154.5,-243.93C154.5,-238.36 154.5,-232.05 154.5,-226.06\"><\/path>\n<polygon fill=\"#59726d\" stroke=\"#59726d\" points=\"156.88,-226.03 154.5,-219.23 152.12,-226.03 156.88,-226.03\"><\/polygon>\n<\/g>\n\n<g id=\"fig03-node3\" class=\"node\">\n<title>log<\/title>\n<path fill=\"#e3efe5\" stroke=\"#528070\" d=\"M213.5,-158C213.5,-158 95.5,-158 95.5,-158 89.5,-158 83.5,-152 83.5,-146 83.5,-146 83.5,-134 83.5,-134 83.5,-128 89.5,-122 95.5,-122 95.5,-122 213.5,-122 213.5,-122 219.5,-122 225.5,-128 225.5,-134 225.5,-134 225.5,-146 225.5,-146 225.5,-152 219.5,-158 213.5,-158\"><\/path>\n<text text-anchor=\"middle\" x=\"154.5\" y=\"-137.2\" font-family=\"DejaVu Sans\" font-size=\"11.00\" fill=\"#133e34\">Durable ingestion log<\/text>\n<\/g>\n\n<g id=\"fig03-edge2\" class=\"edge\">\n<title>ingest-&gt;log<\/title>\n<path fill=\"none\" stroke=\"#59726d\" d=\"M154.5,-182.93C154.5,-177.36 154.5,-171.05 154.5,-165.06\"><\/path>\n<polygon fill=\"#59726d\" stroke=\"#59726d\" points=\"156.88,-165.03 154.5,-158.23 152.12,-165.03 156.88,-165.03\"><\/polygon>\n<\/g>\n\n<g id=\"fig03-node4\" class=\"node\">\n<title>latest<\/title>\n<path fill=\"#e3efe5\" stroke=\"#528070\" d=\"M137,-97C137,-97 12,-97 12,-97 6,-97 0,-91 0,-85 0,-85 0,-73 0,-73 0,-67 6,-61 12,-61 12,-61 137,-61 137,-61 143,-61 149,-67 149,-73 149,-73 149,-85 149,-85 149,-91 143,-97 137,-97\"><\/path>\n<text text-anchor=\"middle\" x=\"74.5\" y=\"-76.2\" font-family=\"DejaVu Sans\" font-size=\"11.00\" fill=\"#133e34\">Latest-state consumer<\/text>\n<\/g>\n\n<g id=\"fig03-edge3\" class=\"edge\">\n<title>log-&gt;latest<\/title>\n<path fill=\"none\" stroke=\"#59726d\" d=\"M131.36,-121.93C122.57,-115.45 112.45,-107.99 103.21,-101.17\"><\/path>\n<polygon fill=\"#59726d\" stroke=\"#59726d\" points=\"104.47,-99.15 97.59,-97.03 101.65,-102.98 104.47,-99.15\"><\/polygon>\n<\/g>\n\n<g id=\"fig03-node5\" class=\"node\">\n<title>history<\/title>\n<path fill=\"#e3efe5\" stroke=\"#528070\" d=\"M284.5,-97C284.5,-97 186.5,-97 186.5,-97 180.5,-97 174.5,-91 174.5,-85 174.5,-85 174.5,-73 174.5,-73 174.5,-67 180.5,-61 186.5,-61 186.5,-61 284.5,-61 284.5,-61 290.5,-61 296.5,-67 296.5,-73 296.5,-73 296.5,-85 296.5,-85 296.5,-91 290.5,-97 284.5,-97\"><\/path>\n<text text-anchor=\"middle\" x=\"235.5\" y=\"-76.2\" font-family=\"DejaVu Sans\" font-size=\"11.00\" fill=\"#133e34\">History consumer<\/text>\n<\/g>\n\n<g id=\"fig03-edge4\" class=\"edge\">\n<title>log-&gt;history<\/title>\n<path fill=\"none\" stroke=\"#59726d\" d=\"M177.93,-121.93C186.83,-115.45 197.07,-107.99 206.43,-101.17\"><\/path>\n<polygon fill=\"#59726d\" stroke=\"#59726d\" points=\"208.03,-102.95 212.12,-97.03 205.23,-99.11 208.03,-102.95\"><\/polygon>\n<\/g>\n\n<g id=\"fig03-node6\" class=\"node\">\n<title>view<\/title>\n<path fill=\"#e3efe5\" stroke=\"#528070\" d=\"M127.5,-36C127.5,-36 21.5,-36 21.5,-36 15.5,-36 9.5,-30 9.5,-24 9.5,-24 9.5,-12 9.5,-12 9.5,-6 15.5,0 21.5,0 21.5,0 127.5,0 127.5,0 133.5,0 139.5,-6 139.5,-12 139.5,-12 139.5,-24 139.5,-24 139.5,-30 133.5,-36 127.5,-36\"><\/path>\n<text text-anchor=\"middle\" x=\"74.5\" y=\"-15.2\" font-family=\"DejaVu Sans\" font-size=\"11.00\" fill=\"#133e34\">Latest per terminal<\/text>\n<\/g>\n\n<g id=\"fig03-edge5\" class=\"edge\">\n<title>latest-&gt;view<\/title>\n<path fill=\"none\" stroke=\"#59726d\" d=\"M74.5,-60.93C74.5,-55.36 74.5,-49.05 74.5,-43.06\"><\/path>\n<polygon fill=\"#59726d\" stroke=\"#59726d\" points=\"76.88,-43.03 74.5,-36.23 72.12,-43.03 76.88,-43.03\"><\/polygon>\n<\/g>\n\n<g id=\"fig03-node7\" class=\"node\">\n<title>archive<\/title>\n<path fill=\"#e3efe5\" stroke=\"#528070\" d=\"M293.5,-36C293.5,-36 177.5,-36 177.5,-36 171.5,-36 165.5,-30 165.5,-24 165.5,-24 165.5,-12 165.5,-12 165.5,-6 171.5,0 177.5,0 177.5,0 293.5,0 293.5,0 299.5,0 305.5,-6 305.5,-12 305.5,-12 305.5,-24 305.5,-24 305.5,-30 299.5,-36 293.5,-36\"><\/path>\n<text text-anchor=\"middle\" x=\"235.5\" y=\"-15.2\" font-family=\"DejaVu Sans\" font-size=\"11.00\" fill=\"#133e34\">Time-indexed history<\/text>\n<\/g>\n\n<g id=\"fig03-edge6\" class=\"edge\">\n<title>history-&gt;archive<\/title>\n<path fill=\"none\" stroke=\"#59726d\" d=\"M235.5,-60.93C235.5,-55.36 235.5,-49.05 235.5,-43.06\"><\/path>\n<polygon fill=\"#59726d\" stroke=\"#59726d\" points=\"237.88,-43.03 235.5,-36.23 233.12,-43.03 237.88,-43.03\"><\/polygon>\n<\/g>\n<\/g>\n<\/svg><div class=\"flow-map\"><span>Ground receiver<\/span><span>Authorize + validate<\/span><span>Durable ingestion log<\/span><div class=\"flow-pair\"><b>Latest-state consumer<span>Latest per terminal<\/span><\/b><b>History consumer<span>Time-indexed history<\/span><\/b><\/div><\/div>\n<figcaption>Receipt means the log accepted the write. Each consumer maintains its own checkpoint, so current-state and history queries can briefly disagree.<\/figcaption><\/figure><ol type=\"1\">\n<li>The receiver sends a bounded batch to <code>POST /telemetry/batches<\/code>. Each event carries a terminal ID, device generation, sequence, observed time, payload and schema version. The authenticated gateway may only forward data for its assigned fleet. Validate the batch before appending. Return success for appends confirmed durable. Define a partial-batch response or let the caller retry the entire identifiable batch after an ambiguous outcome.<\/li>\n<li>The ingest service appends events to a durable log partitioned by terminal key. Consumers can read independent partitions in parallel. Buffering absorbs short reconnect bursts. Keep enough log retention to survive the planned processor outage and replay period; alert before lag reaches retention limits.<\/li>\n<li>A history consumer writes records keyed by <code>(fleet, terminal, time_bucket, event_id)<\/code>. An ordered access path within the bucket uses <code>(observed_time, event_id)<\/code> so a time range can scan the necessary buckets. A uniqueness rule or conditional insert for a stable event ID makes redelivery safe. A producer retry must preserve the original fields, including bucket assignment. Conflicting content under the same identity is flagged. A separate consumer writes a latest-state view keyed by <code>(fleet, terminal)<\/code>, conditionally replacing its row only with a newer <code>(generation, sequence)<\/code> pair. Independent consumer checkpoints let each view catch up without losing the source events.<\/li>\n<li><code>GET /terminals/{id}/latest<\/code> returns status, observed time and receive time. <code>GET /terminals/{id}/readings?from=...&amp;to=...<\/code> returns a bounded page with a stable continuation cursor. Look up the caller's allowed fleet before reading. History can briefly lag the latest view or lead it; agree whether the operator experience permits this. Expose last-updated time and label stale devices separately from stale processing.<\/li>\n<\/ol>"],["Test a failure, then defend a trade-off","<p>A terminal sends <code>(generation 3, sequence 41)<\/code>. The service durably appends it, but the network drops the response. The next batch includes 41 again and 42. One consumer writes 42 before a delayed copy of 41 arrives. If both records have the same stable identities, history stores one of each, and the latest view remains 42. When the device restarts, a persisted increasing generation supplied by a trusted provisioning/reset process lets <code>(4, 1)<\/code> supersede <code>(3, 42)<\/code>. If no comparable generation exists, stop and negotiate the meaning of “latest.” An unreliable device clock alone is insufficient for this promise.<\/p><p>A simpler indexed database could serve a small pilot. A separate log adds operational cost but enables independent readers, traffic buffering and replay. Compare peak writes and retention with measured database throughput before splitting services. Monitor append failure rate, consumer lag, oldest unprocessed age, per-partition load and end-to-end visibility. Monitor the age of device readings separately to detect connectivity problems.<\/p><p><strong>Practice.<\/strong> Processors handle 30,000 events/s while a five-minute reconnect wave arrives at 50,000/s. Estimate extra storage and drain time if input returns to 10,000/s. <strong>Answer.<\/strong> Backlog <code>20,000 × 300 = 6,000,000<\/code> events, <code>2.4 GB<\/code> raw. Net drain <code>30,000 − 10,000 = 20,000/s<\/code>, yielding five more minutes to catch up. This violates normal freshness for some users; show lag, protect ingestion and decide whether peak freshness justifies more capacity.<\/p><p><strong>Speak for five minutes.<\/strong> Draw the write path, delete the power immediately after the acknowledgment and explain what survives. Finish by naming the first bottleneck you would measure and a customer-facing sign that it matters.<\/p><div class=\"inline-lab\"><p><strong>Project milestone<\/strong> · Reopen the database and replay the same report from a second connection. <a href=\"#book:workshop:3\" data-go=\"book:workshop:3\">Workshop step 3 · Lose the reply on purpose<\/a>.<\/p><\/div>"]]},"day-20":{"title":"Roll out a software artifact across intermittent connections","sections":[["Overview","<p><strong>Outcome.<\/strong> Design an update system and explain how an operator could halt a bad release. Today the hard question is what a disconnected client may do with an old instruction. Treat this as a fictional distribution service for ordinary ground terminal software. A connectivity service and a software release can fail independently.<\/p>"],["Turn the request into a state machine","<p>Ask who publishes a build, who approves deployment, how often terminals connect and how long recovery can take. Assume a fleet of 20,000 clients, two compatible hardware families, 40 MB artifacts, an explicit release approval and a pilot of 1%. Clients can retain a known-good version locally. The product accepts eventual convergence for disconnected clients. No service can promise immediate remote rollback for a client it cannot reach. Define what clients are allowed to do offline before drawing servers.<\/p><p>Separate the <em>desired state<\/em> (what the operator wants) from the <em>observed state<\/em> (what the client last reported). A release record holds a release ID, compatible hardware, target artifact digest and approval status. A deployment record holds cohort, desired artifact, monotonically increasing <code>revision<\/code>, pause state and expiry or freshness policy. A client report holds device ID, applied revision, running digest, phase, result and report time. “Command sent” proves little about the running binary. Customer impact is better measured by successful starts, reconnect rate and check-in freshness alongside install failures.<\/p>"],["Walk terminal T17 through an update","<ol type=\"1\">\n<li>A publisher uploads an immutable artifact identified by its digest to durable blob storage. An authorized release process produces an approved signed manifest tying the digest to version, size and hardware. A client validates the manifest using its configured trust material and verifies the downloaded bytes against the digest. A checksum alone cannot tell the client who authorized installation.<\/li>\n<li>The rollout service assigns T17 to a stable cohort, for example by storing the assignment or using a deterministic hash of <code>(rollout_id, device_id)<\/code>. The same rollout should not select a new 1% on every poll. Offline clients poll for desired state on reconnect, with jitter and rate limits. A short-lived authorization can permit download of the immutable artifact. Split distribution of large bytes from the small control requests.<\/li>\n<li>T17 learns of revision 31, checks compatibility and free space, then downloads in resumable chunks. It verifies the completed artifact. Under the exercise policy it must refresh the desired revision and obtain a short-lived install authorization before activating. A device offline beyond that window keeps its current version. Allow for clock uncertainty in expiry validation. A pause prevents new grants; grants already issued create a bounded exposure window.<\/li>\n<li>The client stages the update while retaining a compatible, known-good local copy. It records its progress durably, activates the candidate, starts a local health check and either confirms the new version or reverts locally. A power loss after staging should leave the boot or startup path pointing to a complete known-good or complete candidate image. Require device support for that property. A recovery from incompatible persistent data may require a tested migration or roll-forward plan; selecting an older file cannot reverse arbitrary data changes.<\/li>\n<li>T17 reports the observed revision and result with a stable report ID. Duplicates can be recorded once. A delayed report updates the history while a conditional write protects the newer current state. An operator issues revision 32 pointing to the prior approved artifact to undo 31. The desired revision increases even though the artifact version decreases. A delayed revision 31 instruction must not reactivate the bad build after 32.<\/li>\n<\/ol>"],["Size a cohort and choose a rollout gate","<p>A 1% pilot is <code>200 clients × 40 MB = 8 GB<\/code>. A full download by every device is <code>20,000 × 40 MB = 800 GB<\/code>, before overhead and retries. Completing pilot downloads in 20 minutes needs about <code>8,000 MB / 1,200 s = 6.7 MB/s<\/code> aggregate on average. Real capacity must accommodate bursts, client bandwidth limits and retries. Caching identical immutable files near receivers reduces repeated origin reads. It does not remove the last-hop download.<\/p><p>For a practice gate, require at least 180 pilot reports covering both hardware families, compare failure and reconnect rates against a control cohort, and pause on any confirmed unrecoverable failure. A rising number of missing reports can be just as serious as explicit failure messages. Define a maximum time to wait and investigate silent clients before widening. Set thresholds with the product and operations owners; this exercise's numbers express a decision process.<\/p><p><strong>Practice.<\/strong> T17 has downloaded revision 31 but goes offline before installation. An operator pauses the rollout, then emits revision 32. T17 reconnects two days later. Describe its state changes and what would happen if it had already activated 31 before losing connectivity.<\/p><details class=\"exercise-key\"><summary>See the worked answer<\/summary><p><strong>Answer.<\/strong> Require a fresh installation grant and current desired revision, discard or ignore the stale activation and validate 32. If it already activated 31, a failed local health check can trigger the tested local recovery. If it remains functional but disconnected, control changes take effect on contact. Mark the observed status as stale until the next report. Report activation of 31 and subsequent recovery as separate events so the operator can reconstruct the timeline.<\/p>\n<\/details><p><strong>Speak for four minutes.<\/strong> Your interviewer cuts your infrastructure budget in half. Explain which services you can combine for a pilot (one relational control store and a simple periodic reconciliation worker suffice) and which properties still protect users: immutable artifacts, verified approval, resumable delivery, guarded activation and tested recovery.<\/p>"]]},"day-21":{"title":"Sit a timed design interview and grade the recording","sections":[["Overview","<p><strong>Outcome.<\/strong> Complete a fresh interview under time pressure. Set a 45-minute timer, explain your design aloud and keep the model answer covered. Beat Byte doesn’t record audio. To hear yourself again, make your own private recording. You can also review a timed transcript or practice with a partner. This is a course benchmark. It is not an Amazon scoring rubric.<\/p>"],["Candidate brief","<p>Operators need urgent outage notifications. When a site goes offline, notify the correct on-call subscribers by email or SMS. Incidents can be updated and resolved. Devices can flap between healthy and unhealthy, and an external messaging provider may time out. Design the service and explain what the operations team can learn when someone says, “I never got the alert.”<\/p><p><strong>Minutes 0–5.<\/strong> Ask who may declare an outage, what “notified” means, who subscribes and how quickly the first message must go out. Write down three assumptions. <strong>Minutes 5–11.<\/strong> Estimate recipients and rates. Specify the incident and subscription interfaces. <strong>Minutes 11–24.<\/strong> Draw the flow from incident intake to one provider response, including persistence. <strong>Minutes 24–37.<\/strong> Trace ambiguous delivery, duplicates and provider outage. <strong>Minutes 37–45.<\/strong> Size a burst, state your bottleneck, defend a trade-off and summarize. If you practice alone, reveal the following interviewer answers only after you have asked your questions.<\/p><p><strong>Interviewer answers.<\/strong> Existing monitoring declares incidents and sends a stable ID. Cover one region and one channel per subscriber. Subscriptions are by site and severity. Assume 2,000 sites, usually two new incidents per minute system-wide, 100 eligible subscribers per incident and a short peak of 60 simultaneous incidents. Your normal-load objective is provider acceptance for 95% of eligible initial notifications within 60 seconds of incident acceptance. The provider can handle 80 sends/s. Delivery receipts exist for some messages. Separately monitor the time to provider acceptance and observed delivery. Treat urgent outage messages as higher priority than routine status updates.<\/p><details class=\"exercise-key\"><summary>Worked answer to compare after the clock<\/summary><p>I would persist an incident with a stable origin and ID, its current state and increasing revision. <code>POST /incidents<\/code> accepts an authorized monitoring input. Retries with the same ID and input return the existing result. A changed incident is an explicit higher revision. The same transaction creates an outbox record so an acknowledged incident cannot be forgotten between storage and dispatch. Subscriptions map <code>(site, severity)<\/code> to subscriber IDs and channels; contacts and current delivery permission have restricted access. For this design, eligibility is selected when fan-out begins and current permission is rechecked before the send. Confirm the policy for subscribers who change during an incident.<\/p>\n<p>A fan-out worker pages through eligible recipients, recording each intended delivery under a unique <code>(incident_id, revision, subscriber_id, channel)<\/code> key and managing its cursor durably. It submits work through a durable outbox or workers poll the pending delivery rows directly. Restarting a page repeats harmless inserts because the key is unique. Dispatchers lease pending rows, enforce the provider's quota and record attempts, provider receipt IDs and final state. A retryable timeout returns the job to a delayed queue within a bounded retry budget. Use a stable provider idempotency token when supported. Without provider deduplication or a status lookup, a timeout after provider acceptance is ambiguous. Repeating the send can duplicate an urgent message. Agree whether occasional duplicates or a missed alert is the worse outcome, document that decision and record ambiguous outcomes.<\/p>\n<p>Two incidents/minute × 100 recipients gives about <code>3.3 sends/s<\/code> average. The simultaneous burst creates <code>6,000<\/code> deliveries. One provider at 80/s needs at least <code>75 s<\/code> for all of them, ignoring overhead. In 60 seconds it can accept at most <code>4,800<\/code>, or 80% of this burst. Even the first 95% needs at least <code>5,700 / 80 = 71.25 s<\/code>. If the 60-second objective also applies to this burst, negotiate a higher quota with headroom or a second contracted provider with tested failover and shared deduplication policy. Scaling dispatchers alone cannot change the provider's quota.<\/p>\n<p>One site flaps three times in a minute. Use stable incident lifecycle rules supplied by monitoring, coalesce routine updates within a short window, and keep a clear rule for initial and resolved messages. A delayed initial message after resolution may confuse a recipient. Before sending it, consult incident revision and apply the agreed policy, for example replace a pending initial with one “opened and resolved” summary. Keep a record of that suppression and reason. A dashboard tracks oldest pending urgent dispatch, acceptance latency, provider fail rate, ambiguous sends and receipt coverage. To investigate the missing alert, trace the incident through eligibility, suppression, dispatch attempts, provider outcome and available receipt. Avoid exposing contact details in routine logs.<\/p>\n<\/details>"],["Score, repair and repeat","<p>Score each item 0 for missing, 1 for asserted, 2 for demonstrated with the example. The maximum is 12.<\/p><div class=\"tablewrap\"><table>\n<thead>\n<tr class=\"header\">\n<th>Criterion<\/th>\n<th>Evidence for two points<\/th>\n<\/tr>\n<\/thead>\n<tbody>\n<tr class=\"odd\">\n<td>Requirements<\/td>\n<td>Defined the customer, eligibility and what “notified” measures.<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Scale<\/td>\n<td>Converted units and caught the burst-versus-quota conflict.<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Interfaces and data<\/td>\n<td>Described stable identities, revisions, subscriptions and one lookup.<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>End-to-end flow<\/td>\n<td>Traced one acknowledgment through durable work and provider outcome.<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Failure behavior<\/td>\n<td>Explained a lost provider response and a crash during fan-out.<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Operations and judgment<\/td>\n<td>Investigated a missed alert and justified one constrained trade-off.<\/td>\n<\/tr>\n<\/tbody>\n<\/table><\/div><p><strong>Exit check.<\/strong> Aim for at least 9/12 with no zero in failure behavior or end-to-end flow. If you miss the target, redraw just the weakest path and narrate it in six minutes. Then change one condition: the provider accepts only 40/s. The minimum time for 95% of the same burst becomes <code>5,700 / 40 = 142.5 s<\/code>. Explain which promise must change or which capacity must increase. Keep your drawing, score and one concrete repair for the final mock loop. Beat Byte doesn’t record audio. To hear yourself again, make your own private recording. You can also review a timed transcript or practice with a partner.<\/p><div class=\"inline-lab\"><p><strong>Project milestone<\/strong> · Estimate one day of data and name the first measurement you need. <a href=\"#book:workshop:4\" data-go=\"book:workshop:4\">Workshop step 4 · Explain where the design breaks<\/a>.<\/p><\/div>"]]},"day-22":{"title":"Find evidence for the Leadership Principles","sections":[["Overview","<p><strong>By the end of today<\/strong> you will have a bank of six to eight true incidents and a way to retrieve the right one under pressure. Start with something you built, repaired, investigated, simplified, or decided to stop. A useful incident has a decision you personally made, a consequence someone else experienced, and a detail an interviewer could ask you to explain.<\/p>"],["Recover the decision","<p>Draw a timeline of one project on paper. Mark the first time you learned a user had a problem, the moment two reasonable people wanted different things, and the moment you learned whether the change helped. Now pick one mark. Write what you knew <em>then<\/em>. A story gets harder to believe when the ending makes the initial decision sound obvious.<\/p><p>Here is a fictional starting point. “We improved support” hides both the person served and the decision. “Two reviewers kept approving requests with missing dates. I watched one reviewer use the form, learned that the date field was below the fold, and moved its validation to the submission step. On the next 30 requests, zero approvals lacked dates. I did not measure how much reviewer time it saved.” The sample size, observation, action, and limit give an interviewer places to probe. Evidence can also be a user report, a reproduced error, a peer's decision, or an artifact somebody adopted. Use numbers you can explain.<\/p>"],["Match evidence to a question","<p>The names in the first column are Amazon's Leadership Principles. Use the questions to jog your memory. A single true incident can support multiple principles. The question determines which decision deserves the airtime.<\/p><div class=\"tablewrap\"><table>\n<thead>\n<tr class=\"header\">\n<th>Leadership Principle<\/th>\n<th>Search your memory for this question<\/th>\n<th>Evidence to retrieve<\/th>\n<\/tr>\n<\/thead>\n<tbody>\n<tr class=\"odd\">\n<td>Customer Obsession<\/td>\n<td>When did observing a user change your plan?<\/td>\n<td>Original assumption, observation, changed behavior<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Ownership<\/td>\n<td>What unresolved problem crossed your team's boundary?<\/td>\n<td>Your action, partner, long-term owner<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Invent and Simplify<\/td>\n<td>What step or dependency did you remove?<\/td>\n<td>Before-and-after workflow, remaining constraint<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Are Right, A Lot<\/td>\n<td>When did contrary evidence improve your judgment?<\/td>\n<td>Initial prediction, dissenting view, revised decision<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Learn and Be Curious<\/td>\n<td>What unfamiliar subject changed your implementation?<\/td>\n<td>Learning method, experiment, applied result<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Hire and Develop the Best<\/td>\n<td>How did you help someone do harder work independently?<\/td>\n<td>Their goal, your feedback, what they later owned<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Insist on the Highest Standards<\/td>\n<td>Which recurring defect did you prevent?<\/td>\n<td>Root cause, prevention check, later observation<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Think Big<\/td>\n<td>What longer-term opportunity changed a small project?<\/td>\n<td>Customer benefit, first feasible milestone<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Bias for Action<\/td>\n<td>What reversible decision did you make with incomplete information?<\/td>\n<td>Uncertainty, risk limit, reversal condition<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Frugality<\/td>\n<td>What did you achieve under a real resource limit?<\/td>\n<td>Constraint, alternatives, resulting trade-off<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Earn Trust<\/td>\n<td>When did you disclose a mistake or unwelcome finding?<\/td>\n<td>Timely disclosure, repair, recipient's response<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Dive Deep<\/td>\n<td>When did a summary metric hide a problem?<\/td>\n<td>Segmented data, competing hypothesis, verification<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Have Backbone; Disagree and Commit<\/td>\n<td>When did you challenge a decision and then help deliver it?<\/td>\n<td>Your evidence, decision owner, your work afterward<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Deliver Results<\/td>\n<td>What outcome did you protect when delivery slipped?<\/td>\n<td>Essential scope, cuts, observed outcome<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Strive to be Earth’s Best Employer<\/td>\n<td>What made it easier or healthier for others to contribute?<\/td>\n<td>Barrier, affected people, their feedback<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Success and Scale Bring Broad Responsibility<\/td>\n<td>Who beyond the immediate user would bear a cost?<\/td>\n<td>Affected group, consequence, mitigation<\/td>\n<\/tr>\n<\/tbody>\n<\/table><\/div>"],["Build your story bank","<p>Allow 15 minutes to list ten incidents, including one failure for which you were responsible. For 25 minutes, turn six into cards. Give each card a project and approximate date. Record the person affected, the constraint, your decision, the alternative you considered, your collaborators' roles, the evidence of the outcome, and what you would change. For another 10 minutes attach one or two principles to each. Look for a missing theme such as mentorship, disagreement, or sustained ownership and add a card.<\/p><p>If you have no paid engineering experience, consider a course project, volunteer shift, open-source contribution, or responsibility outside software. Label that context accurately. If nobody else depended on your work, say so. For a small first step today, ask a peer to use your Python exercise instructions and observe where they get stuck. That can start a genuine example of seeking feedback. A complex example of delivering software that people depended on will require more time and experience to develop.<\/p><p><strong>Closed-notes drill.<\/strong> Beat Byte doesn’t record audio. To hear yourself again, make your own private recording. You can also review a timed transcript or practice with a partner. Have a partner randomly choose three rows. If you are practicing solo, write the questions on slips, shuffle them, draw three and speak your answers without seeing the evidence column. For partner follow-ups later this week, shuffle “Why?”, “Which alternative?”, “Who disagreed?”, and “What evidence?” and draw one after each answer. Give yourself ten seconds to select an incident, then speak for 75 seconds. The listener should be able to name your personal decision and the person who felt its consequences. Score each answer one point apiece for a real customer or stakeholder, a personal decision, a credible alternative or constraint, and an observable result. Rebuild any card below three out of four. If the listener hears only “we,” explicitly credit the team's result and identify the piece you owned.<\/p>"]]},"day-23":{"title":"Tell a STAR story and survive a deep dive","sections":[["Overview","<p><strong>By the end of today<\/strong> you will have recorded one success, one failure, and one disagreement. Use the STAR structure to make it easy to follow a decision. The <strong>situation<\/strong> tells us who had a problem. The <strong>task<\/strong> explains your responsibility and constraint. The <strong>action<\/strong> describes your decisions and the reasons for them. The <strong>result<\/strong> explains which outcomes you observed and what you learned. As a rehearsal target, allow about 30 seconds for situation and task together, 60–80 seconds for action, and 20–30 seconds for results. Leave room for questions.<\/p>"],["Hear the difference","<p>Consider the prompt, “Tell me about a time you disagreed with a technical decision.” A vague reply would be “I disagreed with another engineer, showed them my data, and we reached a great solution.” What decision was open? What evidence could have changed the speaker's mind? What did the other engineer contribute?<\/p><p>Here is a <strong>fictional practice answer<\/strong>. Use its level of detail to review your own true account.<\/p><blockquote>\n<p>I maintained the import tool at a food-bank cooperative. Twice in a month, volunteers uploading the same delivery sheet after a timeout had created duplicate stock entries. The coordinator wanted to turn off retries before the next delivery day. I was responsible for the importer and had four working days.<\/p>\n<p>I asked the coordinator to walk me through the last timeout. Telling volunteers to stop trying would leave them unsure whether a delivery had been recorded. I proposed giving each upload a reusable import ID and enforcing its uniqueness in the database. Another engineer pointed out that the spreadsheet tool generated a fresh ID on each attempt. I reproduced that behavior and dropped my original proposal for that deadline. We agreed to change how the page handled a retry. The upload page created one import ID when the volunteer selected the file, kept it for retries on that page, and the server committed the ID and the stock updates in one transaction. I implemented the server change. My colleague changed the upload page. We kept the coordinator's manual reconciliation step for page reloads.<\/p>\n<p>Before rollout I submitted ten distinct imports twice each against a test database and verified ten inventory updates, one per distinct import. During the next two delivery days the log showed three retries that reused IDs. The coordinator found no duplicate inventory entries during reconciliation. Reloads were still a gap. I documented them and scheduled a review with the coordinator.<\/p>\n<\/blockquote>"],["Take the follow-up seriously","<p><strong>“What exactly did you disagree with?”<\/strong> A precise answer names the initial position. “I objected to disabling retry because volunteers could not distinguish a lost response from a lost write. I agreed with the coordinator that preventing duplicate stock was the priority.”<\/p><p><strong>“Why did the ID and the stock update need the same transaction?”<\/strong> “If the ID committed first and the update failed, the next attempt could appear finished even though no stock changed. If the stock committed first, a crash before recording the ID could let a retry add stock again. We needed both changes to commit together.”<\/p><p><strong>“How much time did you save?”<\/strong> “We did not track volunteer minutes. I can support the three repeated submissions we observed. To measure time saved, I would record time spent in reconciliation before and after and ask about changes in shipment volume.”<\/p><p><strong>“What if the other engineer's objection had won entirely?”<\/strong> “I would have delivered the coordinator's choice, documented how to identify uncertain imports, and asked for a review after delivery day.” Acknowledging an alternative makes the limits of your evidence easier to understand.<\/p>"],["Give a failure the same care","<p>Choose a time your own action contributed to a poor outcome. Record what you believed, what signal you missed, what you did when you learned the truth, and which later action showed that your behavior changed. For example, a fictional engineer who forgot migration testing might explain how they restored service, rehearsed the next migration on representative old data, and assigned an owner to maintain that fixture. Merely saying “I learned to test better” leaves the change in behavior unobserved.<\/p><p><strong>Two-take drill.<\/strong> Beat Byte doesn’t record audio. To hear yourself again, make your own private recording. You can also review a timed transcript or practice with a partner. Give your first answer in two minutes. Check the clock or replay your recording and write the timestamp of your first personal decision. Mark unsupported claims and places where team credit needs clarification. Give a second two-minute answer. Draw a surprise question or ask a partner to challenge you with “Why?”, “Who disagreed?”, “What did you personally build?”, and “How do you know?” Score one point each for a clear decision, a credible alternative, a bounded outcome, an accurate attribution of credit, and an honest limitation. Four out of five plus clear answers to two unprepared probes is today's practice target. If you lack a detail, acknowledge the gap and explain what evidence you would look for.<\/p><div class=\"inline-lab\"><p><strong>Project milestone<\/strong> · Turn one actual project decision into a 90-second story. <a href=\"#book:workshop:5\" data-go=\"book:workshop:5\">Workshop step 5 · Interview on what you actually did<\/a>.<\/p><\/div>"]]},"day-24":{"title":"Own a change from design through on-call","sections":[["Overview","<p><strong>By the end of today<\/strong> you will be able to trace one request through a service, narrow an incident with evidence, and explain the engineering work on either side of deployment. Imagine you own a feature that lets ground-support staff export a report. In this fictional service a browser sends a request to an API, the API starts work, a worker reads records, and the browser eventually receives a download link. Walk through what each component must promise.<\/p>"],["Trace a request","<p>A hostname is a human-readable name. <strong>DNS<\/strong> looks up addressing information for that name. For an HTTPS request over TCP, <strong>TCP<\/strong> provides a reliable, ordered byte stream between two endpoints. <strong>TLS<\/strong> encrypts the connection and lets the client verify the server's identity using a certificate. <strong>HTTP<\/strong> carries the application request and response. A client can reuse an existing connection, so a packet capture or trace need not show all those steps for every request. HTTP/3 uses QUIC over UDP. During an interview, state which path you are tracing.<\/p><p>Suppose DNS and connection setup complete and the client receives HTTP 503. That tells you an HTTP-speaking component responded that service was unavailable. It could be a proxy. Next inspect the request ID in gateway and service logs to learn which component produced the response. If no HTTP response arrived, separate DNS failure, connection timeout, TLS verification failure, and a timeout awaiting application data. Those observations point to different owners and next questions.<\/p>"],["Design a change you can operate","<p>Write one user promise, such as “An accepted export has a job ID the user can retrieve later.” Clarify who may request and download the report. In design review, ask what happens if work finishes but the user closes the browser. Persist job state and give it an expiry. In code review, follow one request from validation to job creation, identify the durable boundary and inspect what errors the caller sees. Cover the main risks with a unit test for date validation, an integration test for persisting and reading a job, and a check that one user cannot fetch another user's report.<\/p><p>Release to a small slice of traffic first. Choose a comparison group, a workload, a rollback trigger, and a person who can act. Your dashboard should show the user's wait from submission to completion as well as API latency and worker backlog. A fast “accepted” response can coexist with hours of delayed work. Give the on-call engineer a runbook with a symptom, a way to confirm impact, and a reversible mitigation.<\/p>"],["Tabletop incident","<p>At 10:00 the new version reaches 10% of workers. At 10:25 users report slow exports. You see the following measurements over comparable five-minute windows.<\/p><div class=\"tablewrap\"><table>\n<thead>\n<tr class=\"header\">\n<th>Observation<\/th>\n<th>Old workers<\/th>\n<th>New workers<\/th>\n<\/tr>\n<\/thead>\n<tbody>\n<tr class=\"odd\">\n<td>Completed jobs per worker per minute<\/td>\n<td>20<\/td>\n<td>5<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Median database query time<\/td>\n<td>70 ms<\/td>\n<td>72 ms<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Longest-lived active job<\/td>\n<td>3 minutes<\/td>\n<td>17 minutes<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Worker CPU<\/td>\n<td>44%<\/td>\n<td>19%<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Errors labeled remote fetch timeout<\/td>\n<td>0<\/td>\n<td>37<\/td>\n<\/tr>\n<\/tbody>\n<\/table><\/div><p><strong>Your turn, five minutes.<\/strong> Give the incident lead a 30-second update. Name the first mitigation, two hypotheses, the next discriminating observation, and one signal that would show recovery. Does the table establish that the remote dependency is unhealthy?<\/p><p><strong>Walkthrough.<\/strong> “Export completion has slowed. The new cohort completes one quarter as many jobs per worker. I would pause rollout, route new jobs to adequate healthy capacity, and check whether in-flight work can finish or be safely resumed. I would compare remote fetch timings and configured timeout values between versions on jobs of similar size. Recovery means the age of the oldest pending job falls and completion time returns toward baseline.” One hypothesis is a changed client deadline, another is unusually large reports routed to the new cohort. The error label alone cannot resolve them. A median database latency can also hide a slow tail. If you learn the client timeout changed from five seconds to half a second while successful old-version fetches often take 0.8 seconds, restoring the previous configuration is a specific reversible intervention. Compare recovery to the old cohort afterward.<\/p><p>On Linux, start with observations scoped to the affected host or container. <code>top<\/code> can show CPU use by process, <code>free -h<\/code> summarizes host memory, <code>df -h<\/code> reports filesystem capacity, and <code>ss -s<\/code> summarizes socket states. Container limits can differ from host totals. Record the time and correlate the observation with request traces. Low CPU can mean waiting on I/O. A single low reading cannot tell you which dependency is slow.<\/p><p><strong>Close the loop.<\/strong> Write a follow-up with the customer effect, timeline, contributing conditions, and one prevention action with an owner and due date. Score one point each for describing user impact, limiting further exposure, comparing equivalent work, distinguishing observation from inference, and verifying recovery with a user-facing signal. Retell it in four minutes and include the point at which you would ask another owner for help.<\/p>"]]},"day-25":{"title":"Translate a Leo job description into technical practice","sections":[["Overview","<p><strong>By the end of today<\/strong> you will have a 90-second explanation of your fit and one technical drill tailored to the work named in your target posting. Leo is the team context. The examples below are invented interview exercises. Find one deliverable, one technology or constraint, and one collaboration responsibility in the specific requisition. Copy its wording for each. For each, write a question an engineer doing the job would need to answer. If the posting is broad, start with the ground-service exercise and do one additional branch.<\/p>"],["Ground services with bursts after a disconnected period","<p>A fictional collection device records 40 messages per second at 500 bytes each. While the link is down, the device buffers messages locally. After a ten-minute outage, the link supports <strong>240,000 bits per second of usable application data<\/strong>. Assume a steady production rate, decimal units, and negligible processing time. How much backlog accumulates? How long will it take to catch up while collection continues?<\/p><p>The device produces (40 × 500 = 20,000) bytes per second. Over 600 seconds that is 12,000,000 bytes, or 12 MB. The restored link carries (240,000 / 8 = 30,000) bytes per second. Ongoing traffic consumes 20,000 of those, leaving 10,000 bytes per second for backlog. Clearing it takes (12,000,000 / 10,000 = 1,200) seconds, or 20 minutes. Dividing by the full link capacity would implicitly stop new measurements. At usable link capacity equal to the arrival rate the backlog stays constant. Below it the backlog grows.<\/p><p>Draw two queues, one on the device and one at ingestion. For a bounded local buffer choose what happens when it fills. If old diagnostics can be discarded but urgent events must be retained, separate classes and reserve space. Report the oldest queued age and count drops per class. An event ID lets the server recognize a resend after a lost acknowledgement. Define how long deduplication records last relative to the longest supported outage. Ask the interviewer whether event time or arrival time governs what users see.<\/p>"],["Bounded memory in embedded or flight software","<p>Assume a collector has 64 KiB of dedicated byte storage and each fixed-size sample occupies exactly 256 bytes including its metadata. It can hold 256 samples. At 40 samples per second that covers 6.4 seconds. In a ring buffer, preallocate 256 slots and advance the next-write index modulo 256. Count occupied slots separately so identical read and write indices can represent either empty or full. When full, choose to reject the newest sample, overwrite the oldest, or signal the producer to slow down. Make the choice depend on the data's purpose and count every loss. A ring buffer shared by multiple threads needs an explicit synchronization strategy.<\/p><p><strong>Try it.<\/strong> With three slots, insert samples A, B, C, D under an overwrite-oldest policy, then remove two. The remaining ordered sequence before removal is B, C, D. Removal returns B then C, leaving D. Explain at which insert the drop counter increments. Python's <code>collections.deque(maxlen=3)<\/code> is a convenient way to rehearse ordering. A target with strict memory or deadline requirements may need fixed storage and control over allocation and scheduling. Ask about target language, hardware, and deadlines. Fluency in a Python prototype alone does not establish timing guarantees on a target device.<\/p>"],["Latency and throughput in network software","<p>A 1 MB report crosses a 2 megabit-per-second link after one 120 ms round trip to initiate transfer. Assume decimal units and a full-rate stream with no loss or contention. Serialization alone takes (8,000,000 / 2,000,000 = 4) seconds. This simple model predicts about 4.12 seconds. If the payload is 1 KB instead, the transmission portion is 4 ms and the round trip dominates. Batching can reduce the number of round trips but makes a small message wait for the batch. State the user-visible latency budget before choosing a batch size.<\/p><p><strong>Verbal drill.<\/strong> Give yourself three minutes to explain one branch on a blank page. Your partner changes one assumption, such as halving capacity, shortening the deadline, or making every event essential. Recalculate or redesign. Finish your fit answer using one actual responsibility from the posting, a true example of relevant work, one result, and one area you are developing. Score one point each for naming a posted responsibility, deriving a number with units, exposing an assumption, adapting to the follow-up, and describing your actual contribution. Add a technical question for the interviewer about how that team measures successful delivery.<\/p><div class=\"inline-lab\"><p><strong>Project milestone<\/strong> · Explain what would break if a device reset its sequence counter. <a href=\"#book:workshop:4\" data-go=\"book:workshop:4\">Workshop step 4 · Explain where the design breaks<\/a>.<\/p><\/div>"]]},"day-26":{"title":"Explain a code review and a work decision","sections":[["Overview","<p><strong>By the end of today<\/strong> you will have practiced translating an ambiguous request into a small object with testable behavior, reviewed a defect with a colleague, and explained a decision under time pressure. This is a rehearsal you can do with pencil and Python.<\/p>"],["Define the behavior before you choose a class","<p>A fictional operator asks for an alert “whenever a station is hot.” Ask three questions. Is equality hot? Should ten consecutive hot readings send ten alerts? Does one station's state affect another? Suppose the operator says a station becomes hot when its temperature reaches or exceeds a fixed finite threshold. Emit one event on entry into a hot episode. It takes a reading below the threshold to reset. The first hot reading for an unseen station opens an episode. Readings arrive in order per station, one call at a time. Each input temperature is a finite number.<\/p><p>A small class is appropriate because the answer to a call depends on previous calls. Write down the two pieces of state each instance needs, the threshold and the set of stations currently hot. Cold stations and unseen stations behave identically. Put notification delivery outside the class. That lets you test the rule with a list of temperatures even when the notification service is unavailable.<\/p><pre class=\"python\"><code>class HeatEpisodes:\n    def __init__(self, threshold):\n        self.threshold = threshold\n        self._hot = set()\n\n    def record(self, station, temperature):\n        \"\"\"Return True exactly when this reading opens a hot episode.\"\"\"\n        if temperature &lt; self.threshold:\n            self._hot.discard(station)\n            return False\n        if station in self._hot:\n            return False\n        self._hot.add(station)\n        return True\n\n\nrule = HeatEpisodes(80)\nreadings = [(\"A\", 79), (\"A\", 80), (\"B\", 85), (\"A\", 81),\n            (\"A\", 70), (\"A\", 82)]\nassert [rule.record(s, t) for s, t in readings] == [\n    False, True, True, False, False, True\n]<\/code><\/pre><p>Trace the set after each call. Its contents progress from empty to {A}, {A, B}, {A, B}, {B}, then {A, B}. Average work per update is constant for ordinary hash keys. Memory is proportional to the number of stations in hot episodes. A process restart forgets every open episode. To make restarts safe, define the durability promise before selecting a store. If a partner asks for immediate notification after a transition, identify the window between saving state and sending the notification. A durable event written with the transition plus a retrying delivery worker can close the loss window. A stable event ID helps consumers recognize retries.<\/p>"],["Review the bug with a failing test","<p>A reviewer suggests replacing the initializer with <code>def __init__(self, threshold, hot=set()):<\/code> and storing <code>self._hot = hot<\/code>. <strong>Predict what happens before looking at the answer.<\/strong> Create two independent instances at threshold 80. Call <code>record(\"A\", 82)<\/code> on each. Both calls should return True. With the suggested initializer the second returns False. Python evaluates the default set once when the function is defined, so both instances share it. A precise review comment would be “These two independent rules share station A. Could we allocate the set in each initializer and add the two-instance test?” The test describes the user-visible failure. It also leaves the author room to choose the fix.<\/p><p><strong>Change request.<\/strong> The operator now needs different thresholds by station. Describe a low-cost extension. A lookup keyed by station plus a documented fallback can suffice. If several distinct policies emerge, you could pass a callable that selects the threshold. Decide what should happen to an open episode when its threshold changes and when a station disappears permanently. Choosing a class hierarchy today would add code paths without resolving either question.<\/p>"],["Work-style rehearsal","<p>Try this invented workplace situation. You are reviewing a release late in the day. A rare retry case could duplicate customer-visible alerts. A teammate says the customer promised to ignore duplicates and asks you to approve. You own the delivery deadline, and a smaller release can go out without this feature.<\/p><p>Take 90 seconds to describe what you would do and why. A strong response might say “I would reproduce the case and confirm its frequency and downstream effect with the customer-facing owner. While that is happening, I would check whether the smaller release meets today's commitment. If the evidence shows a material risk and the feature can be disabled, I would ship the validated scope, tell stakeholders what moved, and own the fix and the follow-up date. If the actual impact is acceptable and reversible, I would record the decision owner, monitor duplicates, and set a rollback threshold.” Ask your partner to remove the feature flag and demand a revised decision. A good answer explains which options remain and what evidence would change the choice.<\/p><p>For preference-style questions, answer from how you actually work. In rehearsal, follow a preference such as “I like obtaining feedback early” with one occasion when you did so and another when time required a different choice. For an explanation of disagreement, name the decision owner and how you supported the outcome. Give yourself one point each for clarifying the episode boundary, tracing independent station state, giving a reproducing example, explaining your decision's customer effect, and adapting to the changed constraint. Repeat any missed action using a fresh example.<\/p>"]]},"day-27":{"title":"Run the online assessment","sections":[["Overview","<p>Today you will complete a fresh, original assessment and find out where you spend your time. In Beat Byte, use two sessions. Finish <a href=\"#exam:3\" data-go=\"exam:3\">coding<\/a>, rate your own work from your evidence with the key closed, save the review, then continue to <a href=\"#exam:4\" data-go=\"exam:4\">judgment and unscored work styles<\/a>. You can also use paper, a timer and a blank Python file. On paper, finish all three sections before checking the answers. Use your invitation for the actual rules, language choices and timing. For this rehearsal allow 90 minutes for two coding problems, 20 minutes for systems judgment and eight minutes for work styles. Amazon's public pages give slightly different estimates for the latter two sections.<\/p>"],["Run the coding block","<p>Suggested practice pace · Take the first five minutes to read both contracts. Allow 35 minutes for A and 40 for B. Switch at minute 40 if you start with A, or minute 45 if you start with B. Reserve the final ten minutes to test both solutions and check your work. If you have spent eight minutes trying to invent an optimization, write a correct baseline, leave yourself a failing or expensive example, and switch problems. A simple correct submission gives you something concrete to improve.<\/p><p><strong>Problem A · First quiet minute.<\/strong> A monitor records integer minutes when a channel was busy. The list can contain duplicates, arrive out of order, and have entries outside the monitoring period. For a nonnegative integer horizon <code>h<\/code>, the period consists of minutes 0 through <code>h-1<\/code>. Return the earliest start of <code>width<\/code> consecutive quiet minutes entirely inside the period, or <code>None<\/code> if there is no such run. Assume <code>width &gt;= 1<\/code>, up to 100,000 records and a horizon as large as one trillion. For <code>busy = [6, 2, -1, 1, 2], h = 9, width = 3<\/code>, the answer is <code>3<\/code>. With <code>busy = [], h = 3, width = 3<\/code>, the answer is <code>0<\/code>. Before coding, explain what would happen if you allocated one entry per minute.<\/p><p><strong>Problem B · Smallest compatible relay pool.<\/strong> A planner leases one contiguous slice of an ordered list of relay capabilities. Each relay offers one capability, represented by a string. Given a list <code>needed<\/code>, find the shortest slice containing every needed capability with its requested multiplicity. Return the pair of indices <code>(start, end)<\/code> with <code>end<\/code> excluded. Break ties by earliest start. Return <code>None<\/code> if impossible and <code>(0, 0)<\/code> if nothing is required. Lists can each contain up to 100,000 entries. For <code>relays = [\"X\",\"A\",\"C\",\"A\",\"B\",\"A\"], needed = [\"A\",\"A\",\"B\"]<\/code>, return <code>(3, 6)<\/code>. For <code>[\"B\",\"A\",\"B\"], [\"A\",\"B\"]<\/code>, return <code>(0, 2)<\/code>. State why counting distinct names alone could give a wrong answer.<\/p>"],["Run the systems and work-style blocks","<p>For systems judgment, spend ten minutes on each scenario. Give your first action, the observation that would change it, and a design improvement.<\/p><ol type=\"1\">\n<li>A release doubles the age of queued jobs. Arrival rate is steady. Durable storage is healthy, retries have jumped, and a rollback is available. Would you increase queue retention, add consumers, or pause the rollout and investigate the failing requests? Explain the order in which you would act and whose impact you would measure.<\/li>\n<li>Your service must deliver a daily report. A worker writes the report, crashes before acknowledging the message, and receives the job again. Describe what can appear twice, a durable fix, and a test for a crash between side effects.<\/li>\n<\/ol><p>For work styles, spend four minutes on each prompt. Think of an actual time you had to act with incomplete evidence, and another when you helped a peer who disagreed with you. Write what you did as a one-sentence observation. Describe a condition under which you would act differently. This is reflection practice. In the actual questionnaire, answer from your usual behavior.<\/p><details class=\"exercise-key\"><summary>Answer key · Coding<\/summary><pre class=\"python\"><code>from collections import Counter\n\ndef first_quiet(busy, h, width):\n    start = 0\n    for minute in sorted(m for m in busy if 0 &lt;= m &lt; h):\n        if minute - start &gt;= width:\n            return start\n        start = minute + 1\n    return start if h - start &gt;= width else None\n\n\ndef smallest_pool(relays, needed):\n    if not needed:\n        return (0, 0)\n    remaining = Counter(needed)\n    missing = len(needed)\n    left = 0\n    best = None\n    for right, name in enumerate(relays):\n        if name in remaining:\n            if remaining[name] &gt; 0:\n                missing -= 1\n            remaining[name] -= 1\n        while missing == 0:\n            end = right + 1\n            if best is None or end - left &lt; best[1] - best[0]:\n                best = (left, end)\n            outgoing = relays[left]\n            left += 1\n            if outgoing in remaining:\n                remaining[outgoing] += 1\n                if remaining[outgoing] &gt; 0:\n                    missing += 1\n    return best<\/code><\/pre>\n<p>For A, after processing each busy minute, <code>start<\/code> is the first possible start after that minute. The preceding quiet gap has already been tested. A duplicate sets the same <code>start<\/code> again. Sorting takes O(n log n) worst-case time and O(n) space for n records. The final return tests the trailing gap. Try <code>([0, 1], 2, 1)<\/code> and <code>([0, 3], 6, 2)<\/code>. Expect <code>None<\/code> and <code>1<\/code>.<\/p>\n<p>For B, a negative balance represents spare copies. Filling a positive balance reduces the total missing count. When <code>missing == 0<\/code>, removing entries from the left enumerates successively shorter valid windows until one copy becomes missing. Both pointers advance at most n times. With expected constant-time dictionary operations this takes O(n + m) time and O(u) extra space, where m is the number requested and u the number of distinct requested names. Check <code>([\"A\"], [\"A\",\"A\"])<\/code> gives <code>None<\/code> and <code>([], [])<\/code> gives <code>(0,0)<\/code>.<\/p>\n<p>Score each coding problem separately. Award one point each for Contract, Ordinary cases, Boundary cases, Feasible cost and Independent explanation. If either problem earns less than 4/5, flag its failure mode for Day 29.<\/p><\/details><details class=\"exercise-key\"><summary>Answer key · Judgment and review<\/summary><p>In scenario 1, pause expansion of the release, identify whether new-version workers are producing the retries, and revert if the change is implicated and rollback is safe. Compare completion rate, oldest queued age and customer deadline misses by version after mitigation. Increasing consumers may worsen a dependency bottleneck. In scenario 2, duplicate writes or notifications can reach the customer. Use a stable report ID and a conditional durable write. If sending a notification separately, record its intent atomically with the report and require an idempotent send or consumer. Crash a worker after commit and before acknowledgment, replay the job, and verify one visible report and one logical notification.<\/p>\n<p>Score each judgment answer separately. Award one point each for Impact, Reversible or replay-safe action and Verified effect. Aim for 3/3 on each decision. Leave work styles unscored. Record minutes used, hints used and a counterexample for each miss.<\/p><p><a href=\"#exam:3\" data-go=\"exam:3\">Coding practice and scoring<\/a> uses a separate rubric.<\/p>\n<\/details>"]]},"day-28":{"title":"Rehearse a four-interview loop","sections":[["Overview","<p>Use four 55-minute sessions with a ten-minute break between sessions and a longer meal break if desired. Budget at least four hours and ten minutes including the short breaks. The packets below are invented for practice. If you have a partner, give them the prompts and answer keys. Ask them to interrupt once per technical problem with a changed constraint and once per story with a request for evidence. Alone, hide the keys, keep a timestamped transcript or private recording and read the follow-ups at the scheduled time. Beat Byte doesn’t record audio. To hear yourself again, make your own private recording. You can also review a timed transcript or practice with a partner.<\/p><div class=\"tablewrap\"><table>\n<thead>\n<tr class=\"header\">\n<th>Session<\/th>\n<th>First 5 min<\/th>\n<th>Next 30 min<\/th>\n<th>Next 15 min<\/th>\n<th>Final 5 min<\/th>\n<\/tr>\n<\/thead>\n<tbody>\n<tr class=\"odd\">\n<td>1<\/td>\n<td>Clarify stream contract<\/td>\n<td>Code and test a window<\/td>\n<td>Customer impact story<\/td>\n<td>Ask a team question<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>2<\/td>\n<td>Clarify dependency rules<\/td>\n<td>Code and test an ordering<\/td>\n<td>Disagreement story<\/td>\n<td>Explain one trade-off<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>3<\/td>\n<td>Identify the customer<\/td>\n<td>Design a publication service<\/td>\n<td>Incident ownership story<\/td>\n<td>Summarize remaining risk<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>4<\/td>\n<td>Agree on object behavior<\/td>\n<td>Implement and review an alert gate<\/td>\n<td>Coaching and quality story<\/td>\n<td>Ask for clarification<\/td>\n<\/tr>\n<\/tbody>\n<\/table><\/div>"],["Packet 1 · First over-budget window","<p>The input is a list of <code>(second, bytes_received)<\/code> events already sorted by nondecreasing integer second. Bytes are nonnegative. After processing each event, sum the bytes in the trailing <code>width<\/code> seconds including that event. At second <code>t<\/code>, include seconds from <code>t-width+1<\/code> through <code>t<\/code>. Return the index of the first event whose sum strictly exceeds <code>budget<\/code>, or <code>None<\/code>. Assume width is positive and budget nonnegative. For <code>[(1,4),(2,3),(4,5),(4,2)]<\/code>, width 3 and budget 8, return index 3. Before running code, explain why event 2 leaves the sum exactly at 8.<\/p><p>Follow-ups. Can a single event exceed the budget? What has to change if events arrive late? For behavior, describe a choice you changed after learning what customers actually experienced. What signal did you trust and how did you validate it?<\/p><details class=\"exercise-key\"><summary>Answer key · Packet 1<\/summary><pre class=\"python\"><code>from collections import deque\n\ndef first_over_budget(events, width, budget):\n    active = deque()\n    total = 0\n    for index, (second, size) in enumerate(events):\n        while active and active[0][0] &lt;= second - width:\n            total -= active.popleft()[1]\n        active.append((second, size))\n        total += size\n        if total &gt; budget:\n            return index\n    return None<\/code><\/pre>\n<p>Each event enters and leaves the deque at most once. Time is O(n) and extra space O(k) for k events simultaneously in the window. At second 4, second 1 expires and 3 + 5 equals 8. The next event raises the total to 10. A single large event triggers immediately. For late arrivals, define whether output must be immediate or can wait for a bounded delay. Buffering and ordering by event time introduces delay. An immediate answer may require a correction later.<\/p>\n<\/details>"],["Packet 2 · Station update planner","<p>A deployment contains uniquely named components. Each pair <code>(parent, child)<\/code> requires parent first. All pairs reference known names, and duplicate pairs mean the same requirement. Return the lexicographically smallest valid list of component names, or <code>None<\/code> for a cycle. For names <code>[\"scanner\",\"radio\",\"clock\"]<\/code> and dependencies <code>[(\"clock\",\"radio\")]<\/code>, expect <code>[\"clock\",\"radio\",\"scanner\"]<\/code>. An empty deployment returns <code>[]<\/code>.<\/p><p>Follow-ups. Why does picking a locally smallest eligible component give the smallest complete sequence? How would you expose a useful diagnostic for a cycle? For behavior, tell a story about disagreeing with another engineer. What evidence supported their position and what happened after the decision?<\/p><details class=\"exercise-key\"><summary>Answer key · Packet 2<\/summary><pre class=\"python\"><code>import heapq\n\ndef plan_updates(names, dependencies):\n    children = {name: set() for name in names}\n    incoming = {name: 0 for name in names}\n    for parent, child in dependencies:\n        if child not in children[parent]:\n            children[parent].add(child)\n            incoming[child] += 1\n    ready = [name for name in names if incoming[name] == 0]\n    heapq.heapify(ready)\n    result = []\n    while ready:\n        parent = heapq.heappop(ready)\n        result.append(parent)\n        for child in children[parent]:\n            incoming[child] -= 1\n            if incoming[child] == 0:\n                heapq.heappush(ready, child)\n    return result if len(result) == len(names) else None<\/code><\/pre>\n<p>Every valid sequence must start with an eligible component. Choosing the smallest first minimizes the first position where two valid sequences could differ. Apply that argument after each removal. For V components and E input pairs this takes expected O(E + V log V) time and O(V + E) space, treating names as constant-size identifiers. Test duplicate edges and a self-dependency. Remaining components include cycles and nodes blocked by cycles. A DFS with an active path through remaining edges can return one actual cycle.<\/p>\n<\/details>"],["Packet 3 · Contact-plan publication service","<p>Design a fictional service for human planners who publish a versioned daily schedule to 10,000 ground clients. Each plan version is 2 MB. At the top of the hour 2,000 clients might reconnect in 60 seconds. Operators must see which version each client applied. A disconnected client continues using its last unexpired plan. A plan eventually expires even if no newer version arrives. Start by clarifying who may publish, how fast connected clients must receive updates, and what the operator sees during disconnection. Draw the write, fetch and acknowledgment paths. Introduce one failure after a partial write and another during a client acknowledgment.<\/p><p>For behavior, describe the most uncomfortable part of an incident you owned. Which decision was yours, who else did you involve, and what evidence showed the service had recovered?<\/p><details class=\"exercise-key\"><summary>Answer key · Packet 3<\/summary><p>One design uploads immutable plan blobs first, validates their schema and validity period, then atomically changes a small manifest from the expected prior version to the new one. A manifest names the version, expiry and content digest. Authenticate publishers and clients, authorize access by scope, and protect transport. A digest detects corruption. Authenticated or signed manifests protect the origin and version information. A failed upload leaves the old manifest usable. A failed manifest update leaves an unreferenced blob that can be collected later.<\/p>\n<p>Clients poll with jitter and a version token, fetch only a new plan, validate it, persist it, then atomically switch their local active pointer. The client enforces expiry against a trusted time estimate and follows an agreed safe fallback on expiry. Acknowledgments include client ID and version. Duplicate acknowledgments are safe, and delayed old acknowledgments must not move current status backward. Distinguish “last confirmed” from “currently reachable” in the operator view. At peak, 2,000 × 2 MB / 60 s is about 67 MB/s of payload if all need a download, plus overhead. Caching immutable blobs can relieve the origin. Measure time to apply for connected clients and count stale or expired clients separately. Ask how to handle urgent withdrawal of data from a client that is offline, and acknowledge that immediate remote revocation requires connectivity.<\/p>\n<\/details>"],["Packet 4 · Per-station alert gate","<p>Implement <code>AlertGate(cooldown)<\/code> with <code>allow(station, second)<\/code>. The first event for a station is allowed. Later events are allowed at least <code>cooldown<\/code> seconds after its last <strong>allowed<\/strong> event. Suppressed calls do not restart the interval. Cooldown is a positive integer. Calls for each station arrive in nondecreasing order, and stations are independent. With cooldown 5, <code>A@10, A@12, B@12, A@15<\/code> produces <code>True, False, True, True<\/code>. Explain what your class promises before implementing it.<\/p><p>Follow-ups. Could two workers allow the same station simultaneously? When is it safe to discard state? For behavior, describe a quality issue you helped someone else prevent. How did you know the change survived your involvement?<\/p><details class=\"exercise-key\"><summary>Answer key · Packet 4<\/summary><pre class=\"python\"><code>class AlertGate:\n    def __init__(self, cooldown):\n        if cooldown &lt;= 0:\n            raise ValueError(\"cooldown must be positive\")\n        self.cooldown = cooldown\n        self.last_allowed = {}\n\n    def allow(self, station, second):\n        last = self.last_allowed.get(station)\n        if last is not None and second - last &lt; self.cooldown:\n            return False\n        self.last_allowed[station] = second\n        return True<\/code><\/pre>\n<p>Test equality at the boundary, repeated calls at the same second, and an independent station. Expected O(1) time per call and O(s) space for s stations. The read/decide/write sequence must be atomic per station across workers, for example by assigning each station to a serialized owner or using a conditional write. Event-time eviction needs a guarantee that no future event for the station can precede its cooldown boundary. Wall-clock expiry alone provides this guarantee only under an explicit relationship between event time and arrival time.<\/p>\n<\/details>"],["Score each session while the reasoning is fresh","<p>Give 0, 1 or 2 points for each dimension. A 0 means missing, a 1 means partial or reached after a prompt, and a 2 means correct and independent. Evaluate the contract, the technical outcome, the justification, the boundary or failure test, and the behavioral evidence. For behavioral evidence, a 2 requires a concrete personal decision, an observed result and a direct answer to a follow-up. For design, “technical outcome” means a coherent end-to-end path with defined state and ownership. Record one exact sentence you would improve. Mark any dimension scoring 0 and any session below 8/10 for Day 29. Keep original scores when retesting so you can distinguish recall from transfer.<\/p>"]]},"day-29":{"title":"Repair a gap and rehearse the phone conversation","sections":[["Overview","<p>Open yesterday's notes and rank the causes of lost points. A wrong answer can come from misunderstanding the contract, choosing the wrong data structure, coding a valid plan incorrectly, or running out of time to verify it. A missing boundary test is a different practice target from writing more code. Choose up to two branches from the table. Work each one for 30–40 minutes with notes closed. Use the answer keys only after committing your first answer.<\/p><div class=\"tablewrap\"><table>\n<thead>\n<tr class=\"header\">\n<th>Signal from Days 27–28<\/th>\n<th>Repair task<\/th>\n<th>Evidence before moving on<\/th>\n<\/tr>\n<\/thead>\n<tbody>\n<tr class=\"odd\">\n<td>A coding score below 4/5 or an incorrect implementation<\/td>\n<td>Choose a problem below or bring a new case and hand-trace a failure case<\/td>\n<td>Correct ordinary, boundary and impossible cases plus a complexity argument<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Dependency, traversal or queue mechanics felt memorized<\/td>\n<td>Draw and solve the relay graph below<\/td>\n<td>Explain why the first visit finds a shortest path<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Loop round 3 below 8/10, or a zero in any dimension. If Boundary or failure test is zero, rehearse recovery first.<\/td>\n<td>Give the freshness design below in ten minutes<\/td>\n<td>Name the source of truth, a failure, a detection delay and a customer-visible outcome<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Stories scored 0 or 1<\/td>\n<td>Rebuild a real project story from evidence<\/td>\n<td>Deliver a 90-second overview and answer three probes without inventing facts<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Correct ideas arrived too late<\/td>\n<td>Solve one fresh task with explicit checkpoints<\/td>\n<td>Contract by minute 3, approach by minute 8, runnable baseline by minute 20, boundary test by minute 25<\/td>\n<\/tr>\n<\/tbody>\n<\/table><\/div><p>The <a href=\"#exam:2\" data-go=\"exam:2\">standalone design mock<\/a> has a separate target of 9/12 with at least one point each for End-to-end flow and Failure behavior.<\/p>"],["Coding repair · Earliest shared free minute","<p>Two people provide their sorted, nonoverlapping availability intervals in integer minutes, using <code>[start, end)<\/code>. Each interval has positive length. Find the earliest start of a meeting lasting <code>duration<\/code> minutes, a positive integer. If none fits, return <code>None<\/code>. Example A is <code>[(1,4),(6,10)]<\/code>, B is <code>[(3,7),(8,12)]<\/code>. For duration 2, expect <code>8<\/code>. A slot ending at 4 does not overlap another starting at 4.<\/p><details class=\"exercise-key\"><summary>Answer key · Meeting windows<\/summary><pre class=\"python\"><code>def earliest_meeting(a, b, duration):\n    i = j = 0\n    while i &lt; len(a) and j &lt; len(b):\n        start = max(a[i][0], b[j][0])\n        end = min(a[i][1], b[j][1])\n        if end - start &gt;= duration:\n            return start\n        if a[i][1] &lt;= b[j][1]:\n            i += 1\n        else:\n            j += 1\n    return None<\/code><\/pre>\n<p>The earlier-ending interval cannot offer additional overlap with a later interval in the other list. Advancing that pointer discards only exhausted possibilities. When ends tie, either pointer is safe. Time is O(len(a) + len(b)), extra space O(1). Test an empty list, exactly enough time, and adjacent intervals. For a transfer exercise change the question to “return every common interval.” On a match, emit the overlap and advance the earlier-ending side instead of returning.<\/p>\n<\/details>"],["Graph repair · Minimum relay hops","<p>Given an adjacency dictionary of directed links, find the smallest number of edges from <code>start<\/code> to <code>target<\/code>. Missing keys have no outgoing edges, and the target might be unreachable. For <code>{\"A\":[\"B\",\"C\"], \"B\":[\"A\",\"D\"], \"C\":[\"D\"], \"D\":[\"E\"]}<\/code>, A to E takes three hops. A to A takes zero. Return <code>None<\/code> for no route. Explain how you prevent cycles from repeatedly filling a queue.<\/p><details class=\"exercise-key\"><summary>Answer key · Relay hops<\/summary><pre class=\"python\"><code>from collections import deque\n\ndef fewest_hops(links, start, target):\n    queue = deque([(start, 0)])\n    seen = {start}\n    while queue:\n        node, hops = queue.popleft()\n        if node == target:\n            return hops\n        for neighbor in links.get(node, ()):\n            if neighbor not in seen:\n                seen.add(neighbor)\n                queue.append((neighbor, hops + 1))\n    return None<\/code><\/pre>\n<p>The queue expands all nodes at distance d before nodes at d + 1. Mark a neighbor as soon as it is enqueued so two parents cannot schedule duplicate work. O(V + E) time and O(V) extra space over the reachable graph, using expected constant-time set operations. Change every edge to a different positive travel time and the fewest-hop answer can be slower than a longer path. Give a three-node counterexample before proposing a priority queue.<\/p>\n<\/details>"],["Design repair · Is the status fresh?","<p>Operators monitor 40,000 clients that send one status message per minute when connected. They need the latest known value, its age, and an alert after five minutes of silence. Messages may arrive duplicated and reordered. On a blank page, sketch an update and a read. Estimate average writes per second. Put one failure on your sketch and say how a dashboard would distinguish a client outage from a pipeline delay.<\/p><details class=\"exercise-key\"><summary>Answer key · Freshness design<\/summary><p>Average throughput is approximately 40,000 / 60 = 667 writes/s, with bursts if clients align their clocks. Jitter helps. Key current status by client ID. Use an authenticated client identity, a monotonic sequence number with a defined restart policy, and conditional updates so older messages cannot overwrite newer ones. Track sample time and server receipt time separately. Older retransmissions should not refresh the last meaningful check-in unless that is explicitly the product policy. A periodic sweep can find stale records using an indexed expiry time. A 30-second sweep adds up to roughly 30 seconds of detection delay under healthy load. Deduplicate alerts per outage and close them on recovery. Queue age and ingestion lag across clients reveal a stalled pipeline. Show last known values with age while the pipeline is delayed.<\/p>\n<\/details>"],["Phone and recruiter rehearsal","<p>Allow 25 minutes. Beat Byte doesn’t record audio. To hear yourself again, make your own private recording. You can also review a timed transcript or practice with a partner. Give a 60-second introduction, a two-minute project overview, and a five-minute project deep dive. Spend ten minutes explaining one repair problem aloud and the remainder asking two questions about the role. If an actual interview includes a longer coding portion, rehearse the full timed packets separately.<\/p><p>Build the introduction from three facts you can defend. “I build [kind of software] for [users]. In [project], I owned [decision and outcome]. I am interested in this team because [specific engineering problem from the posting] connects to [prior work or learning].” Someone new to software can use a course or volunteer project and state its scale accurately. For project depth, ask “Which alternative did you reject?”, “What broke or surprised you?”, and “How do you know your change helped?” Good evidence might be a measured latency, a reduced manual step, a verified defect fix, or a teammate adopting a test. If no measurement exists, state exactly what you observed.<\/p><p>Before wrapping up, ask which part of the product the team owns and which languages or design areas the specific interview emphasizes. Record the new score on your chosen branch. If a dimension is still missing, write a precise constraint for tomorrow's warm-up, such as “explain equality at the window boundary before running code.”<\/p><div class=\"inline-lab\"><p><strong>Project milestone<\/strong> · Demo your implementation and name a limitation you actually observed. <a href=\"#book:workshop:5\" data-go=\"book:workshop:5\">Workshop step 5 · Interview on what you actually did<\/a>.<\/p><\/div>"]]},"day-30":{"title":"Check readiness and prepare for interview day","sections":[["Overview","<p>Spend 60–90 minutes in a low-intensity session. Use your Day 27 and 28 evidence, one fresh warm-up, and a short mock opening. If an interview is today, stop the rehearsal early enough to arrive or connect comfortably.<\/p>"],["Retrieve before reviewing","<p>Give yourself 15 minutes and a blank sheet. Answer these four questions in plain English. Draw or calculate if helpful.<\/p><ol type=\"1\">\n<li>A sorted list holds <code>[2, 4, 4, 9]<\/code>. A query asks for the first position whose value is at least 4. What is the index? What position would represent “no value large enough” for a query of 10? State one loop invariant.<\/li>\n<li>Your service receives 1,200 events/s normally. A five-minute interruption leaves all events in a queue. After recovery, it processes 2,000 events/s while traffic continues at 1,200/s. How long until it catches up?<\/li>\n<li>A retry after a timeout creates two tickets. What does the caller know about the first attempt, and what must the receiver store to make a retry safe?<\/li>\n<li>A reviewer challenges your approach after you have already implemented it. Give a real example, state their strongest argument, and describe what evidence changed or confirmed your decision.<\/li>\n<\/ol><details class=\"exercise-key\"><summary>Answer key · Retrieval<\/summary><ol type=\"1\">\n<li>Index 1 for the first 4, and index 4 for the query 10. With a half-open binary search, all positions before <code>lo<\/code> hold values below the target and all positions from <code>hi<\/code> onward hold values at least the target. On equality move <code>hi<\/code> to <code>mid<\/code>. At termination the boundary is <code>lo == hi<\/code>, which can equal the length.<\/li>\n<li>Backlog is 1,200 × 300 = 360,000 events. Net drain is 2,000 − 1,200 = 800/s. Catch-up takes 450 seconds, or 7 minutes 30 seconds after recovery. This assumes steady rates and capacity and that the queue can hold the backlog.<\/li>\n<li>The caller knows that no response arrived before the deadline. The receiver might already have committed. Give the operation a stable key and atomically associate that key with the outcome and side effect. A repeat with the same payload returns the recorded outcome. Reject reuse for a different payload and set retention to cover the supported retry window.<\/li>\n<li>Strong evidence distinguishes the reviewer's concern, your own decision and a result you could observe. A genuine example where you accepted the reviewer's approach can demonstrate judgment and learning.<\/li>\n<\/ol>\n<\/details>"],["Write one fresh function","<p>Set a 12-minute timer. Given a list of nonnegative queue depths, return the first index where depth reaches or exceeds a threshold for three consecutive samples. Return the index of the <strong>third<\/strong> sample, or <code>None<\/code>. For <code>[5, 3, 5, 6, 5], threshold = 5<\/code>, return 4. Explain your state in one sentence before you type. At the end, write one test where equality matters and one where a shorter run resets.<\/p><details class=\"exercise-key\"><summary>Answer key · Consecutive depth<\/summary><pre class=\"python\"><code>def first_sustained_depth(depths, threshold):\n    run = 0\n    for i, depth in enumerate(depths):\n        if depth &gt;= threshold:\n            run += 1\n        else:\n            run = 0\n        if run == 3:\n            return i\n    return None<\/code><\/pre>\n<p>After processing entry i, <code>run<\/code> equals the length of the qualifying suffix ending there. The first time that length is three, i is the earliest qualifying end. Runtime O(n), extra space O(1). Check <code>([2,2,2],2) -&gt; 2<\/code> and <code>([2,2,1,2,2],2) -&gt; None<\/code>. For an open-ended stream, retain that one counter and the running index between observations.<\/p>\n<\/details>"],["Make the readiness decision","<p>Use these course benchmarks to choose how to spend your remaining time. They are practice targets. Amazon makes its own interview and hiring decisions.<\/p><div class=\"tablewrap\"><table>\n<thead>\n<tr class=\"header\">\n<th>Area<\/th>\n<th>Evidence of independent readiness<\/th>\n<th>If evidence is thin<\/th>\n<\/tr>\n<\/thead>\n<tbody>\n<tr class=\"odd\">\n<td>Coding<\/td>\n<td>Both assessment solutions earned at least 4/5, and you solved a fresh transfer task with tests and a complexity argument<\/td>\n<td>Redo the weakest pattern on an unseen variation and score it before looking up a solution<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Design<\/td>\n<td>You can explain two distinct systems, estimate load, locate durable state, trace one failure and state a trade-off in 35 minutes each<\/td>\n<td>Work one design end to end, then change its traffic shape or consistency requirement<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Behavioral<\/td>\n<td>You have six or more truthful stories with distinct decisions and outcomes, including a failure and a disagreement, and can answer follow-ups<\/td>\n<td>Replace generic “we” statements with your own actions, and identify what evidence exists<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Role depth<\/td>\n<td>You can map two posting requirements to evidence, explain one relevant technical trade-off and describe the scope of your experience<\/td>\n<td>Review the actual posting, rehearse one real project, and distinguish work you shipped from concepts you studied<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Communication<\/td>\n<td>Each loop session reached 8/10 with no dimension at zero on the latest independent attempt<\/td>\n<td>Repeat the lowest-scoring session with a fresh prompt. Ask a partner for a surprise follow-up while the clock keeps running. Leaving the app interrupts a timed attempt.<\/td>\n<\/tr>\n<\/tbody>\n<\/table><\/div><p>A learner starting from first-ever Python on Day 1 may reasonably need several additional weeks of coding practice and opportunities to own real software. If a skill still needs a hint, log it as developing. One month can build and measure interview skills. Industry experience, actual interview performance and the employer's leveling decision also matter.<\/p>"],["Rehearse the first and last two minutes","<p>For a coding round, repeat the contract in one sentence, give a small example and ask one question whose answer would change your design. For a design round, name the customer and a user-visible success condition, then ask about scale or a failure policy. For behavior, answer the question directly and identify your responsibility before describing implementation detail.<\/p><p>Open the actual invitation, confirm the format, allowed tools, time zone, video or location details, and any recruiter instructions. Bring two specific questions you care about, such as how the team verifies changes under interrupted connectivity or how engineers share operational responsibility. After each real interview, write down the concept you handled well, one place your reasoning stalled, and one skill to practice. Finish the course by dating your scorecard so your next practice session starts from evidence.<\/p>"]]},"lab-guide":{"title":"Python practice lab","sections":[["Overview","<p>Choose any lab. Read the contract and predict at least one result before opening help. Replace the starter’s exception with your implementation. Run tests to see the first disagreement and all individual results.<\/p><p>In the full app, Python and SQLite run in a temporary local worker. Stop interrupts it. Your draft stays in this browser. In the portable edition choose Export Python + tests, then run the file with Python 3.10 or newer. Keep exported code private and inspect it before execution.<\/p><p>Use hints one at a time. Viewing help marks this attempt as assisted. When ready, start a blank editor and try a fresh input. Each day also has a separate transfer question.<\/p>"],["Exercise map","<div class=\"tablewrap\"><table>\n<thead>\n<tr class=\"header\">\n<th>ID<\/th>\n<th>Course day<\/th>\n<th>Exercise<\/th>\n<\/tr>\n<\/thead>\n<tbody>\n<tr class=\"odd\">\n<td>01<\/td>\n<td>1<\/td>\n<td>Classify a battery reading<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>02<\/td>\n<td>2<\/td>\n<td>Count consecutive healthy readings<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>03<\/td>\n<td>3<\/td>\n<td>Find the first ID to repeat<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>04<\/td>\n<td>4<\/td>\n<td>Keep at most k distinct IDs<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>05<\/td>\n<td>5<\/td>\n<td>Locate the next contact slot<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>06<\/td>\n<td>6<\/td>\n<td>Validate nested brackets<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>07<\/td>\n<td>7<\/td>\n<td>Find the longest duplicate-free span<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>08<\/td>\n<td>8<\/td>\n<td>Read a binary tree level by level<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>09<\/td>\n<td>9<\/td>\n<td>Find a minimum-hop route<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>10<\/td>\n<td>10<\/td>\n<td>Check a deployment dependency graph<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>11<\/td>\n<td>11<\/td>\n<td>Keep the k largest latency samples<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>12<\/td>\n<td>12<\/td>\n<td>Build a target payload with fewest packets<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>13<\/td>\n<td>13<\/td>\n<td>Implement an LRU cache contract<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>14<\/td>\n<td>14<\/td>\n<td>Count spans with a target total<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>15<\/td>\n<td>14<\/td>\n<td>Count connected active regions<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>16<\/td>\n<td>17<\/td>\n<td>Aggregate retried delivery events<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>17<\/td>\n<td>18<\/td>\n<td>Calculate capped retry times<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>18<\/td>\n<td>20<\/td>\n<td>Apply versioned desired-state commands<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>19<\/td>\n<td>27<\/td>\n<td>Find the minimum feasible batch capacity<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>20<\/td>\n<td>28<\/td>\n<td>Report the peak in every sliding window<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>21<\/td>\n<td>29<\/td>\n<td>Merge sorted timestamp feeds<\/td>\n<\/tr>\n<\/tbody>\n<\/table><\/div><p>The independent tasks in the reader have their own answer keys. Some lab exercises use a companion problem or a different input representation. The contract printed in the editor governs the lab. Days without a lab use the exercises in their lesson.<\/p>"]]},"workshop":{"title":"Build a station report inbox","sections":[["Overview","<p>Build a tiny Python service component you can explain from first principles. A station sends numbered reports. It loses a reply, reconnects, and sends an old report again. Your job is to keep a consistent local history and answer “what is the latest report for this station?” This is a local learning project with synthetic data. It is a suitable project to discuss as practice if you actually build it.<\/p>"],["1 · Decide what a report means (Days 3 and 7)","<p>Each report is <code>(station, seq, status)<\/code>. A station is a nonblank string, stored exactly as supplied; sequence is a Python integer from zero through 2⁶³−1, excluding booleans; status is the string <code>\"ok\"<\/code> or <code>\"down\"<\/code>. Sequence numbers can arrive in any order. Identity is the pair <code>(station, seq)<\/code>. The first valid report for an identity wins. An identical replay returns <code>False<\/code>; the first accepted write returns <code>True<\/code>. If the same identity returns with different contents, raise <code>ValueError<\/code> and preserve the recorded value. Invalid writes also raise <code>ValueError<\/code>. For a given station string, <code>latest<\/code> returns the pair <code>(highest_seq, status)<\/code> or <code>None<\/code>.<\/p><p>Before coding, trace these actions by hand. Put A/4/ok, A/2/down, A/4/ok, B/4/down, then A/4/down. The outcomes are True, True, False, True, and a conflict. Reading A returns <code>(4, \"ok\")<\/code>; reading B returns <code>(4, \"down\")<\/code>. A program that remembers only the most recent arrival will fail this trace.<\/p><p>Start with a dictionary in a scratch file. Key it by the pair, value it by the status. Implement the three cases for a write. To answer a read, scan the keys for the selected station and choose the greatest sequence. Average dictionary access takes constant time, the scan takes time proportional to total reports, and a process restart loses this version's state. Save that observation as your first design decision.<\/p>"],["2 · Survive a restart (Days 13 and 16)","<p><a href=\"#lab:inbox\" data-go=\"lab:inbox\">Open the SQLite project in Lab<\/a>. Keep the connection setup in <code>__init__<\/code> and create the reports table there. Implement <code>put<\/code> and <code>latest<\/code>. Leave <code>close<\/code> unchanged. Run the starter to see which behavior is missing. An initial failure is expected. Read the first failing test as a miniature customer complaint. What did it expect? Which method can supply it? Start by making <code>latest(\"A\")<\/code> return <code>None<\/code> for an empty inbox. Then implement one write and one read. A SQLite database is a local file, and a table is a collection of rows with named columns. Two columns can form a single primary key:<\/p><pre class=\"sql\"><code>CREATE TABLE IF NOT EXISTS reports (\n    station TEXT NOT NULL,\n    seq INTEGER NOT NULL,\n    status TEXT NOT NULL,\n    PRIMARY KEY (station, seq)\n);<\/code><\/pre><p>Invalid writes raise <code>ValueError<\/code>. Keep each nonblank station string exactly as supplied. For example, after saving A/4/ok, reject a conflicting A/4/down with <code>ValueError<\/code>. Accept a late A/2/down. Then <code>latest(\"A\")<\/code> still returns <code>(4, \"ok\")<\/code>, the largest sequence at A and its status. Return <code>None<\/code> for an unknown station.<\/p><p>Use a parameterized statement. Put question marks in the SQL and pass the values separately. Bind station in the read query too. To fetch the newest accepted sequence, select one station's records ordered by sequence descending and request the first row. This key ordering also helps SQLite locate that record. With a commit at the end of a successful write, a new process can read it from the same file.<\/p>"],["3 · Lose the reply on purpose (Days 17–19)","<p>Suppose two clients both see “no record yet.” A separate check followed by an unconditional insert races with another writer. Let the database enforce uniqueness. Inside one transaction, attempt to insert with <code>ON CONFLICT (station, seq) DO NOTHING<\/code>. If it inserted, report success. Otherwise read the existing status and distinguish an identical retry from a contradiction. Write a test that opens a second connection after the first write commits; what does the second writer return? Then close both and reopen to test restart. Decide what to do in a production service if the database stays busy longer than the request deadline.<\/p><p>The supplied tests cover valid input, rejection, late arrival, replay, conflict, multiple stations and restart. Open the reference in Lab after your own attempt. The maximum sequence is <code>2**63 - 1<\/code>. Add one test of your own, such as replaying a conflict at that limit after reopening the database. Explain why Python's <code>True<\/code> needs special handling if the contract rejects booleans.<\/p>"],["4 · Explain where the design breaks (Days 21 and 25)","<p>Write a one-page design note. If one station emits 5 reports per second, it produces 432,000 in one day. At an assumed 100 application bytes per report this is 43.2 MB/day, before database overhead. What if 1,000 stations behave this way? Each day brings 432 million records, about 43.2 GB raw. Describe one measurement you would collect before deciding to split the store across machines. Walk through a missing sequence, a device that resets its counter, and two clients submitting different payloads for one key. A boot-session identifier could handle a reset, but choosing the latest report across sessions now needs an explicit ordering rule. A local single-writer store has useful constraints; explain the point at which write contention, retention, or availability would justify a change.<\/p>"],["5 · Interview on what you actually did (Days 23 and 29)","<p>Give a 90-second demo without opening the reference. Lead with the failure a user would notice. Show the failing trace. Explain your identity choice, the test that earned your confidence, and a remaining limitation. A truthful conclusion is “I verified replay across two local connections and a restart. I haven't benchmarked concurrent writers.” Your interviewer can then ask what benchmark you would design. Record the exact output of your checks and one design choice you changed after testing. Both provide material for a real account of learning and judgment.<\/p>"]]},"fieldguide":{"title":"Interview desk reference","sections":[["Code in the interviewer's editor","<p>Consider this small prompt: “Here are delivery times. Return the first pair that sums to a target.” Before typing, clarify whether the caller wants values or indices, whether a single item can be reused, the order when several solutions exist, and what should happen if none exists. Suppose they want distinct indices, the earliest second index, the earliest first index for that second, and <code>None<\/code> for no solution. For <code>[4, 4, 6]<\/code> with target 8, the result is <code>(0, 1)<\/code>. A set of values alone would lose the first index. Try this interview script on an empty page.<\/p><ol type=\"1\">\n<li><strong>Contract and example.<\/strong> “I’ll scan left to right. Two equal values can pair only if they come from different positions.”<\/li>\n<li><strong>Baseline.<\/strong> Check previous positions for each new value. This uses constant extra space and up to n(n−1)/2 comparisons.<\/li>\n<li><strong>Choose state.<\/strong> Store the earliest index of each previously seen value. For current value x, the partner must equal target − x.<\/li>\n<li><strong>Invariant.<\/strong> At the start of each iteration, the map represents exactly the prefix before the current position. Therefore a found partner is earlier and distinct. Checking before insertion preserves that invariant.<\/li>\n<li><strong>Implement, test, price.<\/strong> One pass uses O(n) expected time and O(n) auxiliary space. Say that dictionary lookup is expected constant time. Test a duplicate, a miss, and an answer at the last index.<\/li>\n<\/ol><pre class=\"python\"><code>def first_pair(values, target):\n    first_index = {}\n    for j, value in enumerate(values):\n        partner = target - value\n        if partner in first_index:\n            return (first_index[partner], j)\n        if value not in first_index:\n            first_index[value] = j\n    return None\n\nassert first_pair([4, 4, 6], 8) == (0, 1)\nassert first_pair([4], 8) is None\nassert first_pair([3, 3, 2, 5], 8) == (0, 3)<\/code><\/pre><p>If you are stuck, draw the state after exactly two iterations. If the interviewer offers a hint, translate it into a new invariant and test one example aloud. If time ends midway, tell them exactly which behavior already works, which case still fails, and which test you would run next.<\/p>"],["Python interview desk reference","<div class=\"tablewrap\"><table>\n<thead>\n<tr class=\"header\">\n<th>Task<\/th>\n<th>Idiom<\/th>\n<th>What to check<\/th>\n<\/tr>\n<\/thead>\n<tbody>\n<tr class=\"odd\">\n<td>Count by key<\/td>\n<td><code>counts[x] = counts.get(x, 0) + 1<\/code><\/td>\n<td>Decide when zero counts should be removed.<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Keep membership<\/td>\n<td><code>seen = set()<\/code>, then <code>seen.add(x)<\/code><\/td>\n<td>An empty pair of braces makes a dictionary.<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Track position<\/td>\n<td><code>for i, x in enumerate(items):<\/code><\/td>\n<td>An empty sequence runs zero iterations.<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Queue<\/td>\n<td><code>q = deque([start])<\/code>, <code>q.popleft()<\/code><\/td>\n<td>Import from collections. Mark visited on discovery.<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Stack<\/td>\n<td><code>stack.append(x)<\/code>, <code>stack.pop()<\/code><\/td>\n<td>Check a stack is nonempty before popping.<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Min-heap<\/td>\n<td><code>heappush(h, (priority, serial, item))<\/code><\/td>\n<td>A serial tie-breaker avoids comparing unorderable items.<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Ordered keys<\/td>\n<td><code>items.sort(key=lambda x: x[1])<\/code><\/td>\n<td>This mutates the input and returns None.<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Search sorted data<\/td>\n<td><code>bisect_left(values, target)<\/code><\/td>\n<td>Returns an insertion position, possibly len(values).<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Integer boundaries<\/td>\n<td><code>lo + (hi - lo) // 2<\/code><\/td>\n<td>State whether hi is included or excluded.<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Independent grid rows<\/td>\n<td><code>[[0] * cols for _ in range(rows)]<\/code><\/td>\n<td>Repeating one inner list shares its mutations across rows.<\/td>\n<\/tr>\n<\/tbody>\n<\/table><\/div>"],["A 45-minute design conversation","<div class=\"tablewrap\"><table>\n<thead>\n<tr class=\"header\">\n<th>Minutes<\/th>\n<th>Produce<\/th>\n<th>A question that moves the discussion forward<\/th>\n<\/tr>\n<\/thead>\n<tbody>\n<tr class=\"odd\">\n<td>0–5<\/td>\n<td>One user journey and two scoped operations<\/td>\n<td>“If we can guarantee one thing during a disconnect, what matters most?”<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>5–10<\/td>\n<td>Load estimate and explicit success target<\/td>\n<td>“How many writes arrive at peak, and from where is latency measured?”<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>10–20<\/td>\n<td>API, keys and a diagram you can trace<\/td>\n<td>“What gets committed before a caller sees success?”<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>20–33<\/td>\n<td>One consequential deep dive<\/td>\n<td>“If the acknowledgement is lost, who retries and how do we recognize the same request?”<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>33–42<\/td>\n<td>A failure, recovery sequence and operational signal<\/td>\n<td>“What would page us before this queue misses the deadline?”<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>42–45<\/td>\n<td>Trade-off and next experiment<\/td>\n<td>“If demand grew tenfold, which assumption would I measure first?”<\/td>\n<\/tr>\n<\/tbody>\n<\/table><\/div><p>Use the interviewer's prompts to change the allocation. Trace a request with concrete data before adding more components. If a diagram contains a box you cannot explain, ask what requirement needs it.<\/p>"],["Operating-systems vocabulary you can demonstrate","<p>A <strong>process<\/strong> owns an address space and operating-system resources. Threads within one process share its memory. A thread blocked waiting for a read may leave other work able to run. Put the distinction to work: if each network call mostly waits for a reply, bounded concurrency may reduce elapsed time, while too many in-flight calls can exhaust sockets or overload the dependency. For CPU-heavy Python work, first measure CPU time and benchmark an appropriate process-based or native implementation for the specific runtime.<\/p><p>A <strong>race<\/strong> arises when the result depends on scheduling. Two workers both read “remaining = 1,” both decide they can reserve an item, and both write zero. The final count looks legitimate while two customers have a reservation. A process-local lock protects only workers that share the same lock. An atomic conditional update in the shared database, followed by a check of the number of rows changed, protects the shared invariant. <strong>Deadlock<\/strong> can occur if two workers hold different locks and each waits for the other. A common remedy is a consistent acquisition order.<\/p><p><strong>Mini oral exam.<\/strong> A request's elapsed time rises from 40 to 400 ms while CPU usage stays flat. Name two hypotheses and a separating measurement. A slow remote dependency and a queue waiting on the connection pool both fit. Inspect timing spans for pool acquisition and remote calls separately. If the queue grew before any remote request was sent, increasing CPU may do little. Describe the evidence you would collect before changing concurrency.<\/p>"],["An honest answer when you don't know","<p>State the part you can establish, give a small hypothesis, and suggest an observation that could falsify it. For example: “I know a timeout leaves the write outcome uncertain. I haven't used that queue's delivery API. I would check its acknowledgement behavior and test a crash after commit and before acknowledgement.” This lets the interviewer see your reasoning and leaves room for them to provide a missing constraint.<\/p>"]]},"clinic":{"title":"Advanced algorithm clinic","sections":[["Pattern clinic — Choose an algorithm from the contract","<p>Begin with a tiny example and a sentence about the requested output. “Find a route” leaves crucial details open. “Minimize total delay across directed links whose delays are nonnegative” gives you a specific optimization problem. Test whether your proposed solution survives a tie, an empty input, and a case in which the most obvious local choice loses.<\/p><div class=\"tablewrap\"><table>\n<thead>\n<tr class=\"header\">\n<th>Clue in the contract<\/th>\n<th>First candidate<\/th>\n<th>Question that could change the choice<\/th>\n<\/tr>\n<\/thead>\n<tbody>\n<tr class=\"odd\">\n<td>Longest substring with at most k distinct symbols<\/td>\n<td>Sliding window with a count per symbol<\/td>\n<td>After expanding right, can moving the left boundary restore validity?<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Count contiguous sums equal to k, with signed values<\/td>\n<td>Prefix-sum frequencies<\/td>\n<td>Do repeated prefix sums count as different start positions?<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Shortest route in number of hops<\/td>\n<td>BFS queue<\/td>\n<td>Does every edge contribute exactly the same cost?<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Lowest total nonnegative link cost<\/td>\n<td>Dijkstra with a min-heap<\/td>\n<td>Can the same node be reached more cheaply after its first discovery?<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Most compatible unweighted appointments<\/td>\n<td>Sort by finishing time and select greedily<\/td>\n<td>Are you maximizing appointment count or total reward?<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Repeated prefix queries against a mostly fixed vocabulary<\/td>\n<td>Trie or a sorted array with binary search<\/td>\n<td>How many lookups, outputs, and updates will there be?<\/td>\n<\/tr>\n<\/tbody>\n<\/table><\/div>"],["Greedy scheduling — Prove you can commit","<p>Use half-open intervals [start, end) with start &lt; end. An appointment ending at 8 is compatible with one starting at 8. To maximize the <strong>count<\/strong> attended on one shared resource, sort by earliest finish and accept every appointment whose start is at or after your last finish.<\/p><pre class=\"python\"><code>def most_appointments(intervals):\n    chosen = []\n    last_end = None\n    for start, end in sorted(intervals, key=lambda item: item[1]):\n        if last_end is None or start &gt;= last_end:\n            chosen.append((start, end))\n            last_end = end\n    return chosen\n\nbookings = [(0, 8), (1, 3), (3, 5), (5, 8)]\nassert most_appointments(bookings) == [(1, 3), (3, 5), (5, 8)]<\/code><\/pre><p>Earliest <strong>start<\/strong> loses on these bookings because (0, 8) blocks the other three. Why does earliest finish work for every input? Choose an optimal schedule and call its first interval X. Our interval G ends no later than X. Replace X with G. Every subsequent interval originally started at or after X's end, so it also starts at or after G's end. We retained the same count and produced an optimal schedule beginning with G. Repeat the argument on the compatible remainder. This <em>exchange argument<\/em> gives a reason to trust the local decision. Sorting costs O(n log n) time and O(n) auxiliary storage in this implementation. If the long appointment pays 100 and each short one pays 1, the goal of maximizing payment requires a different decision rule.<\/p>"],["Weighted routes — Allow an improved arrival","<p>In this map A links directly to B at cost 9. A also links to C at cost 2, and C links to B at cost 1. BFS reaches B in one hop. The cheaper route costs 3. In Dijkstra's algorithm, the heap stores proposed <strong>total<\/strong> costs. Keep the best known cost per vertex. When a route improves that value, push a new heap entry. Older entries can stay in the heap until removed and discarded.<\/p><pre class=\"python\"><code>import heapq\nfrom itertools import count\n\ndef minimum_costs(graph, start):\n    serial = count()\n    best = {start: 0}\n    heap = [(0, next(serial), start)]\n    while heap:\n        cost, _, here = heapq.heappop(heap)\n        if cost != best[here]:\n            continue\n        for nxt, weight in graph.get(here, ()):\n            candidate = cost + weight\n            if nxt not in best or candidate &lt; best[nxt]:\n                best[nxt] = candidate\n                heapq.heappush(heap, (candidate, next(serial), nxt))\n    return best\n\ngraph = {\"A\": [(\"B\", 9), (\"C\", 2)], \"C\": [(\"B\", 1)]}\nassert minimum_costs(graph, \"A\") == {\"A\": 0, \"B\": 3, \"C\": 2}<\/code><\/pre><p>After A, the heap contains proposals B:9 and C:2. Processing C adds B:3. Process B:3, then discard B:9 as stale. Once a current minimum is removed, any still-unfinished path has a frontier cost at least that large, and traversing nonnegative edges cannot lower it. You may end a single-destination search at its first <strong>current removal<\/strong>. Negative edges violate that proof and fall outside this function's contract. The serial counter settles ties without comparing vertex objects. For V reachable vertices and E examined edges, lazy heap entries give O((V + E) log(E + 2)) time and O(V + E) space including the result.<\/p>"],["Trie — Share the work across prefix queries","<p>A trie is a tree with one edge per symbol. Inserting “relay” and “reset” shares the edges for “re”. A marker records that a complete word ends at a node. Otherwise searching for the complete word “rel” would succeed just because “relay” exists.<\/p><pre class=\"python\"><code>class PrefixIndex:\n    def __init__(self):\n        self.root = {}\n        self.end = object()\n\n    def add(self, word):\n        node = self.root\n        for char in word:\n            if char not in node:\n                node[char] = {}\n            node = node[char]\n        node[self.end] = True\n\n    def matches(self, text, whole_word=False):\n        node = self.root\n        for char in text:\n            if char not in node:\n                return False\n            node = node[char]\n        return self.end in node if whole_word else bool(node)\n\nindex = PrefixIndex()\nfor word in [\"relay\", \"reset\", \"red\"]:\n    index.add(word)\nassert index.matches(\"re\") and not index.matches(\"rel\", whole_word=True)\nassert index.matches(\"relay\", whole_word=True)\nassert not index.matches(\"rx\")<\/code><\/pre><p>The object marker cannot collide with a string character. Inserting or checking L characters takes O(L) expected dictionary operations. A trie with P distinct nonempty prefixes needs O(P + 1) nodes. Python dictionaries at every node can be expensive. For one prefix query over a short list, scanning with <code>startswith<\/code> can be easier and avoids building the index. Returning every matching word also costs at least the size of the returned output.<\/p>"],["Independent mixed prompt — Minimum feasible delivery cost","<p>Given a directed graph with nonnegative integer costs, a string start ID, and a prefix, return the lowest cost of reaching <strong>any<\/strong> ID beginning with that prefix. Any matching reachable ID qualifies, including the start. Return None if none qualify. For A→west-1 costing 12, A→hub costing 3, and hub→west-2 costing 4, the answer for “west” is 7. Explain what fails if you stop when you first discover a matching neighbor. Then decide whether building a trie would help a single query.<\/p><p><strong>Answer and trace.<\/strong> Reuse the proven map of minimum costs and scan its reachable keys. “west-1” is discovered first at 12, then “hub” is removed at 3 and yields “west-2” at 7. Early return on discovery incorrectly reports 12. A single prefix check on reachable names at query time avoids building another structure.<\/p><pre class=\"python\"><code>def cheapest_matching(graph, start, prefix):\n    costs = minimum_costs(graph, start)\n    return min((cost for name, cost in costs.items()\n                if name.startswith(prefix)), default=None)\n\nroutes = {\"A\": [(\"west-1\", 12), (\"hub\", 3)], \"hub\": [(\"west-2\", 4)]}\nassert cheapest_matching(routes, \"A\", \"west\") == 7\nassert cheapest_matching(routes, \"A\", \"A\") == 0\nassert cheapest_matching(routes, \"A\", \"east\") is None<\/code><\/pre><p>The scan adds O(V × (1 + prefix length)) worst-case time. For an early-exit version, check the name immediately after discarding stale heap entries.<\/p>"],["Python cost checks before you call time","<div class=\"tablewrap\"><table>\n<thead>\n<tr class=\"header\">\n<th>Expression or choice<\/th>\n<th>Cost or failure to account for<\/th>\n<th>Change when it matters<\/th>\n<\/tr>\n<\/thead>\n<tbody>\n<tr class=\"odd\">\n<td><code>queue.pop(0)<\/code> on a list<\/td>\n<td>Shifts the remaining references, O(n) per removal<\/td>\n<td><code>deque.popleft()<\/code><\/td>\n<\/tr>\n<tr class=\"even\">\n<td><code>part = items[a:b]<\/code> on a list<\/td>\n<td>Copies the selected references, O(length)<\/td>\n<td>Carry indexes through recursion<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td><code>x in my_list<\/code> inside a loop<\/td>\n<td>Up to O(n) comparisons per lookup<\/td>\n<td>A set for repeated hashable membership checks<\/td>\n<\/tr>\n<tr class=\"even\">\n<td><code>heapq.heappop(heap)<\/code><\/td>\n<td>Heap order holds only after maintaining the heap invariant<\/td>\n<td>Call <code>heapify<\/code> once on an arbitrary input list<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td><code>[[0] * cols] * rows<\/code><\/td>\n<td>All rows refer to the same list<\/td>\n<td>Create the inner list separately for each row<\/td>\n<\/tr>\n<tr class=\"even\">\n<td><code>sorted(items)<\/code><\/td>\n<td>Allocates a result and takes O(n log n) worst-case time<\/td>\n<td>Count sorting and output storage explicitly<\/td>\n<\/tr>\n<\/tbody>\n<\/table><\/div>"]]},"references":{"title":"Sources and role examples","sections":[["Amazon's public resources","<div class=\"tablewrap\"><table>\n<thead>\n<tr class=\"header\">\n<th>Use<\/th>\n<th>Source<\/th>\n<\/tr>\n<\/thead>\n<tbody>\n<tr class=\"odd\">\n<td>Confirm published interview stages, loop lengths, coding, behavioral and design expectations<\/td>\n<td><a href=\"https://amazon.jobs/content/en/how-we-hire/sde-ii-interview-prep\" target=\"_blank\" rel=\"noreferrer noopener\">SDE II interview preparation<\/a><\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Check the three assessment sections and the differing timing estimates noted in Start here<\/td>\n<td><a href=\"https://amazon.jobs/content/en/how-we-hire/sde-ii-oa-prep\" target=\"_blank\" rel=\"noreferrer noopener\">SDE II online assessment preparation<\/a><\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Review broad technical areas and find Amazon's prep videos and sample coding challenge<\/td>\n<td><a href=\"https://amazon.jobs/content/en/how-we-hire/interview-prep/software-development-topics\" target=\"_blank\" rel=\"noreferrer noopener\">Software development interview topics<\/a><\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Learn the employer's own definitions of all 16 principles<\/td>\n<td><a href=\"https://www.aboutamazon.com/about-us/leadership-principles\" target=\"_blank\" rel=\"noreferrer noopener\">Amazon Leadership Principles<\/a><\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Put the name Project Kuiper in context and read about the public mission<\/td>\n<td><a href=\"https://www.aboutamazon.com/news/amazon-leo/project-kuiper-becomes-amazon-leo\" target=\"_blank\" rel=\"noreferrer noopener\">Introducing Amazon Leo<\/a><\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Compare a customer-facing software role with terminal software<\/td>\n<td><a href=\"https://www.amazon.jobs/en/jobs/10592730/software-development-engineer-ii-amazon-leo\" target=\"_blank\" rel=\"noreferrer noopener\">Backend SDE II, 10592730<\/a> · <a href=\"https://www.amazon.jobs/en/jobs/10589504/software-development-engineer-ii-leo-antenna-team\" target=\"_blank\" rel=\"noreferrer noopener\">Antenna team SDE II, 10589504<\/a><\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>See another example of domain and language requirements<\/td>\n<td><a href=\"https://www.amazon.jobs/en/jobs/10599298/software-development-engineer-embedded-amazon-leo-amazon-leo\" target=\"_blank\" rel=\"noreferrer noopener\">Embedded software role, 10599298<\/a><\/td>\n<\/tr>\n<\/tbody>\n<\/table><\/div><p>Public guidance reviewed December 10, 2026. Job descriptions are role examples and openings can close. The backend example discusses Java services and integrating downstream APIs. One embedded example mentions Rust and C++. Python is the teaching and practice language in this course. Confirm the permissible interview language and any specialist rounds with your recruiting contact. All station names, quantities, service limits, incidents and sample answers used as exercises are fictional.<\/p>"],["Python references","<p>Use these as lookups once you have tried a problem. The official tutorial assumes some programming familiarity; Days 1–3 teach the first steps directly.<\/p><ul>\n<li><a href=\"https://www.python.org/downloads/\" target=\"_blank\" rel=\"noreferrer noopener\">Python downloads<\/a> and <a href=\"https://docs.python.org/3/tutorial/\" target=\"_blank\" rel=\"noreferrer noopener\">official tutorial<\/a><\/li>\n<li><a href=\"https://docs.python.org/3/library/stdtypes.html\" target=\"_blank\" rel=\"noreferrer noopener\">Built-in types<\/a>, <a href=\"https://docs.python.org/3/library/collections.html\" target=\"_blank\" rel=\"noreferrer noopener\">collections<\/a>, <a href=\"https://docs.python.org/3/library/heapq.html\" target=\"_blank\" rel=\"noreferrer noopener\">heapq<\/a>, and <a href=\"https://docs.python.org/3/library/bisect.html\" target=\"_blank\" rel=\"noreferrer noopener\">bisect<\/a><\/li>\n<li><a href=\"https://docs.python.org/3/library/sqlite3.html\" target=\"_blank\" rel=\"noreferrer noopener\">sqlite3<\/a> and <a href=\"https://docs.python.org/3/library/unittest.html\" target=\"_blank\" rel=\"noreferrer noopener\">unittest<\/a> for the project workshop<\/li>\n<\/ul>"]]}},"days":{"1":{"title":"Draw the line","model":"A drone reports 80. Trace a Python branch without running it.","steps":["First reject p < 0 or p > 100. A valid reading can still be exactly 0 or 100.","80 fails p < 20. It also fails p < 80. Because the earlier guards ran, the final else can only mean 80 through 100.","Return \"high\". A test at 79 should instead give \"normal\". Those two neighboring cases distinguish < from <=."],"solo":"A charger is off below 10, trickles from 10 through 24, and fast-charges at 25 or above. What is the smallest integer that makes “if percent <= 10: return off” wrong?","answers":["10"],"reason":"At exactly 10 the contract says trickle. At 9 the two versions agree, and at 11 the buggy branch no longer runs.","mini":"If 5 is the first legal age, testing age <= 5 by mistake excludes 5. Compare equality first.","fresh":["A download is complete when received equals expected, but negative counts are invalid. Why does checking equality first fail? Give the smallest-magnitude integer counterexample.","With (−1, −1), equality is true but both counts are illegal. Validate the input domain first. In contrast, (0, 0) is complete."],"take":"State the valid domain, then test both sides of each transition. An if/elif chain stops at the first true condition.","bridge":["Write the outcomes for the boundary and its two neighbors. A strict comparison excludes equality.","If both counters are −1, equality holds. Check which rule must run first."],"quickHint":"Think of the first normal reading. Does “below” include it?","challengeHint":"At 20, test whether the low branch should include equality. Try the same check at 80."},"2":{"title":"Hold the best run","model":"After H H D H, what must a loop remember?","steps":["Start current = best = 0. H advances current by one. Update best every time current grows.","After HH the pair is (2, 2). D changes it to (0, 2). It breaks continuity without changing history.","The last H gives (1, 2). Return best. If you update the best only at D, the input HHH never gets counted."],"solo":"For DHHHDHHD, give the final current run and longest run as two numbers in that order.","answers":["0 3"],"reason":"The final D resets current to 0. There were runs of three and two. Counting every H would incorrectly return five.","mini":"HD ends at zero with a best of one. Keep a separate best even on the last iteration.","fresh":["If D now means an unknown sample that may be ignored exactly once, how many H readings can you include in HHDDHHH without crossing two Ds?","Three. A window may contain one D, but the two adjacent Ds keep the two blocks apart. Count only H inside each legal window."],"take":"Name the state after processing each prefix. Test a best run in the middle, a trailing run and no readings.","bridge":["In HHD the last event ends a run. Draw the current and the best count in separate columns.","In H D H, spending one skip lets you keep both H events. What happens with a second D?"],"quickHint":"In HHDH, which run did the final H start? The longest run may already have ended.","challengeHint":"In HD, the second event clears the current run. Which counter should remember the first H?"},"3":{"title":"Catch the repeat","model":"The stream is C, D, C, D. Alert when you see any ID a second time.","steps":["Before reading an item, the set contains exactly the IDs already seen. Start empty.","C and D are absent, so insert both. The next C is already present. Stop at index 2.","If you insert before testing, the very first C would trigger. A set gives expected constant-time membership at the cost of one entry per distinct ID."],"solo":"Scan Q R S R Q. Give the first repeated ID and the zero-based index where the repeat is detected.","answers":["R 3"],"reason":"R has already appeared when you reach index 3. Q started earlier, but its second copy arrives at 4.","mini":"In X Y Y, the second Y arrives at index 2. For the first repeat, compare the positions of the second appearances.","fresh":["With U V W W U V, return the first ID to occur three times. Can the original set still answer? What happens after appending V?","No ID reaches three in the original sequence. Appending V makes V the first to three. Keep counts and stop when one becomes 3. A set loses the distinction between one and two."],"take":"Clarify whether “first” means earliest completion or earliest original position. A different ordering can change both the answer and when it is safe to stop.","bridge":["Imagine X Y Y X. Label the first and second positions for each ID. The two orderings can disagree.","After X and after X X a set has the same contents. Is one more X enough in both cases?"],"quickHint":"Stop as soon as you see an ID already in your set. In X Y Y, when does that happen?","challengeHint":"In X Y Y X, which ID repeats first? Which repeated ID started first? Those are different questions."},"4":{"title":"Move the window","model":"You need a pair summing to 10 in the sorted list [1, 3, 5, 7, 12].","steps":["The endpoints give 13. With the smallest partner already too large, 12 cannot work. Move only the right pointer.","1 + 7 is too small. Every remaining partner for 1 is at most 7, so discard 1. Now 3 + 7 succeeds.","For a contiguous K-distinct window, the pointers move in the same direction. Grow on the right. Shrink from the left until the counts satisfy the limit."],"solo":"In R R B G G B B R, find the longest contiguous span with at most two colors. Return its length.","answers":["5"],"reason":"B G G B B has length five. Any six consecutive items include R, B and G. A set alone cannot tell when the last copy of a color leaves.","mini":"In R R G with limit one, removing one R is insufficient. The second R still counts.","fresh":["The list is unsorted. Try [9, 2, 7, 8] with target 10. What does discarding the right endpoint lose?","9 + 8 is too large. Discarding 8 loses the only pair, 2 + 8. Without sorted order, a later value can be smaller than the left endpoint. Use complements in a hash set, or sort and keep original indices if required."],"take":"Justify each pointer move by the candidates it rules out. For a sliding window, state exactly when the window becomes legal again.","bridge":["Draw a divider wherever an ID changes. How many distinct symbols are there between dividers?","In [9, 1, 8], a large left value tells you nothing about the middle value. Which proof used sorted order?"],"quickHint":"In A A B, count distinct letters before counting how many items the window holds.","challengeHint":"Grow a two-ID window until a third letter appears. Move its left end until one count reaches zero."},"5":{"title":"Catch a contact","model":"Booked intervals are [1,4), [3,6), [6,8). Only overlap counts as a merge.","steps":["Sort by start. The first two overlap since 3 < 4, so extend the end to max(4, 6).","The next start equals 6. Under this contract it only touches the current end. Keep [1,6) and [6,8) separate.","For a sorted start list, binary-search the first index meeting start ≥ ready. Keep [lo, hi) as the region still to inspect and allow len(starts) as the missing insertion point."],"solo":"Starts are [1, 6, 6, 9, 13, 13]. Return the first zero-based index with start at least 13.","answers":["4"],"reason":"13 is acceptable, including the first copy. Index 5 is also 13 but is not the first. Moving lo past equality would lose both.","mini":"For [4, 4] and ready = 4, the answer is index 0. Keep a qualifying midpoint as a possible answer.","fresh":["You now require an uninterrupted 3-minute contact starting no earlier than 5. Which of [2,7), [6,8), [9,13) is the first usable interval?","[9,13). For each interval use max(ready, start) + duration ≤ end. The first two each provide only two usable minutes. Starts alone cannot answer this version."],"take":"Write down the predicate, equality rule and missing answer before choosing binary search or a linear interval scan.","bridge":["For [4, 4, 8] the first qualifying index differs for “at least 4” and “after 4”. Which side keeps equality?","Intersect each contact with the available time. For [3,6) and a start of 5, only one minute remains."],"quickHint":"For [4, 4] and ready = 4, equality qualifies. Which occurrence comes first?","challengeHint":"If the midpoint qualifies, record it as the upper boundary. Could an earlier value qualify too?"},"6":{"title":"Reverse the order","model":"Reverse A → B → C without losing B or C.","steps":["Start prev = None and cur = A. Save nxt = cur.next before writing any pointer.","Set cur.next = prev, then advance prev = cur and cur = nxt. Now A is a safe reversed prefix. B still points to C.","After B and C the head is C. If you follow cur.next after overwriting it, you go backward and drop the unreversed suffix. A stack also reverses order. A queue preserves it."],"solo":"Enqueue A, B and C. Dequeue twice, pushing each result onto a stack. Pop once. Which item is popped, and which item is still queued? Give the two IDs in order.","answers":["B C"],"reason":"FIFO supplies A then B. LIFO returns B first. C never left the queue.","mini":"Put A then B in both structures. A queue removes A. A stack removes B.","fresh":["Your input is a linked list that might contain a cycle. Why is a traversal until None unsafe, and how would you check using constant extra space?","A cycle has no terminal None. Move a slow pointer once and a fast pointer twice, checking for a missing next link. A meeting after movement proves a cycle."],"take":"Explain how removal order or a saved pointer preserves the unfinished work. Test an empty structure before any pop.","bridge":["For ([, write down the next permitted closing symbol before reading it.","Draw two nodes that point to each other. Track one pointer moving one link and a second moving two."],"quickHint":"In {[, the last opening must close first. Which symbol goes with that opening?","challengeHint":"For (], compare ] with the top opening. A matching count alone cannot tell you whether to pop."},"7":{"title":"The backward jump","model":"Find the bug in a unique-span scan of A B B A.","steps":["The second B at index 2 pushes left to 2. The last A was seen at 0.","A direct assignment left = 0 + 1 moves backward. It would incorrectly include B twice.","Set left = max(left, last[item] + 1) on repeats. Update the latest index every time. Each item needs expected O(1) dictionary work."],"solo":"For K L M L K P M, return the earliest zero-based start and length of the longest all-distinct span.","answers":["2 4"],"reason":"M L K P spans indices 2–5. L K P M also has length four, but starts later. Save a start only on strict improvement.","mini":"For A B A the two best spans tie at length two. Preserve the earlier one.","fresh":["Now each ID may appear twice. Why is one last-seen index insufficient? Trace A A B A.","At the third A, move past the oldest A only, retaining A B A. Track the two latest positions or counts in a shrinking window."],"take":"Keep the left boundary monotone. Budget interview time for a repeated item just outside the current window.","bridge":["For A B A, there are two equally long best spans. On a tie, should you replace the saved start?","As you see the third copy, mark which earlier copy must leave first."],"quickHint":"In A B B A, mark where the second B moved the left boundary. Can the last A move it backward?","challengeHint":"Trace A B B A again. Which assignment would let the window contain both Bs?"},"8":{"title":"Sweep the tree","model":"A root has children L and R. Only L has children P and Q.","steps":["Begin with [root]. Snapshot the queue length of one. Remove that one node and append its children.","The next length is two. Removing L adds P and Q behind R. Process R before either grandchild.","Levels are [root], [L,R], [P,Q]. A recursive DFS can collect levels too by passing depth, but left-first traversal alone is not level order."],"solo":"P has children Q and R. Q has left child S. R has left child T. Give the left-first preorder DFS visit order.","answers":["P Q S R T","PQSRT"],"reason":"Preorder visits the node, then its entire left subtree, then the right. P Q R S T is breadth-first.","mini":"If A has B on the left and C on the right, visit all of B’s descendants before C in left-first DFS.","fresh":["The root is the only node. What is its minimum distance to a leaf? What if a root has only a left child and that child is a leaf?","A one-node tree has distance zero. A missing child is not a leaf. If the only left child is a leaf, the distance is one, not zero."],"take":"Define depth in edges or nodes. Separate DFS recursion depth from BFS maximum frontier width.","bridge":["A root is at depth zero. Each move to a real child adds one edge.","Test for two missing children before calling a node a leaf."],"quickHint":"If the root has a left child and a right child, read both before any grandchildren.","challengeHint":"Queue the left and right children together. Leave grandchildren behind the remaining nodes in this level."},"9":{"title":"Seed the frontier","model":"Two gateways A and D can upload. A → B → C, D → C, C → F.","steps":["Initialize both gateways at distance zero and mark them when enqueued. The queue starts [A,D].","A adds B at 1. D adds C at 1. B cannot improve C. C adds F at 2.","One traversal gives distance to the nearest source. Seeding only A would produce 3. A missing adjacency list means no outgoing edges."],"solo":"X → A → B → F and Y → C → F. Both X and Y start active at zero. Return the fewest directed hops to F.","answers":["2"],"reason":"Y reaches C then F. Following X takes three. Starting gateways at distance one adds an extra hop.","mini":"When a gateway is itself the target, its answer is zero. Put every source in the initial layer.","fresh":["An edge now has cost −2. Why can a min-heap search that stops at the first target pop fail? Build a three-node example.","Use A→F = 1, A→B = 2, B→F = −2. Popping F at 1 misses the true cost 0. Dijkstra requires nonnegative edges. For general signed edges consider Bellman–Ford and check negative cycles."],"take":"Specify direction, missing nodes, source set and weight constraints. They determine what the frontier must order.","bridge":["Compare a direct 10 ms link to two links costing 2 ms each. Which objective changes?","Give the target a small direct cost. Could a later negative edge make another route even cheaper?"],"quickHint":"Count arrows along each route. Stop at the first layer that includes the destination.","challengeHint":"Put both gateways in layer zero. A neighbor reached from either one belongs to the nearest possible layer."},"10":{"title":"Unblock deployment","model":"Validate A → C, B → C and C → D.","steps":["Count unfinished prerequisites. A and B have zero, C has two and D has one.","A and B may run together. Completing only A leaves C blocked. Once both finish, C runs and then D.","Compare processed count with the job count. The queue can empty because of a cycle. Never declare success just because no ready jobs remain."],"solo":"All jobs take one round. Edges are A→B, A→C, B→D, C→E, E→D. Independent jobs run together. How many rounds are required?","answers":["4"],"reason":"A runs first, B and C second, E third and D fourth. D must wait for E even though B finished earlier.","mini":"For P→Q and independent R, run P and R together, then Q. Snapshot the round’s ready jobs before unblocking more.","fresh":["A deployment includes A→B, B→A, B→D and isolated C. Are all unprocessed tasks necessarily in a cycle?","No. C can run. A and B are cyclic. D is downstream of that cycle but has no path back to itself."],"take":"State whether the caller needs a valid order, the number of parallel rounds, or a cycle witness. Each output needs different state.","bridge":["Process a job with zero dependencies. Count the jobs left after its outgoing edges disappear.","Distinguish waiting on a cycle from belonging to a cycle. Can every blocked job reach itself?"],"quickHint":"In X→Y→X, find a job with no prerequisites. What if there is none?","challengeHint":"In X→Y→X plus an unrelated Z, try Z first. Can the remaining pair start?"},"11":{"title":"Guard the cutoff","model":"Track the highest three latencies in 8, 12, 9, 10, 7.","steps":["Fill a min-heap of size three. Its root is 8, the weakest value that still qualifies.","Replace 8 with 10. The minimum is now 9. Discard 7 because the heap already contains three larger values.","The retained values are 12, 10, 9. Heap storage is O(k). Returning sorted values still costs O(k log k)."],"solo":"Keep the largest three events, including ties, in [7, 12, 4, 12, 16, 9]. Give the final values in descending order.","answers":["16 12 12"],"reason":"Two distinct events took 12. A set would lose one of them and keep 9 instead. In a min-heap holding the largest three latencies, the root is the smallest retained reading, 12.","mini":"For k = 1 and [2, 5, 4], only 5 survives. A smaller candidate cannot improve a full heap.","fresh":["Three sorted feeds are [1,10], [2,3], [4]. After emitting 1 and 2 in a k-way merge, which values belong in the heap?","Keep 10, 3 and 4, exactly one unconsumed head per nonempty feed. Sorting just those heads repeatedly would work more slowly. A min-heap exposes 3 next."],"take":"Name what the root represents. A top-K filter and a k-way merge both use small heaps, for different reasons.","bridge":["Compare the top two values of [9,9,1] with the two largest distinct values.","After removing a feed’s head, only the next value of that feed can newly compete."],"quickHint":"In [5, 5, 4], two separate readings tie for first place. How many copies should you keep?","challengeHint":"A full heap with root 5 cannot improve by admitting 4. Compare each new sample with the root."},"12":{"title":"Pack the payload","model":"Make 6 units from unlimited packets of sizes 1, 3 and 4.","steps":["Greedy picks 4 + 1 + 1, but backtracking also tries 3 + 3. Repeated remaining amounts suggest caching.","Set best[0] = 0. For each amount a, take one plus the smallest reachable best[a − size] for sizes no greater than a.","The sequence through 6 is [0,1,2,1,1,2,2]. A sentinel distinguishes an unreachable amount from the empty plan."],"solo":"With unlimited sizes 2, 5 and 7, what is the minimum packet count for 11 units?","answers":["3"],"reason":"7 + 2 + 2 works. No pair makes 11. The only partners for 2, 5 or 7 would be 9, 6 or 4.","mini":"For sizes 2 and 4, target 3 is unreachable. Do not treat a missing subproblem as zero packets.","fresh":["What changes if the caller asks for all optimal plans, not the count? Use target 8 with sizes 3, 4 and 5.","3 + 5 and 4 + 4 both use two. Keep all predecessors that achieve the minimum. Emit combinations in a fixed order to avoid duplicating 5 + 3. Output can be large."],"take":"Define the state, base case, transition and unreachable result. Backtrack to recover choices when the return value needs them.","bridge":["List the subsets of [1,2] by hand. Where would a second copy of 2 come from?","If two predecessors give the same minimum, drawing both arrows preserves both explanations."],"quickHint":"To make 4 with sizes 1, 2 and 3, list the different pairs before deciding the fewest packets.","challengeHint":"Try two packets of equal size. What total do they make? Compare that with starting at the largest size."},"13":{"title":"Choose an eviction","model":"Capacity is two. Write A, write B, update A, then insert C.","steps":["Maintain keys from least to most recent. Writing A and B gives [A,B]. Updating A changes its value and moves it to the end, giving [B,A].","C is new and the cache is full. Evict B and insert C. The final order is [A,C].","An ordered map or hash map plus doubly linked list supports expected O(1) lookups and recency changes. A list search alone is linear."],"solo":"Write A and B, read missing X, update B, insert C, read B. Give the final two keys from oldest to newest.","answers":["C B","CB"],"reason":"A miss never inserts X. Updating B leaves it newest. C evicts A. The last read promotes B past C.","mini":"A failed lookup must not bring a missing key into the cache. Check the size after a miss.","fresh":["Reads become observations only. After writes A, B, a read of A and a write of C, what gets evicted?","A. Recency now follows writes only. Updating order on every read would violate this revised contract."],"take":"Treat the interface as a sequence of operations. Include updates of existing keys, misses and capacity zero in the tests.","bridge":["Write the least-recent key on the left. A read can change that order even without changing the value.","Compare the order just before insertion under “reads count” and “writes only”."],"quickHint":"Read A after adding A and B. Which key has gone longer without a successful access?","challengeHint":"A hit moves a key to the newest end. A missed read leaves the order alone. Only a new write may need space."},"14":{"title":"Find the islands","model":"Count zero-sum spans of [1, −1, 1, −1].","steps":["An empty prefix totals zero. Seed its frequency to one. A span sums to target k when an earlier prefix equals current − k.","Prefixes after each element are 1, 0, 1, 0. Look up each before incrementing its frequency. Their contributions are 0, 1, 1 and 2.","Four spans qualify. Updating before lookup would include a zero-length span at each position. For the second problem, mark a grid cell on discovery to avoid counting it twice."],"solo":"How many nonempty contiguous spans in [2, −2, 0, 2] sum to 2?","answers":["4"],"reason":"The spans are [2] at either end, [2,−2,0,2], and [0,2]. Before the final 2 there are three zero prefixes, including the empty one.","mini":"For [0], lookup before recording the new prefix gives exactly one span. There is no empty answer.","fresh":["In a two-by-two grid with active cells only at opposite corners, what changes when diagonal contact is allowed?","With four-neighbor adjacency there are two regions. With eight neighbors there is one. Change the neighbor offsets and keep the visited invariant."],"take":"Before starting the second problem, restate what constitutes a distinct answer. Count positions for spans and connected components for regions.","bridge":["A zero element forms a span on its own. Also compare cumulative totals before and after longer spans.","Mark the neighbors of just one corner. Does the opposite corner enter the flood?"],"quickHint":"For [0], count the single nonempty span once. What new spans appear after appending a second zero?","challengeHint":"Two diagonal 1s with zeros between them need separate floods. Only shared sides connect cells."},"15":{"title":"Trace a check-in","model":"Design an acknowledgment for a station status report.","steps":["Name the user. The operator needs a fresh status. The station needs confirmation that an accepted report will survive a restart.","Trace terminal → authenticated API → durable append → acknowledgment. A background worker can materialize the latest status later.","Define reliability separately from speed. For 99.9% success across 200,000 valid submissions in a day, allow 200 unsuccessful submissions. A fast response alone says nothing about freshness."],"solo":"An ingestion target requires at least 99.95% success over 80,000 eligible requests this hour. How many failures can it tolerate?","answers":["40"],"reason":"The error fraction is 0.0005. Multiplying 80,000 by that fraction gives 40 failures. A latency percentile is a different target.","mini":"At 99% success in 100 valid requests, one may fail. Multiply by the missing fraction, not the target percentage.","fresh":["Of 50,000 reports, 500 take 10 seconds and the rest take 50 ms. Could we meet a p95 target of 200 ms and still get complaints?","Yes. With nearest rank, p95 is the 47,500th value in order, 50 ms. It meets the 200 ms target, yet the slowest 500 reports take 10 seconds. Track tail latency, per-station age and stale or missing updates."],"take":"Trace one concrete request through durable state and back. Define numerator, denominator, window and a separate freshness signal.","bridge":["An inlet adds 3 per second and a worker removes 5. Ten queued items need five seconds to drain.","For nearest-rank p95, sort 100 response times and check the 95th. Which slow cases could still exceed a 200 ms target?"],"quickHint":"A five-second outage at three reports per second queues 15 reports. Convert minutes to seconds first.","challengeHint":"Suppose the service crashes just after sending acceptance. What must already be stored?"},"16":{"title":"Build the read path","model":"A client patches a plan it read at version 7. Another writer already committed 8.","steps":["Require the expected version for a mutation. Execute an atomic conditional write where version = 7 and advance the version on success.","Zero matched rows means the precondition failed. Report the conflict, for example HTTP 412 for If-Match, and let the client read the current representation.","A UNIQUE index on non-null (station, seq) columns prevents two rows with the same report identity. The station prefix also lets the database find its newest sequence. Compare payloads to distinguish a replay from a conflict."],"solo":"A client reads v12. Its teammate commits v13. A conditional update requires v12 and would set v14. Which version must remain after this request?","answers":["13","v13"],"reason":"The equality precondition fails. A larger proposed number does not grant permission to erase another writer’s change.","mini":"Two clients read 0. If the first commits 1, a second compare-and-swap expecting 0 must change zero rows.","fresh":["The operator now searches all stations for reports in one time range. Does (station, seq) support that efficiently?","No. The leading column partitions by station and sequence is not necessarily wall time. Add a timestamp-led index with a stable tie-breaker if this query justifies its write cost."],"take":"Design the key from the identity promise and the index from the query. Discuss write amplification and concurrent updates.","bridge":["Write the first composite key before a reboot and after it. Could one key name two real reports?","For a directory sorted by surname then given name, can you efficiently find everyone named Sam?"],"quickHint":"Try A/4 and B/4. A key that treats them as one report would discard a valid arrival.","challengeHint":"Group reports by station first. What should distinguish two reports in the same group and sort the newest first?"},"17":{"title":"Break the replay","model":"A sender submits A/9 twice after a timeout. A consumer updates a daily total.","steps":["Make the stable event ID part of the message. Performing an effect and recording its ID in two unrelated writes leaves a crash window.","Within one transaction, claim the identity and add units only for a new claim. Commit before acknowledging the delivery.","A retry sees the claim. If effects leave the database, publish an outbox record and make the downstream action idempotent too."],"solo":"Count units once per (station, ID). The stream is A/3/+7, B/3/+2, A/3/+7, A/4/+5. Give the total across both stations.","answers":["14"],"reason":"7 + 2 + 5 = 14. Deduplicating on the bare ID drops B’s two units. Counting every arrival gives 21.","mini":"Two identical copies of A/1/+2 are worth two units in total. Replay must reuse the same identity.","fresh":["The broker can redeliver for 48 hours, but deduplication keys expire after 24 hours. What happens to a retry at hour 36?","The old claim may be gone, so the effect can happen twice. Store identity through the full replay horizon plus margin or rely on a permanent business uniqueness key."],"take":"Be explicit about what is ordered, what can replay, and which state change is atomic. Delivery guarantees alone cannot protect external effects.","bridge":["Separate identity from contents. Write down both payloads before deciding on an acknowledgment.","Draw the key’s lifetime and a delayed replay on the same time axis."],"quickHint":"A lost reply does not undo a committed report. Compare its identity and contents before writing again.","challengeHint":"If you claim an ID before updating its total, a crash can leave only the claim. Which changes must survive together?"},"18":{"title":"Spend the deadline","model":"A call has 500 ms total. Each attempt costs up to 150 ms. Backoff starts at 50 ms and doubles.","steps":["The first attempt can finish at 150. Wait 50. The second can finish at 350.","A third would wait another 100 and finish at 600. Reject it before sleeping. Reserve time for returning a response.","For a production retry, bound concurrency, cap the delay, add jitter and require a safe side effect. Graph attempt rate and end-to-end failure separately."],"solo":"You have 700 ms. Attempts cost 180 ms and waits are 60, 120, 240 ms. How many complete attempts fit in the worst case?","answers":["2"],"reason":"Attempt two completes at 420 ms. The third would finish at 720. A launch before the deadline is insufficient when a full attempt must fit.","mini":"One 80 ms call and a 30 ms wait already exceed a 100 ms budget. Add attempt durations as well as waits.","fresh":["Three layers each allow three total attempts on the same path. What is the largest number of calls the deepest dependency might see?","3 × 3 × 3 = 27 calls per incoming request if every retry occurs. Choose one retry owner and a shared budget to avoid amplification."],"take":"Define whether the deadline limits starts or finishes. A deterministic lab schedule models timestamps. Production policy also needs jitter and safety checks.","bridge":["A write can finish before the reply disappears. Replay the action with the original operation ID.","Two attempts at each of two levels can reach the leaf four times. Add a third level."],"quickHint":"Add waiting time to work time. Does the whole interval fit?","challengeHint":"For a 100 ms deadline with a 20 ms return reserve, waiting 30 ms leaves at most 50 ms for work."},"19":{"title":"Trace stale telemetry","model":"A station reports at 12:00:00. The gateway receives it at 12:00:40. The dashboard publishes at 12:00:44.","steps":["Separate observation time, ingestion time and publish time. In this trace 40 seconds passed before ingestion and 4 after.","At 12:01:00 an operator sees an observation 60 seconds old, even though the row was published only 16 seconds ago.","Expose age and a stale marker. Verify clock skew before ranking by device time. A sequence may provide safer ordering within one station."],"solo":"Observation at 09:00:12, ingestion at 09:00:40, displayed at 09:00:52. Assuming synchronized clocks, give the pre-ingest and processing delays in seconds.","answers":["28 12"],"reason":"40 − 12 = 28 before ingestion and 52 − 40 = 12 afterward. A single 40-second total hides which team can act.","mini":"If a report arrives 9 seconds late and publishes 1 second later, a database query taking 5 ms cannot explain those first 9 seconds.","fresh":["The latest device timestamp is five minutes in the future. How should the dashboard handle it?","Mark clock uncertainty and track trusted receive time separately. Compare station sequence within an epoch. Reject or quarantine implausible timestamps instead of reporting negative age as healthy."],"take":"Give the operator a useful stale state. Measure gateway freshness, queue age and read-path latency separately.","bridge":["Trace one fresh report through receive, process and display. Where does its timestamp stop advancing?","One fast device clock can make a stale sample look new. Which timestamp does the service control?"],"quickHint":"Compare the time a value was observed with the time it was displayed.","challengeHint":"If 8 reports arrive and 3 finish every second, the queue gains 5 per second. Compare the two rates."},"20":{"title":"Recover a rollout","model":"A device missed versions 3 and 4 and reconnects on 2. Desired generation is 5.","steps":["Separate desired state from observed state. Send the current immutable generation and digest, not an assumed sequence of transient notifications.","The device verifies integrity and compatibility, stages the update and reports the observed generation and health. Ignore old commands.","If cohort health regresses, freeze expansion. Revert via a higher generation pointing to the prior compatible artifact. Keep an independent recovery path."],"solo":"Devices are currently at generation 9. A delayed command for 7 arrives, then an exact replay of 9. How many new installations should happen?","answers":["0"],"reason":"7 is stale and the identical 9 is a replay. Neither changes the desired identity. A newer generation can refer to old software for a rollback.","mini":"If 5 is installed, replaying an identical 5 should have no additional effect.","fresh":["A gate requires confirmed success for at least 95% of all 100 canaries. Only 40 devices have reported, all healthy. Advance?","No. All 40 of 40 reports are healthy, but only 40 of 100 devices have confirmed success. Track missing reports separately and wait, investigate or follow a predeclared stop rule."],"take":"Use monotone generations, integrity checks, bounded cohorts and explicit pause conditions. Silence is not success.","bridge":["Compare generation, then compare bytes. Try equal numbers with unequal content.","Out of ten devices, one good reply is 100% of replies but only 10% coverage."],"quickHint":"The artifact can be old while the decision to use it is new. Which number tracks the decision?","challengeHint":"A delayed earlier command and a changed payload under the current generation need different handling."},"21":{"title":"Defend the promise","model":"A regional outage triggers 5,700 notifications. The provider accepts 80 per second.","steps":["First agree what “sent” means. Recording intent, provider acceptance and customer receipt are three different milestones.","A 60-second provider-acceptance target needs 95/s. At 80/s only 4,800 fit. The gap is 900, even with no retries.","Stage a durable outbox with a stable notification ID. Track oldest age and provider errors. Negotiate capacity or a narrower target before promising delivery."],"solo":"You need 5,700 provider acceptances within 60 seconds. Your primary accepts 80/s and a second provider contributes 25/s with independent quota. How many notifications of headroom remain after 60 seconds, assuming no failures?","answers":["600"],"reason":"105/s for 60 s gives capacity for 6,300 acceptances. Serving 5,700 leaves 600 slots. This assumes independent quotas. Provider acceptance alone does not guarantee delivery.","mini":"Two independent 10/s providers can accept 40 in two seconds. Subtract the demand only after multiplying by time.","fresh":["Your worker times out after submitting to one provider. Is instant failover to a second provider always safe?","The original provider may already have sent it. Check shared deduplication, reconcile by notification ID, or explicitly accept a duplicate risk. Per-provider idempotency alone may be insufficient."],"take":"State the exact service-level objective, show the unit math, and defend one degradation mode. Distinguish acceptance from arrival.","bridge":["At 2 per second, 10 messages take five seconds. Keep the units visible when the rate changes.","Draw the instant the first provider receives the message, then erase its response."],"quickHint":"At 2 per second, a provider accepts at most 8 in 4 seconds. Compare that limit with the demand.","challengeHint":"Subtract the primary quota from the required rate. Which addition supplies the smallest sufficient increase?"},"22":{"title":"Find the evidence","model":"A fictional engineer says, “I fixed the service.” Map evidence, not adjectives, to a principle.","steps":["Ask for one choice. The engineer noticed p95 looked healthy and split latency by region to find a slow path.","That investigation can support Dive Deep. The claim still needs the observation that changed the decision and a verified result.","To show Earn Trust, the same incident would need different evidence, such as when the engineer disclosed uncertainty to the affected team."],"solo":"Choose a real example. Write the decision you personally made, who was affected, and one observable outcome. Name the Leadership Principle that best fits the evidence.","answers":[],"reason":"Check for a concrete verb you owned, a real stakeholder and an outcome you can substantiate. A list of team accomplishments alone leaves your decision unclear.","mini":"A smaller truthful example is useful. “I checked one failed request” can start a story if you explain why and what you learned.","fresh":["You already used that story for Ownership. An interviewer asks when someone changed your mind. What evidence would you need to reuse it honestly?","Name your original view, the other person’s evidence, the point you changed your mind and the consequence. If that did not happen, use a different story."],"take":"Use the principles as retrieval cues. Prepare six to eight true stories with varied decisions, evidence and lessons.","bridge":["Give one sentence each to the team’s goal, your own decision and someone else’s contribution.","Begin with the specific evidence that changed a belief. Leave the story slot empty if it does not fit."],"quickHint":"A listener needs to identify a choice that only you made. What observation supports it?","challengeHint":"Look for the action that distinguishes the choices. Investigating a metric, challenging a plan and coaching a peer are different evidence."},"23":{"title":"Cut the vague claim","model":"A fictional teammate says “We made delivery much faster.” Recover STAR without manufacturing a metric.","steps":["Situation and task set the stakes. A release repeatedly stalled at handoff, and one engineer owned the handoff check.","Action needs a reason. The engineer compared manual approvals, spotted duplicate review and proposed one shared check with audit logs.","For result, a verified removed step is useful even without time measurements. Do not turn it into a percentage. Name a remaining uncertainty."],"solo":"In four short lines, tell a real setback as Situation, Task, Action and Result. Include one alternative and name what you did differently afterward.","answers":[],"reason":"Check that the task is yours, the action gives a reason and the result is something you actually observed. A failure can be credible without a happy ending.","mini":"Reduce the scope to one incident, one decision, and one observed consequence. Then restore only context needed to explain it.","fresh":["An interviewer asks what you would do if the same failure appeared tomorrow. How can you answer without rewriting the original story?","Separate the original response from a future action. Name the signal you would watch now, an earlier trigger and a way to verify the change."],"take":"Use STAR to organize real evidence. Keep context short enough to leave room for follow-ups about your decision and its result.","bridge":["Separate “what I observed” from “what I wish we measured”. An honest observation is enough.","Reconstruct the information available at the decision time, then add one improvement informed by hindsight."],"quickHint":"If you never measured faster delivery, which concrete outcome could you verify instead?","challengeHint":"Identify the problem, your responsibility, your action and the observed result. Remove any claim nobody measured."},"24":{"title":"Take the pager","model":"A canary rollout raises queue age, but the global error rate is flat.","steps":["Protect customers first. Pause expansion, identify impacted cohorts and name an incident owner and communication channel.","Compare canary with control at equal traffic. Check retries, saturation, oldest age, and recent code or schema changes.","Choose a reversible mitigation. Verify recovery in the affected cohort, communicate uncertainty and assign a prevention action with an owner."],"solo":"Give an incident update in three sentences. Queue age doubled in one region after a canary. The cause is unknown. State impact, mitigation and when or how you will verify recovery.","answers":[],"reason":"A useful update distinguishes a signal from confirmed customer impact, limits exposure, and names a concrete comparison or next checkpoint. Claiming the canary caused it would overstate correlation.","mini":"Try the structure “We see … We have paused … We will compare …”. Fill it with the supplied facts only.","fresh":["The on-call partner says the alert always fires. What evidence would let you safely lower the incident severity?","Check affected users, backlog trend, age and downstream outcomes against a baseline. Duration and blast radius matter. Familiarity alone does not establish safety."],"take":"Show ownership through detection, mitigation, verification, communication and prevention. Describe trade-offs when rollback is unsafe.","bridge":["If old code cannot read new data, identify a reversible way to stop new exposure.","Compare one affected customer and a healthy customer. Does the alert distinguish them?"],"quickHint":"Which action stops new exposure while preserving the data you need to investigate?","challengeHint":"Protect existing writes, compare affected users with a control and state what remains uncertain."},"25":{"title":"Match the role","model":"A practice posting emphasizes ground services and intermittent connectivity.","steps":["Extract a concrete responsibility, such as handling a reconnect burst. Turn it into a failure scenario with measurable outcomes.","A load test replays stored events while live traffic continues. Compare oldest age, deduplication and end-to-end freshness.","Separate experience from preparation. If you have not operated this system, cite an adjacent real project and say what you would test."],"solo":"Use one real posting or a clearly marked practice role. Connect a responsibility to an honest example or gap, a technical experiment, and a question for the team.","answers":[],"reason":"Check for a responsibility specific enough to test, evidence you can defend and a question the team could actually answer. Interest in space alone does not establish a software match.","mini":"Choose just one phrase, such as “limited memory.” Name a bounded buffer experiment and the metric it would produce.","fresh":["Your role shifts to network software. How would you test tail latency? Compare nearest-rank p99 for one slow request among 99 quick ones, then two slow requests among 98 quick ones.","At equal load, vary packet sizes, bursts and contention. Compare throughput and p99 latency. With 100 requests, nearest-rank p99 is the 99th value. It stays quick with one slow request and turns slow with two. Check the maximum or the fraction over a threshold to catch even one outlier."],"take":"Ground “why this team” in the customer problem, a responsibility, a verified experience or learning gap and an informed question.","bridge":["Imagine a buffer with space for just two reports. What happens to the third while the link is down?","Sort 100 requests by latency. For nearest-rank p99, inspect position 99 with one slow request, then two. What does the maximum show in each case?"],"quickHint":"A reconnect brings queued work and new traffic together. Which test reproduces both?","challengeHint":"Match the constraint to what you can observe. A memory limit needs a peak measurement, not an average."},"26":{"title":"Review the cooldown","model":"An alert gate accepts A at 10 and rejects A at 12 with a five-second cooldown.","steps":["The stored time should remain 10 because the cooldown starts only on accepted alerts. A at 15 must be accepted.","A bug that writes 12 on a rejected request suppresses the event at 15. A strict greater-than comparison also rejects the equality boundary.","Give the smallest failing test and the user impact. Keep state per station. Discuss atomicity before multiple workers share this decision."],"solo":"Cooldown is 4 seconds per station. A arrives at 1, A at 2, B at 3, A at 5 and B at 6. Return the number accepted.","answers":["3"],"reason":"A at 1, B at 3 and A at 5 qualify. B at 6 is only three seconds after its accepted alert. A at 2 must not reset its clock.","mini":"With cooldown 1, two arrivals for one station at 0 and 1 both pass. Equality is legal.","fresh":["In the per-station cooldown API, events can now arrive out of order. What must you clarify before approving the change?","Ask whether time means receipt or event time, what to do with late data and how to order simultaneous attempts. Include a late event in the test contract."],"take":"Review behavior with a failing example, consequence and targeted fix. Work-style questions are for honest reflection and carry no score here.","bridge":["Keep a separate last-allowed time per station. At exactly the cooldown, calculate the elapsed time.","Put an older event after a newer one. Compare receipt order with event order."],"quickHint":"A rejected call cannot restart the cooldown. Count from the last accepted time.","challengeHint":"Try a rejected call between two times exactly five seconds apart. Which timestamp does the buggy code retain?"},"27":{"title":"Protect the test budget","model":"Two unfamiliar coding prompts share 90 minutes in this practice assessment.","steps":["Take five minutes to read both contracts. Reserve the last ten minutes to test both solutions and check your work. In a real assessment, follow the invitation.","One practice plan splits the 90 minutes into 5 to read, 35 for A, 40 for B and 10 for testing. Switch at minute 40 if you start with A, or minute 45 if you start with B.","If a clever approach stalls, commit a correct baseline and state its cost. Mark the missing boundary before switching tasks."],"solo":"Sizes [5, 1, 2, 6] must be packed in order into at most two nonempty contiguous batches. What is the minimum possible maximum load?","answers":["8"],"reason":"Capacity 7 cannot fit the first three together, and leaves 2 + 6 for the second batch. Capacity 8 allows [5,1,2] and [6]. A lower bound from the average alone is insufficient.","mini":"Try capacity 6 on [4,2,5]. Count a new batch only when the next item would exceed 6.","fresh":["You may reorder [5,1,2,6] into two loads. Can a maximum load of 7 work now? Why does the original feasibility scan change?","Yes. [5,2] and [1,6] both total 7. The old scan tested only contiguous groups and would wrongly reject it. The packing decision is now a different problem."],"take":"Use a feasibility predicate only after stating its assumptions. Save time for exact boundaries, complexity and an independent second problem.","bridge":["Choose a minimum input, an equality boundary and a case that defeats a tempting shortcut.","Try pairing the heaviest item with the lightest. Is each pair permitted by the original ordering?"],"quickHint":"Before coding, reserve a last block to test both problems. How much time remains for each?","challengeHint":"Reserve reading and testing time first. Divide what remains between the two implementations."},"28":{"title":"Change interview seats","model":"Practice a loop round on a per-station alert gate.","steps":["Clarify the behavior first. Is cooldown measured from acceptance? Does an event exactly at the boundary pass?","Solve the single-worker case with a map from station to last accepted time. Test two interleaved stations and equality.","When challenged about several workers, show a race. Two reads see the same old value. Serialize by station or use a conditional update."],"solo":"Explain aloud how your alert gate behaves if a restart loses the in-memory map. Propose one concrete safeguard, its latency cost and a test. Capture your reasoning.","answers":[],"reason":"A restart can allow a duplicate before cooldown ends. A durable conditional write trades network and storage latency for continuity. Reopen midway through a cooldown and verify both the rejection and next boundary.","mini":"Suppose the last accepted time was 10 and the server restarts at 11. What time does an empty map think it last accepted?","fresh":["Two interviewers ask about the same incident, first for code quality and then for ownership. How can you vary the evidence without changing facts?","For quality, discuss a defect, a test and the prevention mechanism. For ownership, discuss the decision, trade-off and follow-through. Keep chronology, scale and results consistent."],"take":"Reset between rounds. Clarify the new contract and preserve the facts of your experience across technical and behavioral follow-ups.","bridge":["Draw two reads before either write commits. What prevents both workers from acting on the same value?","Keep the dates and outcome fixed. Select a technical decision for one answer and a responsibility for the other."],"quickHint":"Trace a lost reply. Would repeating the request have the same effect?","challengeHint":"Choose a question whose answer could change your implementation or a boundary test."},"29":{"title":"Repair on the phone","model":"Find the earliest minute shared by two half-open availability lists.","steps":["Compare the current intervals. The first possible minute is max(startA, startB). The first excluded minute is min(endA, endB).","If the maximum start is strictly smaller than the minimum end, it is an answer. Otherwise discard the interval that ends first.","For [1,4) and [4,7), equality means no overlap. Explain the equality rule aloud before advancing."],"solo":"A is free [1,4), [7,12). B is free [4,8), [10,14). What is the earliest shared start for a two-minute call?","answers":["10"],"reason":"[7,8) offers only one minute. [10,12) provides exactly two. A call starting at 4 misses the first half-open interval.","mini":"If both people are free [2,4), a two-minute meeting at 2 fits exactly. Check start + duration ≤ end.","fresh":["A recruiter asks about an unfamiliar part of the role. How can you show fit without presenting a practice exercise as production experience?","State what is unfamiliar, identify adjacent work accurately, describe one experiment you would run and ask how the team measures success."],"take":"Rehearse the first minute aloud. Explain one repaired problem, one decision and two genuine questions about the team.","bridge":["Time just three sentences. State the invariant, walk one boundary, then give the time and space costs.","Separate a transferable skill from one unknown and a small experiment that would reduce uncertainty."],"quickHint":"Solving a different case tests whether your fix survives a change of input.","challengeHint":"Speak one truthful contribution, then draw the two endpoints. In [1,3), is 3 included?"},"30":{"title":"Make the handoff","model":"Close a practice loop with one hard fact and one actionable repair.","steps":["Separate automated results from self-review. “The solution passed six checks” is different evidence from “I explained the invariant.”","Record the first point of uncertainty, a minimal input that exposes it and the date for an unfamiliar retest.","Before interview day, check time zones, permitted tools, access links and a fallback contact. Afterward, capture strengths and follow-ups without copying confidential interview material."],"solo":"Draft two questions for an interviewer and one logistics fallback. Make one question about a customer outcome, the other about engineering trade-offs.","answers":[],"reason":"Each question should invite an example the team can discuss. A useful fallback names what you would do if a link or editor fails. Avoid placing private meeting links in exported notes.","mini":"Start with a customer. Ask how the team knows a reconnect was successful, then ask which trade-off currently constrains that signal.","fresh":["After an interview, you remember a missing edge case. What should go into your private debrief?","Record the pattern, the missing assumption, a new example you create yourself and a plan to retest. Avoid recording confidential prompts or asserting an interview outcome."],"take":"Readiness is evidence on fresh work. Keep personal logistics, open questions and a concrete debrief alongside the technical practice.","bridge":["Change one rule of a tiny familiar problem. Predict how that change breaks the old stopping condition.","Describe the missing pattern using an example you invent. Leave confidential interview content out."],"quickHint":"Would you trust recognition alone, or a fresh example you can solve and explain?","challengeHint":"A working editor is logistics. A result on a new problem says something about skill. Which evidence separates the other choices?"}},"exams":[{"day":7,"name":"Longest unique span","mins":35,"prompt":"<p><strong>Suggested pace · 35 minutes.<\/strong> A service receives a sequence of string identifiers. Return the length of the longest contiguous sequence with no repeated identifier. For <code>[\"A\", \"B\", \"B\", \"A\", \"C\"]<\/code> the answer is 3 from <code>[\"B\", \"A\", \"C\"]<\/code>. For an empty list return 0. Use the signature <code>longest_unique_span(ids)<\/code>. You may rely on average constant-time dictionary operations. Tell your interviewer if your solution stores identifiers.<\/p><ul>\n<li><strong>Minutes 0–5.<\/strong> Restate what contiguous means. Derive one normal case and one boundary case. Ask whether the interviewer needs a length or the actual slice, and whether identifiers may be empty strings.<\/li>\n<li><strong>Minutes 5–10.<\/strong> Give a correct baseline and its cost. For each start, a fresh set can grow until a duplicate appears. Explain what repeated work this baseline performs on an all-distinct input.<\/li>\n<li><strong>Minutes 10–25.<\/strong> Pick the minimum state that allows the left edge of the window to advance. State what the window represents, then code without consulting earlier lessons.<\/li>\n<li><strong>Minutes 25–35.<\/strong> Trace a tricky case, test the empty input and an all-equal input, and give complexity. Record the first part where you got stuck.<\/li>\n<\/ul>","key":"<details class=\"exercise-key\"><summary>Review after finishing<\/summary><pre class=\"python\"><code>def longest_unique_span(ids):\n    last_seen = {}\n    left = 0\n    best = 0\n    for right, item in enumerate(ids):\n        if item in last_seen:\n            left = max(left, last_seen[item] + 1)\n        last_seen[item] = right\n        best = max(best, right - left + 1)\n    return best\n\nassert longest_unique_span([]) == 0\nassert longest_unique_span([\"A\", \"A\", \"A\"]) == 1\nassert longest_unique_span([\"A\", \"B\", \"B\", \"A\", \"C\"]) == 3\nassert longest_unique_span([\"\", \"A\", \"\"]) == 2<\/code><\/pre>\n<p>At each step, the window from <code>left<\/code> through <code>right<\/code> contains unique identifiers. A prior occurrence <strong>within<\/strong> the window forces its left edge just past that occurrence. A prior occurrence <strong>outside<\/strong> the window imposes no new condition. Taking the maximum enforces both rules. On <code>[\"A\", \"B\", \"B\", \"A\"]<\/code> the left boundary is 2 after the second B. The old A was at 0, so a blind assignment to 0 + 1 would move left backwards and incorrectly count a repeated B. Another correct solution keeps a set for the current window, evicting the leftmost identifier until the duplicate is gone. One pass using last-seen positions takes O(n) expected time and O(u) auxiliary space for <em>u<\/em> distinct keys.<\/p>\n<p><strong>Score and repair.<\/strong> Award one point each for clarifying the return value, producing a correct baseline with cost, stating the invariant, passing the four cases above plus an all-distinct case, and explaining time and auxiliary space. At 4–5 points with correct code, continue and re-solve in 48 hours. At 2–3 points, repeat the Day 4 window trace and retry on new identifiers before advancing the window problems. At 0–1, spend an extra session on Days 2 and 3, then solve by enumerating all starting positions. This score is a practice checkpoint.<\/p>\n<p><strong>Transfer.<\/strong> Return the earliest starting index and length of a longest unique span, with <code>(None, 0)<\/code> for empty input. Save <code>best_start = left<\/code> whenever the current length <strong>strictly exceeds<\/strong> the old best. Return <code>(best_start, best)<\/code>. For <code>[\"A\", \"B\", \"A\", \"C\", \"B\"]<\/code> both spans beginning at 1 and 2 have length three; return <code>(1, 3)<\/code>. Finish your review with a two-sentence explanation of the bug you were closest to writing and the exact input that would expose it.<\/p>\n<\/details>","more":"","tip":"","rating":"solo"},{"day":14,"name":"Two coding problems","mins":90,"prompt":"<p><strong>Suggested pace.<\/strong> Use minutes 0–5 to read both contracts and choose an order. Spend 35 minutes on your first task and 35 on your second. Reserve 15 minutes to test, fix, and write bounds. For each problem, type a small example first. When stuck, write the simplest correct approach you can explain, then identify the most expensive repeated operation. Keep the walkthroughs closed until you finish. Then explain your solution aloud in two minutes. Beat Byte doesn’t record audio. To hear yourself again, make your own private recording. You can also review a timed transcript or practice with a partner.<\/p><p><strong>Task A — Balanced reporting windows.<\/strong> Implement <code>count_windows(changes, target)<\/code>. A reporting window is a nonempty contiguous slice of a list of integer changes. Return the number of windows whose sum equals target. Negative numbers and zeros are legal. For <code>[2, -2, 2]<\/code> and target 2, expect 3. The two single 2s and the whole list qualify. For [0, 0] and target 0, expect 3. For [] expect 0. Aim to handle 100,000 items without nested scans.<\/p><p><strong>Task B — Largest service area.<\/strong> Implement <code>largest_area(grid)<\/code> for a rectangular list of strings containing \"1\" and \"0\". Neighboring 1 cells belong to the same area when they share an edge. Return the largest area size and preserve the input. For [\"1100\", \"0101\", \"0011\"], expect 3. The top-left group and lower-right group each contain three cells. For [\"10\", \"01\"], expect 1. For an empty grid or a grid with no 1s, expect 0. Avoid recursion-depth failures on a long thin area.<\/p>","key":"<details class=\"exercise-key\"><summary>Debrief A — Count earlier boundaries<\/summary><p>The baseline takes each start, moves the end rightward, and updates a running sum. That takes O(n²) time even with incremental sums. A sliding window that shrinks when its sum exceeds the target fails when later negative numbers can reduce it. Instead, define a prefix sum at each <strong>boundary<\/strong> between items. For boundaries i and j with i &lt; j, their difference prefix[j] − prefix[i] is the sum from item i up to but excluding item j. For each ending boundary, count earlier prefixes equal to current − target.<\/p>\n<pre class=\"python\"><code>def count_windows(changes, target):\n    counts = {0: 1}\n    total = matches = 0\n    for change in changes:\n        total += change\n        matches += counts.get(total - target, 0)\n        counts[total] = counts.get(total, 0) + 1\n    return matches\n\nassert count_windows([2, -2, 2], 2) == 3\nassert count_windows([0, 0], 0) == 3\nassert count_windows([], 0) == 0\nassert count_windows([3, -5, 1], -4) == 1<\/code><\/pre>\n<p>For <code>[2, -2, 2]<\/code>, totals are 2, 0, 2. Prior prefixes of value total − 2 appear 1, 0, 2 times respectively. Initialize the sum-zero boundary before the first item so starts at index zero are counted. Query before recording the current boundary so zero-length windows never count. Expected time O(n), space O(n). A set would lose multiplicities, which breaks the all-zero example.<\/p>\n<\/details><details class=\"exercise-key\"><summary>Debrief B — Account for every component once<\/summary><p>Treat a 1 cell as a vertex and each legal neighbor as an edge. The outside scan starts a new traversal only at an unseen 1. During that traversal, mark a cell as seen as soon as you put it on the stack. The number of removals gives the component size.<\/p>\n<pre class=\"python\"><code>def largest_area(grid):\n    if not grid or not grid[0]:\n        return 0\n    rows, cols = len(grid), len(grid[0])\n    seen = set()\n    largest = 0\n    for row in range(rows):\n        for col in range(cols):\n            if grid[row][col] != \"1\" or (row, col) in seen:\n                continue\n            stack = [(row, col)]\n            seen.add((row, col))\n            size = 0\n            while stack:\n                r, c = stack.pop()\n                size += 1\n                for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n                    nr, nc = r + dr, c + dc\n                    if 0 &lt;= nr &lt; rows and 0 &lt;= nc &lt; cols:\n                        cell = (nr, nc)\n                        if grid[nr][nc] == \"1\" and cell not in seen:\n                            seen.add(cell)\n                            stack.append(cell)\n            largest = max(largest, size)\n    return largest\n\nassert largest_area([\"1100\", \"0101\", \"0011\"]) == 3\nassert largest_area([\"10\", \"01\"]) == 1\nassert largest_area([\"000\"]) == 0\nassert largest_area([\"1\" * 2000]) == 2000<\/code><\/pre>\n<p>The outside loop may touch a cell after a traversal has finished, but each 1 enters a stack once. Thus time and worst-case auxiliary space are O(rows × cols). Checking bounds before indexing prevents Python's negative indexes from accidentally connecting opposite edges.<\/p>\n<\/details><p>For <strong>each task<\/strong>, score five items from 0 to 2. The items are contract and examples, correct approach and invariant, runnable implementation, boundary tests, and complexity explanation. Give 2 for independently demonstrated within the chosen time, 1 for partially demonstrated or fixed with a hint, and 0 for missing. Record both scores out of 10 and the first minute at which progress stopped. An 8/10 on each with runnable code is the course's rehearsal target. It is a study benchmark.<\/p><p><strong>Repair and retest.<\/strong> If A failed, write down all boundary sums for [0, 0, 1] and explain every match for target zero (three). If B failed, trace [\"101\"] and prove the isolated endpoints cannot meet by wrapping around the row. If timing failed, retry each outline with a six-minute cap before writing code. <strong>Transfer.<\/strong> For A, collect the earliest index per prefix instead of frequencies to return the longest matching window length. For B, count completed traversals to return the number of components. Try one variation from a blank file tomorrow and put the result in your error log.<\/p>","more":"","tip":"","rating":"pair"},{"day":21,"name":"Outage notifications","mins":45,"prompt":"<p>Operators need urgent outage notifications. When a site goes offline, notify the correct on-call subscribers by email or SMS. Incidents can be updated and resolved. Devices can flap between healthy and unhealthy, and an external messaging provider may time out. Design the service and explain what the operations team can learn when someone says, “I never got the alert.”<\/p><p><strong>Suggested pace · 45 minutes.<\/strong> <strong>Minutes 0–5.<\/strong> Ask who may declare an outage, what “notified” means, who subscribes and how quickly the first message must go out. Write down three assumptions. <strong>Minutes 5–11.<\/strong> Estimate recipients and rates. Specify the incident and subscription interfaces. <strong>Minutes 11–24.<\/strong> Draw the flow from incident intake to one provider response, including persistence. <strong>Minutes 24–37.<\/strong> Trace ambiguous delivery, duplicates and provider outage. <strong>Minutes 37–45.<\/strong> Size a burst, state your bottleneck, defend a trade-off and summarize. If you practice alone, reveal the following interviewer answers only after you have asked your questions.<\/p>","key":"<details class=\"exercise-key\"><summary>Review after finishing<\/summary><p>I would persist an incident with a stable origin and ID, its current state and increasing revision. <code>POST /incidents<\/code> accepts an authorized monitoring input. Retries with the same ID and input return the existing result. A changed incident is an explicit higher revision. The same transaction creates an outbox record so an acknowledged incident cannot be forgotten between storage and dispatch. Subscriptions map <code>(site, severity)<\/code> to subscriber IDs and channels; contacts and current delivery permission have restricted access. For this design, eligibility is selected when fan-out begins and current permission is rechecked before the send. Confirm the policy for subscribers who change during an incident.<\/p>\n<p>A fan-out worker pages through eligible recipients, recording each intended delivery under a unique <code>(incident_id, revision, subscriber_id, channel)<\/code> key and managing its cursor durably. It submits work through a durable outbox or workers poll the pending delivery rows directly. Restarting a page repeats harmless inserts because the key is unique. Dispatchers lease pending rows, enforce the provider's quota and record attempts, provider receipt IDs and final state. A retryable timeout returns the job to a delayed queue within a bounded retry budget. Use a stable provider idempotency token when supported. Without provider deduplication or a status lookup, a timeout after provider acceptance is ambiguous. Repeating the send can duplicate an urgent message. Agree whether occasional duplicates or a missed alert is the worse outcome, document that decision and record ambiguous outcomes.<\/p>\n<p>Two incidents/minute × 100 recipients gives about <code>3.3 sends/s<\/code> average. The simultaneous burst creates <code>6,000<\/code> deliveries. One provider at 80/s needs at least <code>75 s<\/code> for all of them, ignoring overhead. In 60 seconds it can accept at most <code>4,800<\/code>, or 80% of this burst. Even the first 95% needs at least <code>5,700 / 80 = 71.25 s<\/code>. If the 60-second objective also applies to this burst, negotiate a higher quota with headroom or a second contracted provider with tested failover and shared deduplication policy. Scaling dispatchers alone cannot change the provider's quota.<\/p>\n<p>One site flaps three times in a minute. Use stable incident lifecycle rules supplied by monitoring, coalesce routine updates within a short window, and keep a clear rule for initial and resolved messages. A delayed initial message after resolution may confuse a recipient. Before sending it, consult incident revision and apply the agreed policy, for example replace a pending initial with one “opened and resolved” summary. Keep a record of that suppression and reason. A dashboard tracks oldest pending urgent dispatch, acceptance latency, provider fail rate, ambiguous sends and receipt coverage. To investigate the missing alert, trace the incident through eligibility, suppression, dispatch attempts, provider outcome and available receipt. Avoid exposing contact details in routine logs.<\/p>\n<\/details><p>Score each item 0 for missing, 1 for asserted, 2 for demonstrated with the example. The maximum is 12.<\/p><div class=\"tablewrap\"><table>\n<thead>\n<tr class=\"header\">\n<th>Criterion<\/th>\n<th>Evidence for two points<\/th>\n<\/tr>\n<\/thead>\n<tbody>\n<tr class=\"odd\">\n<td>Requirements<\/td>\n<td>Defined the customer, eligibility and what “notified” measures.<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Scale<\/td>\n<td>Converted units and caught the burst-versus-quota conflict.<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Interfaces and data<\/td>\n<td>Described stable identities, revisions, subscriptions and one lookup.<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>End-to-end flow<\/td>\n<td>Traced one acknowledgment through durable work and provider outcome.<\/td>\n<\/tr>\n<tr class=\"odd\">\n<td>Failure behavior<\/td>\n<td>Explained a lost provider response and a crash during fan-out.<\/td>\n<\/tr>\n<tr class=\"even\">\n<td>Operations and judgment<\/td>\n<td>Investigated a missed alert and justified one constrained trade-off.<\/td>\n<\/tr>\n<\/tbody>\n<\/table><\/div><p><strong>Exit check.<\/strong> Aim for at least 9/12 with no zero in failure behavior or end-to-end flow. If you miss the target, redraw just the weakest path and narrate it in six minutes. Then change one condition: the provider accepts only 40/s. The minimum time for 95% of the same burst becomes <code>5,700 / 40 = 142.5 s<\/code>. Explain which promise must change or which capacity must increase. This review keeps your sketch, written work, scores and evidence. Include one concrete repair for the final mock loop. Beat Byte doesn’t record audio. Keep any private recording separately.<\/p>","more":"<p><strong>Interviewer answers.<\/strong> Existing monitoring declares incidents and sends a stable ID. Cover one region and one channel per subscriber. Subscriptions are by site and severity. Assume 2,000 sites, usually two new incidents per minute system-wide, 100 eligible subscribers per incident and a short peak of 60 simultaneous incidents. Your normal-load objective is provider acceptance for 95% of eligible initial notifications within 60 seconds of incident acceptance. The provider can handle 80 sends/s. Delivery receipts exist for some messages. Separately monitor the time to provider acceptance and observed delivery. Treat urgent outage messages as higher priority than routine status updates.<\/p>","tip":"Ask clarifying questions before opening these details.","rating":"design"},{"day":27,"name":"Online assessment · Coding","mins":90,"prompt":"<p><strong>Suggested pace.<\/strong> Take the first five minutes to read both contracts. Budget 35 minutes for A and 40 for B. Switch at 40 minutes if you start with A, or 45 if you start with B. Reserve the final ten minutes for testing both solutions and checking your work. If you have spent eight minutes trying to invent an optimization, write a correct baseline, leave yourself a failing or expensive example, and switch problems. A simple correct submission gives you something concrete to improve.<\/p><p><strong>Problem A · First quiet minute.<\/strong> A monitor records integer minutes when a channel was busy. The list can contain duplicates, arrive out of order, and have entries outside the monitoring period. For a nonnegative integer horizon <code>h<\/code>, the period consists of minutes 0 through <code>h-1<\/code>. Return the earliest start of <code>width<\/code> consecutive quiet minutes entirely inside the period, or <code>None<\/code> if there is no such run. Assume <code>width &gt;= 1<\/code>, up to 100,000 records and a horizon as large as one trillion. For <code>busy = [6, 2, -1, 1, 2], h = 9, width = 3<\/code>, the answer is <code>3<\/code>. With <code>busy = [], h = 3, width = 3<\/code>, the answer is <code>0<\/code>. Before coding, explain what would happen if you allocated one entry per minute.<\/p><p><strong>Problem B · Smallest compatible relay pool.<\/strong> A planner leases one contiguous slice of an ordered list of relay capabilities. Each relay offers one capability, represented by a string. Given a list <code>needed<\/code>, find the shortest slice containing every needed capability with its requested multiplicity. Return two plain integer positions in a tuple <code>(start, end)<\/code> with <code>end<\/code> excluded. Boolean and floating-point values do not count as positions. Break ties by earliest start. Return <code>None<\/code> if impossible and <code>(0, 0)<\/code> if nothing is required. Lists can each contain up to 100,000 entries. For <code>relays = [\"X\",\"A\",\"C\",\"A\",\"B\",\"A\"], needed = [\"A\",\"A\",\"B\"]<\/code>, return <code>(3, 6)<\/code>. For <code>[\"B\",\"A\",\"B\"], [\"A\",\"B\"]<\/code>, return <code>(0, 2)<\/code>. State why counting distinct names alone could give a wrong answer.<\/p>","key":"<details class=\"exercise-key\"><summary>Answer key · Coding<\/summary><pre class=\"python\"><code>from collections import Counter\n\ndef first_quiet(busy, h, width):\n    start = 0\n    for minute in sorted(m for m in busy if 0 &lt;= m &lt; h):\n        if minute - start &gt;= width:\n            return start\n        start = minute + 1\n    return start if h - start &gt;= width else None\n\n\ndef smallest_pool(relays, needed):\n    if not needed:\n        return (0, 0)\n    remaining = Counter(needed)\n    missing = len(needed)\n    left = 0\n    best = None\n    for right, name in enumerate(relays):\n        if name in remaining:\n            if remaining[name] &gt; 0:\n                missing -= 1\n            remaining[name] -= 1\n        while missing == 0:\n            end = right + 1\n            if best is None or end - left &lt; best[1] - best[0]:\n                best = (left, end)\n            outgoing = relays[left]\n            left += 1\n            if outgoing in remaining:\n                remaining[outgoing] += 1\n                if remaining[outgoing] &gt; 0:\n                    missing += 1\n    return best<\/code><\/pre>\n<p>For A, after processing each busy minute, <code>start<\/code> is the first possible start after that minute. The preceding quiet gap has already been tested. A duplicate sets the same <code>start<\/code> again. Sorting takes O(n log n) worst-case time and O(n) space for n records. The final return tests the trailing gap. Try <code>([0, 1], 2, 1)<\/code> and <code>([0, 3], 6, 2)<\/code>. Expect <code>None<\/code> and <code>1<\/code>.<\/p>\n<p>For B, a negative balance represents spare copies. Filling a positive balance reduces the total missing count. When <code>missing == 0<\/code>, removing entries from the left enumerates successively shorter valid windows until one copy becomes missing. Both pointers advance at most n times. With expected constant-time dictionary operations this takes O(n + m) time and O(u) extra space, where m is the number requested and u the number of distinct requested names. Check <code>([\"A\"], [\"A\",\"A\"])<\/code> gives <code>None<\/code> and <code>([], [])<\/code> gives <code>(0,0)<\/code>.<\/p>\n<p>Score each coding problem separately. Give one point each for the contract, ordinary cases, boundary cases, feasible cost and independent explanation. Aim for 4/5 on each. Record the failure mode for Day 29 if either score falls below four.<\/p>\n<\/details>","more":"","tip":"Work both problems under one clock. Finish coding, rate your own work with the key closed, then save to continue to judgment and unscored work styles. On paper you can complete all three parts before scoring.","rating":"oa"},{"day":27,"name":"Judgment and work styles","mins":0,"prompt":"<p><strong>Suggested pace.<\/strong> For systems judgment, spend ten minutes on each scenario. Give your first action, the observation that would change it, and a design improvement.<\/p><ol type=\"1\">\n<li>A release doubles the age of queued jobs. Arrival rate is steady. Durable storage is healthy, retries have jumped, and a rollback is available. Would you increase queue retention, add consumers, or pause the rollout and investigate the failing requests? Explain the order in which you would act and whose impact you would measure.<\/li>\n<li>Your service must deliver a daily report. A worker writes the report, crashes before acknowledging the message, and receives the job again. Describe what can appear twice, a durable fix, and a test for a crash between side effects.<\/li>\n<\/ol><p>For work styles, aim for four minutes on each prompt. Think of an actual time you had to act with incomplete evidence, and another when you helped a peer who disagreed with you. Write what you did as a one-sentence observation. Describe a condition under which you would act differently. This is reflection practice. In the actual questionnaire, answer from your usual behavior.<\/p>","key":"<details class=\"exercise-key\"><summary>Answer key · Judgment and review<\/summary><p>In scenario 1, pause expansion of the release, identify whether new-version workers are producing the retries, and revert if the change is implicated and rollback is safe. Compare completion rate, oldest queued age and customer deadline misses by version after mitigation. Increasing consumers may worsen a dependency bottleneck. In scenario 2, duplicate writes or notifications can reach the customer. Use a stable report ID and a conditional durable write. If sending a notification separately, record its intent atomically with the report and require an idempotent send or consumer. Crash a worker after commit and before acknowledgment, replay the job, and verify one visible report and one logical notification.<\/p>\n<p>For each judgment answer give one point for impact, one for a reversible or replay-safe action, and one for verified effect. Aim for 3/3 on each. Record minutes used, hints used, and a counterexample for each miss. Keep work styles unscored. These are course diagnostics.<\/p><p><a href=\"#exam:3\" data-go=\"exam:3\">Coding assessment · scoring criteria<\/a><\/p>\n<\/details>","more":"","tip":"One 28-minute clock. Aim to start the two unscored reflections with 8 minutes left.","rating":"judge"},{"day":28,"name":"Loop 1 · First over-budget window","mins":55,"prompt":"<p>The input is a list of Python tuples <code>(second, bytes_received)<\/code> already sorted by nondecreasing integer second. Bytes are nonnegative. After processing each event, sum the bytes in the trailing <code>width<\/code> seconds including that event. At second <code>t<\/code>, include seconds from <code>t-width+1<\/code> through <code>t<\/code>. Return the index of the first event whose sum strictly exceeds <code>budget<\/code>, or <code>None<\/code>. Assume width is positive and budget nonnegative. For <code>[(1,4),(2,3),(4,5),(4,2)]<\/code>, width 3 and budget 8, return index 3. Before running code, explain why event 2 leaves the sum exactly at 8.<\/p>","key":"<details class=\"exercise-key\"><summary>Answer key · Packet 1<\/summary><pre class=\"python\"><code>from collections import deque\n\ndef first_over_budget(events, width, budget):\n    active = deque()\n    total = 0\n    for index, (second, size) in enumerate(events):\n        while active and active[0][0] &lt;= second - width:\n            total -= active.popleft()[1]\n        active.append((second, size))\n        total += size\n        if total &gt; budget:\n            return index\n    return None<\/code><\/pre>\n<p>Each event enters and leaves the deque at most once. Time is O(n) and extra space O(k) for k events simultaneously in the window. At second 4, second 1 expires and 3 + 5 equals 8. The next event raises the total to 10. A single large event triggers immediately. For late arrivals, define whether output must be immediate or can wait for a bounded delay. Buffering and ordering by event time introduces delay. An immediate answer may require a correction later.<\/p>\n<\/details><p>Give 0, 1 or 2 points for each dimension. A 0 means missing, a 1 means partial or reached after a prompt, and a 2 means correct and independent. Evaluate the contract, the technical outcome, the justification, the boundary or failure test, and the behavioral evidence. For behavioral evidence, a 2 requires a concrete personal decision, an observed result and a direct answer to a follow-up. For design, “technical outcome” means a coherent end-to-end path with defined state and ownership. Record one exact sentence you would improve. Mark any dimension scoring 0 and any session below 8/10 for Day 29. Keep original scores when retesting so you can distinguish recall from transfer.<\/p>","more":"<p>Follow-ups. Can a single event exceed the budget? What has to change if events arrive late? For behavior, describe a choice you changed after learning what customers actually experienced. What signal did you trust and how did you validate it?<\/p>","tip":"Suggested pace · 5 minutes to clarify, 30 for the technical problem, 15 for a story and 5 to wrap up.","rating":"loop"},{"day":28,"name":"Loop 2 · Station update planner","mins":55,"prompt":"<p>A deployment contains uniquely named components. Dependencies are a list of Python tuples. Each tuple <code>(parent, child)<\/code> requires parent first. All pairs reference known names, and duplicate pairs mean the same requirement. Return the lexicographically smallest valid list of component names, or <code>None<\/code> for a cycle. For names <code>[\"scanner\",\"radio\",\"clock\"]<\/code> and dependencies <code>[(\"clock\",\"radio\")]<\/code>, expect <code>[\"clock\",\"radio\",\"scanner\"]<\/code>. An empty deployment returns <code>[]<\/code>.<\/p>","key":"<details class=\"exercise-key\"><summary>Answer key · Packet 2<\/summary><pre class=\"python\"><code>import heapq\n\ndef plan_updates(names, dependencies):\n    children = {name: set() for name in names}\n    incoming = {name: 0 for name in names}\n    for parent, child in dependencies:\n        if child not in children[parent]:\n            children[parent].add(child)\n            incoming[child] += 1\n    ready = [name for name in names if incoming[name] == 0]\n    heapq.heapify(ready)\n    result = []\n    while ready:\n        parent = heapq.heappop(ready)\n        result.append(parent)\n        for child in children[parent]:\n            incoming[child] -= 1\n            if incoming[child] == 0:\n                heapq.heappush(ready, child)\n    return result if len(result) == len(names) else None<\/code><\/pre>\n<p>Every valid sequence must start with an eligible component. Choosing the smallest first minimizes the first position where two valid sequences could differ. Apply that argument after each removal. For V components and E input pairs this takes expected O(E + V log V) time and O(V + E) space, treating names as constant-size identifiers. Test duplicate edges and a self-dependency. Remaining components include cycles and nodes blocked by cycles. A DFS with an active path through remaining edges can return one actual cycle.<\/p>\n<\/details><p>Give 0, 1 or 2 points for each dimension. A 0 means missing, a 1 means partial or reached after a prompt, and a 2 means correct and independent. Evaluate the contract, the technical outcome, the justification, the boundary or failure test, and the behavioral evidence. For behavioral evidence, a 2 requires a concrete personal decision, an observed result and a direct answer to a follow-up. For design, “technical outcome” means a coherent end-to-end path with defined state and ownership. Record one exact sentence you would improve. Mark any dimension scoring 0 and any session below 8/10 for Day 29. Keep original scores when retesting so you can distinguish recall from transfer.<\/p>","more":"<p>Follow-ups. Why does picking a locally smallest eligible component give the smallest complete sequence? How would you expose a useful diagnostic for a cycle? For behavior, tell a story about disagreeing with another engineer. What evidence supported their position and what happened after the decision?<\/p>","tip":"Suggested pace · 5 minutes to clarify, 30 for the technical problem, 15 for a story and 5 to wrap up.","rating":"loop"},{"day":28,"name":"Loop 3 · Contact-plan publication service","mins":55,"prompt":"<p>Design a fictional service for human planners who publish a versioned daily schedule to 10,000 ground clients. Each plan version is 2 MB. At the top of the hour 2,000 clients might reconnect in 60 seconds. Operators must see which version each client applied. A disconnected client continues using its last unexpired plan. A plan eventually expires even if no newer version arrives. Start by clarifying who may publish, how fast connected clients must receive updates, and what the operator sees during disconnection. Draw the write, fetch and acknowledgment paths. Introduce one failure after a partial write and another during a client acknowledgment.<\/p>","key":"<details class=\"exercise-key\"><summary>Answer key · Packet 3<\/summary><p>One design uploads immutable plan blobs first, validates their schema and validity period, then atomically changes a small manifest from the expected prior version to the new one. A manifest names the version, expiry and content digest. Authenticate publishers and clients, authorize access by scope, and protect transport. A digest detects corruption. Authenticated or signed manifests protect the origin and version information. A failed upload leaves the old manifest usable. A failed manifest update leaves an unreferenced blob that can be collected later.<\/p>\n<p>Clients poll with jitter and a version token, fetch only a new plan, validate it, persist it, then atomically switch their local active pointer. The client enforces expiry against a trusted time estimate and follows an agreed safe fallback on expiry. Acknowledgments include client ID and version. Duplicate acknowledgments are safe, and delayed old acknowledgments must not move current status backward. Distinguish “last confirmed” from “currently reachable” in the operator view. At peak, 2,000 × 2 MB / 60 s is about 67 MB/s of payload if all need a download, plus overhead. Caching immutable blobs can relieve the origin. Measure time to apply for connected clients and count stale or expired clients separately. Ask how to handle urgent withdrawal of data from a client that is offline, and acknowledge that immediate remote revocation requires connectivity.<\/p>\n<\/details><p>Give 0, 1 or 2 points for each dimension. A 0 means missing, a 1 means partial or reached after a prompt, and a 2 means correct and independent. Evaluate the contract, the technical outcome, the justification, the boundary or failure test, and the behavioral evidence. For behavioral evidence, a 2 requires a concrete personal decision, an observed result and a direct answer to a follow-up. For design, “technical outcome” means a coherent end-to-end path with defined state and ownership. Record one exact sentence you would improve. Mark any dimension scoring 0 and any session below 8/10 for Day 29. Keep original scores when retesting so you can distinguish recall from transfer.<\/p>","more":"<p>For behavior, describe the most uncomfortable part of an incident you owned. Which decision was yours, who else did you involve, and what evidence showed the service had recovered?<\/p>","tip":"Suggested pace · 5 minutes to clarify, 30 for the technical problem, 15 for a story and 5 to wrap up.","rating":"loop"},{"day":28,"name":"Loop 4 · Per-station alert gate","mins":55,"prompt":"<p>Implement <code>AlertGate(cooldown)<\/code> with <code>allow(station, second)<\/code>. The first event for a station is allowed. Later events are allowed at least <code>cooldown<\/code> seconds after its last <strong>allowed<\/strong> event. Suppressed calls do not restart the interval. Cooldown is a positive integer. Calls for each station arrive in nondecreasing order, and stations are independent. With cooldown 5, <code>A@10, A@12, B@12, A@15<\/code> produces <code>True, False, True, True<\/code>. Explain what your class promises before implementing it.<\/p>","key":"<details class=\"exercise-key\"><summary>Answer key · Packet 4<\/summary><pre class=\"python\"><code>class AlertGate:\n    def __init__(self, cooldown):\n        if cooldown &lt;= 0:\n            raise ValueError(\"cooldown must be positive\")\n        self.cooldown = cooldown\n        self.last_allowed = {}\n\n    def allow(self, station, second):\n        last = self.last_allowed.get(station)\n        if last is not None and second - last &lt; self.cooldown:\n            return False\n        self.last_allowed[station] = second\n        return True<\/code><\/pre>\n<p>Test equality at the boundary, repeated calls at the same second, and an independent station. Expected O(1) time per call and O(s) space for s stations. The read/decide/write sequence must be atomic per station across workers, for example by assigning each station to a serialized owner or using a conditional write. Event-time eviction needs a guarantee that no future event for the station can precede its cooldown boundary. Wall-clock expiry alone provides this guarantee only under an explicit relationship between event time and arrival time.<\/p>\n<\/details><p>Give 0, 1 or 2 points for each dimension. A 0 means missing, a 1 means partial or reached after a prompt, and a 2 means correct and independent. Evaluate the contract, the technical outcome, the justification, the boundary or failure test, and the behavioral evidence. For behavioral evidence, a 2 requires a concrete personal decision, an observed result and a direct answer to a follow-up. For design, “technical outcome” means a coherent end-to-end path with defined state and ownership. Record one exact sentence you would improve. Mark any dimension scoring 0 and any session below 8/10 for Day 29. Keep original scores when retesting so you can distinguish recall from transfer.<\/p>","more":"<p>Follow-ups. Could two workers allow the same station simultaneously? When is it safe to discard state? For behavior, describe a quality issue you helped someone else prevent. How did you know the change survived your involvement?<\/p>","tip":"Suggested pace · 5 minutes to clarify, 30 for the technical problem, 15 for a story and 5 to wrap up.","rating":"loop"}],"labs":{"01":{"id":"01","day":1,"slug":"battery_label","title":"Classify a battery reading","function":"battery_label","contract":"Given an integer battery percentage, return one lowercase string. Below 0 or above 100 is 'invalid'. From 0 through 19 is 'low', 20 through 79 is 'normal', and 80 through 100 is 'high'. Return the value from the function.","target":"Write mutually exclusive branches and explain what happens exactly at 20 and 80.","hints":["Draw the cut points on a number line.","Reject the two out-of-range regions first.","After invalid values return, check percent < 20, then percent < 80; every remaining value is high."],"why":"Each return settles one interval. For 20 the invalid and low checks fail, so the next comparison returns normal. Using <= 20 there would mislabel the exact boundary.","cost":"O(1) time and O(1) extra space.","starter":"def battery_label(percent):\n    raise NotImplementedError(\"Implement battery_label here.\")\n","solution":"def battery_label(percent):\n    if percent < 0 or percent > 100:\n        return \"invalid\"\n    if percent < 20:\n        return \"low\"\n    if percent < 80:\n        return \"normal\"\n    return \"high\"\n","examples":["battery_label(52) → 'normal'","battery_label(20) → 'normal'"],"checks":9,"cases":[{"label":"interior","args":[52],"expected":"normal"},{"label":"low boundary","args":[20],"expected":"normal"},{"label":"below zero","args":[-1],"expected":"invalid"},{"label":"above maximum","args":[101],"expected":"invalid"},{"label":"minimum","args":[0],"expected":"low"},{"label":"last low","args":[19],"expected":"low"},{"label":"last normal","args":[79],"expected":"normal"},{"label":"first high","args":[80],"expected":"high"},{"label":"maximum","args":[100],"expected":"high"}],"small":"Compare just 19 and 20. Only one belongs in the low band. Then check the two values on either side of the high cutoff."},"02":{"id":"02","day":2,"slug":"healthy_run","title":"Count consecutive healthy readings","function":"longest_healthy_run","contract":"A string contains only 'H' (healthy) and 'D' (down). Return the length of its longest uninterrupted run of H characters. The empty string returns 0.","target":"One pass; remember a count for the active run and a count for the best run seen.","hints":["At a D the current streak ends.","You need both today's streak and the historical maximum.","Update the maximum as each H arrives, so a run ending at the very last character counts."],"why":"After each character, current is the length of the healthy suffix ending there. The longest run has a last H, so taking the maximum at each H observes the answer.","cost":"O(n) time for n readings and O(1) extra space.","starter":"def longest_healthy_run(events):\n    raise NotImplementedError(\"Implement longest_healthy_run here.\")\n","solution":"def longest_healthy_run(events):\n    current = best = 0\n    for event in events:\n        if event == \"H\":\n            current += 1\n            best = max(best, current)\n        else:\n            current = 0\n    return best\n","examples":["longest_healthy_run('HHDHHH') → 3","longest_healthy_run('') → 0"],"checks":7,"cases":[{"label":"trailing run","args":["HHDHHH"],"expected":3},{"label":"no observations","args":[""],"expected":0},{"label":"all down","args":["DDD"],"expected":0},{"label":"only healthy","args":["HHH"],"expected":3},{"label":"ties","args":["HHDHHD"],"expected":2},{"label":"one","args":["H"],"expected":1},{"label":"leading run","args":["HHHDDH"],"expected":3}],"small":"Compare H H D with D H H. Both have a run of two. Check whether clearing the current run also erases the record."},"03":{"id":"03","day":3,"slug":"first_repeat","title":"Find the first ID to repeat","function":"first_repeated","contract":"Given a list of string IDs (including the empty string), return the first ID encountered for a second time while scanning left to right. If all are distinct, return None.","target":"Use a structure that answers whether a key has already appeared in expected constant time.","hints":["In ['a','b','b','a'], b repeats first.","Track the IDs already passed in a set.","Test membership before adding the current ID."],"why":"At each iteration seen holds exactly the preceding IDs. A match means a second occurrence has just happened, and returning during the first such iteration gives the required order.","cost":"O(n) expected time and O(u) extra space for u distinct IDs, treating each ID as a bounded-size key.","starter":"def first_repeated(ids):\n    raise NotImplementedError(\"Implement first_repeated here.\")\n","solution":"def first_repeated(ids):\n    seen = set()\n    for identifier in ids:\n        if identifier in seen:\n            return identifier\n        seen.add(identifier)\n    return None\n","examples":["first_repeated(['a', 'b', 'b', 'a']) → 'b'","first_repeated(['a', 'b']) → None"],"checks":7,"cases":[{"label":"second occurrence wins","args":[["a","b","b","a"]],"expected":"b"},{"label":"none repeated","args":[["a","b"]],"expected":null},{"label":"empty input","args":[[]],"expected":null},{"label":"empty key","args":[["","A",""]],"expected":""},{"label":"immediate","args":[["x","x"]],"expected":"x"},{"label":"case sensitive","args":[["A","a","A"]],"expected":"A"},{"label":"two different second sightings","args":[["A","B","A","B"]],"expected":"A"}],"small":"Read A B B A one symbol at a time. At the second B, only B has been observed twice. Ask what a later A can still change."},"04":{"id":"04","day":4,"slug":"bounded_window","title":"Keep at most k distinct IDs","function":"longest_at_most_k","contract":"Given a list of string IDs and an integer k, return the maximum length of a contiguous span with at most k distinct IDs. For empty input or k <= 0 return 0.","target":"Maintain one sliding window in expected O(n) time.","hints":["Taking a new right endpoint changes one frequency.","When there are too many keys, move the left endpoint right one position at a time.","Remove a key from the frequency map exactly when its count reaches zero. Then measure right - left + 1."],"why":"Once shrinking stops, the current span is valid. Any earlier left endpoint either just failed or had already failed before this right endpoint arrived. We measure the longest valid span ending at every right endpoint.","cost":"Expected O(n) time because each endpoint advances at most n times. The map holds at most min(n, k + 1) keys for k > 0.","starter":"def longest_at_most_k(ids, k):\n    raise NotImplementedError(\"Implement longest_at_most_k here.\")\n","solution":"def longest_at_most_k(ids, k):\n    if k <= 0:\n        return 0\n    counts = {}\n    left = best = 0\n    for right, identifier in enumerate(ids):\n        counts[identifier] = counts.get(identifier, 0) + 1\n        while len(counts) > k:\n            outgoing = ids[left]\n            counts[outgoing] -= 1\n            if counts[outgoing] == 0:\n                del counts[outgoing]\n            left += 1\n        best = max(best, right - left + 1)\n    return best\n","examples":["longest_at_most_k(['A', 'B', 'A', 'C', 'C'], 2) → 3","longest_at_most_k(['A'], 0) → 0"],"checks":7,"cases":[{"label":"sliding","args":[["A","B","A","C","C"],2],"expected":3},{"label":"no allowance","args":[["A"],0],"expected":0},{"label":"empty","args":[[],2],"expected":0},{"label":"negative","args":[["a"],-1],"expected":0},{"label":"all fit","args":[["x","y","x"],5],"expected":3},{"label":"one kind","args":[["x","y","y","y","x"],1],"expected":3},{"label":"shrink several","args":[["a","a","b","c","c","c"],2],"expected":4}],"small":"Keep one copy of A after removing the first A from A A B. A set alone loses that remaining copy."},"05":{"id":"05","day":5,"slug":"next_contact","title":"Locate the next contact slot","function":"next_contact","contract":"starts is a nondecreasing list of integer start times and may contain duplicates. Return the zero-based index of the earliest start at or after integer ready, or None if none exists.","target":"Write binary search with a half-open interval and explain why duplicate starts are handled.","hints":["All ineligible starts come before every eligible start.","Keep a half-open search interval [low, high), initialized to [0, len(starts)).","A midpoint below ready rules out that position and everything earlier. For an eligible midpoint move high to mid, retaining it as a possible answer."],"why":"All positions below low are too early. All positions at or above high, when present, are eligible. When the interval is empty, low is the first eligible index or the one-past-end sentinel.","cost":"O(log(n + 1)) time and O(1) extra space.","starter":"def next_contact(starts, ready):\n    raise NotImplementedError(\"Implement next_contact here.\")\n","solution":"def next_contact(starts, ready):\n    low, high = 0, len(starts)\n    while low < high:\n        mid = (low + high) // 2\n        if starts[mid] < ready:\n            low = mid + 1\n        else:\n            high = mid\n    return low if low < len(starts) else None\n","examples":["next_contact([2, 5, 5, 11], 5) → 1","next_contact([], 0) → None"],"checks":7,"cases":[{"label":"first duplicate","args":[[2,5,5,11],5],"expected":1},{"label":"empty","args":[[],0],"expected":null},{"label":"past the end","args":[[2,5],8],"expected":null},{"label":"before all","args":[[2,5],1],"expected":0},{"label":"between","args":[[2,5,11],6],"expected":2},{"label":"all equal","args":[[4,4,4],4],"expected":0},{"label":"negative times","args":[[-5,-3,0],-4],"expected":1}],"small":"Try starts [8, 8] at ready time 8. The first match is index 0, even when the midpoint is index 1."},"06":{"id":"06","day":6,"slug":"brackets","title":"Validate nested brackets","function":"valid_brackets","contract":"Given a string containing only (), [] and {} characters, return True if each closer matches the most recent unmatched opener and no openers remain. The empty string is valid.","target":"Use a stack and explain why matching bracket counts alone fails.","hints":["'([)]' has equal counts but fails.","Push openers in arrival order. A closer can match only the top.","Check for an empty stack before popping and check for leftover openers at the end."],"why":"The stack records openers that still need a matching closer, in nesting order. The first mismatch breaks that order permanently. Empty at completion means every opener was matched.","cost":"O(n) time and O(n) extra space in the worst case.","starter":"def valid_brackets(text):\n    raise NotImplementedError(\"Implement valid_brackets here.\")\n","solution":"def valid_brackets(text):\n    opener_for = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}\n    stack = []\n    for char in text:\n        if char in opener_for:\n            if not stack or stack.pop() != opener_for[char]:\n                return False\n        else:\n            stack.append(char)\n    return not stack\n","examples":["valid_brackets('([)]') → False","valid_brackets('{[]}') → True"],"checks":7,"cases":[{"label":"crossed pair","args":["([)]"],"expected":false},{"label":"nested","args":["{[]}"],"expected":true},{"label":"empty","args":[""],"expected":true},{"label":"stray closer","args":["]"],"expected":false},{"label":"unclosed","args":["("],"expected":false},{"label":"adjacent pairs","args":["()[]{}"],"expected":true},{"label":"too many closers","args":["())"],"expected":false}],"small":"Try (] and then (). Both contain two tokens. Only one closes the most recent matching opener."},"07":{"id":"07","day":7,"slug":"unique_span","title":"Find the longest duplicate-free span","function":"longest_unique_span","contract":"Return the greatest length of a contiguous span of a list of string IDs in which every ID is distinct. Empty input returns 0.","target":"Expected O(n) time. Demonstrate why the left edge never moves backwards.","hints":["For each right endpoint, where was this ID last seen?","An earlier occurrence matters only if it is inside the current window.","When the ID is known, replace left with max(left, last[id] + 1)."],"why":"The old window was duplicate-free. Appending one ID can only duplicate that particular ID. Moving just past its last position, when needed, keeps the longest valid suffix ending at right.","cost":"O(n) expected time and O(u) extra space for u distinct IDs.","starter":"def longest_unique_span(ids):\n    raise NotImplementedError(\"Implement longest_unique_span here.\")\n","solution":"def longest_unique_span(ids):\n    last = {}\n    left = best = 0\n    for right, identifier in enumerate(ids):\n        if identifier in last:\n            left = max(left, last[identifier] + 1)\n        last[identifier] = right\n        best = max(best, right - left + 1)\n    return best\n","examples":["longest_unique_span(['A', 'B', 'B', 'A', 'C']) → 3","longest_unique_span([]) → 0"],"checks":6,"cases":[{"label":"old duplicate","args":[["A","B","B","A","C"]],"expected":3},{"label":"no data","args":[[]],"expected":0},{"label":"all same","args":[["x","x","x"]],"expected":1},{"label":"all different","args":[["a","b","c"]],"expected":3},{"label":"repeat inside","args":[["a","b","c","a","d"]],"expected":4},{"label":"empty string ID","args":[["","x","","y"]],"expected":3}],"small":"Trace A B B A. After the second B, left is 2. The earlier A must never make that boundary move backward."},"08":{"id":"08","day":8,"slug":"tree_levels","title":"Read a binary tree level by level","function":"level_values","contract":"A binary tree is either None or [integer_value, left_subtree, right_subtree]. An absent child is None. Return a list of lists of values grouped by depth, from root downward and left to right within each level. The tree has no cycles.","target":"Visit each existing node once. Track precisely where one depth ends.","hints":["A first-in-first-out queue visits nearer nodes before farther ones.","At the beginning of a level, all current queue entries belong to that depth.","Save the queue length before processing this level. Append existing children left first, then right."],"why":"The for-loop's range is built before new children enter the queue. It removes exactly one depth. Left-before-right insertion preserves the sibling and parent order at the next depth.","cost":"O(n) time and O(w) working space for maximum width w, plus O(n) for the returned levels.","starter":"def level_values(root):\n    raise NotImplementedError(\"Implement level_values here.\")\n","solution":"from collections import deque\n\n\ndef level_values(root):\n    if root is None:\n        return []\n    queue = deque([root])\n    levels = []\n    while queue:\n        values = []\n        for _ in range(len(queue)):\n            value, left, right = queue.popleft()\n            values.append(value)\n            if left is not None:\n                queue.append(left)\n            if right is not None:\n                queue.append(right)\n        levels.append(values)\n    return levels\n","examples":["level_values([4, [2, None, None], [8, None, None]]) → [[4], [2, 8]]","level_values(None) → []"],"checks":6,"cases":[{"label":"two levels","args":[[4,[2,null,null],[8,null,null]]],"expected":[[4],[2,8]]},{"label":"no tree","args":[null],"expected":[]},{"label":"root only","args":[[7,null,null]],"expected":[[7]]},{"label":"right chain","args":[[1,null,[2,null,[3,null,null]]]],"expected":[[1],[2],[3]]},{"label":"uneven children","args":[[1,[2,null,[5,null,null]],[3,[6,null,null],null]]],"expected":[[1],[2,3],[5,6]]},{"label":"duplicate values","args":[[0,[0,null,null],[0,null,null]]],"expected":[[0],[0,0]]}],"small":"Use a root with two children. At the start of a level, freeze the number of nodes to remove so grandchildren stay on the next line."},"09":{"id":"09","day":9,"slug":"shortest_hops","title":"Find a minimum-hop route","function":"shortest_hops","contract":"links maps a string node to a list of its outgoing neighbors. A missing key has no outgoing edges. Both endpoints are valid labels even when absent from the map. Return the minimum number of directed edges from source to target, or -1 if unreachable. A node reaches itself in zero hops.","target":"Use BFS, marking a node when first queued. Cycles and repeated edges are allowed.","hints":["Use a first-in-first-out queue of (node, distance) pairs.","The earliest discovery of a node gives its shortest distance when every edge costs one hop.","Start with the source visited. For each unvisited neighbor, mark it and enqueue distance + 1."],"why":"BFS removes nodes in nondecreasing distance order. Every enqueued neighbor has an explicit path one hop longer than its parent. A shorter route would have been explored in an earlier layer.","cost":"O(V + E) time over the reachable vertices and outgoing edges, O(V) extra space.","starter":"def shortest_hops(links, source, target):\n    raise NotImplementedError(\"Implement shortest_hops here.\")\n","solution":"from collections import deque\n\n\ndef shortest_hops(links, source, target):\n    queue = deque([(source, 0)])\n    visited = {source}\n    while queue:\n        node, distance = queue.popleft()\n        if node == target:\n            return distance\n        for neighbor in links.get(node, []):\n            if neighbor not in visited:\n                visited.add(neighbor)\n                queue.append((neighbor, distance + 1))\n    return -1\n","examples":["shortest_hops({'A': ['B', 'C'], 'B': ['D'], 'D': ['F'], 'C': ['F']}, 'A', 'F') → 2","shortest_hops({'A': ['B']}, 'B', 'A') → -1"],"checks":7,"cases":[{"label":"competing routes","args":[{"A":["B","C"],"B":["D"],"D":["F"],"C":["F"]},"A","F"],"expected":2},{"label":"unreachable","args":[{"A":["B"]},"B","A"],"expected":-1},{"label":"same node","args":[{},"x","x"],"expected":0},{"label":"target is only a neighbor","args":[{"x":["y"]},"x","y"],"expected":1},{"label":"cycle and repeated edge","args":[{"a":["a","b","b"],"b":["a","c"]},"a","c"],"expected":2},{"label":"missing source","args":[{},"p","q"],"expected":-1},{"label":"shorter route listed first","args":[{"A":["B","C"],"B":["F"],"C":["D"],"D":["F"]},"A","F"],"expected":2}],"small":"Two parallel paths end at F. Trace one layer across both branches before adding a second hop to either branch."},"10":{"id":"10","day":10,"slug":"dependencies","title":"Check a deployment dependency graph","function":"can_finish","contract":"Jobs are numbered 0 through count-1, with count >= 0. Each unique edge [before, after] means before must finish before after can start; both endpoints are valid jobs. Return True if all jobs can run in some order, else False. Isolated jobs are allowed.","target":"Use indegrees and visit each dependency once. Explain self-dependency.","hints":["Which jobs are runnable before anything has finished?","Count the incoming edges for every job.","Finish available jobs in queue order and subtract their outgoing edges. Compare the number finished with count."],"why":"Remaining indegree counts unfinished prerequisites. Removing a zero-indegree job is always safe. If jobs remain with no runnable one, repeatedly following an unfinished prerequisite in that finite remainder must reach a cycle.","cost":"O(V + E) time and space for V jobs and E dependencies.","starter":"def can_finish(count, edges):\n    raise NotImplementedError(\"Implement can_finish here.\")\n","solution":"from collections import deque\n\n\ndef can_finish(count, edges):\n    outgoing = [[] for _ in range(count)]\n    indegree = [0] * count\n    for before, after in edges:\n        outgoing[before].append(after)\n        indegree[after] += 1\n    ready = deque(job for job in range(count) if indegree[job] == 0)\n    finished = 0\n    while ready:\n        job = ready.popleft()\n        finished += 1\n        for neighbor in outgoing[job]:\n            indegree[neighbor] -= 1\n            if indegree[neighbor] == 0:\n                ready.append(neighbor)\n    return finished == count\n","examples":["can_finish(4, [[0, 1], [0, 2], [1, 3], [2, 3]]) → True","can_finish(2, [[0, 1], [1, 0]]) → False"],"checks":6,"cases":[{"label":"diamond","args":[4,[[0,1],[0,2],[1,3],[2,3]]],"expected":true},{"label":"cycle","args":[2,[[0,1],[1,0]]],"expected":false},{"label":"no jobs","args":[0,[]],"expected":true},{"label":"independent jobs","args":[4,[]],"expected":true},{"label":"self edge","args":[1,[[0,0]]],"expected":false},{"label":"partially runnable","args":[4,[[0,1],[2,3],[3,2]]],"expected":false}],"small":"A → B and B → A can coexist with a ready job C. Running C proves some work can finish. How many jobs are left?"},"11":{"id":"11","day":11,"slug":"top_latencies","title":"Keep the k largest latency samples","function":"largest_latencies","contract":"samples is a list of nonnegative integer latencies. Return the k largest values in descending order, counting duplicates separately. k is an integer. If k <= 0 return []; if k exceeds the sample count, return all samples in descending order.","target":"Process readings once before formatting the answer. Use at most k heap elements.","hints":["Inspect [12, 9, 14, 2, 14] with two slots.","Keep a min-heap of the retained values; its root is the easiest retained value to displace.","Push until full. Replace the root only when the incoming sample is greater, then sort the retained heap descending."],"why":"Once full, every retained sample is at least as large as every discarded one. An incoming value no larger than the root cannot improve the retained multiset. Otherwise replacing that root restores the invariant.","cost":"For m = min(k, n) > 0, O(n log(m + 1)) time including the final sort, and O(m) space.","starter":"def largest_latencies(samples, k):\n    raise NotImplementedError(\"Implement largest_latencies here.\")\n","solution":"from heapq import heappush, heapreplace\n\n\ndef largest_latencies(samples, k):\n    if k <= 0:\n        return []\n    heap = []\n    for sample in samples:\n        if len(heap) < k:\n            heappush(heap, sample)\n        elif sample > heap[0]:\n            heapreplace(heap, sample)\n    return sorted(heap, reverse=True)\n","examples":["largest_latencies([12, 9, 14, 2, 14], 2) → [14, 14]","largest_latencies([2, 5], 8) → [5, 2]"],"checks":7,"cases":[{"label":"duplicate winners","args":[[12,9,14,2,14],2],"expected":[14,14]},{"label":"oversized k","args":[[2,5],8],"expected":[5,2]},{"label":"empty","args":[[],3],"expected":[]},{"label":"zero slots","args":[[1,3],0],"expected":[]},{"label":"negative slots","args":[[1],-1],"expected":[]},{"label":"single slot","args":[[9,0,12,6],1],"expected":[12]},{"label":"ordering","args":[[4,2,7,5,7,1],4],"expected":[7,7,5,4]}],"small":"For [9, 9, 5] and k = 2, both 9s are valid winners. Check that the heap drops the smallest retained value."},"12":{"id":"12","day":12,"slug":"minimum_packets","title":"Build a target payload with fewest packets","function":"min_packets","contract":"Given distinct positive integer packet sizes, unlimited copies of each, and a nonnegative integer target, return the minimum number of packets whose sizes sum exactly to target. Return -1 if impossible. Target 0 needs 0 packets.","target":"Derive a one-dimensional dynamic-programming recurrence. Explain why the largest-packet-first rule can fail.","hints":["For sizes [1, 3, 4] and target 6, compare 4+1+1 with 3+3.","If the last packet has size s, the previous total was amount - s.","Set dp[0] = 0, mark all others unreachable, and consider every allowed last packet for each amount."],"why":"An optimal nonempty solution ends with some allowed packet. Removing it yields a smaller total that must itself use the minimum number of packets, or the full answer could be shortened. The table tries every possible final size.","cost":"O(target × number of sizes) time and O(target) space; this depends on the numeric value of the target.","starter":"def min_packets(sizes, target):\n    raise NotImplementedError(\"Implement min_packets here.\")\n","solution":"def min_packets(sizes, target):\n    unreachable = target + 1\n    best = [unreachable] * (target + 1)\n    best[0] = 0\n    for amount in range(1, target + 1):\n        for size in sizes:\n            if size <= amount and best[amount - size] != unreachable:\n                best[amount] = min(best[amount], 1 + best[amount - size])\n    return -1 if best[target] == unreachable else best[target]\n","examples":["min_packets([1, 3, 4], 6) → 2","min_packets([4, 6], 5) → -1"],"checks":8,"cases":[{"label":"greedy trap","args":[[1,3,4],6],"expected":2},{"label":"unreachable","args":[[4,6],5],"expected":-1},{"label":"target zero","args":[[],0],"expected":0},{"label":"no sizes","args":[[],3],"expected":-1},{"label":"repeat one size","args":[[3],9],"expected":3},{"label":"exact","args":[[2,4,7],7],"expected":1},{"label":"unreachable odd","args":[[2,4],9],"expected":-1},{"label":"unsorted sizes","args":[[4,1,3],3],"expected":1}],"small":"Could a single size 4 make 6? Compare the remaining 2 units against two packets of size 3. Keep unreachable totals separate from 0."},"13":{"id":"13","day":13,"slug":"lru_cache","title":"Implement an LRU cache contract","function":"cache_reads","contract":"capacity is a nonnegative integer. Process valid operations ['put', key, integer_value] and ['get', key], with string keys. Return one value per get, using None for a miss. Both a successful get and every put mark that key most recently used. A miss changes nothing. On overflow evict the least recently used key; a zero-capacity cache stays empty.","target":"Support average O(1) work per operation. Python's collections.OrderedDict is allowed. Articulate how a hash table and a doubly linked list provide equivalent operations.","hints":["The cache needs key lookup and oldest-to-newest iteration.","OrderedDict.move_to_end(key) marks a read or update as recent.","After adding an entry, compare length with capacity; popitem(last=False) removes the oldest."],"why":"The dictionary stores one entry per live key; insertion order represents recency once hits and writes move their keys to the end. Eviction removes the first entry. Membership testing preserves legitimate values such as zero.","cost":"O(m) expected time for m operations, O(capacity) working space plus the list of returned reads.","starter":"def cache_reads(capacity, operations):\n    raise NotImplementedError(\"Implement cache_reads here.\")\n","solution":"from collections import OrderedDict\n\n\ndef cache_reads(capacity, operations):\n    recent = OrderedDict()\n    reads = []\n    for operation in operations:\n        action, key = operation[:2]\n        if action == \"get\":\n            if key in recent:\n                recent.move_to_end(key)\n                reads.append(recent[key])\n            else:\n                reads.append(None)\n        else:\n            recent[key] = operation[2]\n            recent.move_to_end(key)\n            if len(recent) > capacity:\n                recent.popitem(last=False)\n    return reads\n","examples":["cache_reads(2, [['put', 'a', 1], ['put', 'b', 2], ['get', 'a'], ['put', 'c', 3], ['get', 'b'], ['get', 'c']]) → [1, None, 3]","cache_reads(1, [['get', 'x']]) → [None]"],"checks":8,"cases":[{"label":"read protects a key","args":[2,[["put","a",1],["put","b",2],["get","a"],["put","c",3],["get","b"],["get","c"]]],"expected":[1,null,3]},{"label":"miss","args":[1,[["get","x"]]],"expected":[null]},{"label":"zero capacity","args":[0,[["put","x",4],["get","x"]]],"expected":[null]},{"label":"update protects key","args":[2,[["put","a",1],["put","b",2],["put","a",0],["put","c",4],["get","a"],["get","b"]]],"expected":[0,null]},{"label":"zero value","args":[1,[["put","a",0],["get","a"]]],"expected":[0]},{"label":"no reads","args":[1,[["put","a",2]]],"expected":[]},{"label":"empty operations","args":[1,[]],"expected":[]},{"label":"miss before eviction","args":[2,[["put","A",1],["put","B",2],["get","missing"],["put","C",3],["get","A"],["get","B"]]],"expected":[null,null,2]}],"small":"With two slots, insert A and B. Read A, insert C, then try B. Draw the order immediately before choosing an eviction."},"14":{"id":"14","day":14,"slug":"sum_spans","title":"Count spans with a target total","function":"count_total","contract":"readings is a list of integers (positive, zero or negative). Count the nonempty contiguous spans whose sum equals integer target. Overlapping spans count separately. Return an integer.","target":"Find an expected O(n) solution and handle repeated prefix totals.","hints":["Let P[j] be the sum before position j. A span from i to j-1 has sum P[j] - P[i].","After adding a reading, count previously seen prefix totals equal to running - target.","Start with one previous zero for the empty prefix. Count matches before recording the current prefix."],"why":"Each prior occurrence of running - target corresponds to a different legal starting position. Counting before incrementing excludes the zero-length span when target is zero.","cost":"Expected O(n) time and O(n) extra space.","starter":"def count_total(readings, target):\n    raise NotImplementedError(\"Implement count_total here.\")\n","solution":"def count_total(readings, target):\n    frequencies = {0: 1}\n    running = answer = 0\n    for reading in readings:\n        running += reading\n        answer += frequencies.get(running - target, 0)\n        frequencies[running] = frequencies.get(running, 0) + 1\n    return answer\n","examples":["count_total([1, -1, 0], 0) → 3","count_total([1, 1, 1], 2) → 2"],"checks":7,"cases":[{"label":"zeros and negatives","args":[[1,-1,0],0],"expected":3},{"label":"overlap","args":[[1,1,1],2],"expected":2},{"label":"empty","args":[[],0],"expected":0},{"label":"all zeros","args":[[0,0,0],0],"expected":6},{"label":"negative target","args":[[-1,-2,1],-2],"expected":2},{"label":"none","args":[[2,4],3],"expected":0},{"label":"starts at first","args":[[3,1],3],"expected":1}],"small":"For [0, 0] with target 0, there are three nonempty spans. Draw the boundary before the first reading as well as the two after it."},"15":{"id":"15","day":14,"slug":"active_regions","title":"Count connected active regions","function":"count_regions","contract":"grid is a rectangular list of rows of integers 0 or 1. A region consists of 1 cells joined horizontally or vertically. Return the number of regions. An empty grid or zero-width rows have zero regions.","target":"Visit each cell a bounded number of times and avoid recursive call-stack limits.","hints":["A complete scan can discover the first cell of every region.","Upon finding a new active cell, flood from it with an explicit stack or queue.","Record a cell as visited when you add it to the stack so multiple neighbors cannot add it again."],"why":"A flood reaches exactly the active cells connected to its starting cell. Each new flood therefore identifies one previously unseen region, including isolated active cells.","cost":"O(rows × cols) time and O(rows × cols) extra space in the worst case.","starter":"def count_regions(grid):\n    raise NotImplementedError(\"Implement count_regions here.\")\n","solution":"def count_regions(grid):\n    if not grid or not grid[0]:\n        return 0\n    rows, cols = len(grid), len(grid[0])\n    seen = set()\n    regions = 0\n    for row in range(rows):\n        for col in range(cols):\n            if grid[row][col] == 0 or (row, col) in seen:\n                continue\n            regions += 1\n            stack = [(row, col)]\n            seen.add((row, col))\n            while stack:\n                r, c = stack.pop()\n                for nr, nc in ((r-1, c), (r+1, c), (r, c-1), (r, c+1)):\n                    if (0 <= nr < rows and 0 <= nc < cols\n                            and grid[nr][nc] == 1 and (nr, nc) not in seen):\n                        seen.add((nr, nc))\n                        stack.append((nr, nc))\n    return regions\n","examples":["count_regions([[1, 1, 0], [0, 0, 1], [0, 0, 1]]) → 2","count_regions([[1, 0], [0, 1]]) → 2"],"checks":7,"cases":[{"label":"two components","args":[[[1,1,0],[0,0,1],[0,0,1]]],"expected":2},{"label":"diagonal separate","args":[[[1,0],[0,1]]],"expected":2},{"label":"no rows","args":[[]],"expected":0},{"label":"zero width","args":[[[],[]]],"expected":0},{"label":"all inactive","args":[[[0,0,0]]],"expected":0},{"label":"ring","args":[[[1,1,1],[1,0,1],[1,1,1]]],"expected":1},{"label":"long row","args":[[[1,0,1,1,0,1]]],"expected":3}],"small":"Compare diagonal 1s with adjacent 1s. Only a shared side extends the same component. Mark a cell when adding it to the frontier."},"16":{"id":"16","day":17,"slug":"idempotent_totals","title":"Aggregate retried delivery events","function":"accepted_totals","contract":"Each event is [source, event_id, units]. The first two fields are strings. The units field is a nonnegative integer. Within each source, accept only the first occurrence of each event_id, even if a retry has different units. Return a plain dict mapping each observed source to its sum of accepted units, including zero totals. Input order is arrival order. If you use a defaultdict or Counter, you can convert it with dict(result).","target":"Provide exactly-once effects in this single-process, finite-input model. Explain what changes if the process crashes after recording a delivery.","hints":["A globally unique ID is not promised.","Keep a set of (source, event_id) keys and a running total per source.","When the pair is new, record it and add units to that source, including zero."],"why":"seen describes deliveries whose units were counted. This in-memory invariant holds between consecutive loop iterations. Across process crashes, durable deduplication and the business update would need one atomic commit or an equivalent recovery design.","cost":"O(n) expected time, O(u + s) space for u distinct delivery keys and s sources.","starter":"def accepted_totals(events):\n    raise NotImplementedError(\"Implement accepted_totals here.\")\n","solution":"def accepted_totals(events):\n    seen = set()\n    totals = {}\n    for source, event_id, units in events:\n        key = (source, event_id)\n        if key in seen:\n            continue\n        seen.add(key)\n        totals[source] = totals.get(source, 0) + units\n    return totals\n","examples":["accepted_totals([['a', '17', 4], ['b', '17', 8], ['a', '17', 9]]) → {'a': 4, 'b': 8}","accepted_totals([]) → {}"],"checks":6,"cases":[{"label":"retry after another source","args":[[["a","17",4],["b","17",8],["a","17",9]]],"expected":{"a":4,"b":8}},{"label":"empty log","args":[[]],"expected":{}},{"label":"zero totals","args":[[["a","x",0]]],"expected":{"a":0}},{"label":"several deliveries","args":[[["a","x",2],["a","y",3],["a","z",1]]],"expected":{"a":6}},{"label":"repeated retry","args":[[["a","x",1],["a","x",1],["a","x",1]]],"expected":{"a":1}},{"label":"zero is accepted first","args":[[["","",0],["","",9]]],"expected":{"":0}}],"small":"Replay A/1 twice, then deliver B/1. Two distinct sources own sequence 1. Try a key that distinguishes a retry from a new report."},"17":{"id":"17","day":18,"slug":"retry_schedule","title":"Calculate capped retry times","function":"attempt_times","contract":"Return integer timestamps for a deterministic retry rehearsal. max_attempts >= 0 counts the original attempt. If allowed, attempt 1 starts at time 0. The first gap is min(base_delay, cap); each subsequent gap doubles up to cap. base_delay and cap are positive integers. An attempt may start exactly at the nonnegative deadline, never later. Assume attempts take zero time and all fail.","target":"Simulate only the attempts scheduled. Justify every stop condition and state how jitter would change testing.","hints":["Separate absolute start times from gaps between starts.","Check the attempt budget and deadline before appending a start time.","After recording an attempt, advance time by the current gap, then double the gap with a cap."],"why":"when is the proposed next start time and delay is the next gap. Both stopping conditions apply before a start. Real clients often randomize gaps to reduce synchronized retries; deterministic rehearsal makes boundary behavior visible.","cost":"O(a) time and O(a) output space for a scheduled attempts; O(1) other space.","starter":"def attempt_times(max_attempts, base_delay, cap, deadline):\n    raise NotImplementedError(\"Implement attempt_times here.\")\n","solution":"def attempt_times(max_attempts, base_delay, cap, deadline):\n    schedule = []\n    when = 0\n    delay = min(base_delay, cap)\n    while len(schedule) < max_attempts and when <= deadline:\n        schedule.append(when)\n        when += delay\n        delay = min(2 * delay, cap)\n    return schedule\n","examples":["attempt_times(5, 2, 5, 20) → [0, 2, 6, 11, 16]","attempt_times(6, 2, 8, 6) → [0, 2, 6]"],"checks":7,"cases":[{"label":"capped gap","args":[5,2,5,20],"expected":[0,2,6,11,16]},{"label":"exact deadline","args":[6,2,8,6],"expected":[0,2,6]},{"label":"no attempts","args":[0,1,1,8],"expected":[]},{"label":"zero deadline","args":[4,1,1,0],"expected":[0]},{"label":"cap below base","args":[4,7,3,20],"expected":[0,3,6,9]},{"label":"only original","args":[1,2,5,20],"expected":[0]},{"label":"late attempt blocked","args":[7,4,9,3],"expected":[0]}],"small":"Let the first attempt be at time 0. With base delay 2 and cap 3 the next gaps are 2, 3 and 3. Compare a deadline equal to a scheduled time."},"18":{"id":"18","day":20,"slug":"configuration_updates","title":"Apply versioned desired-state commands","function":"accepted_updates","contract":"Each arrival is [device, generation, artifact], where device and artifact are strings and generation is a nonnegative integer. For each device, accept its first command, then only commands with a strictly greater generation than its last accepted one. Return the accepted commands as a list of three-item lists in original arrival order. A later generation can intentionally select an older artifact.","target":"Support duplicates and messages arriving out of order. Explain the different roles of generation and artifact.","hints":["Track the greatest generation accepted independently per device.","Use -1 as the default because generation 0 is valid.","Compare generations only. Returning to a previous artifact can be an intentional rollback."],"why":"The greatest generation summarizes all earlier accepted commands for that device. A newer decision can deliberately select an old artifact, making a rollback distinguishable from a stale command. A real command processor also needs durable state to retain this guarantee across restarts.","cost":"O(n) expected time, O(d) working space for d devices, plus accepted commands.","starter":"def accepted_updates(commands):\n    raise NotImplementedError(\"Implement accepted_updates here.\")\n","solution":"def accepted_updates(commands):\n    last = {}\n    accepted = []\n    for device, generation, artifact in commands:\n        if generation > last.get(device, -1):\n            last[device] = generation\n            accepted.append([device, generation, artifact])\n    return accepted\n","examples":["accepted_updates([['d', 0, 'v1'], ['d', 1, 'v2'], ['d', 1, 'v2'], ['d', 2, 'v1']]) → [['d', 0, 'v1'], ['d', 1, 'v2'], ['d', 2, 'v1']]","accepted_updates([]) → []"],"checks":6,"cases":[{"label":"retry and rollback","args":[[["d",0,"v1"],["d",1,"v2"],["d",1,"v2"],["d",2,"v1"]]],"expected":[["d",0,"v1"],["d",1,"v2"],["d",2,"v1"]]},{"label":"no commands","args":[[]],"expected":[]},{"label":"older generation","args":[[["d",5,"b"],["d",3,"a"]]],"expected":[["d",5,"b"]]},{"label":"separate devices","args":[[["a",5,"b"],["b",0,"c"]]],"expected":[["a",5,"b"],["b",0,"c"]]},{"label":"conflicting duplicate","args":[[["d",0,"a"],["d",0,"b"]]],"expected":[["d",0,"a"]]},{"label":"generation can skip","args":[[["d",5,"a"],["d",9,"a"]]],"expected":[["d",5,"a"],["d",9,"a"]]}],"small":"Send versions 3, 3 and 2 to one device. A report for version 4 can intentionally select the same artifact as version 2. Compare generations."},"19":{"id":"19","day":27,"slug":"batch_capacity","title":"Find the minimum feasible batch capacity","function":"min_capacity","contract":"sizes is a list of positive integers in arrival order, and slots is an integer >= 1. Partition sizes into at most slots consecutive nonempty batches without reordering. A batch's load is its sum. Return the smallest possible maximum batch load. For an empty list return 0.","target":"Timed coding companion, 30 minutes. Search for an answer over integer capacities instead of enumerating partitions.","hints":["A candidate capacity must fit the largest item. The sum of all items always works.","For a fixed capacity, pack each batch greedily until the next item would exceed it. Count how many batches this needs.","Feasibility is monotone. Binary-search for the first capacity whose greedy count is <= slots."],"why":"At a chosen capacity, greedy fills the longest feasible prefix. After any number of batches greedy has covered at least as many items as any other legal packing: a shorter first prefix cannot create more space before that cut. Feasibility persists at greater capacities, so binary search finds the first one that works.","cost":"O(n log(S + 1)) time for total size S, O(1) extra space.","starter":"def min_capacity(sizes, slots):\n    raise NotImplementedError(\"Implement min_capacity here.\")\n","solution":"def min_capacity(sizes, slots):\n    if not sizes:\n        return 0\n    low, high = max(sizes), sum(sizes)\n    while low < high:\n        capacity = (low + high) // 2\n        batches, load = 1, 0\n        for size in sizes:\n            if load + size > capacity:\n                batches += 1\n                load = 0\n            load += size\n        if batches <= slots:\n            high = capacity\n        else:\n            low = capacity + 1\n    return low\n","examples":["min_capacity([7, 2, 5, 10, 8], 2) → 18","min_capacity([], 3) → 0"],"checks":8,"cases":[{"label":"balance order","args":[[7,2,5,10,8],2],"expected":18},{"label":"empty","args":[[],3],"expected":0},{"label":"one slot","args":[[2,4,1],1],"expected":7},{"label":"extra slots","args":[[3,6],5],"expected":6},{"label":"exact boundary","args":[[2,2,2,2],2],"expected":4},{"label":"cannot reorder","args":[[6,6,1,1],2],"expected":8},{"label":"one item","args":[[9],2],"expected":9},{"label":"sorting would lower the bound","args":[[2,8,1,3],2],"expected":10}],"small":"For [2, 8, 1, 3] and two slots, draw each possible cut. Moving the 8 to the end creates a different problem."},"20":{"id":"20","day":28,"slug":"window_peaks","title":"Report the peak in every sliding window","function":"window_peaks","contract":"Given a list of integers and integer k, return the maximum of every contiguous k-element window, in left-to-right order. If k <= 0 or k exceeds the number of readings, return []. Values may repeat or be negative.","target":"Timed coding companion, 35 minutes. First implement the obvious repeated scan on paper. Then derive a linear-time method.","hints":["If a larger reading arrives later, an earlier smaller reading cannot be the winner in a future window containing both.","Keep candidate positions in a deque, increasing by index and decreasing by value.","Expire indices left of the window; remove no-larger values from the back; append the current index. The front now identifies the maximum."],"why":"A newer equal-or-larger reading expires later, so it dominates an older candidate for all future windows. Evicting expired entries and keeping values in decreasing order leaves the largest live value at the front.","cost":"O(n) time because each index enters and leaves once. O(k) extra space plus the output.","starter":"def window_peaks(values, k):\n    raise NotImplementedError(\"Implement window_peaks here.\")\n","solution":"from collections import deque\n\n\ndef window_peaks(values, k):\n    if k <= 0 or k > len(values):\n        return []\n    candidates = deque()\n    peaks = []\n    for right, value in enumerate(values):\n        left = right - k + 1\n        while candidates and candidates[0] < left:\n            candidates.popleft()\n        while candidates and values[candidates[-1]] <= value:\n            candidates.pop()\n        candidates.append(right)\n        if left >= 0:\n            peaks.append(values[candidates[0]])\n    return peaks\n","examples":["window_peaks([1, 3, -1, -3, 5, 3, 6, 7], 3) → [3, 3, 5, 5, 6, 7]","window_peaks([4, 4, 2, 4], 2) → [4, 4, 4]"],"checks":10,"cases":[{"label":"sliding","args":[[1,3,-1,-3,5,3,6,7],3],"expected":[3,3,5,5,6,7]},{"label":"equal peaks","args":[[4,4,2,4],2],"expected":[4,4,4]},{"label":"all negative","args":[[-5,-2,-8],2],"expected":[-2,-2]},{"label":"too wide","args":[[7],2],"expected":[]},{"label":"zero width","args":[[7],0],"expected":[]},{"label":"one per sample","args":[[2,1],1],"expected":[2,1]},{"label":"decreasing","args":[[6,5,4,3],2],"expected":[6,5,4]},{"label":"empty","args":[[],2],"expected":[]},{"label":"whole input","args":[[1,5,2],3],"expected":[5]},{"label":"negative width","args":[[1,3],-1],"expected":[]}],"small":"With [9, 2, 1] and width 2, index 0 expires before the last answer. Which two candidates remain?"},"21":{"id":"21","day":29,"slug":"merge_feeds","title":"Merge sorted timestamp feeds","function":"merge_feeds","contract":"feeds is a list of lists of integer timestamps. Each feed is already sorted in nondecreasing order. Return a single nondecreasing list containing every timestamp from every feed, including duplicates. Feeds may be empty.","target":"Timed coding companion, 30 minutes. Explain how you would emit one item at a time if the merged output did not fit in memory.","hints":["The smallest remaining timestamp is at the front of some remaining feed.","Track only one candidate from each nonempty feed in a min-heap.","Store (timestamp, feed_index, offset). After popping a candidate, add its successor from the same feed if it exists."],"why":"The heap contains exactly the first unconsumed item of each nonempty remainder. Every other unconsumed item is at least its own feed's representative, so the smallest representative is globally safe to emit. Yielding each popped value supports streaming the result.","cost":"For f feeds, h nonempty feeds and n timestamps, O(f + n log(h + 1)) time and O(h) working space plus O(n) output.","starter":"def merge_feeds(feeds):\n    raise NotImplementedError(\"Implement merge_feeds here.\")\n","solution":"from heapq import heapify, heappop, heappush\n\n\ndef merge_feeds(feeds):\n    heap = [(feed[0], index, 0) for index, feed in enumerate(feeds) if feed]\n    heapify(heap)\n    merged = []\n    while heap:\n        timestamp, index, offset = heappop(heap)\n        merged.append(timestamp)\n        next_offset = offset + 1\n        if next_offset < len(feeds[index]):\n            heappush(heap, (feeds[index][next_offset], index, next_offset))\n    return merged\n","examples":["merge_feeds([[1, 4], [], [1, 3, 5]]) → [1, 1, 3, 4, 5]","merge_feeds([]) → []"],"checks":6,"cases":[{"label":"empty feed mixed in","args":[[[1,4],[],[1,3,5]]],"expected":[1,1,3,4,5]},{"label":"no feeds","args":[[]],"expected":[]},{"label":"all empty","args":[[[],[]]],"expected":[]},{"label":"one feed","args":[[[0,0,2]]],"expected":[0,0,2]},{"label":"negative timestamps","args":[[[-5,0],[-6,-2,3]]],"expected":[-6,-5,-2,0,3]},{"label":"ties across feeds","args":[[[1,1],[1],[1,1]]],"expected":[1,1,1,1,1]}],"small":"Merge [1, 1] with [1]. A repeated timestamp can be a separate sample. Check how many values a set would lose."},"inbox":{"id":"inbox","day":16,"title":"Build a station report inbox","contract":"Keep the connection setup in __init__ and add the reports table there. Implement put and latest. Leave close unchanged. Store each exact (station, seq) once. A station is a nonblank string. Keep its original spelling and spaces. seq is an integer from 0 through 2**63 - 1 (exclude bool). status is \"ok\" or \"down\". put returns True for a new report and False for an identical replay. Conflicting or invalid writes raise ValueError. latest(station) returns (seq, status) for the largest sequence at that station, or None. Preserve the first write across connections and after reopening.","target":"Preserve the first write even across a restart. Explain how the database prevents duplicate identities.","starter":"\"\"\"Keep the connection setup in __init__ and add the reports table there.\nImplement put and latest. Leave close unchanged.\n\"\"\"\nimport sqlite3\n\n\nclass Inbox:\n    def __init__(self, path):\n        self.db = sqlite3.connect(path)\n        # Day 16: create the reports table with a composite primary key.\n\n    def put(self, station, seq, status):\n        \"\"\"Return True for a new report, False for an identical replay.\n\n        Raise ValueError for a conflicting replay or invalid input.\n        Validate the station, sequence and status before writing.\n        \"\"\"\n        raise NotImplementedError(\"Implement Inbox.put\")\n\n    def latest(self, station):\n        \"\"\"Return (seq, status) for the largest sequence at this station, or None.\"\"\"\n        raise NotImplementedError(\"Implement Inbox.latest\")\n\n    def close(self):\n        self.db.close()\n","solution":"\"\"\"Reference implementation of the local station report inbox.\"\"\"\nimport sqlite3\n\n\nclass Inbox:\n    def __init__(self, path):\n        self.db = sqlite3.connect(path)\n        with self.db:\n            self.db.execute(\"\"\"\n                CREATE TABLE IF NOT EXISTS reports (\n                    station TEXT NOT NULL,\n                    seq INTEGER NOT NULL,\n                    status TEXT NOT NULL,\n                    PRIMARY KEY (station, seq)\n                )\n            \"\"\")\n\n    def put(self, station, seq, status):\n        if not isinstance(station, str) or not station.strip():\n            raise ValueError(\"station must be a nonblank string\")\n        if type(seq) is not int or not 0 <= seq <= 2**63 - 1:\n            raise ValueError(\"seq must be a nonnegative signed 64-bit integer\")\n        if status not in (\"ok\", \"down\"):\n            raise ValueError(\"status must be 'ok' or 'down'\")\n\n        with self.db:\n            inserted = self.db.execute(\n                \"INSERT INTO reports (station, seq, status) VALUES (?, ?, ?) \"\n                \"ON CONFLICT (station, seq) DO NOTHING\", (station, seq, status)\n            )\n            if inserted.rowcount == 1:\n                return True\n            saved_status, = self.db.execute(\n                \"SELECT status FROM reports WHERE station = ? AND seq = ?\",\n                (station, seq)\n            ).fetchone()\n            if saved_status != status:\n                raise ValueError(\"same report identity has conflicting contents\")\n            return False\n\n    def latest(self, station):\n        return self.db.execute(\n            \"SELECT seq, status FROM reports WHERE station = ? \"\n            \"ORDER BY seq DESC LIMIT 1\", (station,)\n        ).fetchone()\n\n    def close(self):\n        self.db.close()\n","hints":["Start with a table keyed by station and sequence.","Make the insert and conflict check part of one transaction.","If the insert did nothing, compare the stored status. Use ORDER BY seq DESC LIMIT 1 for the latest read."],"checks":7,"examples":["put(\"A\", 4, \"ok\") → True\nput(\"A\", 4, \"ok\") → False","put(\"A\", 4, \"down\") → ValueError\nlatest(\"A\") → (4, \"ok\")","put(\"A\", 2, \"down\") → True\nlatest(\"A\") → (4, \"ok\")","put(\"B\", 4, \"down\") → True\nlatest(\"B\") → (4, \"down\")"],"runner":"import tempfile, unittest\nfrom pathlib import Path\n\nclass InboxTests(unittest.TestCase):\n    def setUp(self):\n        self.tmp = tempfile.TemporaryDirectory()\n        self.addCleanup(self.tmp.cleanup)\n        self.path = str(Path(self.tmp.name) / \"inbox.sqlite3\")\n        self.inbox = Inbox(self.path)\n        self.addCleanup(lambda: self.inbox.close())\n\n    def test_unknown_station(self):\n        self.assertIsNone(self.inbox.latest(\"A\"))\n\n    def test_new_report_and_exact_replay(self):\n        self.assertIs(self.inbox.put(\"A\", 0, \"ok\"), True)\n        self.assertIs(self.inbox.put(\"A\", 0, \"ok\"), False)\n        self.assertEqual(self.inbox.latest(\"A\"), (0, \"ok\"))\n        maximum = 2**63 - 1\n        self.assertIs(self.inbox.put(\"West\", maximum, \"down\"), True)\n        self.assertIs(self.inbox.put(\"West\", maximum, \"down\"), False)\n        with self.assertRaises(ValueError):\n            self.inbox.put(\"West\", maximum, \"ok\")\n        self.inbox.close()\n        self.inbox = Inbox(self.path)\n        self.assertEqual(self.inbox.latest(\"West\"), (maximum, \"down\"))\n\n    def test_conflict_preserves_first_report(self):\n        self.inbox.put(\"A\", 4, \"down\")\n        with self.assertRaises(ValueError):\n            self.inbox.put(\"A\", 4, \"ok\")\n        self.assertEqual(self.inbox.latest(\"A\"), (4, \"down\"))\n\n    def test_late_arrival_and_independent_station(self):\n        for item in [(\"A\", 10, \"ok\"), (\"A\", 8, \"down\"), (\"B\", 10, \"down\")]:\n            self.assertIs(self.inbox.put(*item), True)\n        self.assertEqual(self.inbox.latest(\"A\"), (10, \"ok\"))\n        self.assertEqual(self.inbox.latest(\"B\"), (10, \"down\"))\n\n    def test_restart_preserves_identity(self):\n        self.inbox.put(\"North\", 7, \"ok\")\n        self.inbox.close()\n        self.inbox = Inbox(self.path)\n        self.assertIs(self.inbox.put(\"North\", 7, \"ok\"), False)\n        self.assertEqual(self.inbox.latest(\"North\"), (7, \"ok\"))\n\n    def test_invalid_input(self):\n        for row in [(\"  \", 0, \"ok\"), (4, 0, \"ok\"), (\"A\", -1, \"ok\"),\n                    (\"A\", True, \"ok\"), (\"A\", 2**63, \"ok\"), (\"A\", 1, \"maybe\")]:\n            with self.subTest(row=row), self.assertRaises(ValueError):\n                self.inbox.put(*row)\n        self.assertIsNone(self.inbox.latest(\"A\"))\n\n    def test_second_connection_replays_committed_write(self):\n        with_other = Inbox(self.path)\n        self.addCleanup(with_other.close)\n        self.inbox.put(\"East\", 9, \"ok\")\n        self.assertIs(with_other.put(\"East\", 9, \"ok\"), False)\n","why":"A composite primary key protects the identity of a report inside the database. A read orders by sequence, independently of arrival time.","cost":"With n reports, the composite primary key supports O(log n) insertion, conflict lookup and ordered latest lookup. O(n) storage. A disk commit also has an I/O cost.","small":"Write A/4, close the connection and open the same file again. A repeated A/4 must compare with the original committed value."},"signal":{"id":"signal","title":"Route by total delay","function":"fastest","day":9,"contract":"Implement fastest(links, source, target). Each string node maps to a list of [neighbor, delay_ms] pairs. Delays are nonnegative integers. Missing keys have no outgoing links. Return the least total delay as an integer, 0 for the same endpoint and -1 if unreachable. Cycles and parallel links are possible.","hints":["Each heap entry represents a route cost so far and its last satellite.","A node can be reached again for less. Store its best cost and ignore older, higher heap entries.","Pop (cost, node), skip stale entries and finish at the target. Push only strict improvements, so zero-cost cycles terminate."],"cost":"With lazy heap entries, O(V + E log(E + 1)) time and O(V + E) extra space in the worst case for reachable vertices and edges.","why":"The cheapest unsettled distance cannot be improved through a later, more expensive prefix. All remaining edge costs are nonnegative. Returning on discovery would report 42 on the first map.","target":"Explain why the earliest known link to a node is not final.","examples":["fastest({'M': [['N', 9], ['P', 2]], 'P': [['N', 1]]}, 'M', 'N') → 3","fastest({}, 'M', 'N') → -1"],"checks":8,"cases":[{"label":"three hops beat two","args":[{"A":[["B",4],["C",7]],"B":[["F",38],["D",16]],"C":[["D",3]],"D":[["F",6]]},"A","F"],"expected":16},{"label":"new costs","args":[{"A":[["B",3],["C",10]],"B":[["F",23],["D",4]],"C":[["D",17]],"D":[["F",6]]},"A","F"],"expected":13},{"label":"same endpoint","args":[{},"P","P"],"expected":0},{"label":"unreachable","args":[{"A":[["B",4],["C",7]],"B":[["F",38],["D",16]],"C":[["D",3]],"D":[["F",6]]},"F","A"],"expected":-1},{"label":"zero-cost cycle","args":[{"A":[["B",0]],"B":[["A",0],["F",5]]},"A","F"],"expected":5},{"label":"relax twice","args":[{"A":[["F",7],["B",5],["C",1]],"B":[["F",1]],"C":[["B",1]]},"A","F"],"expected":3},{"label":"sink missing as key","args":[{"X":[["Y",8]]},"X","Y"],"expected":8},{"label":"parallel links","args":[{"P":[["Q",40],["Q",3]]},"P","Q"],"expected":3}],"starter":"def fastest(links, source, target):\n    raise NotImplementedError\n","solution":"import heapq\n\ndef fastest(links, source, target):\n    best = {source: 0}\n    heap = [(0, source)]\n    while heap:\n        total, node = heapq.heappop(heap)\n        if total != best[node]:\n            continue\n        if node == target:\n            return total\n        for v, ms in links.get(node, []):\n            candidate = total + ms\n            if candidate < best.get(v, float(\"inf\")):\n                best[v] = candidate\n                heapq.heappush(heap, (candidate, v))\n    return -1\n","small":"If A reaches B in 10 ms directly but in 2 ms through C, the entry for B can improve. Compare the new route with the best cost so far."},"v01":{"id":"v01","base":"01","day":1,"slug":"alarm_states","title":"Keep the alarm stable","function":"alarm_states","contract":"A battery alarm starts off. Process a list of integer percentages. A valid reading below 20 turns it on. A valid reading of 25 or higher clears it. Readings from 20 to 24 and invalid percentages outside 0–100 leave it unchanged. Return a list of booleans, one after each reading.","target":"How can two identical readings of 22 produce different alarm states?","hints":["Trace 18 then 22. Which earlier observation matters?","Keep an alarm flag between iterations. Separate invalid readings from the two transitions.","Start with False. Change it only inside 0–19 or 25–100 and append it on every iteration."],"why":"There is no state transition in the middle band. A 22 after 18 preserves True, while an initial 22 preserves False. The gap between activation and clearing prevents repeated switching near the threshold.","cost":"O(n) time and O(1) working space beyond the returned list.","starter":"def alarm_states(readings):\n    raise NotImplementedError\n","solution":"def alarm_states(readings):\n    on = False\n    states = []\n    for p in readings:\n        if 0 <= p < 20:\n            on = True\n        elif 25 <= p <= 100:\n            on = False\n        states.append(on)\n    return states\n","examples":["alarm_states([18, 22, 25]) → [True, True, False]","alarm_states([22]) → [False]"],"checks":6,"cases":[{"label":"retain across the band","args":[[18,22,25]],"expected":[true,true,false]},{"label":"initial band","args":[[22]],"expected":[false]},{"label":"empty","args":[[]],"expected":[]},{"label":"four edges","args":[[20,19,24,25]],"expected":[false,true,true,false]},{"label":"invalid cannot clear","args":[[0,101,100]],"expected":[true,true,false]},{"label":"invalid cannot trigger","args":[[-1,15,-9,25]],"expected":[false,true,true,false]}],"small":"Trace 18 then 22. Which earlier observation matters?"},"v02":{"id":"v02","base":"02","day":2,"slug":"rescue_run","title":"Rescue one dropped sample","function":"rescue_run","contract":"A string of H and D records healthy and dropped samples. You may correct at most one D to H. Return the longest contiguous healthy run possible. A correction is optional.","target":"Why can one extra dropped sample force the start past several healthy samples?","hints":["Trace HDHD. At the second D, how far back can you start?","Maintain a window with at most one drop. Add on the right and trim from the left until the rule holds.","Increment a drop count for D. While the count exceeds one, remove the character at left and advance left. Update the best width."],"why":"For each right endpoint, the earliest valid start gives the longest repairable run ending there. Once two drops appear, every start through the earlier drop is invalid. HDHD forces the start past the first D.","cost":"O(n) time, O(1) extra space. Each endpoint advances at most n times.","starter":"def rescue_run(events):\n    raise NotImplementedError\n","solution":"def rescue_run(events):\n    left = drops = best = 0\n    for right, event in enumerate(events):\n        if event == \"D\":\n            drops += 1\n        while drops > 1:\n            if events[left] == \"D\":\n                drops -= 1\n            left += 1\n        best = max(best, right - left + 1)\n    return best\n","examples":["rescue_run('HHDHH') → 5","rescue_run('HDHD') → 3"],"checks":6,"cases":[{"label":"bridge runs","args":["HHDHH"],"expected":5},{"label":"two drops","args":["HDHD"],"expected":3},{"label":"empty","args":[""],"expected":0},{"label":"all down","args":["DDD"],"expected":1},{"label":"already healthy","args":["HHHH"],"expected":4},{"label":"trim past a long prefix","args":["HHDDHHH"],"expected":4}],"small":"Trace HDHD. At the second D, how far back can you start?"},"v03":{"id":"v03","base":"03","day":3,"slug":"earliest_repeated","title":"Change which repeat wins","function":"earliest_repeated","contract":"Given a list of string IDs, return the repeated ID with the earliest first occurrence. Return None if no ID repeats. The empty string is a valid ID.","target":"In A B B A, why can’t you stop at the second B? What if the stream ends one event earlier?","hints":["Compare A B B with A B B A. They agree through the first repetition.","First establish which IDs repeat. Then use the original order to break the tie.","Build a frequency table and return the first ID in the input with a count greater than one."],"why":"In A B B, B is the only repeated ID. The final A in A B B A makes A eligible and its original index 0 beats B at index 1. Both streams have the same first repeat, so stopping at that repeat loses information.","cost":"Expected O(n) time and O(u) space for u distinct IDs.","starter":"def earliest_repeated(ids):\n    raise NotImplementedError\n","solution":"from collections import Counter\n\ndef earliest_repeated(ids):\n    counts = Counter(ids)\n    for item in ids:\n        if counts[item] > 1:\n            return item\n    return None\n","examples":["earliest_repeated(['a', 'b', 'c', 'b', 'a']) → 'a'","earliest_repeated(['q', 'r']) → None"],"checks":8,"cases":[{"label":"repeat before the front ID","args":[["a","b","c","b","a"]],"expected":"a"},{"label":"all distinct","args":[["q","r"]],"expected":null},{"label":"empty","args":[[]],"expected":null},{"label":"nested repeats","args":[["A","B","B","A"]],"expected":"A"},{"label":"unique prefix","args":[["a","b","c","c","b"]],"expected":"b"},{"label":"blank ID","args":[["","X","X",""]],"expected":""},{"label":"prefix ends earlier","args":[["A","B","B"]],"expected":"B"},{"label":"latest differs from first","args":[["X","Y","X","Y"]],"expected":"X"}],"small":"Compare A B B with A B B A. They agree through the first repetition."},"v04":{"id":"v04","base":"04","day":4,"slug":"exact_spans","title":"Count windows with exactly K IDs","function":"exact_spans","contract":"Given a list of string IDs and an integer k, count the nonempty contiguous spans with exactly k distinct IDs. Count overlapping spans separately. Return 0 for k ≤ 0.","target":"Why is the number of exact-k windows a difference of two counts? Why can’t you subtract longest lengths?","hints":["For [A, A], the spans ending at the second A have two possible starts.","Let at_most(k) count all spans with at most k unique IDs. Subtract the count for k − 1.","After shrinking a window to validity, every suffix ending at right is valid. Add right − left + 1, then move right."],"why":"The at-most-k collection contains every span in the at-most-(k−1) collection. Their set difference contains exactly k IDs. The same logic does not hold for maximum lengths. For [A, B], 2 − 1 gives 1, although the longest exact-two span has length 2.","cost":"Expected O(n) time and O(min(n, k)) auxiliary space for positive k.","starter":"def exact_spans(ids, k):\n    raise NotImplementedError\n","solution":"def exact_spans(ids, k):\n    if k <= 0:\n        return 0\n    def at_most(limit):\n        counts = {}\n        left = total = 0\n        for right, x in enumerate(ids):\n            counts[x] = counts.get(x, 0) + 1\n            while len(counts) > limit:\n                y = ids[left]\n                counts[y] -= 1\n                if not counts[y]:\n                    del counts[y]\n                left += 1\n            total += right - left + 1\n        return total\n    return at_most(k) - at_most(k - 1)\n","examples":["exact_spans(['A', 'A'], 1) → 3","exact_spans(['A', 'B', 'A'], 2) → 3"],"checks":7,"cases":[{"label":"all matching suffixes","args":[["A","A"],1],"expected":3},{"label":"overlap","args":[["A","B","A"],2],"expected":3},{"label":"empty","args":[[],1],"expected":0},{"label":"zero","args":[["A"],0],"expected":0},{"label":"negative","args":[["A"],-2],"expected":0},{"label":"too many","args":[["q","q"],2],"expected":0},{"label":"multiple shrinks","args":[["1","2","1","2","3"],2],"expected":7}],"small":"For [A, A], the spans ending at the second A have two possible starts."},"v05":{"id":"v05","base":"05","day":5,"slug":"last_contact","title":"Find the last usable slot","function":"last_contact","contract":"An ascending list of integer start minutes may contain duplicates. All contacts last duration minutes, a positive integer. Return the highest index that finishes at or before the integer deadline, or None if none qualifies. Aim for logarithmic time.","target":"Which boundary is one position past the requested answer, and how do duplicate starts affect it?","hints":["For [3, 3], duration 2 and deadline 5, do both contacts fit?","Search for the first start strictly greater than deadline − duration.","If starts[mid] + duration ≤ deadline, set lo = mid + 1. Otherwise set hi = mid. Return lo − 1 when lo is positive."],"why":"The first invalid contact is the upper bound of the valid prefix. Equality stays in the prefix. With duplicate starts the last qualifying index is immediately to the left of that boundary.","cost":"O(log n) time and O(1) space.","starter":"def last_contact(starts, duration, deadline):\n    raise NotImplementedError\n","solution":"def last_contact(starts, duration, deadline):\n    lo, hi = 0, len(starts)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if starts[mid] + duration <= deadline:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo - 1 if lo else None\n","examples":["last_contact([1, 3, 6], 2, 5) → 1","last_contact([9], 2, 9) → None"],"checks":6,"cases":[{"label":"finish on deadline","args":[[1,3,6],2,5],"expected":1},{"label":"nothing fits","args":[[9],2,9],"expected":null},{"label":"empty","args":[[],3,1],"expected":null},{"label":"equal starts","args":[[3,3,3],2,5],"expected":2},{"label":"all fit","args":[[2,3,5],6,20],"expected":2},{"label":"negative origin","args":[[-4,-2,1],3,0],"expected":0}],"small":"For [3, 3], duration 2 and deadline 5, do both contacts fit?"},"v06":{"id":"v06","base":"06","day":6,"slug":"first_fault","title":"Locate the first parser fault","function":"first_fault","contract":"Input contains only ()[]{}. Return the zero-based index of the first stray or mismatched closing bracket. If no closer fails but openings remain, report the end position len(text). For a balanced sequence, return None.","target":"Why does an unmatched opening become an error only at end of input?","hints":["Can an opening bracket still be repaired by a later closing bracket?","Keep expected closers on a stack. A closing token must equal the top.","Return i on underflow or mismatch. Only after the loop return len(text) for a nonempty stack, or None for an empty one."],"why":"A prefix such as ([ can still become ([]). A mismatched closer cannot be fixed by appending more tokens, so it fails immediately. Remaining open obligations are known to be impossible at end of input.","cost":"O(n) time and O(d) space for maximum nesting depth d.","starter":"def first_fault(text):\n    raise NotImplementedError\n","solution":"def first_fault(text):\n    pairs = {\"(\": \")\", \"[\": \"]\", \"{\": \"}\"}\n    expected = []\n    for i, char in enumerate(text):\n        if char in pairs:\n            expected.append(pairs[char])\n        elif not expected or expected.pop() != char:\n            return i\n    return len(text) if expected else None\n","examples":["first_fault('([)]') → 2","first_fault('(()') → 3"],"checks":6,"cases":[{"label":"crossing","args":["([)]"],"expected":2},{"label":"unfinished","args":["(()"],"expected":3},{"label":"empty","args":[""],"expected":null},{"label":"first closer","args":["]()"],"expected":0},{"label":"nested groups","args":["{}([])"],"expected":null},{"label":"trailing closer","args":["{}]"],"expected":2}],"small":"Can an opening bracket still be repaired by a later closing bracket?"},"v07":{"id":"v07","base":"07","day":7,"slug":"unique_slice","title":"Return the winning slice","function":"unique_slice","contract":"Return [start, end] for the longest contiguous span of distinct string IDs. End is exclusive. On ties prefer the earliest start. Return [0, 0] for empty input.","target":"Which comparison preserves the earliest tie, and why must the left boundary be monotone?","hints":["In [A, B, A], two spans have length two. Which one should survive?","Store each last occurrence. A duplicate before left cannot invalidate this window.","Move left to max(left, last[x] + 1). Save [left, right + 1] only for a strictly longer span."],"why":"A duplicate inside the active interval invalidates every earlier start through that duplicate. An older occurrence outside it changes nothing. Since right advances, the first maximum is also the earliest start. Replacing on equality would lose that tie.","cost":"Expected O(n) time and O(u) extra space for u unique IDs.","starter":"def unique_slice(ids):\n    raise NotImplementedError\n","solution":"def unique_slice(ids):\n    last = {}\n    left = 0\n    best = [0, 0]\n    for i, x in enumerate(ids):\n        left = max(left, last.get(x, -1) + 1)\n        last[x] = i\n        if i + 1 - left > best[1] - best[0]:\n            best = [left, i + 1]\n    return best\n","examples":["unique_slice(['A', 'B', 'A']) → [0, 2]","unique_slice(['x', 'x', 'y', 'z']) → [1, 4]"],"checks":6,"cases":[{"label":"earliest tie","args":[["A","B","A"]],"expected":[0,2]},{"label":"best in suffix","args":[["x","x","y","z"]],"expected":[1,4]},{"label":"empty","args":[[]],"expected":[0,0]},{"label":"stale duplicate","args":[["a","b","b","a"]],"expected":[0,2]},{"label":"empty strings","args":[["",""]],"expected":[0,1]},{"label":"midstream replacement","args":[["a","b","b","c","d","c"]],"expected":[2,5]}],"small":"In [A, B, A], two spans have length two. Which one should survive?"},"v08":{"id":"v08","base":"08","day":8,"slug":"zigzag","title":"Read alternating levels","function":"zigzag","contract":"A binary tree is None or [integer, left, right]. Return a list of levels, starting with the root. Even depths read left to right. Odd depths read right to left. A missing child contributes nothing.","target":"Why might reversing the queue itself scramble the grandchildren?","hints":["Draw the output order and the discovery order separately for a tree with three levels.","Always visit parents left to right and enqueue left before right. Reverse just the finished values at odd depths.","Snapshot len(queue). Append the current values or their reverse according to len(levels) % 2."],"why":"The queue preserves natural order within each level. Reversing the values for display leaves the next layer intact. If you visit the right parent first and append its children first, the leftmost grandchild can come out last.","cost":"O(n) time and O(w) auxiliary space beyond the answer, where w is peak width.","starter":"def zigzag(root):\n    raise NotImplementedError\n","solution":"from collections import deque\n\ndef zigzag(root):\n    if root is None:\n        return []\n    queue = deque([root])\n    levels = []\n    while queue:\n        values = []\n        for _ in range(len(queue)):\n            x, left, right = queue.popleft()\n            values.append(x)\n            if left is not None:\n                queue.append(left)\n            if right is not None:\n                queue.append(right)\n        if len(levels) % 2:\n            values.reverse()\n        levels.append(values)\n    return levels\n","examples":["zigzag([1, [2, None, None], [3, None, None]]) → [[1], [3, 2]]","zigzag(None) → []"],"checks":6,"cases":[{"label":"two children","args":[[1,[2,null,null],[3,null,null]]],"expected":[[1],[3,2]]},{"label":"empty","args":[null],"expected":[]},{"label":"singleton","args":[[0,null,null]],"expected":[[0]]},{"label":"asymmetric grandchildren","args":[[1,[2,null,[5,null,null]],[3,[6,null,null],null]]],"expected":[[1],[3,2],[5,6]]},{"label":"chain","args":[[2,null,[3,null,[4,null,null]]]],"expected":[[2],[3],[4]]},{"label":"reverse again","args":[[0,[1,[2,[3,null,null],[4,null,null]],null],null]],"expected":[[0],[1],[2],[4,3]]}],"small":"Draw the output order and the discovery order separately for a tree with three levels."},"v09":{"id":"v09","base":"09","day":9,"slug":"nearest_station","title":"Race multiple ground stations","function":"nearest_station","contract":"links maps string nodes to lists of outgoing neighbors. A missing key has no outgoing edges. Given a list of source stations and one target, return the minimum number of hops from any source to the target. Duplicates are legal. Return -1 if no source reaches it.","target":"Why must every start enter the queue before processing a single edge?","hints":["Compare sources A and X when A needs three hops and X needs one.","Think of a breadth-first search with several depth-zero nodes. Mark each source seen immediately.","Queue all unique starts as (node, 0). Add unseen neighbors with distance + 1. The first target removed has the minimum distance."],"why":"One queue interleaves all waves in increasing hop count. Searching A to completion first can find a path of length three before testing the direct edge from X. Starting with both sources ensures all depth-one nodes come first.","cost":"O(S + V + E) time and O(V) auxiliary space for S initial entries and the reachable graph.","starter":"def nearest_station(links, sources, target):\n    raise NotImplementedError\n","solution":"from collections import deque\n\ndef nearest_station(links, sources, target):\n    seen = set(sources)\n    q = deque((s, 0) for s in seen)\n    while q:\n        node, hops = q.popleft()\n        if node == target:\n            return hops\n        for v in links.get(node, []):\n            if v not in seen:\n                seen.add(v)\n                q.append((v, hops + 1))\n    return -1\n","examples":["nearest_station({'A': ['B'], 'B': ['Z'], 'X': ['Z']}, ['A', 'X'], 'Z') → 1","nearest_station({}, [], 'A') → -1"],"checks":7,"cases":[{"label":"second source is closer","args":[{"A":["B"],"B":["Z"],"X":["Z"]},["A","X"],"Z"],"expected":1},{"label":"no sources","args":[{},[],"A"],"expected":-1},{"label":"target is a source","args":[{},["X","Y"],"Y"],"expected":0},{"label":"cycle","args":[{"A":["A","B"],"B":["A"],"X":["X"]},["A","X"],"Z"],"expected":-1},{"label":"repeated source","args":[{"A":["B","B"],"B":["C"]},["A","A"],"C"],"expected":2},{"label":"first source closer","args":[{"A":["B"],"X":["C"],"C":["B"]},["A","X"],"B"],"expected":1},{"label":"isolated start","args":[{"A":["B"]},["X","A"],"B"],"expected":1}],"small":"Compare sources A and X when A needs three hops and X needs one."},"v10":{"id":"v10","base":"10","day":10,"slug":"blocked_jobs","title":"List everything blocked","function":"blocked_jobs","contract":"Jobs are numbered 0 through count − 1. Each pair [before, after] means before must finish first. Duplicate edges impose the same requirement. Return an ascending list of jobs that can never run, including downstream jobs waiting on a cycle.","target":"Why can a job outside every cycle still appear in the result?","hints":["Draw 0 → 1 → 0 with another edge 1 → 2. Can 2 ever become ready?","Complete every node with zero prerequisites. Remove its outgoing contributions and queue newly ready nodes.","Maintain one set of outgoing jobs per node and an indegree array. Collect every positive indegree after the ready queue empties."],"why":"A job still waiting when the ready queue empties has a prerequisite that cannot finish. Following those unfinished prerequisites in a finite graph eventually reaches a cycle. A downstream job such as 2 can be blocked without lying on the cycle.","cost":"O(V + E) expected time and space with sets of outgoing edges.","starter":"def blocked_jobs(count, edges):\n    raise NotImplementedError\n","solution":"from collections import deque\n\ndef blocked_jobs(count, edges):\n    children = [set() for _ in range(count)]\n    pending = [0] * count\n    for a, b in edges:\n        if b not in children[a]:\n            children[a].add(b)\n            pending[b] += 1\n    ready = deque(i for i in range(count) if pending[i] == 0)\n    while ready:\n        for child in children[ready.popleft()]:\n            pending[child] -= 1\n            if pending[child] == 0:\n                ready.append(child)\n    return [i for i, p in enumerate(pending) if p]\n","examples":["blocked_jobs(4, [[0, 1], [1, 0], [1, 2]]) → [0, 1, 2]","blocked_jobs(2, []) → []"],"checks":8,"cases":[{"label":"cycle blocks another job","args":[4,[[0,1],[1,0],[1,2]]],"expected":[0,1,2]},{"label":"independent jobs","args":[2,[]],"expected":[]},{"label":"none","args":[0,[]],"expected":[]},{"label":"self edge","args":[2,[[1,1]]],"expected":[1]},{"label":"repeated edge","args":[2,[[1,0],[1,0]]],"expected":[]},{"label":"chain unblocks","args":[4,[[0,1],[0,2],[1,3],[2,3]]],"expected":[]},{"label":"separate cycles","args":[5,[[2,3],[3,2],[0,0]]],"expected":[0,2,3]},{"label":"two blocked parents","args":[3,[[0,1],[1,0],[1,2],[0,2]]],"expected":[0,1,2]}],"small":"Draw 0 → 1 → 0 with another edge 1 → 2. Can 2 ever become ready?"},"v11":{"id":"v11","base":"11","day":11,"slug":"distinct_peaks","title":"Keep distinct winners","function":"distinct_peaks","contract":"Read integer samples in one pass. Return the k largest distinct values in descending order. If fewer exist, return them all. For k ≤ 0 return an empty list. Use O(k) working memory for positive k.","target":"Why can a forgotten value never newly qualify later?","hints":["With k = 2, the list [7, 7, 5] needs room for the 5.","Use a set for the values currently in a min-heap. On replacement remove the evicted value from the set.","Skip residents. Push until full. Afterward replace the smallest resident only for a strictly larger new value."],"why":"Once the heap is full, its minimum never decreases. A distinct value that was too small or evicted can never beat a future cutoff. Membership only needs to cover the at most k current winners.","cost":"O(n log(k + 1)) time including the final sort and O(k) extra space for positive k.","starter":"def distinct_peaks(samples, k):\n    raise NotImplementedError\n","solution":"from heapq import heappush, heapreplace\n\ndef distinct_peaks(samples, k):\n    if k <= 0:\n        return []\n    heap, resident = [], set()\n    for x in samples:\n        if x in resident:\n            continue\n        if len(heap) < k:\n            heappush(heap, x)\n        elif x > heap[0]:\n            resident.remove(heapreplace(heap, x))\n        else:\n            continue\n        resident.add(x)\n    return sorted(heap, reverse=True)\n","examples":["distinct_peaks([7, 7, 5], 2) → [7, 5]","distinct_peaks([3, 3], 9) → [3]"],"checks":7,"cases":[{"label":"distinct winners","args":[[7,7,5],2],"expected":[7,5]},{"label":"short list","args":[[3,3],9],"expected":[3]},{"label":"empty","args":[[],3],"expected":[]},{"label":"zero","args":[[8],0],"expected":[]},{"label":"negative","args":[[2,3],-1],"expected":[]},{"label":"arrival after eviction","args":[[2,3,5,2,3,6],2],"expected":[6,5]},{"label":"negative values","args":[[-3,-7,-1,-3],2],"expected":[-1,-3]}],"small":"With k = 2, the list [7, 7, 5] needs room for the 5."},"v12":{"id":"v12","base":"12","day":12,"slug":"packet_combinations","title":"Count packet combinations","function":"packet_combinations","contract":"Given distinct positive integer packet sizes and a nonnegative integer target, return the number of different combinations that add to exactly target. You may reuse sizes. Ordering the same packets differently does not make a new combination. There is one empty combination for target 0.","target":"Why does switching the loop order count different arrangements?","hints":["Sizes [1, 2] for target 3 permit 1+1+1 and 1+2. Should 2+1 count again?","Introduce one size at a time. Before a size is introduced, existing counts use smaller subsets of the choices.","Set ways[0] = 1. For each size, walk totals upward from that size and add ways[total − size]."],"why":"Every combination has a unique last size in the order you introduce sizes. The ascending total loop allows reuse of the current size. With totals outermost, 1+2 and 2+1 are counted by different final choices.","cost":"O(mT + m + T) time and O(T + 1) space for m sizes and target T, ignoring integer bit cost.","starter":"def packet_combinations(sizes, target):\n    raise NotImplementedError\n","solution":"def packet_combinations(sizes, target):\n    ways = [0] * (target + 1)\n    ways[0] = 1\n    for size in sizes:\n        for total in range(size, target + 1):\n            ways[total] += ways[total - size]\n    return ways[target]\n","examples":["packet_combinations([1, 2], 3) → 2","packet_combinations([], 0) → 1"],"checks":7,"cases":[{"label":"order does not count","args":[[1,2],3],"expected":2},{"label":"empty selection","args":[[],0],"expected":1},{"label":"impossible","args":[[2,4],7],"expected":0},{"label":"no sizes","args":[[],3],"expected":0},{"label":"repeat allowed","args":[[3],9],"expected":1},{"label":"unsorted sizes","args":[[5,1,2],5],"expected":4},{"label":"several paths","args":[[2,3,6],6],"expected":3}],"small":"Sizes [1, 2] for target 3 permit 1+1+1 and 1+2. Should 2+1 count again?"},"v13":{"id":"v13","base":"13","day":13,"slug":"expiring_reads","title":"Expire cache entries on time","function":"expiring_reads","contract":"Replace the capacity limit with a time limit. Process operations in nondecreasing integer time. A put is [\"put\", second, key, value, ttl], with a string key, integer value and nonnegative integer ttl. A get is [\"get\", second, key]. A value expires at second + ttl. A put replaces the old entry. Reads never extend its life. Return the integer value or None for each get.","target":"How can the previous deadline for a key become stale after an overwrite?","hints":["If a write at second 2 lives for 3 seconds, check reads at 4 and 5.","Keep one current pair per key. A write replaces both the value and the absolute expiry.","Return the stored value only when now < expiry. A zero TTL expires immediately. Cleanup can be lazy here."],"why":"Each key points to its newest value and its own deadline. Overwriting at time 3 can move expiration from 5 to 10, so acting on the first deadline could discard a live entry. Never renew on a read.","cost":"Expected O(n) time and O(u) auxiliary space for u written keys. This model permits lazy retention of expired entries.","starter":"def expiring_reads(operations):\n    raise NotImplementedError\n","solution":"def expiring_reads(operations):\n    cache, out = {}, []\n    for op in operations:\n        kind, now, key = op[:3]\n        if kind == \"put\":\n            value, ttl = op[3:]\n            cache[key] = (value, now + ttl)\n        else:\n            entry = cache.get(key)\n            out.append(entry[0] if entry and now < entry[1] else None)\n    return out\n","examples":["expiring_reads([['put', 2, 'A', 3, 3], ['get', 4, 'A'], ['get', 5, 'A']]) → [3, None]","expiring_reads([['get', 0, 'B']]) → [None]"],"checks":6,"cases":[{"label":"exact expiration","args":[[["put",2,"A",3,3],["get",4,"A"],["get",5,"A"]]],"expected":[3,null]},{"label":"cold miss","args":[[["get",0,"B"]]],"expected":[null]},{"label":"empty","args":[[]],"expected":[]},{"label":"zero TTL","args":[[["put",1,"A",3,0],["get",1,"A"]]],"expected":[null]},{"label":"overwritten deadline","args":[[["put",2,"A",7,1],["put",2,"A",0,5],["get",3,"A"],["get",7,"A"]]],"expected":[0,null]},{"label":"independent keys","args":[[["put",0,"A",1,2],["put",0,"B",-1,5],["get",2,"A"],["get",2,"B"]]],"expected":[null,-1]}],"small":"If a write at second 2 lives for 3 seconds, check reads at 4 and 5."},"v14":{"id":"v14","base":"14","day":14,"slug":"longest_total","title":"Find the longest balanced span","function":"longest_total","contract":"Return the greatest length of a contiguous nonempty subarray whose sum is target. Readings and target are integers and may be negative. Return 0 when no span qualifies.","target":"Which position should you keep when a prefix sum repeats, and why?","hints":["Trace prefixes of [1, -1, 2]. Which zero gives the longer interval ending at the 2?","Look for a prefix boundary whose total is running − target. The earliest matching boundary gives the greatest width.","Seed first = {0: 0}. Enumerate end positions from 1, compare before insert, and use setdefault to keep the earliest position."],"why":"Subtracting prefix totals gives the sum between two boundaries. At each end, the earliest compatible boundary maximizes length. Overwriting the initial zero for [1, −1, 2] would shrink the length for target 2 from three to one.","cost":"Expected O(n) time and O(n) auxiliary space.","starter":"def longest_total(readings, target):\n    raise NotImplementedError\n","solution":"def longest_total(readings, target):\n    first = {0: 0}\n    best = running = 0\n    for end, x in enumerate(readings, 1):\n        running += x\n        if running - target in first:\n            best = max(best, end - first[running - target])\n        first.setdefault(running, end)\n    return best\n","examples":["longest_total([1, -1, 2], 2) → 3","longest_total([1, 2], 6) → 0"],"checks":6,"cases":[{"label":"repeated prefix","args":[[1,-1,2],2],"expected":3},{"label":"no solution","args":[[1,2],6],"expected":0},{"label":"empty","args":[[],0],"expected":0},{"label":"zeros","args":[[0,0,0],0],"expected":3},{"label":"negative target","args":[[3,-1,-2,9],-3],"expected":2},{"label":"internal answer","args":[[7,2,1,2,-1,5],4],"expected":4}],"small":"Trace prefixes of [1, -1, 2]. Which zero gives the longer interval ending at the 2?"},"v15":{"id":"v15","base":"15","day":14,"slug":"exposed_sides","title":"Measure the exposed boundary","function":"exposed_sides","contract":"A rectangular list of lists contains integer 0 and 1 cells. Return the total number of sides of 1 cells that touch a 0 or the outside of the grid. Count holes and separate components. A diagonal is never a side. Empty grids are valid.","target":"Why does each shared side reduce the count by two? Which neighbors do you need to inspect?","hints":["One isolated square contributes four edges. Two horizontally adjacent squares contribute six.","Add four per active cell, then subtract twice for each neighboring pair counted once.","Check only up and left with explicit bounds. These find all shared sides without revisiting a pair."],"why":"Each active square initially contributes all four sides. A shared side was counted once by each square, so subtract two. Inspecting up and left accounts for each pair once, including when a ring surrounds a hole.","cost":"O(rows × columns) time and O(1) working space.","starter":"def exposed_sides(grid):\n    raise NotImplementedError\n","solution":"def exposed_sides(grid):\n    total = 0\n    for r, row in enumerate(grid):\n        for c, active in enumerate(row):\n            if active:\n                total += 4\n                if r and grid[r - 1][c]:\n                    total -= 2\n                if c and row[c - 1]:\n                    total -= 2\n    return total\n","examples":["exposed_sides([[1, 1]]) → 6","exposed_sides([[1]]) → 4"],"checks":7,"cases":[{"label":"shared side","args":[[[1,1]]],"expected":6},{"label":"one cell","args":[[[1]]],"expected":4},{"label":"no rows","args":[[]],"expected":0},{"label":"empty row","args":[[[]]],"expected":0},{"label":"diagonal","args":[[[1,0],[0,1]]],"expected":8},{"label":"solid square","args":[[[1,1],[1,1]]],"expected":8},{"label":"hole","args":[[[1,1,1],[1,0,1],[1,1,1]]],"expected":16}],"small":"One isolated square contributes four edges. Two horizontally adjacent squares contribute six."},"v16":{"id":"v16","base":"16","day":17,"slug":"conflicts","title":"Report conflicting retries","function":"conflicts","contract":"Each event is [source, event_id, units] with string identifiers and nonnegative integer units. Compare every retry with the first units seen for that identity. Return [source, event_id] pairs that conflict, once each, in order of their first conflict. An identical retry does not conflict.","target":"What information must remain after you have added an event to the totals?","hints":["Trace one identity with units 4, 4, 7, 7. Which delivery first conflicts?","Map each composite identity to its original units. Track separately whether a conflict was already reported.","Use setdefault to keep the first payload, then compare it with this one. Append a pair to the output only on the first mismatch."],"why":"A seen set can recognize a replay but cannot distinguish its content. Preserving the original units detects a conflict even after many identical retries. A second set prevents repeated alerts while the output list keeps discovery order.","cost":"Expected O(n) time and O(u) space for u distinct identities.","starter":"def conflicts(events):\n    raise NotImplementedError\n","solution":"def conflicts(events):\n    initial, flagged, out = {}, set(), []\n    for source, event_id, units in events:\n        k = (source, event_id)\n        if initial.setdefault(k, units) != units and k not in flagged:\n            out.append([source, event_id])\n            flagged.add(k)\n    return out\n","examples":["conflicts([['A', '1', 4], ['A', '1', 7]]) → [['A', '1']]","conflicts([['X', 'z', 0], ['X', 'z', 0]]) → []"],"checks":7,"cases":[{"label":"one conflict","args":[[["A","1",4],["A","1",7]]],"expected":[["A","1"]]},{"label":"identical replay","args":[[["X","z",0],["X","z",0]]],"expected":[]},{"label":"empty","args":[[]],"expected":[]},{"label":"same ID at two sources","args":[[["A","1",4],["B","1",5]]],"expected":[]},{"label":"do not re-alert","args":[[["A","x",0],["A","x",3],["A","x",2],["A","x",0]]],"expected":[["A","x"]]},{"label":"first conflict order","args":[[["A","x",1],["B","y",2],["B","y",3],["A","x",0]]],"expected":[["B","y"],["A","x"]]},{"label":"conflicts at two sources with the same ID","args":[[["A","1",2],["B","1",3],["B","1",5],["A","1",4]]],"expected":[["B","1"],["A","1"]]}],"small":"Trace one identity with units 4, 4, 7, 7. Which delivery first conflicts?"},"v17":{"id":"v17","base":"17","day":18,"slug":"bounded_starts","title":"Budget for work as well as backoff","function":"bounded_starts","contract":"Return attempt start times. Use up to limit attempts, including the first at 0. Every attempt fails after duration seconds. It may start only if it can finish by deadline, inclusive. After a failure, wait min(base, cap), then double each wait up to cap. All arguments are integers. limit and deadline are nonnegative. base, cap and duration are positive.","target":"Which time should you compare with the deadline, and when does the next wait begin?","hints":["A two-second attempt at time 4 cannot meet a deadline of 5.","Verify the proposed finish before adding a start. Include both work time and backoff in the next start.","Use while len(out) < limit and t + duration ≤ deadline. Then add duration + gap to t and double the capped gap."],"why":"A start within the budget can still leave unfinished work. With duration two and a deadline of five, time four is already too late. Backoff begins after failure, so starting it at the previous start understates elapsed time.","cost":"O(a + 1) time and O(1) working space beyond the returned a start times.","starter":"def bounded_starts(limit, base, cap, duration, deadline):\n    raise NotImplementedError\n","solution":"def bounded_starts(limit, base, cap, duration, deadline):\n    out = []\n    t = 0\n    gap = min(base, cap)\n    while len(out) < limit and t + duration <= deadline:\n        out.append(t)\n        t += duration + gap\n        gap = min(2 * gap, cap)\n    return out\n","examples":["bounded_starts(4, 1, 4, 2, 5) → [0, 3]","bounded_starts(2, 1, 4, 3, 2) → []"],"checks":7,"cases":[{"label":"finishes exactly","args":[4,1,4,2,5],"expected":[0,3]},{"label":"no time","args":[2,1,4,3,2],"expected":[]},{"label":"no attempts","args":[0,2,8,1,100],"expected":[]},{"label":"short cap","args":[4,6,2,1,10],"expected":[0,3,6,9]},{"label":"work between gaps","args":[5,1,3,2,14],"expected":[0,3,7,12]},{"label":"start fits but finish does not","args":[2,2,5,2,5],"expected":[0]},{"label":"original only","args":[1,4,4,3,100],"expected":[0]}],"small":"A two-second attempt at time 4 cannot meet a deadline of 5."},"v18":{"id":"v18","base":"18","day":20,"slug":"contiguous_versions","title":"Wait for a contiguous release","function":"contiguous_versions","contract":"In this stricter rollout, every intermediate generation must be received. Each arrival is [device, generation] with a string device and a positive integer generation. Each device starts at 0. Keep out-of-order reports and ignore repeats. After every event, return that device’s highest complete prefix from 1, as one integer per arrival in a list.","target":"What does receiving 2 after 1, 3 and 4 let you release at once?","hints":["In [1, 3], receiving 3 does not prove that 2 exists. Keep it for later.","Track a frontier and a set of pending generations per device. Ignore generations at or below the frontier.","Add a future generation to its pending set. While current + 1 exists, remove that entry and advance. Append the frontier for this device."],"why":"A frontier certifies every generation through that value. A later delivery can close a gap and release several waiting generations. Starting at 1 with 3 and 4 pending, delivery of 2 moves the frontier all the way to 4.","cost":"Expected O(n) time and O(n) space. A pending value can be removed only once per device.","starter":"def contiguous_versions(arrivals):\n    raise NotImplementedError\n","solution":"def contiguous_versions(arrivals):\n    pending, ready, out = {}, {}, []\n    for device, version in arrivals:\n        waiting = pending.setdefault(device, set())\n        current = ready.get(device, 0)\n        if version > current:\n            waiting.add(version)\n        while current + 1 in waiting:\n            current += 1\n            waiting.remove(current)\n        ready[device] = current\n        out.append(current)\n    return out\n","examples":["contiguous_versions([['a', 2], ['a', 1]]) → [0, 2]","contiguous_versions([['x', 9]]) → [0]"],"checks":6,"cases":[{"label":"gap closes","args":[[["a",2],["a",1]]],"expected":[0,2]},{"label":"missing first","args":[[["x",9]]],"expected":[0]},{"label":"empty","args":[[]],"expected":[]},{"label":"duplicate before and after","args":[[["a",2],["a",2],["a",1],["a",1]]],"expected":[0,0,2,2]},{"label":"multi-release","args":[[["a",1],["a",3],["a",4],["a",2]]],"expected":[1,1,1,4]},{"label":"interleaved","args":[[["a",1],["b",2],["a",2],["b",1]]],"expected":[1,0,2,2]}],"small":"In [1, 3], receiving 3 does not prove that 2 exists. Keep it for later."},"v19":{"id":"v19","base":"19","day":27,"slug":"limited_capacity","title":"Fit a second batching limit","function":"limited_capacity","contract":"Keep positive integer sizes in order. Partition into at most slots nonempty batches with at most max_items items per batch. Both limits are positive integers. Return the smallest possible maximum batch sum. Return -1 if no capacity can satisfy the item limit, or 0 for an empty list.","target":"Why is the predicate still monotone with two limits? What if there are too many items for any capacity?","hints":["Can three items ever fit in one batch whose item limit is two?","Reject len(sizes) > slots × max_items. For a fixed capacity, add the longest prefix that meets both limits.","Binary-search from max(sizes) to sum(sizes). In the feasibility scan, start a new batch when count reaches max_items or the next load exceeds capacity."],"why":"Increasing capacity preserves every partition that was already legal. Greedily taking the longest legal prefix cannot leave more work than any shorter first batch. Repeating the argument minimizes the number of batches. An item-count shortfall cannot be repaired with capacity.","cost":"O(n log(S + 1)) time for total S, O(1) auxiliary space.","starter":"def limited_capacity(sizes, slots, max_items):\n    raise NotImplementedError\n","solution":"def limited_capacity(sizes, slots, max_items):\n    if not sizes:\n        return 0\n    if len(sizes) > slots * max_items:\n        return -1\n    low, high = max(sizes), sum(sizes)\n    while low < high:\n        mid = (low + high) // 2\n        load = count = 0\n        used = 1\n        for size in sizes:\n            if count == max_items or load + size > mid:\n                used += 1\n                load = count = 0\n            load += size\n            count += 1\n        if used <= slots:\n            high = mid\n        else:\n            low = mid + 1\n    return low\n","examples":["limited_capacity([8, 2, 1, 1], 2, 2) → 10","limited_capacity([1, 2, 1], 1, 2) → -1"],"checks":7,"cases":[{"label":"forced cut","args":[[8,2,1,1],2,2],"expected":10},{"label":"not enough item slots","args":[[1,2,1],1,2],"expected":-1},{"label":"empty","args":[[],1,1],"expected":0},{"label":"no item pressure","args":[[8,2,1,1],2,4],"expected":8},{"label":"singletons","args":[[1,7,2],4,1],"expected":7},{"label":"one slot","args":[[2,7,3],1,3],"expected":12},{"label":"keep arrival order","args":[[2,8,1,3],2,3],"expected":10}],"small":"Can three items ever fit in one batch whose item limit is two?"},"v20":{"id":"v20","base":"20","day":28,"slug":"moving_range","title":"Measure a moving range","function":"moving_range","contract":"For each complete window of k adjacent integer readings return its range, maximum minus minimum. Return an empty list for k ≤ 0 or k larger than the input. Aim for linear time.","target":"When is discarding an older candidate safe even if the readings are equal?","hints":["On [5, 5, 2] with k = 2, the second 5 must still be available after the first expires.","Keep deques of indices for increasing minima and decreasing maxima. Remove expired indices from the fronts.","Drop values ≥ the new reading from the minimum tail and ≤ it from the maximum tail. Append the index. Read each front when the window is full."],"why":"An equally good newer value stays in every future window that could still contain the older one. Removing the older copy is safe. Front indices provide the two extremes. Every item enters each deque once and leaves at most once.","cost":"O(n) time and O(k) auxiliary space for a valid width.","starter":"def moving_range(values, k):\n    raise NotImplementedError\n","solution":"from collections import deque\n\ndef moving_range(values, k):\n    if k <= 0 or k > len(values):\n        return []\n    lo, hi, out = deque(), deque(), []\n    for i, value in enumerate(values):\n        for q in (lo, hi):\n            while q and q[0] <= i - k:\n                q.popleft()\n        while lo and values[lo[-1]] >= value:\n            lo.pop()\n        while hi and values[hi[-1]] <= value:\n            hi.pop()\n        lo.append(i)\n        hi.append(i)\n        if i >= k - 1:\n            out.append(values[hi[0]] - values[lo[0]])\n    return out\n","examples":["moving_range([5, 5, 2], 2) → [0, 3]","moving_range([-7, -3, -9], 2) → [4, 6]"],"checks":9,"cases":[{"label":"equal maximum","args":[[5,5,2],2],"expected":[0,3]},{"label":"negative readings","args":[[-7,-3,-9],2],"expected":[4,6]},{"label":"expires","args":[[9,2,1],2],"expected":[7,1]},{"label":"whole input","args":[[3,8,1,7],4],"expected":[7]},{"label":"one per window","args":[[3,2],1],"expected":[0,0]},{"label":"too wide","args":[[1,2],3],"expected":[]},{"label":"zero","args":[[1],0],"expected":[]},{"label":"empty","args":[[],1],"expected":[]},{"label":"negative width","args":[[1,3],-1],"expected":[]}],"small":"On [5, 5, 2] with k = 2, the second 5 must still be available after the first expires."},"v21":{"id":"v21","base":"21","day":29,"slug":"quorum_times","title":"Wait for a timestamp quorum","function":"quorum_times","contract":"Each feed is a list of integer timestamps sorted in nondecreasing order. Return each timestamp reported by at least quorum distinct feeds, once in ascending order. A repeated timestamp within a single feed counts only once. quorum is a positive integer. Avoid storing all timestamps in a set.","target":"Why are repeated copies from one feed harmless if you order equal timestamps by feed index?","hints":["If only feed 0 reports 4 three times, can it satisfy a quorum of two?","Merge (time, feed_index, offset) with a min-heap. All copies of one timestamp from a given feed then arrive together.","Keep the previous time, most recent feed and number of distinct feeds at this time. Append only when a newly counted feed makes the count exactly quorum."],"why":"The next entry from one sorted feed cannot have an earlier time. Ties order by feed index, so a duplicate reinserted for this feed comes before any larger tied index. Count a change of feed once and emit only on crossing the quorum.","cost":"O(F + N log(F + 1)) time and O(F) extra space for F feeds and N total observations, plus output.","starter":"def quorum_times(feeds, quorum):\n    raise NotImplementedError\n","solution":"from heapq import heapify, heappop, heappush\n\ndef quorum_times(feeds, quorum):\n    heap = [(feed[0], i, 0) for i, feed in enumerate(feeds) if feed]\n    heapify(heap)\n    out = []\n    current = last_feed = None\n    count = 0\n    while heap:\n        t, i, j = heappop(heap)\n        if t != current:\n            current, last_feed, count = t, None, 0\n        if i != last_feed:\n            last_feed = i\n            count += 1\n            if count == quorum:\n                out.append(t)\n        if j + 1 < len(feeds[i]):\n            heappush(heap, (feeds[i][j + 1], i, j + 1))\n    return out\n","examples":["quorum_times([[1, 1, 2], [1, 3]], 2) → [1]","quorum_times([[3, 3, 3], []], 2) → []"],"checks":7,"cases":[{"label":"two agree","args":[[[1,1,2],[1,3]],2],"expected":[1]},{"label":"one feed repeats","args":[[[3,3,3],[]],2],"expected":[]},{"label":"one vote suffices","args":[[[1,1,1],[1,4],[],[-1,4]],1],"expected":[-1,1,4]},{"label":"empty","args":[[],1],"expected":[]},{"label":"third vote no second output","args":[[[4],[4],[4]],2],"expected":[4]},{"label":"threshold too high","args":[[[7],[7]],3],"expected":[]},{"label":"several times","args":[[[-2,-1,3],[-2,3,3],[-1,3]],2],"expected":[-2,-1,3]}],"small":"If only feed 0 reports 4 three times, can it satisfy a quorum of two?"}},"mockLabs":{"baseline":{"id":"baseline","title":"Count readings below ten","function":"below_ten","checks":5,"starter":"def below_ten(values):\n    raise NotImplementedError\n","solution":"def below_ten(values):\n    return sum(1 for x in values if x < 10)\n","contract":"Count the readings in values strictly below 10. Return zero for no readings.","cases":[{"label":"empty","args":[[]],"expected":0},{"label":"boundary","args":[[10]],"expected":0},{"label":"both sides","args":[[8,10,3]],"expected":2},{"label":"negative","args":[[-10,0,3,4,10,11]],"expected":4},{"label":"repeated lows","args":[[9,9,9]],"expected":3}]},"windows":{"id":"windows","title":"Balanced reporting windows","function":"count_windows","checks":7,"starter":"def count_windows(changes, target):\n    raise NotImplementedError\n","solution":"def count_windows(changes, target):\n    counts = {0: 1}\n    total = matches = 0\n    for change in changes:\n        total += change\n        matches += counts.get(total - target, 0)\n        counts[total] = counts.get(total, 0) + 1\n    return matches\n","contract":"Task A — Balanced reporting windows. Implement count_windows(changes, target). A reporting window is a nonempty contiguous slice of a list of integer changes. Return the number of windows whose sum equals target. Negative numbers and zeros are legal. For [2, -2, 2] and target 2, expect 3. The two single 2s and the whole list qualify. For [0, 0] and target 0, expect 3. For [] expect 0. Aim to handle 100,000 items without nested scans.","cases":[{"label":"whole and singles","args":[[2,-2,2],2],"expected":3},{"label":"zeros","args":[[0,0],0],"expected":3},{"label":"empty","args":[[],0],"expected":0},{"label":"negative target","args":[[3,-5,1],-4],"expected":1},{"label":"all positive","args":[[1,2,3,1,2],3],"expected":3},{"label":"zero target","args":[[1,-1,1,-1],0],"expected":4},{"label":"no solution","args":[[1],5],"expected":0}]},"area":{"id":"area","title":"Largest service area","function":"largest_area","checks":8,"starter":"def largest_area(grid):\n    raise NotImplementedError\n","solution":"def largest_area(grid):\n    if not grid or not grid[0]:\n        return 0\n    rows, cols = len(grid), len(grid[0])\n    seen = set()\n    largest = 0\n    for row in range(rows):\n        for col in range(cols):\n            if grid[row][col] != \"1\" or (row, col) in seen:\n                continue\n            stack = [(row, col)]\n            seen.add((row, col))\n            size = 0\n            while stack:\n                r, c = stack.pop()\n                size += 1\n                for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n                    nr, nc = r + dr, c + dc\n                    if 0 <= nr < rows and 0 <= nc < cols:\n                        cell = (nr, nc)\n                        if grid[nr][nc] == \"1\" and cell not in seen:\n                            seen.add(cell)\n                            stack.append(cell)\n            largest = max(largest, size)\n    return largest\n","contract":"Task B — Largest service area. Implement largest_area(grid) for a rectangular list of strings containing \"1\" and \"0\". Neighboring 1 cells belong to the same area when they share an edge. Return the largest area size and preserve the input. For [\"1100\", \"0101\", \"0011\"], expect 3. The top-left group and lower-right group each contain three cells. For [\"10\", \"01\"], expect 1. For an empty grid or a grid with no 1s, expect 0. Avoid recursion-depth failures on a long thin area.","cases":[{"label":"two islands","args":[["1100","0101","0011"]],"expected":3},{"label":"diagonal","args":[["10","01"]],"expected":1},{"label":"none","args":[["000"]],"expected":0},{"label":"thin","args":[["11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111"]],"expected":2000},{"label":"empty","args":[[]],"expected":0},{"label":"no columns","args":[["",""]],"expected":0},{"label":"one component","args":[["111","101","111"]],"expected":8},{"label":"largest comes last","args":[["1011","0011"]],"expected":4}]},"quiet":{"id":"quiet","title":"First quiet minute","function":"first_quiet","checks":8,"starter":"def first_quiet(busy, h, width):\n    raise NotImplementedError\n","solution":"from collections import Counter\n\ndef first_quiet(busy, h, width):\n    start = 0\n    for minute in sorted(m for m in busy if 0 <= m < h):\n        if minute - start >= width:\n            return start\n        start = minute + 1\n    return start if h - start >= width else None\n","contract":"Problem A · First quiet minute. A monitor records integer minutes when a channel was busy. The list can contain duplicates, arrive out of order, and have entries outside the monitoring period. For a nonnegative integer horizon h , the period consists of minutes 0 through h-1 . Return the earliest start of width consecutive quiet minutes entirely inside the period, or None if there is no such run. Assume width >= 1 , up to 100,000 records and a horizon as large as one trillion. For busy = [6, 2, -1, 1, 2], h = 9, width = 3 , the answer is 3 . With busy = [], h = 3, width = 3 , the answer is 0 . Before coding, explain what would happen if you allocated one entry per minute.","cases":[{"label":"duplicates and outside","args":[[6,2,-1,1,2],9,3],"expected":3},{"label":"empty exact","args":[[],3,3],"expected":0},{"label":"no room","args":[[],2,3],"expected":null},{"label":"all busy","args":[[0,1,2],3,1],"expected":null},{"label":"last gap","args":[[0,2,1],9,6],"expected":3},{"label":"zero horizon","args":[[],0,1],"expected":null},{"label":"huge sparse horizon","args":[[2,1,0],1000000000000,10000000000],"expected":3},{"label":"earliest tie","args":[[2,5],9,2],"expected":0}]},"pool":{"id":"pool","title":"Smallest compatible relay pool","function":"smallest_pool","checks":8,"starter":"def smallest_pool(relays, needed):\n    raise NotImplementedError\n","solution":"from collections import Counter\n\ndef smallest_pool(relays, needed):\n    if not needed:\n        return (0, 0)\n    remaining = Counter(needed)\n    missing = len(needed)\n    left = 0\n    best = None\n    for right, name in enumerate(relays):\n        if name in remaining:\n            if remaining[name] > 0:\n                missing -= 1\n            remaining[name] -= 1\n        while missing == 0:\n            end = right + 1\n            if best is None or end - left < best[1] - best[0]:\n                best = (left, end)\n            outgoing = relays[left]\n            left += 1\n            if outgoing in remaining:\n                remaining[outgoing] += 1\n                if remaining[outgoing] > 0:\n                    missing += 1\n    return best\n","contract":"Problem B · Smallest compatible relay pool. A planner leases one contiguous slice of an ordered list of relay capabilities. Each relay offers one capability, represented by a string. Given a list needed, find the shortest slice containing every needed capability with its requested multiplicity. Return two plain integer positions as a tuple (start, end) with end excluded, or None. Booleans do not count as positions for this task. Break ties by earliest start. Use None if impossible and (0, 0) if nothing is required. Lists can each contain up to 100,000 entries. For relays = [\"X\",\"A\",\"C\",\"A\",\"B\",\"A\"], needed = [\"A\",\"A\",\"B\"], return (3, 6). For [\"B\",\"A\",\"B\"], [\"A\",\"B\"], return (0, 2). State why counting distinct names alone could give a wrong answer.","cases":[{"label":"multiplicity","args":[["X","A","C","A","B","A"],["A","A","B"]],"expected":[3,6]},{"label":"tie","args":[["B","A","B"],["A","B"]],"expected":[0,2]},{"label":"empty need","args":[["A"],[]],"expected":[0,0]},{"label":"missing","args":[["A"],["B"]],"expected":null},{"label":"duplicate missing","args":[["R"],["R","R"]],"expected":null},{"label":"extra copy","args":[["C","A","A","A","B","B"],["A","B"]],"expected":[3,5]},{"label":"irrelevant names","args":[["P","Q","R","S"],["S"]],"expected":[3,4]},{"label":"no relays","args":[[],["K"]],"expected":null}]},"budget":{"id":"budget","title":"First over-budget event","function":"first_over_budget","checks":7,"starter":"def first_over_budget(events, width, budget):\n    raise NotImplementedError\n","solution":"from collections import deque\n\ndef first_over_budget(events, width, budget):\n    active = deque()\n    total = 0\n    for index, (second, size) in enumerate(events):\n        while active and active[0][0] <= second - width:\n            total -= active.popleft()[1]\n        active.append((second, size))\n        total += size\n        if total > budget:\n            return index\n    return None\n","contract":"The input is a list of (second, bytes_received) tuples already sorted by nondecreasing integer second. Bytes are nonnegative. After processing each event, sum the bytes in the trailing width seconds including that event. At second t, include seconds from t-width+1 through t. Return the index of the first event whose sum strictly exceeds budget, or None. Assume width is positive and budget nonnegative. For [(1,4),(2,3),(4,5),(4,2)], width 3 and budget 8, return index 3. Before running code, explain why event 2 leaves the sum exactly at 8.","cases":[{"label":"two events same time","args":[[[1,4],[2,3],[4,5],[4,2]],3,8],"expected":3},{"label":"strict","args":[[[0,5]],1,5],"expected":null},{"label":"single","args":[[[1,6]],5,5],"expected":0},{"label":"empty","args":[[],2,0],"expected":null},{"label":"exact expiration","args":[[[0,4],[3,2]],3,4],"expected":null},{"label":"zero bytes","args":[[[1,0],[1,0],[2,1]],1,0],"expected":2},{"label":"wide gap","args":[[[2,5],[3,1],[500,6]],10,6],"expected":null}]},"plan":{"id":"plan","title":"Station update planner","function":"plan_updates","checks":7,"starter":"def plan_updates(names, dependencies):\n    raise NotImplementedError\n","solution":"import heapq\n\ndef plan_updates(names, dependencies):\n    children = {name: set() for name in names}\n    incoming = {name: 0 for name in names}\n    for parent, child in dependencies:\n        if child not in children[parent]:\n            children[parent].add(child)\n            incoming[child] += 1\n    ready = [name for name in names if incoming[name] == 0]\n    heapq.heapify(ready)\n    result = []\n    while ready:\n        parent = heapq.heappop(ready)\n        result.append(parent)\n        for child in children[parent]:\n            incoming[child] -= 1\n            if incoming[child] == 0:\n                heapq.heappush(ready, child)\n    return result if len(result) == len(names) else None\n","contract":"A deployment contains uniquely named components. Dependencies are a list of (parent, child) tuples. Each tuple requires the parent first. All pairs reference known names, and duplicate pairs mean the same requirement. Return the lexicographically smallest valid list of component names, or None for a cycle. For names [\"scanner\",\"radio\",\"clock\"] and dependencies [(\"clock\",\"radio\")], expect [\"clock\",\"radio\",\"scanner\"]. An empty deployment returns [].","cases":[{"label":"newly eligible smaller","args":[["scanner","radio","clock"],[["clock","radio"]]],"expected":["clock","radio","scanner"]},{"label":"empty","args":[[],[]],"expected":[]},{"label":"cycle","args":[["a","b"],[["a","b"],["b","a"]]],"expected":null},{"label":"duplicate edge","args":[["z","y","a"],[["a","y"],["a","y"]]],"expected":["a","y","z"]},{"label":"isolated","args":[["c","b","a"],[]],"expected":["a","b","c"]},{"label":"self","args":[["x"],[["x","x"]]],"expected":null},{"label":"chain","args":[["y","x","z"],[["z","y"],["y","x"]]],"expected":["z","y","x"]}]},"gate":{"id":"gate","title":"Per-station alert gate","function":"AlertGate","checks":6,"starter":"class AlertGate:\n    def __init__(self, cooldown):\n        raise NotImplementedError\n\n    def allow(self, station, second):\n        raise NotImplementedError\n","solution":"class AlertGate:\n    def __init__(self, cooldown):\n        if cooldown <= 0:\n            raise ValueError(\"cooldown must be positive\")\n        self.cooldown = cooldown\n        self.last_allowed = {}\n\n    def allow(self, station, second):\n        last = self.last_allowed.get(station)\n        if last is not None and second - last < self.cooldown:\n            return False\n        self.last_allowed[station] = second\n        return True\n","contract":"Implement AlertGate(cooldown) with allow(station, second) . The first event for a station is allowed. Later events are allowed at least cooldown seconds after its last allowed event. Suppressed calls do not restart the interval. Cooldown is a positive integer. Calls for each station arrive in nondecreasing order, and stations are independent. With cooldown 5, A@10, A@12, B@12, A@15 produces True, False, True, True . Explain what your class promises before implementing it.","cases":[{"label":"independent","args":[5,[["A",10],["A",12],["B",12],["A",15]]],"expected":[true,false,true,true]},{"label":"equality","args":[1,[["A",0],["A",1]]],"expected":[true,true]},{"label":"no calls","args":[2,[]],"expected":[]},{"label":"duplicate timestamp","args":[2,[["B",2],["B",2],["B",4]]],"expected":[true,false,true]},{"label":"suppressed does not reset","args":[8,[["Q",0],["Q",7],["Q",8],["Q",12]]],"expected":[true,false,true,false]},{"label":"stations interleave","args":[3,[["a",5],["b",1],["a",9],["b",2]]],"expected":[true,true,true,false]}]}},"principles":[["Customer Obsession","When did observing a user change your plan?","Original assumption, observation, changed behavior"],["Ownership","What unresolved problem crossed your team's boundary?","Your action, partner, long-term owner"],["Invent and Simplify","What step or dependency did you remove?","Before-and-after workflow, remaining constraint"],["Are Right, A Lot","When did contrary evidence improve your judgment?","Initial prediction, dissenting view, revised decision"],["Learn and Be Curious","What unfamiliar subject changed your implementation?","Learning method, experiment, applied result"],["Hire and Develop the Best","How did you help someone do harder work independently?","Their goal, your feedback, what they later owned"],["Insist on the Highest Standards","Which recurring defect did you prevent?","Root cause, prevention check, later observation"],["Think Big","What longer-term opportunity changed a small project?","Customer benefit, first feasible milestone"],["Bias for Action","What reversible decision did you make with incomplete information?","Uncertainty, risk limit, reversal condition"],["Frugality","What did you achieve under a real resource limit?","Constraint, alternatives, resulting trade-off"],["Earn Trust","When did you disclose a mistake or unwelcome finding?","Timely disclosure, repair, recipient's response"],["Dive Deep","When did a summary metric hide a problem?","Segmented data, competing hypothesis, verification"],["Have Backbone; Disagree and Commit","When did you challenge a decision and then help deliver it?","Your evidence, decision owner, your work afterward"],["Deliver Results","What outcome did you protect when delivery slipped?","Essential scope, cuts, observed outcome"],["Strive to be Earth’s Best Employer","What made it easier or healthier for others to contribute?","Barrier, affected people, their feedback"],["Success and Scale Bring Broad Responsibility","Who beyond the immediate user would bear a cost?","Affected group, consequence, mitigation"]],"quick":[["A battery reads exactly 20%. Below 20 is low. At 80 or above it is high. What should Python return?",["low","normal","high"],1,"The low range ends at 19. Try 19, 20, 79 and 80 before you code."],["H means healthy. D breaks the run. What is the longest healthy run in HHDHHH?",["2","5","3"],2,"Reset the current length at D. Keep the best length separately so the last run still counts."],["The station IDs arrive A, B, B, A. Which ID repeats first?",["A","B","Neither"],1,"The second B arrives before the second A. Check the set of earlier IDs before inserting the current one."],["How long is the longest uninterrupted stretch with at most two IDs in A, B, A, C, C?",["3","4","5"],0,"A B A and A C C both work. Every four-item stretch contains three distinct IDs."],["Starts are [2, 5, 5, 11]. What is the first zero-based index with a start at least 5?",["2","3","1"],2,"Keep the leftmost possible match. A match in the middle can still have an equal neighbor to its left."],["The parser has read ([. What must close next?",[")","]","Either"],1,"A stack closes the most recently opened bracket first."],["The window reads A B B A C. What is the longest stretch with no repeats?",["3","4","2"],0,"B A C works. When the old A reappears, moving the left edge backward would bring a second B back."],["A tree has root 4 and children 2 and 8. What is the second level in left-to-right order?",["[4, 2]","[2, 8]","[8, 4]"],1,"Finish the current level before processing the children you just discovered."],["A reaches B and C. B reaches D. D and C each reach F. What is the fewest hops from A to F?",["1","3","2"],2,"A → C → F takes two edges. A queue visits nearer nodes first when all hops have equal cost."],["Every deployment needs A before B and B before A. What can start?",["Neither","A","B"],0,"Both tasks still have an unmet dependency. A cycle blocks the deployment."],["Keep the two largest readings from 12, 14, 9, 14. Duplicates count. Which survive?",["12 and 14","9 and 14","14 and 14"],2,"Keep two samples, including ties. A small min-heap exposes the weakest survivor."],["Packets come in sizes 1, 3 and 4. What is the fewest packets that total 6?",["3","2","1"],1,"Two threes beat 4 + 1 + 1. A local choice can miss the best combination."],["A cache holds two keys. Add A, add B, read A, then add C. Which key is least recently used when C arrives?",["B","A","C"],0,"The read refreshed A. A cache has to track access order as well as the stored values."],["How many nonempty contiguous slices of [0, 0, 1] add up to zero?",["1","2","3"],2,"Each zero works alone and the two zeros work together. Repeated prefix totals matter."],["1,200 reports arrive every second. How many queue during a five-minute processing outage?",["6,000","360,000","72,000"],1,"Five minutes is 300 seconds. Multiply 1,200 by 300. After restart, new arrivals still consume capacity."],["Stations A and B can both send report 4. What identifies one report across retries?",["Station and sequence","Sequence alone","Arrival time"],0,"A/4 and B/4 are independent. A retry of A/4 keeps its identity even when its arrival time changes."],["A worker commits a report, then loses the reply. The same report arrives again. What should the receiver do?",["Write another row","Delete both copies","Recognize the replay"],2,"Check the stable report identity and contents. The first write may already be durable."],["A request has 300 ms left. A retry needs 250 ms plus a 100 ms wait. Does it fit?",["Yes","No","Only on a cache hit"],1,"The planned retry costs 350 ms. A retry policy has to honor the caller’s remaining budget."],["A status dashboard shows an old value. Which extra fact makes its freshness visible?",["Last observation time","Total station count","Database size"],0,"Show the age of the observation. Compare it with ingestion lag to distinguish a quiet station from a slow pipeline."],["A device is on generation 5. You need to restore the software from generation 3. Which command preserves ordering?",["Resend generation 3","Reuse generation 5","Issue generation 6 with the old software"],2,"The command sequence advances even when the selected software goes back."],["A burst needs 5,700 notifications accepted within 60 seconds. One provider accepts 80 per second. Can it keep up?",["Yes","No","Exactly"],1,"Its best case is 4,800 in a minute. You need at least 95 per second before allowing for failures."],["Which detail would help an interviewer understand your ownership?",["A decision I made and the evidence","The project name","How busy the team was"],0,"Separate your decision from the team’s work. Use a result you can defend under follow-up."],["You say reliability improved. The interviewer asks how you know. What comes next?",["An estimate you cannot verify","A real before-and-after observation","A list of tools"],1,"Use the evidence you have. If you did not measure the change, state that limit."],["A rollout doubles queue age. Retries are rising. What is a reversible first step?",["Double retries","Clear the queue","Pause expansion and compare versions"],2,"Limit exposure while checking version-specific impact. Decide on rollback from evidence."],["The role emphasizes reconnect bursts. Which experiment best matches it?",["Replay a backlog while new reports arrive","Time an empty request","Sort a tiny list"],0,"Measure the drain rate, duplicate effects and the delay visible to customers."],["A five-second alert cooldown allows A at 10 and suppresses A at 12. The cooldown starts only on accepted alerts. Is A allowed at 15?",["No","Yes","Only at 17"],1,"The suppressed call never restarts the interval. Equality at 15 is allowed."],["You have two coding prompts and one 90-minute block. Which opening protects time for both?",["Start optimizing the first","Read the solutions","Scan both and reserve test time"],2,"Start with the clearer contract. Set a point to switch if progress stalls."],["Your design works on the happy path. What is the best way to pressure-test it?",["Lose an acknowledgment and trace the retry","Add more boxes","Repeat the requirements"],0,"Name what was committed, what the caller knows, and which operation can safely repeat."],["You missed an equality boundary in a mock. Which practice gives fresh evidence?",["Reread the answer","Solve a new boundary case from scratch","Replay the exact answer"],1,"A changed input tests whether the repair transfers. Record the first error and its smallest counterexample."],["What is the strongest evidence that a pattern is interview-ready?",["A perfect streak","Recognizing a familiar solution","Solving and explaining a fresh variant unaided"],2,"Keep the test, the explanation and a note about any help. A weak area is a specific next practice task."]],"sheets":[["The job I am targeting",["Job title, job ID, team, location and posting link","Responsibilities I want to take on","Interview language, round format and team focus confirmed by","Three responsibilities, and the concrete experience or gap I have for each","A question about the customer, team or engineering work that this description leaves open"]],["My baseline",["Predict the result of the three opening questions in the reader","What did I write and run without help?","Which part do I want to repeat on Day 7?","Hours I can actually reserve for the four weeks"]],["Daily practice record (duplicate for each day)",["Day and topic","From memory, what was yesterday's idea?","Problem and predicted output for my smallest example","Baseline approach; what information is repeated or lost?","My invariant or contract","Tests: normal case, smallest valid input, adversarial case, expected result","Result, complexity and bottleneck","Which hint did I open? Where did my reasoning first diverge?","Tomorrow's fresh input or variant"]],["Design interview sheet",["User and one concrete action","Main operations, out-of-scope items, assumptions to confirm","Success metric with percentile or measurement window","Back-of-the-envelope load and storage (show units)","API fields and return/error behavior","Keys, indexes and invariants","Trace one request from the caller through durable state and back","Failure injection; what user sees; how service recovers","Design I declined for now, its benefit, and when I would choose it","Follow-up question from my practice partner"]],["Behavioral story card (copy 6–8 times)",["Title, date, setting, people affected, and relevant principle","Situation and the constraint that made this difficult","Task I personally owned","Actions I took, with rationale and one alternative","How I involved, credited, persuaded or learned from others","What I measured or observed; if reconstructed, how","What failed or surprised me and what I changed afterward","Truthful answers to “What exactly did you do?” and “How do you know?”","Which other story provides different evidence for this principle?"]],["Score a rehearsal",["Date, problem(s), partner/solo and time actually used","Score under the rubric printed in the lesson","Evidence for each claimed point","Could I reproduce the hardest part from a blank page?","The first error, its smallest reproducing case, and a specific correction","Retest date and a genuinely fresh task","Result on retest"]],["Evening before and after",["Time zone, interview slots and where to find the invitation. Keep meeting links and contact details private.","Language and tools allowed by the invitation","Two real questions I want the team to answer","One sentence about what I want to build for their customers","After the conversation: observed strengths, open question, follow-up, practice target"]]],"variations":[["A battery used to be low below 20. The rule changes to “20 or below is low.” Which single integer exposes the old bug?","20 now has to return low. The results at 19 and 21 stay the same. One boundary test distinguishes the two rules."],["Change the last H in HHDHHH to D. What should the longest run be now? What does a program that returns only the current run say?","HHDHHD has a best run of 2. The current run ends at 0. Keep a separate maximum so a failure at the end cannot erase the best run."],["You now need the earliest original position of an ID that appears again. For A, B, B, A, does B still win?","A wins at index 0. Keep the first position for each ID and minimize that position on repeat. You cannot stop at the second B."],["The limit drops from two distinct IDs to one in A, B, A, C, C. Where is the longest legal window?","The last two Cs give a length of 2. Decrement counts when moving the left edge and remove an ID when its count reaches zero."],["The contact must start strictly after 5. Which index works in [2, 5, 5, 11]?","Index 3. Advance past every value equal to 5. In Python, bisect_right gives this boundary."],["Byte counts opening and closing brackets and says ([)] is balanced. Where does its reasoning break?","The third character closes a parenthesis while a square bracket is on top. Counts miss nesting order. A stack exposes the mismatch."],["For A, B, B, A, C, return the start index as well as the best length. What must the algorithm remember?","The best span starts at index 2 and has length 3. Save the left edge when you improve the best length. For an earliest-start tie keep the original best."],["Root 4 has two children, 2 and 8. Node 2 has a child, but node 8 is a leaf. What is the fewest edges from root 4 to any leaf?","Only one edge. A breadth-first walk reaches 8 on the first level below the root. A left-first depth-first walk may find a deeper leaf first."],["One route takes two hops of 30 ms. Another takes three hops of 5 ms. Which route should a latency-sensitive service choose?","The three-hop route takes 15 ms versus 60 ms. BFS minimizes hop count. For varying nonnegative times, use Dijkstra to minimize total time."],["A and B require each other. Now add an unrelated task C. Can the whole deployment finish?","C can run, but A and B are still blocked. Compare processed tasks with the total before declaring success."],["The two largest readings must now be distinct. What survives from 12, 14, 9, 14?","14 and 12. Deduplicate qualifying values. If using a bounded heap, keep a set of heap members and remove an ID on eviction."],["You may use each packet size only once. Can you still make 6 from 1, 3 and 4?","No. The previous solution reused 3. For a one-use-per-item dynamic program, update target amounts in descending order so the same item cannot contribute twice."],["Remove the read of A. You add A, B and then C to a two-key LRU cache. Which key goes?","A. Without a read, A is still the least recently used key when C arrives. Compare that with adding A and B, reading A, then adding C. The read makes A recent, so B goes instead."],["Change [0, 0, 1] to [1, -1, 0]. Which nonempty slices sum to zero?","[1, -1], the last [0], and the full array. Negative values mean the sum can fall when the window grows. Prefix frequencies still work."],["The queue has 360,000 waiting. Processing restarts at 2,000 per second and 1,200 per second still arrive. How long until empty?","Spare capacity is 800 per second. Divide 360,000 by 800 to get 450 seconds, or 7 minutes 30 seconds."],["The station resets its sequence number to zero after every reboot. What could go wrong with (station, sequence)?","A new report can collide with an old one. Include a persistent boot identifier or epoch in the key, or keep a sequence that survives restarts. A retry must retain the original identity."],["A second message has the same identity as the first but a different status. Should you silently acknowledge a replay?","For the station inbox, reject conflicting contents and preserve the first valid value. An exact retry and a conflicting write need separate treatment."],["The retry fits the deadline now, but it creates a billable order. What else must be true?","Reusing a stable request key must protect the side effect, including after a lost reply. A time budget alone cannot prevent charging twice."],["Every station appears stale at once. Which observation would separate a network outage from a delayed pipeline?","Compare the age and volume of freshly received messages at ingress with the age of updates reaching the dashboard. Growing downstream lag with healthy ingress points to the pipeline."],["The device receives the same generation number with a different software digest. What should happen?","Treat that as a conflict. Do not silently change what an existing generation means. Preserve the applied version and investigate the mismatch."],["The provider halves its quota to 40 per second. What minimum time does it now need to accept 5,700 messages?","5,700 ÷ 40 is 142.5 seconds at full rate. A 60-second promise needs extra capacity, a smaller eligible group or a changed objective."],["Your strongest example was a team effort. How would you make your decision visible while giving the team credit?","Name the shared goal, one decision you owned, the alternative you weighed and the teammate who influenced it. Give a result you personally observed."],["The interviewer asks for a percentage you never measured. What do you say?","Acknowledge the gap. Share an observable comparison you can support, then describe the metric you would collect next time."],["The release caused a data-format change, so rollback might corrupt new records. What do you do first?","Pause further rollout. Limit exposure, check compatibility and protect existing writes. Choose a tested rollback or forward fix based on that evidence."],["The team now prioritizes embedded devices with little memory. Which constraint changes your reconnect test?","Bound the buffer, define what happens when it fills and measure peak memory and drops during reconnect. Discuss which reports can safely be delayed or combined."],["The cooldown is per station. A reports at 10, B reports at 12 and A reports at 15. Which get through with a five-second cooldown?","All three. B has its own state. A reaches the boundary exactly at 15. A single global timestamp would incorrectly couple unrelated stations."],["You reserved ten minutes to test both solutions. Both run on the examples. What do you test before submitting?","Use the actual contracts. Try an exact boundary and a missing answer for each problem. Check return types, large-input cost and any assumptions about duplicates."],["Two workers read the same old timestamp and both allow an alert. Which promise did the single-process design lose?","The check and update are no longer one decision. Use a conditional write or serialize work per station, then test simultaneous attempts for that station."],["Your code was correct but you ran out of time explaining it. How would you rehearse the repair?","Take a new problem. State the contract, invariant and cost before coding. Set an early checkpoint for a runnable baseline and leave time for a boundary test and spoken summary."],["You solved it from memory but freeze when the return value changes. What is the most useful next practice?","Name the state that supports the old answer, decide what extra information the new answer needs, and implement a fresh variation from a blank file."]],"licenses":{"dm-sans":"Copyright 2014 The DM Sans Project Authors (https://github.com/googlefonts/dm-fonts) DMSans-Italic[opsz,wght].ttf: Copyright 2014 The DM Sans Project Authors (https://github.com/googlefonts/dm-fonts)\n\nThis Font Software is licensed under the SIL Open Font License, Version 1.1.\nThis license is copied below, and is also available with a FAQ at:\nhttp://scripts.sil.org/OFL\n\n\n-----------------------------------------------------------\nSIL OPEN FONT LICENSE Version 1.1 - 26 February 2007\n-----------------------------------------------------------\n\nPREAMBLE\nThe goals of the Open Font License (OFL) are to stimulate worldwide\ndevelopment of collaborative font projects, to support the font creation\nefforts of academic and linguistic communities, and to provide a free and\nopen framework in which fonts may be shared and improved in partnership\nwith others.\n\nThe OFL allows the licensed fonts to be used, studied, modified and\nredistributed freely as long as they are not sold by themselves. The\nfonts, including any derivative works, can be bundled, embedded,\nredistributed and/or sold with any software provided that any reserved\nnames are not used by derivative works. The fonts and derivatives,\nhowever, cannot be released under any other type of license. The\nrequirement for fonts to remain under this license does not apply\nto any document created using the fonts or their derivatives.\n\nDEFINITIONS\n\"Font Software\" refers to the set of files released by the Copyright\nHolder(s) under this license and clearly marked as such. This may\ninclude source files, build scripts and documentation.\n\n\"Reserved Font Name\" refers to any names specified as such after the\ncopyright statement(s).\n\n\"Original Version\" refers to the collection of Font Software components as\ndistributed by the Copyright Holder(s).\n\n\"Modified Version\" refers to any derivative made by adding to, deleting,\nor substituting -- in part or in whole -- any of the components of the\nOriginal Version, by changing formats or by porting the Font Software to a\nnew environment.\n\n\"Author\" refers to any designer, engineer, programmer, technical\nwriter or other person who contributed to the Font Software.\n\nPERMISSION & CONDITIONS\nPermission is hereby granted, free of charge, to any person obtaining\na copy of the Font Software, to use, study, copy, merge, embed, modify,\nredistribute, and sell modified and unmodified copies of the Font\nSoftware, subject to the following conditions:\n\n1) Neither the Font Software nor any of its individual components,\nin Original or Modified Versions, may be sold by itself.\n\n2) Original or Modified Versions of the Font Software may be bundled,\nredistributed and/or sold with any software, provided that each copy\ncontains the above copyright notice and this license. These can be\nincluded either as stand-alone text files, human-readable headers or\nin the appropriate machine-readable metadata fields within text or\nbinary files as long as those fields can be easily viewed by the user.\n\n3) No Modified Version of the Font Software may use the Reserved Font\nName(s) unless explicit written permission is granted by the corresponding\nCopyright Holder. This restriction only applies to the primary font name as\npresented to the users.\n\n4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font\nSoftware shall not be used to promote, endorse or advertise any\nModified Version, except to acknowledge the contribution(s) of the\nCopyright Holder(s) and the Author(s) or with their explicit written\npermission.\n\n5) The Font Software, modified or unmodified, in part or in whole,\nmust be distributed entirely under this license, and must not be\ndistributed under any other license. The requirement for fonts to\nremain under this license does not apply to any document created\nusing the Font Software.\n\nTERMINATION\nThis license becomes null and void if any of the above conditions are\nnot met.\n\nDISCLAIMER\nTHE FONT SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND,\nEXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF\nMERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\nOF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE\nCOPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,\nINCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL\nDAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\nFROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM\nOTHER DEALINGS IN THE FONT SOFTWARE.\n","ibm-plex-mono":"Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-ThinItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-ExtraLight.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-ExtraLightItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Light.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-LightItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Regular.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Italic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Medium.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-MediumItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-SemiBold.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-SemiBoldItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Bold.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-BoldItalic.ttf: Copyright 2017 IBM Corp. All rights reserved.\n\nThis Font Software is licensed under the SIL Open Font License, Version 1.1.\nThis license is copied below, and is also available with a FAQ at:\nhttp://scripts.sil.org/OFL\n\n\n-----------------------------------------------------------\nSIL OPEN FONT LICENSE Version 1.1 - 26 February 2007\n-----------------------------------------------------------\n\nPREAMBLE\nThe goals of the Open Font License (OFL) are to stimulate worldwide\ndevelopment of collaborative font projects, to support the font creation\nefforts of academic and linguistic communities, and to provide a free and\nopen framework in which fonts may be shared and improved in partnership\nwith others.\n\nThe OFL allows the licensed fonts to be used, studied, modified and\nredistributed freely as long as they are not sold by themselves. The\nfonts, including any derivative works, can be bundled, embedded,\nredistributed and/or sold with any software provided that any reserved\nnames are not used by derivative works. The fonts and derivatives,\nhowever, cannot be released under any other type of license. The\nrequirement for fonts to remain under this license does not apply\nto any document created using the fonts or their derivatives.\n\nDEFINITIONS\n\"Font Software\" refers to the set of files released by the Copyright\nHolder(s) under this license and clearly marked as such. This may\ninclude source files, build scripts and documentation.\n\n\"Reserved Font Name\" refers to any names specified as such after the\ncopyright statement(s).\n\n\"Original Version\" refers to the collection of Font Software components as\ndistributed by the Copyright Holder(s).\n\n\"Modified Version\" refers to any derivative made by adding to, deleting,\nor substituting -- in part or in whole -- any of the components of the\nOriginal Version, by changing formats or by porting the Font Software to a\nnew environment.\n\n\"Author\" refers to any designer, engineer, programmer, technical\nwriter or other person who contributed to the Font Software.\n\nPERMISSION & CONDITIONS\nPermission is hereby granted, free of charge, to any person obtaining\na copy of the Font Software, to use, study, copy, merge, embed, modify,\nredistribute, and sell modified and unmodified copies of the Font\nSoftware, subject to the following conditions:\n\n1) Neither the Font Software nor any of its individual components,\nin Original or Modified Versions, may be sold by itself.\n\n2) Original or Modified Versions of the Font Software may be bundled,\nredistributed and/or sold with any software, provided that each copy\ncontains the above copyright notice and this license. These can be\nincluded either as stand-alone text files, human-readable headers or\nin the appropriate machine-readable metadata fields within text or\nbinary files as long as those fields can be easily viewed by the user.\n\n3) No Modified Version of the Font Software may use the Reserved Font\nName(s) unless explicit written permission is granted by the corresponding\nCopyright Holder. This restriction only applies to the primary font name as\npresented to the users.\n\n4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font\nSoftware shall not be used to promote, endorse or advertise any\nModified Version, except to acknowledge the contribution(s) of the\nCopyright Holder(s) and the Author(s) or with their explicit written\npermission.\n\n5) The Font Software, modified or unmodified, in part or in whole,\nmust be distributed entirely under this license, and must not be\ndistributed under any other license. The requirement for fonts to\nremain under this license does not apply to any document created\nusing the Font Software.\n\nTERMINATION\nThis license becomes null and void if any of the above conditions are\nnot met.\n\nDISCLAIMER\nTHE FONT SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND,\nEXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF\nMERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\nOF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE\nCOPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,\nINCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL\nDAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\nFROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM\nOTHER DEALINGS IN THE FONT SOFTWARE.\n","pyodide":"Mozilla Public License Version 2.0\n==================================\n\n1. Definitions\n--------------\n\n1.1. \"Contributor\"\n    means each individual or legal entity that creates, contributes to\n    the creation of, or owns Covered Software.\n\n1.2. \"Contributor Version\"\n    means the combination of the Contributions of others (if any) used\n    by a Contributor and that particular Contributor's Contribution.\n\n1.3. \"Contribution\"\n    means Covered Software of a particular Contributor.\n\n1.4. \"Covered Software\"\n    means Source Code Form to which the initial Contributor has attached\n    the notice in Exhibit A, the Executable Form of such Source Code\n    Form, and Modifications of such Source Code Form, in each case\n    including portions thereof.\n\n1.5. \"Incompatible With Secondary Licenses\"\n    means\n\n    (a) that the initial Contributor has attached the notice described\n        in Exhibit B to the Covered Software; or\n\n    (b) that the Covered Software was made available under the terms of\n        version 1.1 or earlier of the License, but not also under the\n        terms of a Secondary License.\n\n1.6. \"Executable Form\"\n    means any form of the work other than Source Code Form.\n\n1.7. \"Larger Work\"\n    means a work that combines Covered Software with other material, in\n    a separate file or files, that is not Covered Software.\n\n1.8. \"License\"\n    means this document.\n\n1.9. \"Licensable\"\n    means having the right to grant, to the maximum extent possible,\n    whether at the time of the initial grant or subsequently, any and\n    all of the rights conveyed by this License.\n\n1.10. \"Modifications\"\n    means any of the following:\n\n    (a) any file in Source Code Form that results from an addition to,\n        deletion from, or modification of the contents of Covered\n        Software; or\n\n    (b) any new file in Source Code Form that contains any Covered\n        Software.\n\n1.11. \"Patent Claims\" of a Contributor\n    means any patent claim(s), including without limitation, method,\n    process, and apparatus claims, in any patent Licensable by such\n    Contributor that would be infringed, but for the grant of the\n    License, by the making, using, selling, offering for sale, having\n    made, import, or transfer of either its Contributions or its\n    Contributor Version.\n\n1.12. \"Secondary License\"\n    means either the GNU General Public License, Version 2.0, the GNU\n    Lesser General Public License, Version 2.1, the GNU Affero General\n    Public License, Version 3.0, or any later versions of those\n    licenses.\n\n1.13. \"Source Code Form\"\n    means the form of the work preferred for making modifications.\n\n1.14. \"You\" (or \"Your\")\n    means an individual or a legal entity exercising rights under this\n    License. For legal entities, \"You\" includes any entity that\n    controls, is controlled by, or is under common control with You. For\n    purposes of this definition, \"control\" means (a) the power, direct\n    or indirect, to cause the direction or management of such entity,\n    whether by contract or otherwise, or (b) ownership of more than\n    fifty percent (50%) of the outstanding shares or beneficial\n    ownership of such entity.\n\n2. License Grants and Conditions\n--------------------------------\n\n2.1. Grants\n\nEach Contributor hereby grants You a world-wide, royalty-free,\nnon-exclusive license:\n\n(a) under intellectual property rights (other than patent or trademark)\n    Licensable by such Contributor to use, reproduce, make available,\n    modify, display, perform, distribute, and otherwise exploit its\n    Contributions, either on an unmodified basis, with Modifications, or\n    as part of a Larger Work; and\n\n(b) under Patent Claims of such Contributor to make, use, sell, offer\n    for sale, have made, import, and otherwise transfer either its\n    Contributions or its Contributor Version.\n\n2.2. Effective Date\n\nThe licenses granted in Section 2.1 with respect to any Contribution\nbecome effective for each Contribution on the date the Contributor first\ndistributes such Contribution.\n\n2.3. Limitations on Grant Scope\n\nThe licenses granted in this Section 2 are the only rights granted under\nthis License. No additional rights or licenses will be implied from the\ndistribution or licensing of Covered Software under this License.\nNotwithstanding Section 2.1(b) above, no patent license is granted by a\nContributor:\n\n(a) for any code that a Contributor has removed from Covered Software;\n    or\n\n(b) for infringements caused by: (i) Your and any other third party's\n    modifications of Covered Software, or (ii) the combination of its\n    Contributions with other software (except as part of its Contributor\n    Version); or\n\n(c) under Patent Claims infringed by Covered Software in the absence of\n    its Contributions.\n\nThis License does not grant any rights in the trademarks, service marks,\nor logos of any Contributor (except as may be necessary to comply with\nthe notice requirements in Section 3.4).\n\n2.4. Subsequent Licenses\n\nNo Contributor makes additional grants as a result of Your choice to\ndistribute the Covered Software under a subsequent version of this\nLicense (see Section 10.2) or under the terms of a Secondary License (if\npermitted under the terms of Section 3.3).\n\n2.5. Representation\n\nEach Contributor represents that the Contributor believes its\nContributions are its original creation(s) or it has sufficient rights\nto grant the rights to its Contributions conveyed by this License.\n\n2.6. Fair Use\n\nThis License is not intended to limit any rights You have under\napplicable copyright doctrines of fair use, fair dealing, or other\nequivalents.\n\n2.7. Conditions\n\nSections 3.1, 3.2, 3.3, and 3.4 are conditions of the licenses granted\nin Section 2.1.\n\n3. Responsibilities\n-------------------\n\n3.1. Distribution of Source Form\n\nAll distribution of Covered Software in Source Code Form, including any\nModifications that You create or to which You contribute, must be under\nthe terms of this License. You must inform recipients that the Source\nCode Form of the Covered Software is governed by the terms of this\nLicense, and how they can obtain a copy of this License. You may not\nattempt to alter or restrict the recipients' rights in the Source Code\nForm.\n\n3.2. Distribution of Executable Form\n\nIf You distribute Covered Software in Executable Form then:\n\n(a) such Covered Software must also be made available in Source Code\n    Form, as described in Section 3.1, and You must inform recipients of\n    the Executable Form how they can obtain a copy of such Source Code\n    Form by reasonable means in a timely manner, at a charge no more\n    than the cost of distribution to the recipient; and\n\n(b) You may distribute such Executable Form under the terms of this\n    License, or sublicense it under different terms, provided that the\n    license for the Executable Form does not attempt to limit or alter\n    the recipients' rights in the Source Code Form under this License.\n\n3.3. Distribution of a Larger Work\n\nYou may create and distribute a Larger Work under terms of Your choice,\nprovided that You also comply with the requirements of this License for\nthe Covered Software. If the Larger Work is a combination of Covered\nSoftware with a work governed by one or more Secondary Licenses, and the\nCovered Software is not Incompatible With Secondary Licenses, this\nLicense permits You to additionally distribute such Covered Software\nunder the terms of such Secondary License(s), so that the recipient of\nthe Larger Work may, at their option, further distribute the Covered\nSoftware under the terms of either this License or such Secondary\nLicense(s).\n\n3.4. Notices\n\nYou may not remove or alter the substance of any license notices\n(including copyright notices, patent notices, disclaimers of warranty,\nor limitations of liability) contained within the Source Code Form of\nthe Covered Software, except that You may alter any license notices to\nthe extent required to remedy known factual inaccuracies.\n\n3.5. Application of Additional Terms\n\nYou may choose to offer, and to charge a fee for, warranty, support,\nindemnity or liability obligations to one or more recipients of Covered\nSoftware. However, You may do so only on Your own behalf, and not on\nbehalf of any Contributor. You must make it absolutely clear that any\nsuch warranty, support, indemnity, or liability obligation is offered by\nYou alone, and You hereby agree to indemnify every Contributor for any\nliability incurred by such Contributor as a result of warranty, support,\nindemnity or liability terms You offer. You may include additional\ndisclaimers of warranty and limitations of liability specific to any\njurisdiction.\n\n4. Inability to Comply Due to Statute or Regulation\n---------------------------------------------------\n\nIf it is impossible for You to comply with any of the terms of this\nLicense with respect to some or all of the Covered Software due to\nstatute, judicial order, or regulation then You must: (a) comply with\nthe terms of this License to the maximum extent possible; and (b)\ndescribe the limitations and the code they affect. Such description must\nbe placed in a text file included with all distributions of the Covered\nSoftware under this License. Except to the extent prohibited by statute\nor regulation, such description must be sufficiently detailed for a\nrecipient of ordinary skill to be able to understand it.\n\n5. Termination\n--------------\n\n5.1. The rights granted under this License will terminate automatically\nif You fail to comply with any of its terms. However, if You become\ncompliant, then the rights granted under this License from a particular\nContributor are reinstated (a) provisionally, unless and until such\nContributor explicitly and finally terminates Your grants, and (b) on an\nongoing basis, if such Contributor fails to notify You of the\nnon-compliance by some reasonable means prior to 60 days after You have\ncome back into compliance. Moreover, Your grants from a particular\nContributor are reinstated on an ongoing basis if such Contributor\nnotifies You of the non-compliance by some reasonable means, this is the\nfirst time You have received notice of non-compliance with this License\nfrom such Contributor, and You become compliant prior to 30 days after\nYour receipt of the notice.\n\n5.2. If You initiate litigation against any entity by asserting a patent\ninfringement claim (excluding declaratory judgment actions,\ncounter-claims, and cross-claims) alleging that a Contributor Version\ndirectly or indirectly infringes any patent, then the rights granted to\nYou by any and all Contributors for the Covered Software under Section\n2.1 of this License shall terminate.\n\n5.3. In the event of termination under Sections 5.1 or 5.2 above, all\nend user license agreements (excluding distributors and resellers) which\nhave been validly granted by You or Your distributors under this License\nprior to termination shall survive termination.\n\n************************************************************************\n*                                                                      *\n*  6. Disclaimer of Warranty                                           *\n*  -------------------------                                           *\n*                                                                      *\n*  Covered Software is provided under this License on an \"as is\"       *\n*  basis, without warranty of any kind, either expressed, implied, or  *\n*  statutory, including, without limitation, warranties that the       *\n*  Covered Software is free of defects, merchantable, fit for a        *\n*  particular purpose or non-infringing. The entire risk as to the     *\n*  quality and performance of the Covered Software is with You.        *\n*  Should any Covered Software prove defective in any respect, You     *\n*  (not any Contributor) assume the cost of any necessary servicing,   *\n*  repair, or correction. This disclaimer of warranty constitutes an   *\n*  essential part of this License. No use of any Covered Software is   *\n*  authorized under this License except under this disclaimer.         *\n*                                                                      *\n************************************************************************\n\n************************************************************************\n*                                                                      *\n*  7. Limitation of Liability                                          *\n*  --------------------------                                          *\n*                                                                      *\n*  Under no circumstances and under no legal theory, whether tort      *\n*  (including negligence), contract, or otherwise, shall any           *\n*  Contributor, or anyone who distributes Covered Software as          *\n*  permitted above, be liable to You for any direct, indirect,         *\n*  special, incidental, or consequential damages of any character      *\n*  including, without limitation, damages for lost profits, loss of    *\n*  goodwill, work stoppage, computer failure or malfunction, or any    *\n*  and all other commercial damages or losses, even if such party      *\n*  shall have been informed of the possibility of such damages. This   *\n*  limitation of liability shall not apply to liability for death or   *\n*  personal injury resulting from such party's negligence to the       *\n*  extent applicable law prohibits such limitation. Some               *\n*  jurisdictions do not allow the exclusion or limitation of           *\n*  incidental or consequential damages, so this exclusion and          *\n*  limitation may not apply to You.                                    *\n*                                                                      *\n************************************************************************\n\n8. Litigation\n-------------\n\nAny litigation relating to this License may be brought only in the\ncourts of a jurisdiction where the defendant maintains its principal\nplace of business and such litigation shall be governed by laws of that\njurisdiction, without reference to its conflict-of-law provisions.\nNothing in this Section shall prevent a party's ability to bring\ncross-claims or counter-claims.\n\n9. Miscellaneous\n----------------\n\nThis License represents the complete agreement concerning the subject\nmatter hereof. If any provision of this License is held to be\nunenforceable, such provision shall be reformed only to the extent\nnecessary to make it enforceable. Any law or regulation which provides\nthat the language of a contract shall be construed against the drafter\nshall not be used to construe this License against a Contributor.\n\n10. Versions of the License\n---------------------------\n\n10.1. New Versions\n\nMozilla Foundation is the license steward. Except as provided in Section\n10.3, no one other than the license steward has the right to modify or\npublish new versions of this License. Each version will be given a\ndistinguishing version number.\n\n10.2. Effect of New Versions\n\nYou may distribute the Covered Software under the terms of the version\nof the License under which You originally received the Covered Software,\nor under the terms of any subsequent version published by the license\nsteward.\n\n10.3. Modified Versions\n\nIf you create software not governed by this License, and you want to\ncreate a new license for such software, you may create and use a\nmodified version of this License if you rename the license and remove\nany references to the name of the license steward (except to note that\nsuch modified license differs from this License).\n\n10.4. Distributing Source Code Form that is Incompatible With Secondary\nLicenses\n\nIf You choose to distribute Source Code Form that is Incompatible With\nSecondary Licenses under the terms of this version of the License, the\nnotice described in Exhibit B of this License must be attached.\n\nExhibit A - Source Code Form License Notice\n-------------------------------------------\n\n  This Source Code Form is subject to the terms of the Mozilla Public\n  License, v. 2.0. If a copy of the MPL was not distributed with this\n  file, You can obtain one at http://mozilla.org/MPL/2.0/.\n\nIf it is not possible or desirable to put the notice in a particular\nfile, then You may include the notice in a location (such as a LICENSE\nfile in a relevant directory) where a recipient would be likely to look\nfor such a notice.\n\nYou may add additional accurate notices of copyright ownership.\n\nExhibit B - \"Incompatible With Secondary Licenses\" Notice\n---------------------------------------------------------\n\n  This Source Code Form is \"Incompatible With Secondary Licenses\", as\n  defined by the Mozilla Public License, v. 2.0.\n","python":"A. HISTORY OF THE SOFTWARE\n==========================\n\nPython was created in the early 1990s by Guido van Rossum at Stichting\nMathematisch Centrum (CWI, see https://www.cwi.nl) in the Netherlands\nas a successor of a language called ABC.  Guido remains Python's\nprincipal author, although it includes many contributions from others.\n\nIn 1995, Guido continued his work on Python at the Corporation for\nNational Research Initiatives (CNRI, see https://www.cnri.reston.va.us)\nin Reston, Virginia where he released several versions of the\nsoftware.\n\nIn May 2000, Guido and the Python core development team moved to\nBeOpen.com to form the BeOpen PythonLabs team.  In October of the same\nyear, the PythonLabs team moved to Digital Creations, which became\nZope Corporation.  In 2001, the Python Software Foundation (PSF, see\nhttps://www.python.org/psf/) was formed, a non-profit organization\ncreated specifically to own Python-related Intellectual Property.\nZope Corporation was a sponsoring member of the PSF.\n\nAll Python releases are Open Source (see https://opensource.org for\nthe Open Source Definition).  Historically, most, but not all, Python\nreleases have also been GPL-compatible; the table below summarizes\nthe various releases.\n\n    Release         Derived     Year        Owner       GPL-\n                    from                                compatible? (1)\n\n    0.9.0 thru 1.2              1991-1995   CWI         yes\n    1.3 thru 1.5.2  1.2         1995-1999   CNRI        yes\n    1.6             1.5.2       2000        CNRI        no\n    2.0             1.6         2000        BeOpen.com  no\n    1.6.1           1.6         2001        CNRI        yes (2)\n    2.1             2.0+1.6.1   2001        PSF         no\n    2.0.1           2.0+1.6.1   2001        PSF         yes\n    2.1.1           2.1+2.0.1   2001        PSF         yes\n    2.1.2           2.1.1       2002        PSF         yes\n    2.1.3           2.1.2       2002        PSF         yes\n    2.2 and above   2.1.1       2001-now    PSF         yes\n\nFootnotes:\n\n(1) GPL-compatible doesn't mean that we're distributing Python under\n    the GPL.  All Python licenses, unlike the GPL, let you distribute\n    a modified version without making your changes open source.  The\n    GPL-compatible licenses make it possible to combine Python with\n    other software that is released under the GPL; the others don't.\n\n(2) According to Richard Stallman, 1.6.1 is not GPL-compatible,\n    because its license has a choice of law clause.  According to\n    CNRI, however, Stallman's lawyer has told CNRI's lawyer that 1.6.1\n    is \"not incompatible\" with the GPL.\n\nThanks to the many outside volunteers who have worked under Guido's\ndirection to make these releases possible.\n\n\nB. TERMS AND CONDITIONS FOR ACCESSING OR OTHERWISE USING PYTHON\n===============================================================\n\nPython software and documentation are licensed under the\nPython Software Foundation License Version 2.\n\nStarting with Python 3.8.6, examples, recipes, and other code in\nthe documentation are dual licensed under the PSF License Version 2\nand the Zero-Clause BSD license.\n\nSome software incorporated into Python is under different licenses.\nThe licenses are listed with code falling under that license.\n\n\nPYTHON SOFTWARE FOUNDATION LICENSE VERSION 2\n--------------------------------------------\n\n1. This LICENSE AGREEMENT is between the Python Software Foundation\n(\"PSF\"), and the Individual or Organization (\"Licensee\") accessing and\notherwise using this software (\"Python\") in source or binary form and\nits associated documentation.\n\n2. Subject to the terms and conditions of this License Agreement, PSF hereby\ngrants Licensee a nonexclusive, royalty-free, world-wide license to reproduce,\nanalyze, test, perform and/or display publicly, prepare derivative works,\ndistribute, and otherwise use Python alone or in any derivative version,\nprovided, however, that PSF's License Agreement and PSF's notice of copyright,\ni.e., \"Copyright (c) 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010,\n2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023 Python Software Foundation;\nAll Rights Reserved\" are retained in Python alone or in any derivative version\nprepared by Licensee.\n\n3. In the event Licensee prepares a derivative work that is based on\nor incorporates Python or any part thereof, and wants to make\nthe derivative work available to others as provided herein, then\nLicensee hereby agrees to include in any such work a brief summary of\nthe changes made to Python.\n\n4. PSF is making Python available to Licensee on an \"AS IS\"\nbasis.  PSF MAKES NO REPRESENTATIONS OR WARRANTIES, EXPRESS OR\nIMPLIED.  BY WAY OF EXAMPLE, BUT NOT LIMITATION, PSF MAKES NO AND\nDISCLAIMS ANY REPRESENTATION OR WARRANTY OF MERCHANTABILITY OR FITNESS\nFOR ANY PARTICULAR PURPOSE OR THAT THE USE OF PYTHON WILL NOT\nINFRINGE ANY THIRD PARTY RIGHTS.\n\n5. PSF SHALL NOT BE LIABLE TO LICENSEE OR ANY OTHER USERS OF PYTHON\nFOR ANY INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES OR LOSS AS\nA RESULT OF MODIFYING, DISTRIBUTING, OR OTHERWISE USING PYTHON,\nOR ANY DERIVATIVE THEREOF, EVEN IF ADVISED OF THE POSSIBILITY THEREOF.\n\n6. This License Agreement will automatically terminate upon a material\nbreach of its terms and conditions.\n\n7. Nothing in this License Agreement shall be deemed to create any\nrelationship of agency, partnership, or joint venture between PSF and\nLicensee.  This License Agreement does not grant permission to use PSF\ntrademarks or trade name in a trademark sense to endorse or promote\nproducts or services of Licensee, or any third party.\n\n8. By copying, installing or otherwise using Python, Licensee\nagrees to be bound by the terms and conditions of this License\nAgreement.\n\n\nBEOPEN.COM LICENSE AGREEMENT FOR PYTHON 2.0\n-------------------------------------------\n\nBEOPEN PYTHON OPEN SOURCE LICENSE AGREEMENT VERSION 1\n\n1. This LICENSE AGREEMENT is between BeOpen.com (\"BeOpen\"), having an\noffice at 160 Saratoga Avenue, Santa Clara, CA 95051, and the\nIndividual or Organization (\"Licensee\") accessing and otherwise using\nthis software in source or binary form and its associated\ndocumentation (\"the Software\").\n\n2. Subject to the terms and conditions of this BeOpen Python License\nAgreement, BeOpen hereby grants Licensee a non-exclusive,\nroyalty-free, world-wide license to reproduce, analyze, test, perform\nand/or display publicly, prepare derivative works, distribute, and\notherwise use the Software alone or in any derivative version,\nprovided, however, that the BeOpen Python License is retained in the\nSoftware, alone or in any derivative version prepared by Licensee.\n\n3. BeOpen is making the Software available to Licensee on an \"AS IS\"\nbasis.  BEOPEN MAKES NO REPRESENTATIONS OR WARRANTIES, EXPRESS OR\nIMPLIED.  BY WAY OF EXAMPLE, BUT NOT LIMITATION, BEOPEN MAKES NO AND\nDISCLAIMS ANY REPRESENTATION OR WARRANTY OF MERCHANTABILITY OR FITNESS\nFOR ANY PARTICULAR PURPOSE OR THAT THE USE OF THE SOFTWARE WILL NOT\nINFRINGE ANY THIRD PARTY RIGHTS.\n\n4. BEOPEN SHALL NOT BE LIABLE TO LICENSEE OR ANY OTHER USERS OF THE\nSOFTWARE FOR ANY INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES OR LOSS\nAS A RESULT OF USING, MODIFYING OR DISTRIBUTING THE SOFTWARE, OR ANY\nDERIVATIVE THEREOF, EVEN IF ADVISED OF THE POSSIBILITY THEREOF.\n\n5. This License Agreement will automatically terminate upon a material\nbreach of its terms and conditions.\n\n6. This License Agreement shall be governed by and interpreted in all\nrespects by the law of the State of California, excluding conflict of\nlaw provisions.  Nothing in this License Agreement shall be deemed to\ncreate any relationship of agency, partnership, or joint venture\nbetween BeOpen and Licensee.  This License Agreement does not grant\npermission to use BeOpen trademarks or trade names in a trademark\nsense to endorse or promote products or services of Licensee, or any\nthird party.  As an exception, the \"BeOpen Python\" logos available at\nhttp://www.pythonlabs.com/logos.html may be used according to the\npermissions granted on that web page.\n\n7. By copying, installing or otherwise using the software, Licensee\nagrees to be bound by the terms and conditions of this License\nAgreement.\n\n\nCNRI LICENSE AGREEMENT FOR PYTHON 1.6.1\n---------------------------------------\n\n1. This LICENSE AGREEMENT is between the Corporation for National\nResearch Initiatives, having an office at 1895 Preston White Drive,\nReston, VA 20191 (\"CNRI\"), and the Individual or Organization\n(\"Licensee\") accessing and otherwise using Python 1.6.1 software in\nsource or binary form and its associated documentation.\n\n2. Subject to the terms and conditions of this License Agreement, CNRI\nhereby grants Licensee a nonexclusive, royalty-free, world-wide\nlicense to reproduce, analyze, test, perform and/or display publicly,\nprepare derivative works, distribute, and otherwise use Python 1.6.1\nalone or in any derivative version, provided, however, that CNRI's\nLicense Agreement and CNRI's notice of copyright, i.e., \"Copyright (c)\n1995-2001 Corporation for National Research Initiatives; All Rights\nReserved\" are retained in Python 1.6.1 alone or in any derivative\nversion prepared by Licensee.  Alternately, in lieu of CNRI's License\nAgreement, Licensee may substitute the following text (omitting the\nquotes): \"Python 1.6.1 is made available subject to the terms and\nconditions in CNRI's License Agreement.  This Agreement together with\nPython 1.6.1 may be located on the internet using the following\nunique, persistent identifier (known as a handle): 1895.22/1013.  This\nAgreement may also be obtained from a proxy server on the internet\nusing the following URL: http://hdl.handle.net/1895.22/1013\".\n\n3. In the event Licensee prepares a derivative work that is based on\nor incorporates Python 1.6.1 or any part thereof, and wants to make\nthe derivative work available to others as provided herein, then\nLicensee hereby agrees to include in any such work a brief summary of\nthe changes made to Python 1.6.1.\n\n4. CNRI is making Python 1.6.1 available to Licensee on an \"AS IS\"\nbasis.  CNRI MAKES NO REPRESENTATIONS OR WARRANTIES, EXPRESS OR\nIMPLIED.  BY WAY OF EXAMPLE, BUT NOT LIMITATION, CNRI MAKES NO AND\nDISCLAIMS ANY REPRESENTATION OR WARRANTY OF MERCHANTABILITY OR FITNESS\nFOR ANY PARTICULAR PURPOSE OR THAT THE USE OF PYTHON 1.6.1 WILL NOT\nINFRINGE ANY THIRD PARTY RIGHTS.\n\n5. CNRI SHALL NOT BE LIABLE TO LICENSEE OR ANY OTHER USERS OF PYTHON\n1.6.1 FOR ANY INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES OR LOSS AS\nA RESULT OF MODIFYING, DISTRIBUTING, OR OTHERWISE USING PYTHON 1.6.1,\nOR ANY DERIVATIVE THEREOF, EVEN IF ADVISED OF THE POSSIBILITY THEREOF.\n\n6. This License Agreement will automatically terminate upon a material\nbreach of its terms and conditions.\n\n7. This License Agreement shall be governed by the federal\nintellectual property law of the United States, including without\nlimitation the federal copyright law, and, to the extent such\nU.S. federal law does not apply, by the law of the Commonwealth of\nVirginia, excluding Virginia's conflict of law provisions.\nNotwithstanding the foregoing, with regard to derivative works based\non Python 1.6.1 that incorporate non-separable material that was\npreviously distributed under the GNU General Public License (GPL), the\nlaw of the Commonwealth of Virginia shall govern this License\nAgreement only as to issues arising under or with respect to\nParagraphs 4, 5, and 7 of this License Agreement.  Nothing in this\nLicense Agreement shall be deemed to create any relationship of\nagency, partnership, or joint venture between CNRI and Licensee.  This\nLicense Agreement does not grant permission to use CNRI trademarks or\ntrade name in a trademark sense to endorse or promote products or\nservices of Licensee, or any third party.\n\n8. By clicking on the \"ACCEPT\" button where indicated, or by copying,\ninstalling or otherwise using Python 1.6.1, Licensee agrees to be\nbound by the terms and conditions of this License Agreement.\n\n        ACCEPT\n\n\nCWI LICENSE AGREEMENT FOR PYTHON 0.9.0 THROUGH 1.2\n--------------------------------------------------\n\nCopyright (c) 1991 - 1995, Stichting Mathematisch Centrum Amsterdam,\nThe Netherlands.  All rights reserved.\n\nPermission to use, copy, modify, and distribute this software and its\ndocumentation for any purpose and without fee is hereby granted,\nprovided that the above copyright notice appear in all copies and that\nboth that copyright notice and this permission notice appear in\nsupporting documentation, and that the name of Stichting Mathematisch\nCentrum or CWI not be used in advertising or publicity pertaining to\ndistribution of the software without specific, written prior\npermission.\n\nSTICHTING MATHEMATISCH CENTRUM DISCLAIMS ALL WARRANTIES WITH REGARD TO\nTHIS SOFTWARE, INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND\nFITNESS, IN NO EVENT SHALL STICHTING MATHEMATISCH CENTRUM BE LIABLE\nFOR ANY SPECIAL, INDIRECT OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES\nWHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN\nACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT\nOF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.\n\nZERO-CLAUSE BSD LICENSE FOR CODE IN THE PYTHON DOCUMENTATION\n----------------------------------------------------------------------\n\nPermission to use, copy, modify, and/or distribute this software for any\npurpose with or without fee is hereby granted.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH\nREGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY\nAND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,\nINDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM\nLOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR\nOTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR\nPERFORMANCE OF THIS SOFTWARE.\n","space-grotesk":"Copyright 2020 The Space Grotesk Project Authors (https://github.com/floriankarsten/space-grotesk)\n\nThis Font Software is licensed under the SIL Open Font License, Version 1.1.\nThis license is copied below, and is also available with a FAQ at:\nhttp://scripts.sil.org/OFL\n\n\n-----------------------------------------------------------\nSIL OPEN FONT LICENSE Version 1.1 - 26 February 2007\n-----------------------------------------------------------\n\nPREAMBLE\nThe goals of the Open Font License (OFL) are to stimulate worldwide\ndevelopment of collaborative font projects, to support the font creation\nefforts of academic and linguistic communities, and to provide a free and\nopen framework in which fonts may be shared and improved in partnership\nwith others.\n\nThe OFL allows the licensed fonts to be used, studied, modified and\nredistributed freely as long as they are not sold by themselves. The\nfonts, including any derivative works, can be bundled, embedded,\nredistributed and/or sold with any software provided that any reserved\nnames are not used by derivative works. The fonts and derivatives,\nhowever, cannot be released under any other type of license. The\nrequirement for fonts to remain under this license does not apply\nto any document created using the fonts or their derivatives.\n\nDEFINITIONS\n\"Font Software\" refers to the set of files released by the Copyright\nHolder(s) under this license and clearly marked as such. This may\ninclude source files, build scripts and documentation.\n\n\"Reserved Font Name\" refers to any names specified as such after the\ncopyright statement(s).\n\n\"Original Version\" refers to the collection of Font Software components as\ndistributed by the Copyright Holder(s).\n\n\"Modified Version\" refers to any derivative made by adding to, deleting,\nor substituting -- in part or in whole -- any of the components of the\nOriginal Version, by changing formats or by porting the Font Software to a\nnew environment.\n\n\"Author\" refers to any designer, engineer, programmer, technical\nwriter or other person who contributed to the Font Software.\n\nPERMISSION & CONDITIONS\nPermission is hereby granted, free of charge, to any person obtaining\na copy of the Font Software, to use, study, copy, merge, embed, modify,\nredistribute, and sell modified and unmodified copies of the Font\nSoftware, subject to the following conditions:\n\n1) Neither the Font Software nor any of its individual components,\nin Original or Modified Versions, may be sold by itself.\n\n2) Original or Modified Versions of the Font Software may be bundled,\nredistributed and/or sold with any software, provided that each copy\ncontains the above copyright notice and this license. These can be\nincluded either as stand-alone text files, human-readable headers or\nin the appropriate machine-readable metadata fields within text or\nbinary files as long as those fields can be easily viewed by the user.\n\n3) No Modified Version of the Font Software may use the Reserved Font\nName(s) unless explicit written permission is granted by the corresponding\nCopyright Holder. This restriction only applies to the primary font name as\npresented to the users.\n\n4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font\nSoftware shall not be used to promote, endorse or advertise any\nModified Version, except to acknowledge the contribution(s) of the\nCopyright Holder(s) and the Author(s) or with their explicit written\npermission.\n\n5) The Font Software, modified or unmodified, in part or in whole,\nmust be distributed entirely under this license, and must not be\ndistributed under any other license. The requirement for fonts to\nremain under this license does not apply to any document created\nusing the Font Software.\n\nTERMINATION\nThis license becomes null and void if any of the above conditions are\nnot met.\n\nDISCLAIMER\nTHE FONT SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND,\nEXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF\nMERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\nOF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE\nCOPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,\nINCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL\nDAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\nFROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM\nOTHER DEALINGS IN THE FONT SOFTWARE.\n"},"grader":"\"\"\"One grading path shared by CPython downloads and the browser worker.\"\"\"\nimport contextlib\nimport copy\nimport io\nimport json\nimport traceback\nimport unittest\n\n\nclass LimitedText(io.TextIOBase):\n    \"\"\"Consume arbitrary print traffic, retaining at most 4 KiB of characters.\"\"\"\n    def __init__(self, limit=4096):\n        self.limit, self.buf, self.truncated = limit, \"\", False\n\n    def write(self, s):\n        if not isinstance(s, str):\n            raise TypeError(\"expected a string\")\n        room = self.limit - len(self.buf)\n        if room > 0:\n            self.buf += s[:room]\n        self.truncated |= len(s) > room\n        return len(s)\n\n    @property\n    def value(self):\n        return self.buf + (\"\\n[output truncated]\" if self.truncated else \"\")\n\n\ndef preview(text, limit=260):\n    \"\"\"Keep even non-BMP feedback inside the saved report's UTF-16 limits.\"\"\"\n    marker = \"… [truncated]\"\n    encoded = text.encode(\"utf-16-le\", \"replace\")\n    if len(encoded) <= 2 * limit:\n        return text\n    return encoded[:2 * (limit - len(marker))].decode(\"utf-16-le\", \"ignore\") + marker\n\n\ndef difference(actual, expected, path=\"result\"):\n    \"\"\"None means equal. An empty message means the printed values suffice.\"\"\"\n    if type(actual) is not type(expected):\n        return preview(f\"Type at {path} · expected {type(expected).__name__}, \"\n                       f\"got {type(actual).__name__}.\")\n    if isinstance(expected, (list, tuple)):\n        if len(actual) != len(expected):\n            return \"\"\n        keys = range(len(expected))\n    elif isinstance(expected, dict):\n        if actual.keys() != expected.keys():\n            return \"\"\n        keys = expected\n    else:\n        return None if actual == expected else \"\"\n    for key in keys:\n        why = difference(actual[key], expected[key], f\"{path}[{key!r}]\")\n        if why is not None:\n            return why\n    return None\n\n\ndef same(actual, expected):\n    return difference(actual, expected) is None\n\n\ndef example(name, args):\n    call = f\"{name}({', '.join(map(repr, args))})\"\n    if len(call) <= 330:\n        return call\n    shape = \"\"\n    if len(args) == 1 and isinstance(args[0], list):\n        rows = args[0]\n        if len(rows) == 1 and isinstance(rows[0], str) and rows[0]:\n            row = rows[0]\n            if row == row[0] * len(row):\n                return f\"{name}([{row[0]!r} * {len(row)}])\"\n        if rows and all(isinstance(row, str) and len(row) == len(rows[0]) for row in rows):\n            shape = f\"{len(rows)} × {len(rows[0])} · \"\n    return \"Input preview · \" + shape + preview(call, 330)\n\n\ndef case_inputs(task, raw):\n    # JSON has no tuples. Only these two contracts require immutable pairs.\n    args = copy.deepcopy(raw)\n    if task in (\"budget\", \"plan\"):\n        index = 0 if task == \"budget\" else 1\n        args[index] = [tuple(pair) for pair in args[index]]\n    return args\n\n\ndef brief_error(exc, source_file=None):\n    tb = traceback.TracebackException.from_exception(exc, limit=-4)\n    where = [f for f in tb.stack if f.filename in (\"draft.py\", source_file)]\n    loc = f\"Line {where[-1].lineno} · \" if where else \"\"\n    return loc + preview(\"\".join(tb.format_exception_only()).strip(), 650)\n\n\ndef gate_failure(constructor, args, expected, source_file):\n    \"\"\"Collect the actual call sequence once, ending at the first divergence.\"\"\"\n    cooldown, events = args\n    trace = [f\"gate = AlertGate({cooldown!r})\"]\n    try:\n        gate = constructor(cooldown)\n        if not callable(getattr(gate, \"allow\", None)):\n            raise TypeError(\"AlertGate must provide allow(station, second)\")\n        for (station, second), want in zip(events, expected, strict=True):\n            trace.append(f\"gate.allow({station!r}, {second!r})\")\n            got = gate.allow(station, second)\n            why = difference(got, want, \"allow()\")\n            if why is not None:\n                trace[-1] += f\"  # expected {want!r}, got {preview(repr(got))}\"\n                if why:\n                    trace.append(why)\n                return \"\\n\".join(trace)\n            trace[-1] += f\"  # {want!r}\"\n    except BaseException as exc:\n        trace.append(brief_error(exc, source_file))\n        return \"\\n\".join(trace)\n    return \"\"\n\n\ndef case_failure(scope, spec, case):\n    task, name = spec[\"id\"], spec[\"function\"]\n    args = case_inputs(task, case[\"args\"])\n    expected = case[\"expected\"]\n    if task == \"gate\":\n        return gate_failure(scope[name], args, expected, scope.get(\"__file__\"))\n    if task == \"pool\" and expected is not None:\n        expected = tuple(expected)\n    answer = scope[name](*args)\n    if task == \"area\" and args != case[\"args\"]:\n        raise ValueError(\"Preserve the original grid\")\n    why = difference(answer, expected)\n    if why is None:\n        return \"\"\n    # The learner may have consumed or changed the arguments.\n    call = example(name, case_inputs(task, case[\"args\"]))\n    detail = f\"{call}\\nExpected {preview(repr(expected))}\\nGot {preview(repr(answer))}\"\n    return detail + (\"\\n\" + why if why else \"\")\n\n\ndef grade_python(source, spec, namespace=None):\n    log = LimitedText()\n    checks, issue = [], \"\"\n    scope = {\"__name__\": \"practice\", \"__file__\": \"draft.py\"}\n    with contextlib.redirect_stdout(log), contextlib.redirect_stderr(log):\n        try:\n            if namespace is None:\n                exec(compile(source, \"draft.py\", \"exec\"), scope)\n            else:\n                scope = namespace\n            if spec[\"id\"] == \"inbox\":\n                # The fixed suite lives in a separate namespace.\n                test_scope = {\"Inbox\": scope[\"Inbox\"]}\n                exec(compile(spec[\"runner\"], \"inbox_tests.py\", \"exec\"), test_scope)\n                suite = test_scope[\"InboxTests\"]\n                for name in unittest.defaultTestLoader.getTestCaseNames(suite):\n                    result = unittest.TestResult()\n                    suite(name).run(result)\n                    errors = result.failures + result.errors\n                    details = errors[0][1][-750:] if errors else \"\"\n                    if result.skipped:\n                        details = \"Skipped. A check must actually run.\"\n                    checks.append({\"label\": name[5:].replace(\"_\", \" \"),\n                                   \"ok\": result.wasSuccessful() and not result.skipped,\n                                   \"detail\": details})\n            else:\n                name = spec[\"function\"]\n                if not callable(scope.get(name)):\n                    raise ValueError(\"Define the function \" + name + \" with the requested signature.\")\n                for case in spec[\"cases\"]:\n                    try:\n                        detail = case_failure(scope, spec, case)\n                    except BaseException as exc:\n                        detail = brief_error(exc, scope.get(\"__file__\"))\n                    checks.append({\"label\": case[\"label\"], \"ok\": not detail, \"detail\": detail})\n        except BaseException as exc:\n            issue = brief_error(exc)\n    return {\"passed\": sum(1 for check in checks if check[\"ok\"]),\n            \"total\": spec[\"checks\"], \"checks\": checks, \"issue\": issue, \"output\": log.value}\n\n\ndef print_result(result):\n    if result[\"output\"]:\n        print(result[\"output\"])\n    if result[\"issue\"]:\n        print(result[\"issue\"])\n    for check in result[\"checks\"]:\n        print(\"PASS\" if check[\"ok\"] else \"FAIL\", check[\"label\"])\n        if check[\"detail\"]:\n            print(check[\"detail\"])\n    print(f\"{result['passed']}/{result['total']} checks passed\")\n    return 0 if result[\"passed\"] == result[\"total\"] and not result[\"issue\"] else 1\n"};

// --- icons.js ---
// Small, single-weight line icons share one grid and never carry a label alone.
const paths = {
 play:'M6 4.8Q6 3 7.8 4L20 11q1.7 1 0 2L7.8 20Q6 21 6 19Z',
 course:'M3 5q4-2 9 1 5-3 9-1v14q-4-2-9 1-5-3-9-1zM12 6v14',
 lab:'m7 7-5 5 5 5m10-10 5 5-5 5m-3-14-4 18',
 notebook:'M5 3h14v18H5zM3 7h4m-4 5h4m-4 5h4m3-10h5m-5 4h4',
 mocks:'M3 4h18v13H9l-5 4v-4H3zM8 10h.1m3.9 0h.1m3.9 0h.1',
 readiness:'M4 20v-5m5 5V9m6 11V5m5 15V2',
 settings:'M10 2h4l.7 2.5 2.1 1.2 2.6-.6 2 3.5-1.8 1.9v3l1.8 1.9-2 3.5-2.6-.6-2.1 1.2L14 22h-4l-.7-2.5-2.1-1.2-2.6.6-2-3.5 1.8-1.9v-3L2.6 8.6l2-3.5 2.6.6 2.1-1.2ZM15.4 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 0 1 6.8 0',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5',
 next:'m9 5 7 7-7 7',back:'m15 5-7 7 7 7',down:'m5 9 7 7 7-7',arrow:'M3 12h18m-7-7 7 7-7 7',
 undo:'m9 5-6 6 6 6m-6-6h11q7 0 7 8',reset:'M3 4v6h6m-6 0a9 9 0 1 1 1.7 8',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2',
 check:'m4 12 5 5L20 6', close:'m5 5 14 14M5 19 19 5',plus:'M12 4v16M4 12h16',minus:'M4 12h16',
 hint:'M9 17c0-3-4-4-4-9a7 7 0 0 1 14 0c0 5-4 6-4 9zM10 21h4',
 target:'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 9-9m-4 0v4h4',
 orbit:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM5 10c-8 8-2 12 9 5 10-6 10-12 3-10',
 graph:'M7 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm15 3a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm-11 9a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM7 6.5l10 2m-12 0L8 16m3 1 7-6',
 stop:'M5 5h14v14H5Z',pause:'M8 5v14m8-14v14',save:'M3 4h14l4 4v13H3ZM7 4v5h9V4m1 17v-8H7v8',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6',upload:'M12 3v12m-5-7 5-5 5 5M4 15v6h16v-6',
 sun:'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M19 19l-1.4-1.4M5 19l1.4-1.4M19 5l-1.4 1.4',
 moon:'M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z',
 expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 shrink:'M9 3v6H3m18 0h-6V3M3 15h6v6m6 0v-6h6',
 saved:'M6 18a5 5 0 0 1-1-9 7.5 7.5 0 0 1 14.4 1A4.1 4.1 0 0 1 18 18m-9-3 2 2 4-5',
 mic:'M9 5a3 3 0 0 1 6 0v6a3 3 0 1 1-6 0zM5 10v1a7 7 0 1 0 14 0v-1m-7 8v4',
 bulb:'M9 18h6m-5 3h4M9 15c0-2-3.5-3-3.5-7a6.5 6.5 0 0 1 13 0c0 4-3.5 5-3.5 7Z',
 list:'M9 5h12M9 12h12m-12 7h12M3 5h1m-1 7h1m-1 7h1',
 flag:'M5 22V3m0 1q4-3 8 0t8 0v10q-4 3-8 0t-8 0',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 11v5m0-9v.2',
 flash:'M14 2 4 14h7l-1 8 10-12h-7z',
 grid:'M3 3h7v7H3zm11 0h7v7h-7zm0 11h7v7h-7zM3 14h7v7H3z',
 inbox:'M2 13 6 4h12l4 9v7H2zm0 0h6l2 3h4l2-3h6',
 code:'M4 5h16v14H4zm3 4 3 3-3 3m6 0h4',
};
function icon(id,size=20){
 return id? `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${['play','stop'].includes(id)?'currentColor':'none'}" stroke="currentColor" stroke-width="${id==='readiness'?2.6:1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[id]}"/></svg>`:''
}


// --- ui.js ---
const $=id=>document.getElementById(id)
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const pad=n=>String(n).padStart(2,'0')
const fmt=n=>Number(n).toLocaleString('en-US')
const countText=(n,one,many=one+'s')=>fmt(n)+' '+(n===1?one:many)
const list=items=>items.filter(Boolean).join('')
const asset=(name,cls='',alt='')=>`<img class="${cls}" src="${ASSETS[name]}" alt="${esc(alt)}" draggable="false">`
const btn=(action,text,cls='',glyph='',extra='')=>`<button type="button" data-do="${esc(action)}" class="${cls}" ${extra}>${icon(glyph,18)}${esc(text)}</button>`
const ib=(action,text,glyph,cls='',extra='')=>`<button type="button" class="icon ${cls}" aria-label="${esc(text)}" title="${esc(text)}" data-do="${esc(action)}" ${extra}>${icon(glyph)}</button>`
const link=(route,label,cls='',glyph='',extra='',target=route)=>`<a href="#${esc(target)}" class="button ${cls}" data-go="${esc(route)}" ${extra}>${icon(glyph,18)}${esc(label)}</a>`
const tile=(route,num,title,sub='',mark='',extra='',attrs='')=>`<a href="#${esc(route)}" data-go="${esc(route)}" class="tile ${extra}" ${attrs}>${num?`<span class="tag">${esc(num)}</span>`:''}<span class="grow"><strong>${esc(title)}</strong>${sub?`<small>${esc(sub)}</small>`:''}</span>${mark}${icon('next',18)}</a>`
const line=(...items)=>`<div class="row">${list(items)}</div>`
const panel=(...items)=>`<section class="panel">${list(items)}</section>`
const stack=(...items)=>`<div class="stack">${list(items)}</div>`
const more=(title,html,open=false,extra='')=>`<details ${open?'open':''} ${extra}><summary>${esc(title)}</summary><div class="fold">${html}</div></details>`
const note=(msg,kind='')=>`<div class="notice ${kind}">${esc(msg)}</div>`
const eyebrow=(text,glyph='')=>`<div class="eyebrow">${icon(glyph,16)}${esc(text)}</div>`
const sectionHeading=(text,glyph='')=>`<h2 class="eyebrow">${icon(glyph,16)}${esc(text)}</h2>`
const heading=(type,title,sub='',tools='')=>`<div class="page-heading"><div>${eyebrow(type)}<h1 tabindex="-1">${esc(title)}</h1>${sub?`<p>${esc(sub)}</p>`:''}</div>${tools}</div>`
// HTML discards the first newline immediately after a textarea opening tag.
const field=(key,label,placeholder='',rows=3,initial='',cls='')=>`<label class="field ${cls}"><span id="label-${key}">${esc(label)}</span><textarea aria-labelledby="label-${key}" data-field="${key}" rows="${rows}" maxlength="40000" placeholder="${esc(placeholder)}">\n${esc(val(key,initial))}</textarea></label>`
const select=(key,label,options,sel=val(key),extra='')=>`<label class="field">${esc(label)}<select data-field="${key}" ${extra}>${options.map(([id,name])=>`<option value="${esc(id)}" ${String(sel)===String(id)?'selected':''}>${esc(name)}</option>`).join('')}</select></label>`
const tab=(k,n,label,cur)=>btn('set:'+k+':'+n,label,cur===n?'selected':'','',`aria-pressed="${cur===n}"`)
const actions={}, screens={}, hooks=[], timers=[], timerActive=[], inputs=[]
let dialogLauncher,dialogSelection,launcherInBar,chooser,dialogParent,actionOrigin,replacement
const chooserNames={practice:'practice modes',settings:'settings',missionPicker:'missions'}
function modal(title,html,menu=''){
 const dlg=$('modal'),origin=actionOrigin||document.activeElement
 if(!dlg.open){
  dialogLauncher=origin;launcherInBar=$('bar').contains(dialogLauncher)
  // Closing a native dialog can reset a textarea to its first character.
  if(origin?.matches('main textarea[data-field]')){
   dialogSelection={owner:state,route:state.route,timer:state.timer,view:textSelection(origin)}
  }
  dialogParent=null
 }else if(chooser&&dlg.contains(origin)&&['beginner','backup','practice:missions'].includes(origin.dataset.do)){
  // Recreate the chooser from current data, never an old file input or a pending review.
  dialogParent={menu:chooser,key:controlKey(origin),top:dlg.scrollTop,parent:dialogParent}
 }
 chooser=menu;replacement=null
 pausePlayback();clearFeedback()
 const back=dialogParent?btn('backToChooser','Back to '+chooserNames[dialogParent.menu],'text back-chooser','back'):''
 const storage=title==='Backup and recovery'?'':`<div id="dialogStorage" class="notice warn" role="alert" ${canPersist()?'hidden':''}>${esc(canPersist()?'':storageProblem())}</div>`
 dlg.innerHTML=`<div class="modal-head"><h2 id="modal-title" tabindex="-1" autofocus>${esc(title)}</h2>${ib('close','Close','close')}</div>
 <div class="modal-body">${back}${storage}${html}</div>
 <div id="dialogStatus" role="status" class="sr" aria-atomic="true"></div>`
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
 $('modal-title').focus({preventScroll:true})
 updateFieldLimits(dlg)
 refreshTimers()
}
actions.backToChooser=()=>{
 if(!dialogParent)return
 const {menu,key,top,parent}=dialogParent
 cancelPendingImport()
 dialogParent=parent;chooser=''
 actions[menu]()
 const dlg=$('modal')
 dlg.scrollTop=top
 focusInView(controlWithin(dlg,key)||$('modal-title'))
}
function launcherSelection(){
 const saved=dialogSelection
 if(saved&&saved.owner===state&&saved.route===state.route&&saved.timer===state.timer
  &&dialogLauncher?.isConnected&&dialogLauncher.value===saved.view.text)return saved.view
}
function closeModal(){
 const dlg=$('modal')
 if(!dlg.open)return
 cancelPendingImport();clearFeedback()
 chooser='';dialogParent=replacement=null
 dlg.close()
 dlg.replaceChildren()
 if(dialogLauncher?.isConnected){
  if(document.activeElement!==dialogLauncher)dialogLauncher.focus({preventScroll:true})
  const view=launcherSelection()
  if(view)restoreSelection(dialogLauncher,view)
 }else focusInView(controlWithin($(launcherInBar?'bar':'main'),controlKey(dialogLauncher))||$('main').querySelector('h1'))
 dialogLauncher=dialogSelection=null
 refreshTimers()
}
$('modal').addEventListener('cancel',e=>{e.preventDefault();closeModal()})
actions.close=closeModal
function guardReplacement(label,keys,commit){
 const model=state,route=state.route,problem=storageProblem(),original=keys.map(k=>state.v[k])
 const current=()=>state===model&&route===state.route&&problem===storageProblem()&&keys.every((k,i)=>original[i]===state.v[k])
 function review(){
  if(!current())return changed()
  modal('Replace earlier copy?',stack(note(label,'warn'),
   '<p>Continuing replaces the earlier writing for this task. Back up first to keep both versions.</p>',
   fullBackupNotice(),line(btn('close','Cancel','quiet'),btn('protectCopy','Back up first','quiet','download'),btn('replaceCopy','Replace earlier copy','primary'))))
  replacement={current,changed,review,commit}
 }
 function changed(){
  modal('Check your drafts',stack(note('Your work or saving status changed. Review both copies and try again.','warn'),btn('close','Return to practice','quiet')))
 }
 review()
}
actions.protectCopy=()=>{
 if(!replacement)return
 if(!replacement.current())return replacement.changed()
 exportBackup(replacement.review)
}
actions.replaceCopy=()=>{
 if(!replacement)return
 if(!replacement.current())return replacement.changed()
 const {commit}=replacement
 closeModal();commit()
}
function rotateAnswer(current,previous,label,commit){
 const next=val(current),prior=val(previous)
 const keep=()=>{if(next.trim())set(previous,next);commit()}
 if(next.trim()&&prior.trim()&&next!==prior)return guardReplacement(label,[current,previous],keep)
 keep()
}
const excerptNotice=()=>`<div class="excerpt-notice"><small>Rating keeps a short excerpt of your answer in practice history.</small> ${btn('manageExcerpts','Manage excerpts','text')}</div>`
function announce(str){
 const el=$('modal').open?$('dialogStatus'):$('announce')
 if(el.id==='dialogStatus')dismissToast(el)
 el.textContent=str
}
const toastTimers=new WeakMap()
function dismissToast(el){
 clearTimeout(toastTimers.get(el))
 toastTimers.delete(el)
 if(el.textContent)el.textContent=''
 if(el.id==='dialogStatus')el.className='sr'
 else el.hidden=true
}
function clearFeedback(){
 if($('announce').textContent)$('announce').textContent=''
 for(const el of [$('toast'),$('dialogStatus')]){
  if(el?.textContent&&el.dataset.scope!=='background')dismissToast(el)
 }
}
function toast(msg,scope='action'){
 const t=$('modal').open?$('dialogStatus'):$('toast')
 if(t.id==='dialogStatus')t.className='dialog-message'
 t.dataset.scope=scope
 t.hidden=false;t.textContent=msg
 if(t.id==='dialogStatus'){
  const dlg=$('modal')
  dlg.style.setProperty('--feedback-height',t.offsetHeight+'px')
  const active=document.activeElement
  if(dlg.contains(active)&&active!==dlg&&active.getBoundingClientRect().bottom>t.getBoundingClientRect().top){
   active.scrollIntoView({block:'nearest'})
  }
 }
 clearTimeout(toastTimers.get(t))
 toastTimers.set(t,setTimeout(()=>dismissToast(t),4200))
}
function download(name,content,type='text/plain'){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([content],{type:type+';charset=utf-8'}))
 a.href=url;a.download=name;document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(url),60000)
}
function focusFirst(selector){
 const el=document.querySelector(selector)
 if(el)el.focus({preventScroll:true})
}
const navHooks=[]


// Keep field feedback separate from the label and from transient action status.
let messageNumber=0
function fieldMessage(el,kind,text){
 const prev=el.dataset[kind]
 if(!text&&!prev)return
 const ids=(el.getAttribute('aria-describedby')||'').split(/\s+/).filter(id=>id&&id!==prev)
 let note=$(prev)
 if(text){
  if(!note){
   note=document.createElement('small')
   note.id='field-message-'+(++messageNumber)
   note.className='field-message '+kind
   el.dataset[kind]=note.id
   el.before(note)
  }
  note.textContent=text
  ids.push(note.id)
 }else{
  note?.remove()
  delete el.dataset[kind]
 }
 if(ids.length)el.setAttribute('aria-describedby',ids.join(' '))
 else el.removeAttribute('aria-describedby')
}
function fieldError(key,message){
 const el=($('modal').open?$('modal'):$('main')).querySelector('[data-field="'+CSS.escape(key)+'"]')
 if(!el)return
 for(let p=el.parentElement;p;p=p.parentElement)if(p.matches('details'))p.open=true
 clearFeedback()
 fieldMessage(el,'requiredMessage',message)
 el.setAttribute('aria-invalid','true')
 focusInView(el)
 $(el.dataset.requiredMessage).scrollIntoView({block:'nearest'})
}
inputs.push(el=>{
 if(el.dataset.requiredMessage&&el.value.trim()){
  fieldMessage(el,'requiredMessage','')
  el.removeAttribute('aria-invalid')
 }
})
const textField=el=>el.matches('textarea[data-field][maxlength]')
function limitMessage(el,warning=''){
 const left=el.maxLength-el.value.length
 const counter=warning||left<=100?fmt(left)+' of '+fmt(el.maxLength)+' text units left. Some symbols use two.':''
 fieldMessage(el,'limitMessage',(warning+' '+counter).trim())
 if(warning)announce(warning+' '+counter)
}
function updateFieldLimits(root){
 for(const el of root.querySelectorAll('textarea[data-field][maxlength]'))limitMessage(el)
}
const fieldBefore=new WeakMap(),compositions=new WeakMap()
const textSelection=el=>({text:el.value,start:el.selectionStart,end:el.selectionEnd,direction:el.selectionDirection,x:el.scrollLeft,y:el.scrollTop})
function restoreSelection(el,before){
 el.setSelectionRange(before.start,before.end,before.direction)
 el.scrollLeft=before.x;el.scrollTop=before.y
}
function tooLong(el,before,data){
 return before.text.length-(before.end-before.start)+data.replace(/\r\n?/g,'\n').length>el.maxLength
}
function refused(el,before){
 if(el.value!==before.text)el.value=before.text
 restoreSelection(el,before)
 limitMessage(el,'Edit declined at the length limit. Your previous text is intact. Try a shorter edit.')
}
document.addEventListener('paste',e=>{
 const el=e.target
 if(!textField(el)||!e.clipboardData||e.defaultPrevented)return
 const before=textSelection(el)
 if(tooLong(el,before,e.clipboardData.getData('text/plain'))){
  e.preventDefault();refused(el,before)
 }
},true)
// A native maxlength can silently truncate the last part of a replacement.
// Measure the actual insertion before the editor's undo or save handlers run.
document.addEventListener('beforeinput',e=>{
 const el=e.target
 if(!textField(el)||e.defaultPrevented)return
 fieldBefore.delete(el)
 if(!e.inputType.startsWith('insert'))return
 const before=compositions.get(el)||textSelection(el)
 const data=e.data??e.dataTransfer?.getData('text/plain')??(e.inputType==='insertLineBreak'?'\n':null)
 before.opaque=data==null
 before.over=!before.opaque&&tooLong(el,before,data)
 if(before.over&&e.cancelable&&!e.isComposing){
  e.preventDefault();refused(el,before)
 }else fieldBefore.set(el,before)
},true)
document.addEventListener('compositionstart',e=>{
 if(textField(e.target))compositions.set(e.target,textSelection(e.target))
},true)
document.addEventListener('compositionend',e=>{
 const el=e.target,before=compositions.get(el)
 if(!before)return
 compositions.delete(el);fieldBefore.delete(el)
 if(before.over||tooLong(el,before,e.data||'')||el.value.length>el.maxLength)return refused(el,before)
 if(before.text!==el.value)el.dispatchEvent(new Event('input',{bubbles:true}))
},true)
document.addEventListener('input',e=>{
 const el=e.target
 if(!textField(el))return
 const before=fieldBefore.get(el)
 fieldBefore.delete(el)
 if(compositions.has(el)){
  // An IME may publish several noncancelable intermediate replacements.
  // Only the committed value belongs in local saves and the Undo stack.
  e.stopImmediatePropagation()
  return
 }
 if(el.value.length>el.maxLength||before?.over||before?.opaque&&el.value.length===el.maxLength){
  e.stopImmediatePropagation()
  refused(el,before||{text:val(el.dataset.field,el.defaultValue),start:0,end:0,x:0,y:0})
 }
},true)
inputs.push(el=>{if(textField(el))limitMessage(el)})
function updateStoragePolicy(){
 if($('versionState'))updateOffline({})
 const el=$('writing-policy')
 if(!el)return
 const issue=storageProblem()
 el.querySelector('small').textContent=(issue||'This browser profile saves what you type. Anyone using it can reopen your notes.')+' Leave out confidential details.'
 el.classList.toggle('warn',!!issue)
}
function writingPolicy(){
 const [page,id]=view(),main=$('main')
 const exam=page==='exam',start=exam&&main.querySelector('[data-do^="beginMock:"]')
 if(!start&&!((page==='notebook'&&id)||page==='phone'||page==='place'||page==='play'&&id==='follow'||
     page==='day'&&+id>=22||exam&&+id>=4))return
 const field=main.querySelector('textarea[data-field]')
 let target=start&&start.closest('.row')||field?.closest('.field,.editor-box')
 if(!target)return
 while(target.parentElement?.closest('details'))target=target.parentElement.closest('details')
 target.insertAdjacentHTML('beforebegin','<div id="writing-policy" class="writing-policy"><small></small>'+btn('backup','Backup','text','save')+'</div>')
 updateStoragePolicy()
}

// Tick only while a clock can change. Recheck elapsed wall time on return.
let clockPulse=0
function refreshTimers(){
 const active=!document.hidden&&timerActive.some(check=>check())
 if(active&&!clockPulse)clockPulse=setInterval(()=>{
  for(const tick of timers)tick()
  refreshTimers()
 },500)
 if(!active&&clockPulse){clearInterval(clockPulse);clockPulse=0}
}
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden)for(const tick of timers)tick()
 refreshTimers()
})

// --- state.js ---
// One writer per origin. Accept older v2 checkpoints and preserve their evidence.
// Large profiles also have a small synchronous log of changes since that save.
const KEY='beat-byte.leo.v2',EDITS=KEY+'.edits',WRITER=KEY+'.writer',TRANSFER=KEY+'.transfer'
const empty=()=>({schema:2,rev:0,route:'play',v:{},runs:[],timer:null,events:[],reviews:{}})
let state=empty(),baseline=null,volatile=false,stale=false,damaged=false,resuming=false,passive=false
let journal=null,checkpointRev=0,checkpointTimer=0,releaseWriter=null,fallbackOwner=''
const changed=new Set()
const val=(k,fallback='')=>Object.hasOwn(state.v,k)?state.v[k]:fallback
const set=(k,x)=>{
 const text=String(x)
 if(state.v[k]!==text){state.v[k]=text;changed.add(k);fieldVersion++}
}
const drop=(...keys)=>keys.forEach(k=>{
 if(Object.hasOwn(state.v,k)){delete state.v[k];changed.add(k);fieldVersion++}
})
const flag=k=>val(k)==='1'
const integer=(n,max=1e12)=>Number.isSafeInteger(n)&&n>=0&&n<=max
const num=(k,max=9999,fallback=0)=>integer(+val(k,fallback),max)?+val(k,fallback):fallback
const pick=(k,options,fallback=options[0])=>options.includes(val(k))?val(k):fallback
const record=x=>!!x&&typeof x==='object'&&!Array.isArray(x)
const plain=(x,n=40000)=>typeof x==='string'&&x.length<=n
const keyOK=k=>/^[a-z][a-zA-Z0-9._-]{0,99}$/.test(k)&&!['__proto__','constructor','prototype'].includes(k)
const validFields=v=>record(v)&&Object.entries(v).every(([k,x])=>keyOK(k)&&plain(x,k.startsWith("check.")?160000:40000))
// With an open mock, a direct reader visit is a preview. Clock, edit-log
// and pagehide checkpoints must still preserve the previous return point.
let readerPreview=null
const previewingBook=()=>readerPreview?.owner===state&&readerPreview.route===state.route
const checkpointState=()=>previewingBook()?{...state,route:readerPreview.prior}:state
const view=()=>state.route.split(':')
const here=()=>view()[0]
// A failed write and an unread receipt are different. Keep the exact previous
// and attempted byte pairs in memory until the same writer can check again.
let receipt=null,cleanupPending=false,stagedChange='',unread=false
let switching=false,transferIssue='',ownershipChanged=false,unopenedPair=null
let fieldVersion=0,savedVersion=null
const unconfirmedSave=()=>receipt!==null
const unconfirmedChange=()=>stagedChange
const discardPending=()=>stagedChange==='discard'
const writer=()=>releaseWriter||fallbackOwner
const ownsStorage=()=>!!writer()
const canPersist=()=>ownsStorage()&&!passive&&!stale&&!damaged&&!volatile&&!cleanupPending&&!receipt&&!unread
function ownerWarning(){
 if(switching)return 'Switching tabs. Keep this page open. Edits stay in this tab until the switch finishes.'
 if(transferIssue)return transferIssue
 if(ownershipChanged)return 'Saving is paused here. Edits stay in this tab. Use Recovery to take control.'
 return 'Another tab controls saving. Edits stay in this tab.'
}
function storageProblem(){
 if(passive)return ownerWarning()
 if(stale&&unread)return 'A separate saved record is now available. Back up this tab before reopening.'
 if(stale)return 'This tab has a separate copy. The saved data or writer changed. Back up here before reopening.'
 if(receipt?.key===KEY||receipt?.step==='edit')return 'Save unconfirmed. This tab could not check what was saved. Back up here and retry.'
 if(cleanupPending)return 'The latest record was saved, but older edits may remain in this browser. Retry cleanup. New work stays in this tab.'
 if(unread)return 'Local saving is unavailable. This tab could not check the saved copy. Back up here and retry.'
 if(damaged)return 'The saved record could not be read. The original is preserved. New work stays in this tab.'
 if(volatile)return 'Saving is unavailable. Changes stay in this tab. Back up before closing.'
 return ''
}
function storageAlert(){
 const el=$('warning'),dialog=$('dialogStorage'),text=storageProblem()
 const status=$('backupStorage')
 if(status&&text&&status.textContent!==text){status.textContent=text;status.className='notice warn'}
 if(dialog&&dialog.textContent!==text){dialog.textContent=text;dialog.hidden=!text}
 if(el.dataset.issue===text)return
 el.dataset.issue=text
 el.hidden=!text
 const summary=switching?'Switching tabs…':transferIssue?'Saving paused · back up here':passive?'Edits stay in this tab':stale?'Separate copy · back up here':
  cleanupPending?'Older edits may remain':receipt?'Save unconfirmed':damaged?'Unreadable save · edits stay here':'Unsaved · back up before closing'
 el.innerHTML=text?`<span class="save-detail">${esc(text)}</span><span class="save-summary" aria-hidden="true">${summary}</span>
  <button type="button" class="text" data-do="backup" aria-label="Recovery options">Recovery<span class="save-detail"> options</span></button>`:''
 updateStoragePolicy()
 updateAttachmentReceipt()
}
function hasStoredMock(id){
 try{
  if(damaged||receipt||stagedChange)return null
  const saved=JSON.parse(localStorage.getItem(KEY))
  if(saved?.timer?.id===id)return true
  // A previous discard may have committed the checkpoint but failed to
  // clear a private answer in the edit log. A retry must verify both.
  const edit=JSON.parse(localStorage.getItem(EDITS))
  return [saved?.v,edit?.fields].some(fields=>fields&&
   Object.keys(fields).some(k=>fields[k]!==null&&ownsMockKey(id,k)))
 }catch{return null}
}
// Fields are changed only through set/drop. Reviews and milestones are
// recorded with events. Runs and events are append-only except for staged
// replacement, history rollover and explicit removal of answer excerpts.
function modelVersion(){
 return {state,fieldVersion,rev:state.rev,route:state.route,timer:JSON.stringify(state.timer),
  runs:state.runs.length,events:state.events.length,last:state.events.at(-1)}
}
function modelMatches(version,allowFields=false){
 return !!version&&version.state===state&&version.rev===state.rev&&version.timer===JSON.stringify(state.timer)&&
  version.runs===state.runs.length&&version.events===state.events.length&&version.last===state.events.at(-1)&&
  (allowFields||version.fieldVersion===fieldVersion&&version.route===state.route)
}
const readPair=()=>({base:localStorage.getItem(KEY),log:localStorage.getItem(EDITS)})
const knownPair=()=>({base:baseline,log:journal})
const equalPair=(a,b)=>a.base===b.base&&a.log===b.log
const stillWriter=token=>token&&token===writer()&&(!fallbackOwner||localStorage.getItem(WRITER)===token)
function decodePair({base,log}){
 // Only two successful empty reads constitute an empty profile.
 if(base===null){
  if(log!==null)throw Error()
  return {saved:empty(),rev:0,keys:[],obsolete:false}
 }
 const saved=JSON.parse(base),rev=saved.rev,keys=[]
 let obsolete=false
 if(log!==null){
  const edit=JSON.parse(log)
  if(!record(edit)||!integer(edit.rev)||!integer(rev))throw Error()
  const cleared=Object.keys(edit).length===1
  if(!cleared&&(!record(edit.fields)||!integer(edit.base)||!integer(edit.length)||edit.base>=edit.rev||
    !plain(edit.route,110)||Object.entries(edit.fields).some(([k,v])=>!keyOK(k)||v!==null&&!plain(v,k.startsWith('check.')?160000:40000))))throw Error()
  if(edit.rev>rev){
   if(cleared||edit.base!==rev||edit.length!==base.length)throw Error()
   for(const [k,v] of Object.entries(edit.fields)){
    if(v===null)delete saved.v[k]
    else saved.v[k]=v
    keys.push(k)
   }
   saved.route=edit.route;saved.rev=edit.rev
  }else obsolete=!cleared
 }
 if(!validShape(saved))throw Error()
 return {saved,rev,keys,obsolete}
}
function adoptPair({base,log},{saved,rev,keys,obsolete}){
 clearTimeout(checkpointTimer)
 baseline=base;journal=log;checkpointRev=rev
 state=saved;resuming=base!==null
 stale=damaged=volatile=unread=false
 stagedChange='';receipt=null;unopenedPair=null
 changed.clear();keys.forEach(k=>changed.add(k))
 savedVersion=base===null?null:modelVersion()
 cleanupPending=obsolete
 if(!passive){
  if(!ownsStorage())volatile=true
  else if(obsolete)cleanJournal()
 }
 storageAlert()
}
function load(){
 let pair,candidate
 try{
  pair=readPair()
  candidate=decodePair(pair)
 }catch{
  if(pair){baseline=pair.base;journal=pair.log;damaged=true}
  else unread=volatile=true
  storageAlert();return
 }
 adoptPair(pair,candidate)
}
function checkPair(){
 const current=readPair()
 if(!stillWriter(receipt?.owner||writer()))stale=true
 else if(unread){
  // Newly readable data has no trusted relationship to this tab.
  if(current.base!==null||current.log!==null)stale=true
  else unread=false
 }else if(receipt&&equalPair(current,receipt.after))confirmWrite()
 else if(equalPair(current,receipt?.before||knownPair()))receipt=null
 else stale=true
 if(stale)throw Error()
}
function hasPrivateEdits(log){
 if(log===null)return false
 try{
  const edit=JSON.parse(log)
  return !(record(edit)&&integer(edit.rev)&&Object.keys(edit).length===1)
 }catch{return true}
}
function confirmWrite(){
 const {after,rev,step}=receipt
 baseline=after.base;journal=after.log
 if(step==='checkpoint'){
  checkpointRev=rev
  cleanupPending=hasPrivateEdits(journal)
 }else if(step==='cleanup')cleanupPending=false
 if(step!=='cleanup')state.rev=rev
 receipt=null
}
function write(key,value,rev,step){
 const owner=writer(),before=knownPair()
 if(!stillWriter(owner)){stale=true;throw Error()}
 const after=key===KEY?{base:value,log:before.log}:{base:before.base,log:value}
 if(value===null)localStorage.removeItem(key)
 else localStorage.setItem(key,value)
 receipt={owner,before,after,rev,key,step}
 const current=readPair()
 if(!stillWriter(owner)){stale=true;throw Error()}
 if(!equalPair(current,after)){
  if(equalPair(current,before))receipt=null
  else stale=true
  throw Error()
 }
 confirmWrite()
}
function cleanJournal(){
 // Never remove a newer edit or clear another writer's record. Use an inert
 // receipt if deletion is disallowed but replacement still works.
 try{
  if(passive||stale||!cleanupPending||!ownsStorage())return false
  checkPair()
  if(!cleanupPending)return true
  try{write(EDITS,null,checkpointRev,'cleanup')}
  catch{
   if(receipt||stale)throw Error()
   checkPair()
   write(EDITS,JSON.stringify({rev:checkpointRev}),checkpointRev,'cleanup')
  }
  return true
 }catch{volatile=true;return false}
}
function writeFields(rev){
 const fields=Object.fromEntries([...changed].map(k=>[k,val(k,null)]))
 const values=Object.fromEntries(Object.entries(fields).filter(([,x])=>x!==null))
 if(!validFields(values)||!validEntries(values)||!ownsAttemptFields(values,state.timer?.id,state.runs)||!validRoute(state.route)||
    state.v['sig.path']!==undefined&&!isPath(state.v['sig.path']))throw Error()
 const delta=JSON.stringify({base:checkpointRev,length:baseline.length,rev,route:checkpointState().route,fields})
 if(delta.length>128*1024)return false
 try{write(EDITS,delta,rev,'edit')}
 catch{
  if(receipt||stale)throw Error()
  // Only a rejected log write can fall back to replacing the checkpoint.
  checkPair()
  return false
 }
 clearTimeout(checkpointTimer)
 checkpointTimer=setTimeout(checkpoint,1200)
 savedVersion=modelVersion()
 return true
}
function save(force=false,fieldsOnly=false,operation=''){
 if(passive||stale||damaged||stagedChange&&stagedChange!==operation||!force&&!canPersist())return false
 const recovering=!!receipt||cleanupPending
 try{
  if(!ownsStorage())throw Error()
  checkPair()
  if(cleanupPending&&!cleanJournal())throw Error()
  // A lost receipt can be the last step of an already successful operation.
  // Commit only later changes. Never replay an event, review or discard.
  const profile=checkpointState()
  const same=recovering&&baseline!==null&&JSON.stringify(profile)===baseline
  if(!same){
   const rev=Math.max(state.rev,checkpointRev)+1
   if(!integer(rev))throw Error()
   if(fieldsOnly&&baseline?.length>=(fieldsOnly==='mission'?192:96)*1024&&modelMatches(savedVersion,true)&&
      !(state.timer&&expiredMock(state.timer))&&writeFields(rev))return true
   if(state.timer)checkpointMock(state.timer)
   if(!validShape(profile))throw Error()
   const next=JSON.stringify({...profile,rev})
   write(KEY,next,rev,'checkpoint')
  }
  changed.clear();savedVersion=modelVersion()
  clearTimeout(checkpointTimer)
  if(cleanupPending&&!cleanJournal())throw Error()
  volatile=false;stagedChange='';unopenedPair=null
  storageAlert()
  return true
 }catch{
  // These actions stage a destructive edit and restore the prior UI on
  // failure. A generic retry must never resurrect a committed removal.
  if(operation&&(receipt||cleanupPending))stagedChange=operation
  volatile=true;storageAlert();return false
 }
}
const saveFields=()=>save(false,true)
function saveRender(mode){
 // A field refresh may still establish a route or change a timer. Prove
 // that the last acknowledged model is identical before skipping the write.
 if(mode==='refresh'&&modelMatches(savedVersion)&&canPersist()){
  checkStorage()
  return canPersist()
 }
 return save(false,mode==='mission'?'mission':false)
}
function checkpoint(){
 if(journal!==null&&state.rev>checkpointRev&&canPersist())save()
}
let claimGeneration=0
function relinquish(){
 ++claimGeneration
 checkpoint()
 if(releaseWriter){releaseWriter();releaseWriter=null}
 if(fallbackOwner){
  try{if(localStorage.getItem(WRITER)===fallbackOwner)localStorage.removeItem(WRITER)}catch{}
  fallbackOwner=''
 }
 switching=false;passive=true;ownershipChanged=true
 pagePositions.clear();forgetEditorHistory()
}
function yieldToTab(){
 if(!ownsStorage())return
 interruptMock()
 relinquish()
 transferIssue=''
 storageAlert()
 if(state.timer&&here()==='exam'){
  stopWorker('');closeModal();render(false,false)
 }
}
// Web Locks cover the comparison and the write, including asynchronous results,
// selection changes and the last synchronous pagehide checkpoint. Never steal
// an active lock. The previous owner must release it before control can move.
async function claimWriter(waitForRelease){
 const generation=++claimGeneration
 try{
  if(navigator.locks){
   const request=options=>new Promise((resolve,reject)=>{
    const abort=new AbortController()
    const timer=setTimeout(()=>{abort.abort();resolve(false)},3000)
    // Web Locks forbids a signal on an ifAvailable request. Combining
    // them would silently put startup and takeover on different backends.
    const params=options.ifAvailable?options:{signal:abort.signal}
    navigator.locks.request(KEY,params,lock=>{
     clearTimeout(timer)
     if(!lock||abort.signal.aborted||generation!==claimGeneration)return resolve(false)
     return new Promise(release=>{releaseWriter=release;resolve(true)})
    }).catch(e=>{clearTimeout(timer);reject(e)})
   })
   if(waitForRelease)return await request({})
   if(await request({ifAvailable:true}))return true
   // A previous page may still be finishing pagehide during a reload.
   await new Promise(done=>setTimeout(done,80))
   return generation===claimGeneration&&await request({ifAvailable:true})
  }
 }catch(e){if(e.name==='AbortError'||generation!==claimGeneration)return false}
 // Older browsers have no atomic lock API. Elect an owner before enabling
 // writes, check its token on every commit and keep other drafts separate.
 try{
  if(waitForRelease)await waitForRelease()
  else if(localStorage.getItem(WRITER)!==null)return false
  if(generation!==claimGeneration)return false
  const token=String(crypto.getRandomValues(new Uint32Array(4)))
  localStorage.setItem(WRITER,token)
  await new Promise(done=>setTimeout(done,80))
  if(localStorage.getItem(WRITER)!==token)return false
  if(generation!==claimGeneration){localStorage.removeItem(WRITER);return false}
  fallbackOwner=token
  return true
 }catch{return null}
}
async function startStorage(ready){
 passive=(await claimWriter())===false
 ready()
 window.addEventListener('pagehide',relinquish)
 window.addEventListener('pageshow',async e=>{
  if(!e.persisted)return
  passive=(await claimWriter())===false||!!transferIssue
  if(!passive&&!ownsStorage())volatile=true
  checkStorage()
  if(state.timer&&here()==='exam')render(false,false)
 })
}
function checkStorage(){
 if(switching)return
 try{
  const current=readPair()
  if(fallbackOwner&&localStorage.getItem(WRITER)!==fallbackOwner||receipt&&receipt.owner!==writer()||
    !unread&&!equalPair(current,knownPair())&&!(receipt&&equalPair(current,receipt.after)))stale=true
 }catch{volatile=true}
 storageAlert()
}
window.addEventListener('storage',e=>{
 if(e.key===TRANSFER&&e.newValue!==null){
  if(ownsStorage()){
   try{if(localStorage.getItem(TRANSFER)!==e.newValue)return}catch{return}
   yieldToTab()
   try{if(localStorage.getItem(TRANSFER)===e.newValue)localStorage.removeItem(TRANSFER)}catch{}
  }
  return
 }
 if(e.key===WRITER&&fallbackOwner){
  try{if(localStorage.getItem(WRITER)!==fallbackOwner)yieldToTab()}
  catch{volatile=true;storageAlert()}
  return
 }
 if(e.key===KEY||e.key===EDITS||e.key===null)checkStorage()
})
actions.takeControl=()=>modal('Take control in this tab?',stack(
 '<p>Open the latest saved copy here. Changes made only in this tab will be replaced. An open mock will be marked interrupted.</p>',
 fullBackupNotice(),btn('backupExport','Back up this tab','quiet','download'),
 line(btn('confirmTransfer','Take control','primary','',switching?'disabled':''),btn('close','Cancel'))))
async function acquireTransfer(){
 // A Web Lock can arrive before the old owner's storage updates. Wait for
 // its receipt or a bounded grace period if the owner closed or crashed.
 const ticket=String(crypto.getRandomValues(new Uint32Array(4)))
 let received
 const receipt=new Promise(resolve=>{received=resolve})
 const acknowledge=e=>{
  if(e.key===TRANSFER&&e.oldValue===ticket&&e.newValue===null)received()
 }
 const waitForRelease=async()=>{
  const timeout=setTimeout(received,500)
  await receipt
  clearTimeout(timeout)
 }
 window.addEventListener('storage',acknowledge)
 try{
  try{localStorage.setItem(TRANSFER,ticket)}catch{received()}
  const acquired=await claimWriter(waitForRelease)
  if(acquired)await waitForRelease()
  return acquired
 }finally{
  window.removeEventListener('storage',acknowledge)
  try{if(localStorage.getItem(TRANSFER)===ticket)localStorage.removeItem(TRANSFER)}catch{}
 }
}
actions.confirmTransfer=async()=>{
 const button=$('modal').querySelector('[data-do="confirmTransfer"]')
 if(!passive||switching||!button||button.disabled)return
 const draft=modelVersion()
 switching=true;button.disabled=true;storageAlert()
 // Confirmation starts a transaction independent of the dialog. Dismissing
 // it cannot silently abandon the lock after the previous tab has released.
 let pair,candidate,owner
 try{
  if(ownsStorage()||await acquireTransfer()){
   owner=writer()
   if(stillWriter(owner)){
    pair=readPair()
    candidate=decodePair(pair)
    if(!stillWriter(owner)||!equalPair(pair,readPair()))candidate=null
   }
  }
 }catch{candidate=null}
 if(!switching)return
 switching=false
 if(!candidate||!modelMatches(draft)){
  unopenedPair=pair&&!candidate?pair:null
  transferIssue=ownsStorage()?'This tab has control. Saving is paused. Your draft stays here. '+
    (candidate?'It changed during the switch.':'The saved copy could not be opened.')+' Back up and try again.':
    'Saving is paused here. Your draft stays in this tab. Close other tabs and try taking control again.'
  storageAlert()
  if(button.isConnected&&$('modal').open)modal('Saving paused',stack(
   originalActions(),fullBackupNotice(),btn('backupExport','Back up this tab','quiet','download'),
   line(btn('takeControl','Try taking control again','primary'),btn('close','Close'))))
  return
 }
 stopWorker('');forgetEditorHistory();stopAnimation();expanded=false
 passive=false;transferIssue='';ownershipChanged=false
 adoptPair(pair,candidate)
 if(state.timer&&!state.timer.closed&&!state.timer.interrupted){state.timer.interrupted=true;save()}
 resetNavigation()
 closeModal();render(true,false)
}

const defaultAreas=['Python foundations','Interview algorithms','System design','Engineering & leadership','Assessment & loop']
const area=n=>defaultAreas[n<=7?0:n<=14?1:n<=21?2:n<=26?3:4]
const DAY=86400000
const gaps=[1,3,7,14]
// Keep first-pass dates and assisted counts from entries leaving the log.
// A legacy v2 record contributes exactly the evidence it still contains.
const milestoneKinds=['independent','explained','self']
function lifetimeSkills(kind){
 const skills=new Set(Object.keys(state.milestones?.[kind]||{}))
 for(const e of state.events)if(e.kind===kind&&e.outcome==='pass')skills.add(e.skill)
 return skills
}
function helpCount(){
 return (state.milestones?.assisted||0)+state.events.filter(e=>e.kind==='assisted').length
}
function validMilestones(m){
 return m===undefined||record(m)&&integer(m.assisted)&&milestoneKinds.every(kind=>
  record(m[kind])&&Object.entries(m[kind]).every(([key,when])=>keyOK(key)&&skillInfo(key)&&integer(when,8.64e15)))
}
function logEvent(skill,kind,outcome,detail='',source='feedback'){
 state.events.push({skill,kind,outcome,detail:excerpt(detail,300),source,when:Date.now()})
 if(state.events.length>4000){
  const archive=state.milestones??={assisted:0,independent:{},explained:{},self:{}}
  for(const e of state.events.splice(0,100)){
   if(e.kind==='assisted')archive.assisted++
   if(e.outcome==='pass'&&milestoneKinds.includes(e.kind))archive[e.kind][e.skill]??=e.when
  }
 }
}
function grade(skill,mode,pass,detail='',source='feedback'){
 const now=Date.now(),old=state.reviews[skill]
 logEvent(skill,mode,pass?'pass':'miss',detail,source)
 const solo=mode!=='assisted'
 const level=old?.level??0
 let next=level, due=old?.due??now
 if(!pass||!solo){next=0;due=now}
 else if(!old||due<=now||level===0){
  due=now+DAY*gaps[Math.min(level,3)]
  next=Math.min(4,level+1)
 }
 state.reviews[skill]={level:next,due,miss:!pass,assisted:!solo,when:now}
}
function validate(z){
 return record(z)&&z.schema===2&&integer(z.rev)&&validRoute(z.route,z)&&validFields(z.v)&&validMilestones(z.milestones)
  &&Array.isArray(z.events)&&z.events.every(e=>record(e)&&keyOK(e.skill)&&plain(e.kind,30)&&plain(e.outcome,20)&&plain(e.detail,300)&&integer(e.when,8.64e15)&&(e.source===undefined||['answer','feedback'].includes(e.source)))
  &&record(z.reviews)&&Object.entries(z.reviews).every(([k,r])=>keyOK(k)&&record(r)&&integer(r.level,4)&&integer(r.due,8.64e15)&&integer(r.when,8.64e15)&&typeof r.miss==='boolean'&&typeof r.assisted==='boolean')
  &&Array.isArray(z.runs)&&z.runs.every(validRun)&&validTimer(z.timer)
}
const suits=['play','course','lab','notebook','mocks','readiness']
function validRoute(route,model=state){
 if(!plain(route,110))return false
 const [id,b,c,d]=route.split(':')
 if(d!==undefined||!Object.hasOwn(screens,id))return false
 if(id==='lab'&&b!=null)return c===undefined&&Object.hasOwn(DATA.labs,b)
 if(id==='play'&&b!=null)return c===undefined&&Object.hasOwn(missions,b)
 if(id==='history'&&!(integer(+b)&&+b<model.runs?.length))return false
 if(routeTests[id])return routeTests[id](b,c)
 return b===undefined
}
const routeTests={}


// --- activities.js ---
// Per-day interaction state lives under dN.a.*. The common lesson controller
// records the attempt, renders feedback and owns progression.
const activities={}
const av=(k,f='')=>v('a.'+k,f)
const an=(k,m=100,f=0)=>readNum('a.'+k,m,f)
const ap=(k,t)=>put('a.'+k,t)
const move=(cmd,label,cls='',glyph='',extra='')=>btn('move:'+cmd,label,cls,glyph,extra+(challengeSolved()?' disabled':''))
const activityGroup=(name,body,cls='row')=>`<div role="group" aria-label="${esc(name)}" class="${cls}">${body}</div>`
const optionMove=(cmd,label,chosen,cls='',name='')=>move(cmd,label,(chosen?'selected ':'')+cls,'',`aria-pressed="${chosen}"`+(name?' aria-label="'+esc(name)+'"':''))
const lessonPrompt=(id,active)=>' id="'+esc(id)+'" tabindex="-1"'+(active?' data-focus-next':'')
const question=(title,body='',focus='')=>'<h2'+(focus?lessonPrompt(focus,!challengeSolved()):'')+'>'+esc(title)+'</h2>'+(body?'<p>'+esc(body)+'</p>':'')
const casePrompt=(id,body)=>'<div class="case-prompt" role="group" aria-labelledby="stem-'+id+'"'+lessonPrompt(id,!challengeSolved())+'><div id="stem-'+id+'">'+body+'</div></div>'
const cells=(items,index=-1,done=-1)=>'<div class="cells">'+Array.from(items,(a,i)=>`<span class="${i===index?'cursor':i<=done?'past':''}"${i===index?' aria-current="step"':''}>${esc(a)}</span>`).join('')+'</div>'
function currentItem(items,i,label,description=items[i]){
 const text=i<items.length?label+' '+(i+1)+' of '+items.length+' · '+description:'All '+items.length+' processed'
 return cells(items,i,i-1)+'<p class="current-item"><strong>'+esc(text)+'</strong></p>'
}
const textIn=(k,label,hint='',rows=2)=>field(dk('a.'+k),label,hint,rows)
const codeBlock=t=>'<pre class="sample"><code>'+esc(t)+'</code></pre>'
function meterValue(title,value){return '<div class="value"><small>'+esc(title)+'</small><strong>'+esc(value)+'</strong></div>'}
const numList=(k,max=20)=>[...av(k)].filter(c=>/^\d$/.test(c)&&+c<max).map(Number)
function toggleNum(k,i,max=10){
 const a=numList(k,max)
 ap(k,a.includes(i)?a.filter(n=>n!==i).join(''):a.join('')+i)
}
const boundary=(x,lo,hi)=>x<0||x>100?'invalid':(lo?x<=20:x<20)?'low':(hi?x<=80:x<80)?'normal':'high'
function comparison(key,limit,inclusive){
 const name='Toggle '+(key==='lo'?'low':'upper')+' boundary · less than '+(inclusive?'or equal to ':'')+limit
 return move(key,inclusive?'≤':'<','operator','','aria-label="'+name+'"')
}
activities[1]=[()=>{
 const lo=an('lo',1,1),hi=an('hi',1,1),x=Number(av('test','20'))
 return question('Repair the battery gauge','Low means 0–19. Normal is 20–79 and high is 80–100. Tap the two comparisons to fix this program.')+
 `<div class="gauge" aria-hidden="true"><div class="battery" style="--level:${Math.max(0,Math.min(100,Number.isFinite(x)?x:0))}%"><i></i><b></b></div></div>`+
 activityGroup('Battery level',[19,20,79,80,100].map(n=>optionMove('test:'+n,n+'%',n===x)).join(''))+
 `<div class="code-patch"><div>if p &lt; 0 or p &gt; 100 → invalid</div><div>elif p ${comparison('lo',20,lo)} 20 → low</div><div>elif p ${comparison('hi',80,hi)} 80 → normal</div><div>else → high</div></div>`+
 note('At '+x+'% this code returns '+boundary(x,lo,hi)+'.')+move('run','Test every boundary','primary','play')
},(op,x)=>{
 if(op==='test')ap('test',x)
 else if(op!=='run')ap(op,1-an(op,1,1))
 else{
  const bad=[-1,0,19,20,79,80,100,101].find(n=>boundary(n,an('lo',1,1),an('hi',1,1))!==boundary(n,0,0))
  if(bad===undefined)return [true,'Both comparisons exclude equality. The earlier range check rejects −1 and 101.']
  ap('test',bad);return [false,'At '+bad+' the next band has already begun. With ≤ the preceding branch chooses '+boundary(bad,1,1)+' too soon.']
 }
}]
const health='HHDHHHD'
function loopPair(i){
 const runs=health.slice(0,i).split('D').map(x=>x.length)
 return [runs.at(-1),Math.max(...runs)]
}
activities[2]=[()=>{
 const i=an('i',health.length),[cur,best]=loopPair(i)
 return question('Be the loop','Read the current event. H is healthy and D breaks the run. Update the current count without losing your record.')+
 currentItem(health,i,'Event')+line(meterValue('Current',cur),meterValue('Longest',best))+
 line(move('add','Add one','grow','plus'),move('zero','Reset current','grow','reset'))+
 codeBlock('best = max(best, current)')
},op=>{
 const i=an('i'),[cur,best]=loopPair(i)
 if(health[i]==='H'&&op==='zero')return [false,'An H extends your current run from '+cur+' to '+(cur+1)+'. Resetting would lose this healthy event.']
 if(health[i]==='D'&&op==='add')return [false,'D interrupts the run. Adding one would count a down event as healthy. Keep best = '+best+'.']
 ap('i',i+1)
 return i+1===health.length?[true,'The last D leaves current at 0, but the record survives at 3.']:[null,'Event '+(i+1)+' applied. Check the next reading.']
}]
activities[3]=[()=>{
 const step=an('i',2),phase=an('repeat',1),items='ABBA'
 if(phase)return question('Which repeated ID appeared earliest?','The rule changed. Return the repeated ID whose original position is smallest. Explain why you may need the last event.','repeat-rule')+
  cells(items)+textIn('explain','Why did the answer change?','What did you know at the second B?')+line(move('A','A','grow'),move('B','B','grow'))
 return question('Sound the first alert','Scan left to right. Store a new ID or alert as soon as an ID repeats.')+
  currentItem(items,step,'Event')+meterValue('Seen before this item',items.slice(0,step).split('').join(', ')||'Empty')+
  line(move('add','Remember '+items[step],'grow'),move('alert','Alert on '+items[step],'grow','flash'))
},op=>{
 const i=an('i')
 if(an('repeat')){
  if(!av('explain').trim())return [null,'Write the reason you would change or keep the original answer.']
  if(op!=='A')return [false,'B repeats first, but its first copy is at index 1. Check the ID at index 0 against the final item.']
  return [true,'A first occurs at index 0. B completes first, at index 2. For the new rule, minimize first positions among IDs that eventually repeat.']
 }
 if(i===2&&op==='alert'){ap('repeat',1);return [null,'B is the first ID observed twice. The next question changes the ordering.']}
 if(i===2)return [false,'The set already contains B. Storing it a second time silently loses the first alert.']
 if(op==='alert')return [false,'There is no earlier copy of '+'AB'[i]+'. Test membership before inserting it.']
 ap('i',i+1);return [null,'Stored '+'AB'[i]+'. Compare the next item with the set.']
}]
const windowText='ABCACCB'
function windowInfo(){
 const l=an('l',6),r=Math.max(l,an('r',6,1)),span=windowText.slice(l,r+1)
 return {l,r,span,k:new Set(span).size}
}
activities[4]=[()=>{
 const {l,r,span,k}=windowInfo()
 return question('Frame the longest legal window','Move the two ends. Find the longest contiguous part with at most two distinct IDs.')+
  '<div class="cells">'+[...windowText].map((c,i)=>`<span class="${i>=l&&i<=r?'cursor':''}">${c}</span>`).join('')+'</div>'+
  line(meterValue('Window',span),meterValue('Length',span.length),meterValue('Distinct',k),meterValue('IDs',[...new Set(span)].join(' ')))+
  ['l','r'].map((key,i)=>`<div class="stepper">${move(key+':-1','←','','','aria-label="Move '+(i?'right':'left')+' end earlier"')}<strong>${i?'Right':'Left'} · ${i?r:l}</strong>${move(key+':1','→','','','aria-label="Move '+(i?'right':'left')+' end later"')}</div>`).join('')+move('submit','Check window','primary')
},(key,d)=>{
 const {l,r,span,k}=windowInfo()
 if(key==='l')ap('l',Math.max(0,Math.min(l+Number(d),r)))
 else if(key==='r')ap('r',Math.max(l,Math.min(6,r+Number(d))))
 else if(k>2)return [false,span+' contains A, B and C. Remove copies until one of the counts falls to zero.']
 else if(span.length<4)return [false,'Legal, but a longer window exists. Look for the A surrounded by several Cs.']
 else return [true,'C A C C has length 4. Any length-5 window contains all three IDs. Counts make each removal unambiguous.']
}]
const slots=[2,5,5,11,16,17]
function searchBounds(){
 let lo=0,hi=slots.length
 for(const c of av('log').slice(0,5)){
  const mid=(lo+hi)>>1
  if(c==='R')lo=mid+1
  else hi=mid
  if(lo>=hi)break
 }
 return {lo,hi,mid:(lo+hi)>>1}
}
activities[5]=[()=>{
 const {lo,hi,mid}=searchBounds()
 return question('Cut the search space','Find the first start at or after 5. Preserve the answer as you shrink the half-open search interval.')+
  cells(slots,mid)+codeBlock('lo = '+lo+'    hi = '+hi+'    mid = '+mid+'\nstarts[mid] = '+slots[mid])+
  line(move('L','hi = mid','grow'),move('R','lo = mid + 1','grow'))
},op=>{
 const {mid}=searchBounds(),x=slots[mid]
 if(op==='R'&&x>=5)return [false,'A start of '+x+' qualifies. Passing it might discard the first valid index, especially on equality.']
 if(op==='L'&&x<5)return [false,'The value '+x+' is too early. Every element to its left is also too early.']
 ap('log',av('log')+op)
 const {lo,hi}=searchBounds()
 return lo===hi?[true,'The bounds meet at index '+lo+'. A duplicate later in the list is irrelevant.']:[null,'The possible first match now lies between '+lo+' and '+hi+' inclusive, with hi as the current fallback.']
}]
const glyphStream='([)]'
activities[6]=[()=>{
 const i=an('i',2)
 return question('Find the first parser error','Push openings. Pop only a matching top. Reject the first invalid event.')+
 currentItem(glyphStream,i,'Symbol',glyphStream[i]+' '+['left parenthesis','left bracket','right parenthesis'][i])+codeBlock('stack = '+JSON.stringify([...glyphStream.slice(0,i)]))+
 line(move('push','Push'),move('pop','Pop'),move('reject','Reject'))
},op=>{
 const i=an('i',2)
 if(i<2&&op!=='push')return [false,'The opening '+glyphStream[i]+' creates an obligation. It cannot close a previous pair.']
 if(i===2)return op==='reject'?[true,'The closing ) conflicts with the most recent opening [. Counting totals would miss this nesting error.']:[false,'The stack top is [. Popping it for ) would accept a crossing pair.']
 ap('i',i+1)
}]
const badWindow=['left = 0','for i, x in enumerate(ids):','    if x in seen:','        left = seen[x] + 1','    seen[x] = i','    best = max(best, i - left + 1)']
function sourceLine(source,i){
 // Keep the literal Python spaces. Hang continuations by up to one indent
 // so the nested line remains readable on narrow screens at enlarged type.
 const hang=Math.min(4,source.length-source.trimStart().length)
 return `<button type="button" data-do="move:line:${i}" class="line-button" aria-label="Line ${i+1} · ${esc(source)}"><span>${i+1}</span><code style="padding-inline-start:${hang}ch;text-indent:-${hang}ch">${esc(source)}</code></button>`
}
activities[7]=[()=>{
 const patch=an('bug',1)
 return question('Stop the backward jump',patch?'Choose the update for left that keeps the window legal on A B B A.':'With seen = {} and best = 0, this loop reports 3 on A B B A. Tap the faulty line, then patch it.',patch?'patch-window':'')+
  (patch?line(move('max','max(left, seen[x] + 1)','code-option'),move('min','min(left, seen[x] + 1)','code-option'),move('plus','left + 1','code-option')):
  badWindow.map(sourceLine).join(''))+
  link('exam:0','Try the 35-minute coding mock','text','clock')
},(op,x)=>{
 if(op==='line'){
  if(x!=='3')return [false,'Trace the final A. The left edge was already 2. Which line assigns 1 and reintroduces a duplicate?']
  ap('bug',1);return [null,'The old A lies outside the window. Choose the update that never moves left backward.']
 }
 return op==='max'?[true,'max keeps left at 2 for the final A. The best length stays 2.']:[false,op==='min'?'min(2, 1) returns 1 and includes B twice.':'Moving one step is insufficient on A B C C. The new left edge must jump past the first C.']
}]
// A shared graph surface for explicit node manipulation. Adjacent list text
// exposes directed edges to people who cannot inspect the drawing.
function diagram(points,pairs,seen='',live=null,direct=false,disabled=''){
 const edges=pairs.map(([a,b])=>{
  const [x,y]=points[a],[u,w]=points[b],X=3*x,Y=2*y,dx=3*u-X,dy=2*w-Y
  if(direct&&pairs.includes(b+a)){
   const xx=X+dx*.5,yy=Y+dy*.5,offset=dx>0?-46:46
   return `<path d="M${X} ${Y} Q${xx} ${yy+offset} ${X+dx} ${Y+dy}"/><path d="M-6 -4 1 0-6 4" transform="translate(${xx} ${yy+offset/2}) rotate(${dx>0?0:180})"/>`
  }
  const line=`<path d="M${X} ${Y}l${dx} ${dy}"/>`
  return direct?line+`<path d="M-5 -4 1 0-5 4" transform="translate(${X+dx*.55} ${Y+dy*.55}) rotate(${Math.atan2(dy,dx)*180/Math.PI})"/>`:line
 }).join('')
 return `<div class="dag" role="group" aria-label="${direct?'Links':'Parent to child'}. ${pairs.map(x=>x.split('').join(' to ')).join(', ')}"><svg viewBox="0 0 300 200" aria-hidden="true" preserveAspectRatio="none">${edges}</svg>`+
 Object.entries(points).map(([n,[x,y]])=>{
  const pressed=live!==null&&!disabled.includes(n)?`aria-pressed="${live.includes(n)}"`:''
  return move('node:'+n,n,seen.includes(n)?'visited':live?.includes(n)?'live':'','',`style="left:${x}%;top:${y}%" aria-label="Node ${n}${seen.includes(n)?', visited':''}" ${pressed} ${disabled.includes(n)?'disabled':''}`)
 }).join('')+'</div>'
}
const treePoints={R:[50,14],B:[26,48],C:[74,48],D:[12,85],E:[40,85],F:[74,85]}
activities[8]=[()=>question('Visit one layer at a time','Tap the nodes in breadth-first order, left to right within each level. Start at the root.')+
 diagram(treePoints,['RB','RC','BD','BE','CF'],av('nodes'))+meterValue('Visit order',av('nodes').split('').join(' → ')||'Empty'),
(op,n)=>{
 const prior=av('nodes'),next='RBCDEF'[prior.length]
 if(n!==next)return [false,n+' is out of order. '+(next==='C'?'B’s children must wait behind C, which is already queued.':'The next unvisited node in the current level is '+next+'.')]
 ap('nodes',prior+n)
 return n==='F'?[true,'The levels are [R], [B, C], [D, E, F]. A depth-first traversal would enter B’s subtree sooner.']:[null,'Visited '+n+'.']
}]
const gateways={A:[11,22],B:[40,22],C:[65,50],D:[22,80],F:[89,50]}
activities[9]=[()=>{
 const nodes=av('nodes'),level=an('layer',1)
 return casePrompt('frontier-'+level,question(level?'Frontier 2 of 2':'Frontier 1 of 2 · Seed two gateways','A and D both start at distance 0. Select every node exactly '+(level?2:1)+' hop'+(level?'s':'')+' away from the nearest gateway, then send that layer.'))+
  diagram(gateways,['AB','BC','DC','CF'],level?'ADBC':'AD',nodes,true,level?'ADBC':'AD')+
  line(meterValue('Selected',nodes.split('').join(', ')||'None'),move('send','Send layer','primary','arrow'))
},(op,n)=>{
 if(op==='node'){
  const p=av('nodes')
  ap('nodes',p.includes(n)?p.replace(n,''):p+n)
 }else{
  const layer=an('layer'),nodes=av('nodes').split('').sort().join('')
  if(nodes!==(layer?'F':'BC'))return [false,layer?'A has a longer route. Follow the edge from the already reached C.':'D reaches C in one move. A reaches B. F still requires another hop.']
  if(layer)return [true,'F is two hops from D. A single-source search from A would incorrectly report three for this objective.']
  ap('nodes','');ap('layer',1);return [null,'Both B and C are one hop away. Mark both when queued.']
 }
}]
const deploy={A:[16,18],B:[16,81],C:[52,50],D:[87,50]}
activities[10]=[()=>{
 const cycle=an('cycle',1),prior=av('done')
 return casePrompt('rollout-order-'+cycle,question(cycle?'Case 2 of 2 · A new prerequisite':'Case 1 of 2 · Choose a valid rollout order',cycle?'D must now finish before C. Run all possible jobs and declare a block if the remaining jobs cannot start.':'Tap a job only after every incoming dependency is complete. Either ready job may start.'))+
  diagram(deploy,['AC','BC','CD',...(cycle?['DC']:[])],prior,null,true,prior)+
  meterValue('Completed',prior.split('').join(' → ')||'None')+
  (cycle?move('blocked','Declare blocked','quiet','stop'):'')
},(op,n)=>{
 const cycle=an('cycle',1),done=av('done')
 if(op==='blocked')return done.length===2?[true,'A and B finish. C and D wait on each other. Two of four processed means a cycle remains.']:[false,'A and B have no prerequisites. A global cycle does not prevent independent work.']
 const needed={A:'',B:'',C:cycle?'ABD':'AB',D:'C'}[n].split('').filter(t=>!done.includes(t))
 if(needed.length)return [false,n+' is waiting for '+needed.join(' and ')+'. Dispatching it now violates a prerequisite.']
 if(n==='D'){ap('cycle',1);ap('done','');return [null,done+'D is valid. Add D → C and test the new graph.']}
 ap('done',done+n)
}]
const latencyStream=[12,14,9,14,18]
const heapAt=i=>latencyStream.slice(0,i).sort((a,b)=>b-a).slice(0,2).reverse()
activities[11]=[()=>{
 const i=an('i',5,2),heap=heapAt(i)
 return question('Keep only the two largest','The root is the smallest retained latency. For each incoming sample, replace the root or drop the new sample. Duplicates count.')+
  currentItem(latencyStream,i,'Sample')+line(meterValue('Heap root',heap[0]),meterValue('Child',heap[1]))+
  line(move('keep','Replace root','grow'),move('skip','Drop incoming','grow'))
},op=>{
 const i=an('i',5,2),x=latencyStream[i],root=heapAt(i)[0],needed=x>root
 if((op==='keep')!==needed)return [false,needed?'Dropping '+x+' would keep the smaller '+root+'. Equal readings at different positions count separately.':'Replacing '+root+' with '+x+' would lower the cutoff. Do not admit a weaker candidate.']
 ap('i',i+1)
 if(i===4)return [true,'18 and 14 survive. The heap root is the cheapest item to evict.']
}]
activities[12]=[()=>{
 const a=numList('pack',5),t=a.reduce((x,y)=>x+y,0)
 return question('Beat a greedy packing','Make exactly 6 units with the fewest packets. You can reuse sizes. Commit one choice, or undo it to explore another branch.')+
  line(meterValue('Packed',t+' / 6'),meterValue('Packets',a.length))+
  (a.length?cells(a):note('The payload is empty.'))+line(...[1,3,4].map(n=>move('add:'+n,'+'+n,'grow')),move('pop','Undo','','undo'))+
  move('ship','Ship payload','primary','arrow')
},(op,k)=>{
 let a=numList('pack',5)
 if(op==='pop'){ap('pack',a.slice(0,-1).join(''));return}
 if(op==='add'){if(a.length<6)ap('pack',a.join('')+k);return}
 const total=a.reduce((x,t)=>x+t,0)
 if(total!==6)return [false,total+' is '+(total>6?'too much. Undo the last packet.':'short. You still need '+countText(6-total,'unit')+'.')]
 return a.length===2?[true,'3 + 3 beats 4 + 1 + 1. One packet is impossible because size 6 is absent.']:[false,'This reaches 6 but uses '+countText(a.length,'packet')+'. Undo and try a first packet that leaves a matching size.']
}]
const cacheOps=['put A','put B','get A','put C','get B','put D']
activities[13]=[()=>{
 const i=an('i',6),cache=av('cache')
 return question('Run a two-slot cache','Apply each operation. Insert or touch a key when possible. When full, tap the key to evict. A missed read cannot insert.')+
  codeBlock(cacheOps[i]||'Complete')+meterValue('Least recent → most recent',cache.split('').join(' → ')||'Empty')+
  line(move('touch','Insert / touch'),move('miss','Read miss'),...[...new Set(cache)].map(n=>move('evict:'+n,'Evict '+n)))
},(op,n)=>{
 const i=an('i',cacheOps.length-1),cache=av('cache'),x=cacheOps[i].slice(-1)
 const act=cache.includes(x)?'touch':cacheOps[i][0]==='g'?'miss':cache.length===2?'evict':'touch'
 if(act!==op||act==='evict'&&n!==cache[0])return [false,act==='touch'?x+' can move to the newest position without evicting anything.':act==='miss'?x+' is absent. A failed get leaves the order unchanged.':'The oldest resident is '+cache[0]+'. Evicting the other would discard a more recent access.']
 ap('cache',act==='miss'?cache:(act==='evict'?cache.slice(1):cache.replace(x,''))+x)
 ap('i',i+1)
 if(i===5)return [true,'C and D remain. Reading A protected it from C, but the miss on B did not protect A from D.']
}]
const gridRows=['11001','01001','00110','10100']
const gridOn=i=>gridRows[Math.floor(i/5)]?.[i%5]==='1'
function flood(i){
 const cells=new Set([i])
 for(const j of cells)for(const h of [j-5,j+5,j-1,j+1]){
  if(Math.abs((j%5)-(h%5))<=1&&gridOn(h))cells.add(h)
 }
 return [...cells]
}
function islands(){
 const seeds=av('seeds').split(',').filter(Boolean).map(Number).filter(i=>integer(i,19)&&gridOn(i))
 const seen=new Map()
 for(const [order,seed] of seeds.entries()){
  for(const cell of flood(seed))seen.set(cell,String.fromCharCode(65+order))
 }
 return {seeds,seen}
}
activities[14]=[()=>{
 const {seeds,seen}=islands()
 return question('Flood each active region','Tap a 1 to flood all connected neighbors up, down, left or right. Start one flood per region. Diagonals do not count.')+
  '<div class="islands">'+[...gridRows.join('')].map((x,i)=>move('cell:'+i,seen.get(i)||x,seen.has(i)?'selected':'','','aria-label="Row '+(1+Math.floor(i/5))+' column '+(i%5+1)+', '+(seen.has(i)?'visited, group '+seen.get(i):x)+'"')).join('')+'</div>'+
  line(meterValue('Regions',seeds.length),meterValue('Visited',seen.size))
},(op,n)=>{
 const i=+n,{seeds,seen}=islands()
 if(!gridOn(i))return [false,'That cell is 0. A flood never crosses inactive space, even if the cell touches two regions.']
 if(seen.has(i))return [false,'Already counted. Starting here again would count a region twice.']
 ap('seeds',[...seeds,i].join(','))
 if(islands().seen.size===gridRows.join('').split('').filter(c=>c==='1').length)return [true,'Four regions. Touching at a corner does not join them. Every active cell was visited exactly once.']
 return [null,'This flood marked '+countText(flood(i).length,'cell')+'. Look for an untouched 1.']
}]
function arrange(parts,order){
 const keys=[...new Set(numList('order',parts.length))]
 const chosen=keys.map((x,i)=>move('remove:'+x,(i+1)+'. '+parts[x],'question','close',`aria-label="${i+1}. ${esc(parts[x])} · Remove from sequence"`))
 const pending=order.filter(x=>!keys.includes(x)).map(x=>move('append:'+x,parts[x],'question','plus',`aria-label="${esc(parts[x])} · Add to sequence"`))
 return stack(eyebrow('Your sequence'),chosen.length?chosen.join(''):note('Tap a block to start. Tap a placed block to remove it.'),
  pending.length?eyebrow('Available blocks')+pending.join(''):move('verify','Run the sequence','primary','play',challengeSolved()?'':'id="run-sequence" data-focus-next'))
}
function arrangeAction(op,k){
 if(op==='append'||op==='remove'){toggleNum('order',Number(k));return true}
 return false
}
const requestSteps=['Authenticate the station','Validate the report','Commit to durable storage','Send acceptance','Publish the latest view']
activities[15]=[()=>question('Place the acknowledgment','Arrange one request. Authenticate before validation, return acceptance immediately after the durable write, then publish asynchronously.')+
 arrange(requestSteps,[3,2,4,0,1]),
(op,k)=>{
 if(arrangeAction(op,k))return
 const a=numList('order',5)
 if(a.indexOf(3)<a.indexOf(2))return [false,'Crash immediately after acceptance. Without a committed report, the station stops retrying and the operator never sees it.']
 if(a.indexOf(1)>a.indexOf(2))return [false,'An invalid status can become durable before you reject it. Check the contract first.']
 if(a.indexOf(0)!==0)return [false,'A client without a trusted station identity reaches processing. The API boundary must establish identity first.']
 if(a.indexOf(4)!==4)return [false,'A stalled read model would block the sender. Publish from the committed record after the durable response.']
 return [true,'If the acknowledgment disappears after commit, a retry can find the record. Make the identity stable and replay-safe.']
}]
const indexNames=['station','seq','status','observed_at']
activities[16]=[()=>{
 const cols=numList('cols',4)
 return question('Design one composite index','The table stores many stations. Enforce unique report identity and support the most recent sequence for a single station. Pick columns in index order.')+
  codeBlock('SELECT seq, status FROM reports\nWHERE station = ?\nORDER BY seq DESC LIMIT 1')+
  activityGroup('Index columns',indexNames.map((x,i)=>optionMove('col:'+i,x,cols.includes(i))).join(''))+
  codeBlock('UNIQUE ('+cols.map(i=>indexNames[i]).join(', ')+')')+
  move('plan','Check both reads and writes','primary','search')
},(op,x)=>{
 if(op==='col'){toggleNum('cols',+x,4);return}
 const ix=av('cols')
 if(ix==='01')return [true,'The first column narrows to the station, then SQLite can scan its seq values backward. A/4 and B/4 are different keys.']
 if(ix==='10')return [false,'Uniqueness holds, but the leading sequence mixes every station. For a quiet station, the newest rows might all belong to others.']
 if(ix.includes('2')||ix.includes('3'))return [false,'If status or time joins the key, A/4/ok and A/4/down could both be inserted. Those contents do not identify distinct reports.']
 return [false,'A station alone cannot store A/4 and A/5. A sequence alone cannot store A/4 and B/4. Use both.']
}]
const transactionOps=['Claim A/7','Add 5 units','Acknowledge']
activities[17]=[()=>{
 const picked=numList('tx',3)
 return question('Cut a crash window','A/7 adds five units. A crash can split two operations. Choose the database operations that must commit together, then inject a lost acknowledgment.')+
  activityGroup('Operations in the transaction',transactionOps.map((n,i)=>move('tx:'+i,n,picked.includes(i)?'selected':'question',picked.includes(i)?'check':'plus',`aria-pressed="${picked.includes(i)}"`)).join(''),'stack')+
  codeBlock('BEGIN  →  '+picked.sort().map(x=>transactionOps[x]).join('  +  ')+'  →  COMMIT')+
  move('crash','Crash and replay','primary','flash')
},(op,x)=>{
 if(op==='tx'){toggleNum('tx',+x,3);return}
 const a=av('tx')
 if(a.includes('2'))return [false,'The network reply cannot commit atomically inside this local database. It can vanish even if the database commits. Send it afterward.']
 if(!a.includes('0'))return [false,'Add 5, crash before claiming A/7, then add 5 on replay. The total becomes 10.']
 if(!a.includes('1'))return [false,'Claim A/7, crash before updating the total, then skip the replay. The total stays at zero.']
 return [true,'Before commit both changes roll back. After commit the claim blocks the replay and the total stays at five.']
}]
const backoffs=[0,50,100],timeouts=[100,150,200,250]
function deadlinePlan(){
 // Older records can omit the original 200 ms timeout after choosing a
 // delay or finishing the challenge. New delay choices store both values.
 const timeout=an('timeout',3,has('solved')||av('delay')!==''?2:3)
 const wait=backoffs[an('delay',2,1)],cost=timeouts[timeout]
 return {timeout,cost,wait,total:wait+cost+30}
}
function deadlineBudget(wait,cost,total){
 const ms=n=>n+'\u00a0ms'
 const spare=300-total,remaining=spare>=0?ms(spare)+' spare':ms(-spare)+' over'
 const width=n=>100*n/380+'%'
 const parts=[wait,cost,30,Math.max(0,spare)].map(n=>`<i style="width:${width(n)}"></i>`).join('')
 const over=spare<0?`<i class="budget-over" style="width:${width(-spare)}"></i>`:''
 return `<div class="deadline">
  <div class="budget" aria-hidden="true" style="--limit:${width(300)}">${parts}${over}<span>${ms(300)}</span></div>
  <div class="deadline-parts">${meterValue('Wait',ms(wait))}${meterValue('Attempt',ms(cost))}${meterValue('Return',ms(30))}</div>
  <p class="budget-total"><strong>${ms(total)} total</strong> · <span class="${spare<0?'warn':''}">${remaining}</span></p>
 </div>`
}
function deadlineOptions(name,cmd,choices,current){
 return eyebrow(name+' · ms')+activityGroup(name+' in milliseconds',choices.map((x,i)=>optionMove(cmd+':'+i,String(x),current===x,'',x+' ms '+name.toLowerCase())).join(''))
}
activities[18]=[()=>{
 const {cost,wait,total}=deadlinePlan()
 return question('Fit one safe retry','Adjust the plan to fit 300\u00a0ms. Reserve 30\u00a0ms to return the result. Require at least 50\u00a0ms of backoff. Give the dependency the longest offered timeout that still fits.')+
  deadlineBudget(wait,cost,total)+deadlineOptions('Backoff','delay',backoffs,wait)+deadlineOptions('Timeout','timeout',timeouts,cost)+
  move('try','Test the deadline','primary','clock')
},(op,k)=>{
 const {timeout,cost,wait,total}=deadlinePlan()
 if(op==='delay')ap('timeout',timeout)
 if(op!=='try'){ap(op,k);return}
 if(wait<50)return [false,'Skipping the wait can amplify a transient overload. This policy requires at least 50 ms.']
 if(total>300)return [false,'The request could finish at '+total+' ms after including return time. That exceeds 300 ms.']
 if(cost<200)return [false,'This fits. With 50 ms of backoff, a longer listed timeout still leaves 30 ms to return.']
 return [true,'50 + 200 + 30 = 280 ms. A 250 ms attempt would need 330 ms. Retry only if the side effect is protected.']
}]
const signals=[
 ['Gateway','Last minute · 1,200 reports/s. Median age at receive is 2 s, unchanged.'],
 ['Queue','Oldest pending age rose from 4 s to 180 s. In 60 s, depth increased by 42,000.'],
 ['Workers','Two of six workers are healthy. Combined completion rate is 500/s.'],
 ['Read API','p95 is 32 ms, unchanged. Values match the latest committed view.']
]
activities[19]=[()=>{
 const ids=numList('inspect',4)
 return question('Find the missing minutes','Every dashboard is stale. Inspect at least two stages of one report’s path, including the stage where you would intervene. Identify where falling throughput is causing the delay.')+
 activityGroup('Inspect report stages',signals.map(([label],i)=>move('inspect:'+i,label,ids.includes(i)?'selected':'',ids.includes(i)?'check':'search',`aria-label="Inspect ${label}${ids.includes(i)?', inspected':''}"`)).join(''),'inspect')+
 ids.map(i=>note(signals[i][0]+' · '+signals[i][1])).join('')+
 (ids.length>=2?stack(eyebrow('Where would you intervene first?'),activityGroup('First intervention',signals.map(([x],i)=>move('fix:'+i,x,'','',`aria-label="Intervene at ${x}"`)).join(''),'inspect')):'')
},(op,k)=>{
 if(op==='inspect'){
  if(!av('inspect').includes(k))ap('inspect',av('inspect')+k)
  return
 }
 if(!av('inspect').includes(k))return [null,'Open '+signals[k][0]+' to check your diagnosis, then choose again.']
 if(new Set(numList('inspect',4)).size<2)return [null,'Inspect a second stage before choosing an intervention.']
 if(k!=='2')return [false,'Ingress is healthy. A read cache of an old view stays old. The queue is a symptom of the gap between arrival and completion rates.']
 return [true,'1,200 in minus 500 out gives 700/s of growth, or 42,000 per minute. Restore healthy workers, then verify falling age and fresh dashboard updates.']
}]
const rollout=[
 ['Generation 4 arrives. The device has already applied 5.','Install','Ignore stale','Pause fleet',1,'Installing 4 would undo a newer decision because an old packet arrived late.'],
 ['Generation 5 returns with a different digest.','Flag conflict','Treat as replay','Install it',0,'A replay must preserve the original bytes. The same generation cannot silently switch artifacts.'],
 ['Canary error rate rises after generation 6. The prior artifact remains compatible.','Expand','Resend 5','Pause and issue 7 with the prior artifact',2,'Expansion widens impact. A device already on 6 will ignore 5. Preserve ordering while reverting the contents.']
]
activities[20]=[()=>{
 const i=an('i',2),r=rollout[i]
 return question('Control the next command')+
  casePrompt('generation-'+i,'<p>Case '+(i+1)+' of 3 · '+esc(r[0])+'</p>')+cells(['Version 4','Version 5','Version 6'].map((s,j)=>j===i?'• '+s:s),i,i-1)+
  r.slice(1,4).map((x,k)=>move('gate:'+k,x)).join('')
},(op,k)=>{
 const i=an('i',2),r=rollout[i]
 if(+k!==r[4])return [false,r[5]]
 if(i===2)return [true,'Version 7 can restore the former bytes. Keep rollout paused until health and observed state confirm recovery.']
 ap('i',i+1);return [null,r[5]]
}]
const tradeOptions=[['One provider · 80/s',80],['Add independent overflow · +25/s',25],['Add workers · same provider quota',0],['Add second independent reserve · +50/s',50]]
const quotaResult='Quota check passed. Independent quotas of 105/s for 60 s give capacity for 6,300 acceptances. Serving 5,700 leaves 600 slots. Self-check your defense against a lost provider reply, duplicate risk and whether acceptance implies delivery.'
activities[21]=[()=>{
 const opts=numList('providers',4),rate=opts.reduce((a,i)=>a+tradeOptions[i][1],0)
 return question('Defend a notification plan','Keep the primary provider. Meet 5,700 acceptances in 60 seconds with the least total offered quota. Break ties by leaving out extra workers that add no quota. Explain what could still fail.')+
  activityGroup('Notification plan',tradeOptions.map(([x],i)=>move('select:'+i,x,opts.includes(i)?'selected':'question',opts.includes(i)?'check':'plus',`aria-pressed="${opts.includes(i)}"`)).join(''),'stack')+
  line(meterValue('Total quota',rate+'/s'),meterValue('In 60 seconds',fmt(rate*60)))+
  textIn('plan','State one residual risk and your fallback')+move('defend','Pressure-test my plan','primary','target')
},(op,k)=>{
 if(op==='select'){toggleNum('providers',+k,4);return}
 const a=av('providers')
 if(!a.includes('0'))return [false,'The existing primary must remain. Its quota alone would still leave 900 unaccepted messages.']
 if(!a.includes('1')&&!a.includes('3'))return [false,'80 × 60 = 4,800. That misses the goal by 900. Extra workers cannot raise provider quota. Which addition changes it?']
 if(a.includes('3'))return [false,'The plan has enough capacity. A 50/s reserve exceeds the gap of 15/s. Compare the smaller independent provider.']
 if(a.includes('2'))return [false,'This plan meets the quota target. Extra workers leave the same 105/s. Remove them to break the tie.']
 if(!av('plan').trim())return [null,'Before committing, name a failure and what the user would see.']
 return [true,quotaResult]
}]
const lpCase=[
 ['A queue looked fine globally. I split lag by region and traced a skewed partition.',11,[0,11,7],'Regional evidence exposed a misleading aggregate. Look for a specific investigation.'],
 ['I challenged a risky deadline with data. After a decision, I delivered the chosen rollout with guardrails.',12,[12,1,9],'The story needs both an evidence-based disagreement and clear support after the decision.'],
 ['I taught a teammate to own the diagnostic tool. They later ran an incident without me.',5,[4,10,5],'The change in someone else’s independence is the evidence here.']
]
activities[22]=[()=>{
 const i=an('i',2),[story,correct,ids]=lpCase[i],j=an('principle',15)
 return question('Read the evidence','These are fictional examples. Choose the most directly demonstrated principle, then browse all 16 to find a story of your own.',i?'principle-case-'+i:'')+
  bubble('Case '+(i+1)+' / 3',story)+ids.map(id=>move('lp:'+id,DATA.principles[id][0],'question')).join('')+
  more('Explore all 16 principles',select(dk('a.principle'),'Principle',DATA.principles.map(([name],i)=>[i,name]),j,'data-refresh="1"')+
  '<p>'+esc(DATA.principles[j][1])+'</p>'+note(DATA.principles[j][2])+btn('storyBank:principles','Open story bank','text','notebook'),av('principle')!=='')
},(op,k)=>{
 const i=an('i',2),r=lpCase[i]
 if(+k!==r[1])return [false,r[3]+' For '+DATA.principles[k][0]+', you would look for '+DATA.principles[k][2].toLowerCase()+'.']
 if(i===2)return [true,'The teammate later ran an incident independently. That is stronger evidence of development than simply attending training.']
 ap('i',i+1);return [null,r[3]]
}]
const starPieces=['Operators saw stale status after every reconnect.','I owned the recovery time for the next drill.','I compared traces, capped retries and staged the change.','In two drills the oldest queued item fell from eight minutes to two.','We definitely made every customer four times happier.']
activities[23]=[()=>{
 const a=numList('lines',5)
 return question('Edit a fictional answer','Build a four-line STAR answer in order. Leave out the claim the observations cannot support.')+
 a.map((i,j)=>move('edit:'+i,['S','T','A','R'][j]+' · '+starPieces[i],'question','close','aria-pressed="true"')).join('')+
 [3,1,4,0,2].filter(i=>!a.includes(i)).map(i=>move('edit:'+i,starPieces[i],'question','plus','aria-pressed="false"')).join('')+
 move('test','Review evidence','primary','mic')
},(op,k)=>{
 const a=av('lines')
 if(op==='edit'){
  if(a.includes(k)||a.length<4)toggleNum('lines',+k,5)
  else return [null,'Remove one line to make space.']
  return
 }
 if(a.includes('4'))return [false,'A queue metric cannot prove customer sentiment. Cut the claim that no one measured.']
 if(a!=='0123')return [false,'Lead with who was affected, then your responsibility. “I compared traces” is an action, and the measured change belongs after it.']
 return [true,'The answer has stakes, an individual task, a decision and a measured result. A useful follow-up is why the cap was safe.']
}]
const incidents=[
 ['02:10 · Queue age doubled after a 5% rollout. No confirmed data loss.','Freeze expansion and compare cohorts','Expand to collect more data','Roll back all writes immediately',0,'Limit exposure while checking the hypothesis. A blanket rollback could damage data if the format changed.'],
 ['02:14 · New records use a format the older reader cannot parse.','Force rollback','Isolate the writer and validate a compatible fix','Ignore new records',1,'An old reader could strand new records. Protect valid writes and verify compatibility first.'],
 ['02:26 · The change is isolated. Global error rate is low.','Close immediately','Delete the backlog','Check age and customer freshness in the affected cohort',2,'A global average can hide a stalled region. Check recovery where it actually failed.']
]
activities[24]=[()=>{
 const i=an('i',2),r=incidents[i]
 return question('You own the incident','Choose a reversible next step. Each decision reveals new evidence.')+
   casePrompt('incident-'+i,bubble('On-call · decision '+(i+1)+' of 3 · simulation',r[0]))+
   r.slice(1,4).map((x,j)=>move('incident:'+j,x,'question')).join('')+
   (i===2?textIn('update','Draft a factual handoff','What is mitigated? What remains uncertain?'):'')
},(op,k)=>{
 const i=an('i',2),r=incidents[i]
 if(+k!==r[4])return [false,r[5]]
 if(i===2){
  if(!av('update').trim())return [null,'Write one line to the next on-call engineer. No message will be sent.']
  return [true,'You limited exposure, protected new writes and checked a user-facing signal. Read your update aloud. Does it include an owner and a follow-up?']
 }
 ap('i',i+1);return [null,r[5]]
}]
const tracks=[
 ['Ground services','Sites buffer events during disconnects.','Replay stored events alongside live reports','Oldest age and duplicate effects','During reconnect, test the backlog alongside live traffic and measure age and duplicate effects.'],
 ['Embedded devices','The software has a strict memory limit.','Fill a bounded buffer and trigger overflow','Peak memory and drop count','Averages can hide a one-second peak that exhausts memory.'],
 ['Network software','Bursty traffic hurts interactive users.','Vary packet sizes and send competing bursts','p99 latency at fixed throughput','A mean hides tail delay and a lower traffic rate can make a weak design appear fast.']
]
activities[25]=[()=>{
 const id=an('track',2),t=tracks[id]
 return question('Build a role-specific experiment','Pick a practice focus. Match the responsibility to an experiment and a useful observation.')+
  activityGroup('Practice focus',tracks.map((r,i)=>optionMove('track:'+i,r[0],id===i)).join(''))+
  note(t[1])+'<div class="stack study-target" id="experiment" role="group" aria-label="Choose an experiment" tabindex="-1">'+eyebrow('Experiment')+activityGroup('Experiment',[2,0,1].map(i=>optionMove('experiment:'+i,tracks[i][2],av('experiment')===String(i),'question')).join(''),'stack')+
  '</div><div class="stack study-target" id="metric" role="group" aria-label="Choose evidence" tabindex="-1">'+eyebrow('Evidence')+activityGroup('Evidence',[1,2,0].map(i=>optionMove('metric:'+i,tracks[i][3],av('metric')===String(i),'question')).join(''),'stack')+
  '</div>'+move('test','Check fit','primary')
},(op,k)=>{
 if(op!=='test'){
  ap(op,k)
  if(op==='track'){
   remove('a.experiment','a.metric')
   return [null,'New focus. Choose an experiment and evidence again.']
  }
  return
 }
 const i=an('track',2),experiment=av('experiment'),metric=av('metric')
 const picked=x=>/^[012]$/.test(x)
 if(!picked(experiment))return [null,picked(metric)?'Choose an experiment.':'Choose an experiment and one measure of its result.','experiment']
 if(!picked(metric))return [null,'Choose evidence to measure the result.','metric']
 const errors=[]
 if(+experiment!==i)errors.push('The experiment “'+tracks[experiment][2]+'” tests a different risk.')
 if(+metric!==i)errors.push('The evidence “'+tracks[metric][3]+'” misses the stated risk.')
 return [!errors.length,(errors.join(' ')||'This pair tests the named risk.')+' '+tracks[i][4]]
}]
function alertTrace(ts,bug){
 let accepted=-Infinity
 return ts.map(t=>{
  const ok=t-accepted>=5
  if(ok||bug)accepted=t
  return ok?'allow':'deny'
 })
}
function traceCase(){
 const raw=av('times').trim()
 if(/(?:^|,)\s*,|,$/.test(raw))return null
 const tokens=raw.split(/[\s,]+/)
 if(tokens.length!==3||tokens.some(t=>!/^\d+$/.test(t)))return null
 const ts=tokens.map(Number)
 if(ts.some((t,i)=>!integer(t,100000)||i&&t<=ts[i-1]))return null
 const good=alertTrace(ts,false),bad=alertTrace(ts,true)
 return {trace:'Contract     '+good.join(' → ')+'\nFaulty code  '+bad.join(' → '),different:good.join()!==bad.join()}
}
function currentTrace(){
 const trace=av('trace').replace(/^Contract   (.*)\nSubmitted  /,'Contract     $1\nFaulty code  ')
 return trace&&trace===traceCase()?.trace?trace:''
}
activities[26]=[()=>{
 const outcome=currentTrace()
 return question('Write a test that fails','Cooldown is five seconds per station, measured from the last accepted alert. This code runs for one station. Find three integer timestamps that distinguish it from the contract.')+
  codeBlock('ok = last is None or now - last >= 5\nlast = now\nreturn ok')+
  textIn('times','Three increasing seconds, separated by spaces or commas','Example format · 1 8 20',1)+
  move('test','Compare traces','primary','play')+(outcome?'<div id="activity-trace">'+codeBlock(outcome)+'</div>':'')
},()=>{
 const result=traceCase()
 if(!result)return [null,'Enter three increasing whole seconds from 0 to 100000.']
 ap('trace',result.trace)
 if(!result.different)return [false,'Both implementations agree on these times. Make the middle event too early and place the third exactly five seconds after the first.']
 return [true,'A rejected alert updates last in the faulty code. That unfairly delays the third event. Assign last only inside the success branch.']
}]
const assessmentBlocks=['Read both','Problem A','Problem B','Test both']
const allocations=()=>assessmentBlocks.map((_,i)=>an('time'+i,90,[0,50,40,0][i]))
function switchAdvice([read,problemA,problemB]){
 const a=read+problemA,b=read+problemB
 return 'This practice plan fits one shared clock. Switch at minute '+a+(a===b?' in either order.':' if you start with A, or minute '+b+' if you start with B.')
}
activities[27]=[()=>{
 const times=allocations(),total=times.reduce((a,b)=>a+b,0)
 return question('Spend 90 minutes','Set a practice plan in five-minute blocks. Reserve at least five minutes to read both, 25 minutes per implementation and ten minutes for tests. Use exactly 90 minutes.')+
  meterValue(total<=90?'Unassigned':'Over budget',Math.abs(90-total)+' min')+
  assessmentBlocks.map((name,i)=>`<div class="stepper">${move('dec:'+i,'−5','','','aria-label="Remove 5 minutes from '+name+'"')}<strong>${name} · ${times[i]}</strong>${move('inc:'+i,'+5','','','aria-label="Add 5 minutes to '+name+'"')}</div>`).join('')+
  move('check','Rehearse the split','primary','clock')
},(op,k)=>{
 const times=allocations()
 if(op!=='check'){ap('time'+k,Math.min(90,Math.max(0,times[k]+(op==='inc'?5:-5))));return}
 const total=times.reduce((a,b)=>a+b,0)
 if(total!==90)return [false,'Your blocks add to '+total+' minutes. Every extra five minutes for one task must come from somewhere.']
 if(times[0]<5)return [false,'A hard first question can consume the whole session. Read the second contract before committing.']
 if(Math.min(times[1],times[2])<25)return [false,'One implementation gets less than 25 minutes in this plan. Protect a runnable baseline for both.']
 if(times[3]<10)return [false,'Two examples can pass even with broken equality handling. Leave time to probe both sets of edges.']
 return [true,switchAdvice(times)]
}]
const loopPrompts=[
 ['Coding','The prompt says “over budget.”','What if total equals budget?','How should we shard data?','The equality rule changes the predicate and a boundary test.'],
 ['Problem solving','Updates can have equal priorities.','Can I skip tests?','Which tie-breaker controls the output?','A deterministic order avoids two different correct-looking arrays.'],
 ['Design','The new plan must be available.','Which clients and what freshness target?','Which paint color for the dashboard?','Availability and freshness need a client and a measurement boundary.'],
 ['Interface design','Duplicate alerts must be suppressed.','Which queue product should we buy?','What starts the cooldown and is it per station?','An unclear state key can suppress unrelated alerts.']
]
activities[28]=[()=>{
 const i=an('i',3),p=loopPrompts[i]
 return question('Open four conversations','Choose a clarification that changes what correctness means. These are practice scenarios.')+
  cells('1234',i,i-1)+casePrompt('round-'+i,bubble('Round '+(i+1)+' of 4 · '+p[0],p[1]))+
  line(move('prompt:0',p[2],'question'),move('prompt:1',p[3],'question'))
},(op,k)=>{
 const i=an('i',3)
 if(+k!==i%2)return [false,loopPrompts[i][4]]
 if(i===3)return [true,'Each opening identified a rule you can test. Try the full rounds with examples, code, trade-offs and a real story.']
 ap('i',i+1);return [null,loopPrompts[i][4]]
}]
activities[29]=[()=>{
 const mode=an('talk',2)
 if(!mode)return question('Repair aloud','A previous solution treated touching intervals as overlapping. Take 60 seconds to introduce yourself, then explain the repair without a screen share. The clock is optional.')+
   line(move('start','Start 60 seconds','primary','mic'),move('skip','Practice untimed'))
 if(mode===1)return question('Make a short introduction','Give your role, a real contribution and one reason this team interests you. No audio is recorded.','pitch-prompt')+
   (av('end')?'<div class="clock-big" id="pitch" role="timer" aria-label="Pitch time left"></div>':'')+
   textIn('intro','Capture your strongest sentence')+move('continue','Take the phone follow-up','primary','arrow')
 return question('The interviewer interrupts','“Can two half-open intervals [1,3) and [3,6) share a full minute?” Explain your reasoning aloud.','phone-prompt')+
   line(move('yes','Yes'),move('no','No'))+textIn('phone','What comparison did you use?')
},op=>{
 if(op==='start'||op==='skip'){
  ap('talk',1)
  delete activeClocks().pitch
  remove('a.bound','a.end')
  if(op==='start')ap('end',Date.now()+60000)
  return
 }
 if(op==='continue'){
  if(!av('intro').trim())return [null,'Write one true sentence before the follow-up.']
  ap('talk',2);return
 }
 if(op==='yes')return [false,'The first interval excludes minute 3. Equality at the cut gives a zero-length overlap.']
 if(!av('phone').trim())return [null,'Capture your comparison, then choose your answer again.']
 return [true,'A nonempty half-open overlap needs max(starts) < min(ends). Both are 3 here. Now rehearse a complete phone screen with your own project.']
}]
const debriefChoices=['A fresh variant failed at equality.','I reread all the solution pages.','I checked the editor link and fallback contact.','I passed new tests and explained why the invariant holds.']
activities[30]=[()=>{
 const i=an('i',3),prompt=val('debrief.prompt')
 return question('Separate proof from preparation','Sort the four observations. A rehearsal result, a logistics step and a study activity tell you different things.')+
  casePrompt('observation-'+i,bubble('Observation '+(i+1)+' of 4',debriefChoices[i]))+
  line(...['Repair','Study only','Logistics','Skill evidence'].map((x,j)=>move('sort:'+j,x)))+
  (i===3?textIn('debrief','Draft your first post-interview note prompt','What would you want to remember?')+
   '<p>Choose the category above to use this prompt in Interview day.</p>'+
   (prompt?more('Current Interview day prompt',note(prompt)+link('notebook:final','Open Interview day','quiet','notebook')):''):'')
},(op,k)=>{
 const i=an('i',3)
 if(+k!==i)return [false,['A specific miss calls for an independent retest on a new boundary.','Reading can feel familiar without a single independent retrieval.','A working link prevents a setup failure but says nothing about reasoning.','The new test and explanation directly demonstrate transfer.'][i]]
 if(i===3){
  if(!av('debrief').trim())return [null,'Write one debrief prompt, then confirm the category.']
  set('debrief.prompt',av('debrief'));return [true,'Interview day now uses this prompt. Capture your reflection without copying private interview content. Readiness separates these kinds of evidence.']
 }
 ap('i',i+1)
}]


// --- backups.js ---
// Validate both formats before showing a preview. The legacy state had a flat
// field map, a single timer and per-rubric scores. No migration executes code.
const MAX_FILE=16*1024*1024, MAX_ARCHIVE=4*MAX_FILE
const PART_CHARS=4*1024*1024, MAX_PARTS=Math.ceil(MAX_ARCHIVE/(PART_CHARS-1))
function legacyRoute(r,fields){
 if(!plain(r,110))return ''
 let [a,b,c,d]=r.split(':')
 if(d!=null)return ''
 if(a==='book'&&Object.hasOwn(DATA.books,b)){
  if(c!=null&&(!/^\d+$/.test(c)||!integer(+c,DATA.books[b].sections.length)))return ''
  if(b.startsWith('day-')&&c==='0')return 'quick:'+Number(b.slice(-2))
  return 'book:'+b+':'+Math.max(0,Number(c||1)-1)
 }
 if(c!=null)return ''
 if(a==='notes'&&(!b||notebookPages.includes(b)))return 'notebook'+(b?':'+b:'')
 if(a==='lab'&&(!b||Object.hasOwn(DATA.labs,b)))return r
 if(a==='exam'&&/^[0-8]$/.test(b))return r
 if(b!=null)return ''
 const id=({route:'signal',queue:'blackout',story:'follow'})[fields['live.id']]
 return {live:'play:'+(typeof id==='string'?id:'signal'),sim:'play:inbox',map:'course',ready:'readiness',mocks:'mocks'}[a]||''
}
function upgrade(z){
 if(!record(z)||z.schema!==1||!integer(z.rev)||!validFields(z.v)||!Array.isArray(z.runs))throw Error()
 const route=legacyRoute(z.route,z.v)
 if(!route)throw Error()
 const old=z.v,v={...old},newState={...empty(),route,v}
 if(Object.entries(old).some(([k,x])=>k.startsWith('r.')&&x==='1'&&!old['e.'+k.slice(2)]?.trim()))throw Error()
 newState.runs=z.runs.map(r=>{
  if(!record(r))throw Error()
  const timing=integer(r.elapsed,8.64e15)?{elapsed:r.elapsed}:{elapsed:0,durationMissing:true}
  return {id:r.id,body:r.body,evidence:r.evidence,scores:r.scores,when:r.when,mode:r.mode,fields:{},...timing}
 })
 if(z.timer!==null){
  const t=z.timer
  if(!record(t)||!integer(t.id,8)||!integer(t.end,8.64e15)||!integer(t.left,DAY)||!['paused','breakTaken','closed'].every(k=>typeof t[k]==='boolean'))throw Error()
  const timed=t.id!==4,limit=mockDuration(t.id)*60000
  const remaining=t.closed||t.paused?t.left:Math.max(0,t.end-Date.now())
  newState.timer={id:t.id,start:Date.now(),timed,end:t.end,elapsed:timed?Math.max(0,limit-remaining):0,left:Math.min(remaining,limit),interrupted:t.breakTaken||!t.closed,paused:t.paused&&!t.closed,closed:t.closed}
 }
 const bounded=(k,m=10)=>integer(+old[k],m)?Number(old[k]):0
 for(let i=1;i<=30;i++){
  if(old['done.'+i])v[dk('complete',i)]='1'
  if(old['quick.'+i])v['quickTry.'+i]=String(DATA.quick[i-1][2])
  if(old['twist.'+i+'.note'])v[dk('why',i)]=old['twist.'+i+'.note']
  if(old['twist.'+i+'.rating']==='again')v[dk('repair',i)]='1'
 }
 for(const k of Object.keys(DATA.books))if(old['pos.'+k])v['pos.'+k]=String(Math.max(0,bounded('pos.'+k,DATA.books[k].sections.length)-1))
 for(const k of Object.keys(DATA.labs))if(old['help.'+k])v['help.'+k]='1'
 v['sig.step']=String([0,1,2,4,6][bounded('live.route',4)])
 v['sig.path']=isPath(old['live.route.path'])?old['live.route.path']:'A'
 if(old['live.route.reflection'])v['sig.explain']=old['live.route.reflection']
 v['black.step']=String([0,1,2,4][bounded('live.queue',3)])
 if(old['live.queue.workers'])v['black.workers']=String(bounded('live.queue.workers',14))
 if(old['live.queue.reflection'])v['black.explain']=old['live.queue.reflection']
 v['follow.step']=String([0,1,2,3][bounded('live.story',3)])
 v['follow.asked']=(old['live.story.asked']||'').replaceAll('2','4')
 v['follow.decision']=old['live.story.first']||''
 v['follow.answer']=old['live.story.second']||''
 v['inbox.step']=String([1,2,3,4,6,7][bounded('flight',5)])
 if(!old.flight&&route!=='play:inbox')v['inbox.step']='0'
 if(old.debrief)v['inbox.explain']=old.debrief
 v.legacy='1'
 return newState
}
function editorSpec(key){
 if(Object.hasOwn(DATA.labs,key))return DATA.labs[key]
 if(key==='baseline'||key==='repairBaseline')return getSpec('baseline')
 const m=key.match(/^mock([0-8])p([01])$/)
 if(m&&mockTasks[m[1]][m[2]])return getSpec(mockTasks[m[1]][m[2]])
}
function wellFormedReport(key,value){
 try{
  const r=JSON.parse(value),spec=editorSpec(key)
  return !!spec&&record(r)&&validCheckTotal(spec,r)&&integer(r.passed,r.total)&&
   (r.binding===undefined||record(r.binding)&&plain(r.binding.key,100)&&/^[A-Za-z0-9]+$/.test(r.binding.key)&&
     [r.binding.contract,r.binding.source].every(x=>plain(x,16)&&/^[0-9a-f]{16}$/.test(x)))&&
   (r.verification===undefined||r.verification===true&&r.binding&&!r.assisted&&!r.issue&&r.passed===r.total)&&
   typeof r.assisted==='boolean'&&plain(r.issue,2000)&&plain(r.output,4300)&&Array.isArray(r.checks)&&
   (r.issue?r.checks.length<=r.total:r.checks.length===r.total)&&
   r.checks.every(x=>record(x)&&typeof x.ok==='boolean'&&plain(x.label,1000)&&plain(x.detail,1600))&&
   r.checks.filter(x=>x.ok).length===r.passed
 }catch{return false}
}
function validEntries(fields){
 const numbers={'sig.step':6,'black.step':4,'inbox.step':7,'follow.step':4,'place.index':3,'place.prior.place.index':3,'phone.step':5,
  'black.workers':14,'black.prediction':2,'sig.frame0':4,'sig.frame1':5,'black.time':1800,'follow.story':8,'sig.frame':6,'sig.heap':2,'clinic.trieIndex':5,'resume.at':40000,
  'd2.a.i':7,'d3.a.i':2,'d6.a.i':2,'d11.a.i':5,'d13.a.i':6,'d20.a.i':2,'d22.a.i':2,'d24.a.i':2,'d28.a.i':3,'d30.a.i':3,
  'd3.a.repeat':1,'d9.a.layer':1,'d22.a.principle':15,'d25.a.track':2}
 const patterns={
  'd5.a.log':/^[LR]{0,5}$/,'d8.a.nodes':/^[RBCDEF]{0,6}$/,'d9.a.nodes':/^[ABCDF]{0,5}$/,
  'd10.a.done':/^[ABCD]{0,4}$/,'d13.a.cache':/^[ABCD]{0,2}$/,'d12.a.pack':/^[134]{0,6}$/,
  'focus.minutes':/^(2|15|25)$/,'focus.day':/^([1-9]|[12]\d|30)$/,'sig.weighted':/^[01]$/,
  'follow.asked':/^[01234]{0,5}$/,'quiet':/^[01]$/,'theme':/^(dark|light|system)$/
 }
 return Object.entries(fields).every(([key,x])=>{
  if(/^repair(ed)?\./.test(key))return /^repair(ed)?\.\d+$/.test(key)
  if(key==='course.start')return isDay(x)
  if(key==='resume.key')return keyOK(x)
  if(key==='resume.page')return plain(x,110)&&/^[a-z][A-Za-z0-9.:-]*$/.test(x)
  if(Object.hasOwn(numbers,key))return /^\d+$/.test(x)&&+x<=numbers[key]
  if(Object.hasOwn(patterns,key))return patterns[key].test(x)
  if(/^d\d+\.step$/.test(key))return /^[0-4]$/.test(x)
  if(/^d\d+\.a\.(i|layer|track|principle)$/.test(key))return /^\d+$/.test(x)&&+x<=20
  if(key.startsWith('code.'))return !!editorSpec(key.slice(5))
  if(key.startsWith('check.'))return wellFormedReport(key.slice(6),x)
  if(key.startsWith('runState.')||key==='place.prior.runState.baseline'){
   return !!editorSpec(key.slice(key.indexOf('runState.')+9))&&['stopped','timeout','unavailable'].includes(x)
  }
  if(key.startsWith('score.')){
   const m=key.match(/^score\.([0-8])\.(\d)$/)
   return !!m&&+m[2]<rubric(+m[1]).labels.length&&(x===''||/^[0-2]$/.test(x)&&+x<=rubric(+m[1]).max)
  }
  if(key.startsWith('n.')){
   const [prefix,id,num,extra]=key.split('.')
   return !extra&&notebookPages.includes(id)&&/^\d+$/.test(num)&&+num<pageInfo(id).fields.length
  }
  return true
 })
}
// A review owns its own response fields. Live answers belong only to the
// active or locked attempt. A future review must never inherit a retest.
function ownsAttemptFields(fields,id,runs){
 return Object.keys(fields).every(k=>{
  const match=k.match(/^(?:repair|repaired|retest\.(?:when|draft))\.(\d+)$/)
  if(match)return !!runs&&Object.hasOwn(runs,match[1])
  if(!/^(?:mock\d|attempt\.|evidence\.|score\.|[a-zA-Z]+\.mock\d)/.test(k))return true
  return integer(id,8)&&ownsMockKey(id,k)
 })
}
function validShape(z){
 if(!validate(z)||!validEntries(z.v))return false
 const prior=Object.keys(z.v).filter(k=>k.startsWith('place.prior.report.')).sort()
 if(prior.length&&(prior.length>4||prior.some((k,i)=>k!=='place.prior.report.'+i)||
    !wellFormedReport('baseline',prior.map(k=>z.v[k]).join(''))))return false
 if(z.events.length>4000||!ownsAttemptFields(z.v,z.timer?.id,z.runs)||
    z.runs.some(r=>!validEntries(r.fields)||!ownsAttemptFields(r.fields,r.id)))return false
 if(z.timer&&z.timer.closed&&z.timer.paused)return false
 for(const [day,last] of [[2,7],[11,5],[13,6]]){
  if(+z.v[dk('a.i',day)]===last&&z.v[dk('solved',day)]!=='1')return false
 }
 if(z.v['sig.path']!==undefined&&!isPath(z.v['sig.path']))return false
 if(z.v.mission!==undefined&&!Object.hasOwn(missions,z.v.mission))return false
 if(z.events.some(e=>!skillInfo(e.skill)||!Object.hasOwn(labelsForStudy,e.kind)||!['pass','miss','saved'].includes(e.outcome)))return false
 return Object.entries(z.reviews).every(([k,x])=>!!skillInfo(k)&&(x.miss||x.assisted?x.level===0:x.level>0))
}
// Earlier builds limited printed characters in Python, but counted UTF-16
// units on restore. Repair only that mismatch and frozen clocks outside the
// one-day limit. Everything else must still pass the complete v2 validator.
function repairKnownRecord(z){
 if(z?.schema!==2||!record(z.v)||!Array.isArray(z.runs))return ''
 const changes=[]
 let reports=0
 for(const fields of [z.v,...z.runs.map(r=>r.fields)]){
  for(const [k,value] of Object.entries(fields)){
   if(!k.startsWith('check.')||!plain(value,160000))continue
   const r=JSON.parse(value),marker='\n[output truncated]'
   if(!plain(r?.output,8192+marker.length)||r.output.length<=4300)continue
   const n=Array.from(r.output).length
   if(n>4096&&!(n===4096+marker.length&&r.output.endsWith(marker)))continue
   r.output=clipRunText(r.output,4300)
   fields[k]=JSON.stringify(r)
   reports++
  }
 }
 if(reports)changes.push('Shorten printed output in '+countText(reports,'test result')+' to fit the output limit. The end of each affected printout will be lost. Code and check results stay intact.')
 const t=z.timer
 if(record(t)&&integer(t.id,8)&&(t.paused||t.closed)&&integer(t.left,8.64e15)&&t.left>DAY){
  t.left=t.timed?Math.max(0,mockDuration(t.id)*60000-t.elapsed):0
  t.interrupted=true
  changes.push('Reset the '+(t.paused?'paused':'locked')+' clock for '+DATA.exams[t.id].name+
   ' to the unused part of its original '+mockDuration(t.id)+' minutes and mark the attempt interrupted. The old clock reading will be lost.')
 }
 return changes.length&&validShape(z)?changes.join(' '):''
}
let pending=null,importGeneration=0,archive=null,cancelReader=null
function fullBackupNotice(){
 return '<small>This tab’s full JSON backup can include private notes, code, history and logistics. Store it privately.</small>'
}
function cancelPendingImport(){
 pending=null;archive=null;importGeneration++
 cancelReader?.();cancelReader=null
}
function originalActions(){
 if(!damaged&&!unopenedPair)return ''
 const {base,log}=unopenedPair||knownPair()
 return stack(
  '<small>The raw original and any edit log are separate private files. They may contain work missing from this tab’s backup.</small>',
  base===''?note('The original record is empty (0 bytes). A copy will also be empty.','warn'):'',
  base!==null?btn('damagedExport','Download original','primary','download'):'',
  log!==null?btn('editsExport','Save original edit log','quiet','download'):'')
}
function backupDialog(){
 cancelPendingImport()
 let repair=''
 if(damaged&&!passive&&!stale&&ownsStorage()&&baseline!==null&&journal===null){
  try{repair=repairKnownRecord(JSON.parse(baseline))}catch{}
 }
 const issue=storageProblem()||
  'Local saving is active in this browser.'
 const size='Choose one v1 or v2 JSON file up to 16 MiB, or select every part of a split backup together.'
 modal('Backup and recovery',stack(
  '<div id="backupStorage" class="notice '+(canPersist()?'yes':'warn')+'" role="status">'+esc(issue)+'</div>',
  originalActions(),
  repair?btn('previewRepair','Review repaired copy','quiet','saved'):'',
  fullBackupNotice(),
  btn('backupExport',damaged||stale||passive?'Back up this tab':'Download JSON backup',damaged?'quiet':'primary','download'),
  btn('notesExport','Download readable notes','quiet','notebook'),
  btn('manageExcerpts','Review saved answer excerpts','quiet','list'),
  stagedChange?note('A removal could not be confirmed. '+(stagedChange==='excerpts'?'Review saved answer excerpts to retry.':'Return to the mock to retry.')+' Back up before reopening the saved record.','warn'):'',
  volatile&&!damaged&&!stale&&!passive&&!stagedChange?btn('retrySave',cleanupPending?'Retry cleanup':'Retry local saving','quiet','reset'):'',
  passive?btn('takeControl','Take control in this tab','quiet','save'):'',
  stale||passive||receipt||stagedChange?btn('latestCopy','Reopen latest saved version','quiet','reset'):
   '<label class="field">Preview a backup<small>'+size+' Import only trusted files. Code runs only when you choose Run tests.</small><input id="importFile" type="file" multiple aria-describedby="importStatus" accept="application/json,.json"></label><div id="importStatus" role="status"></div>',
  '<p><small>Storage is local to this browser and site. Clearing browser data or moving the standalone file can make it unavailable.</small></p>'))
}
actions.backup=backupDialog
// The set ID detects mixed downloads. A checksum catches accidental changes
// within a set. Neither authenticates a file or replaces structural validation.
function backupChecksum(text){
 let hash=2166136261
 for(let i=0;i<text.length;i++)hash=Math.imul(hash^text.charCodeAt(i),16777619)
 return (hash>>>0).toString(16).padStart(8,'0')
}
function exportJson(name,text){download('Beat-Byte-'+name+'.json',text,'application/json')}
actions.backupExport=()=>exportBackup()
function exportBackup(onReturn){
 const text=JSON.stringify(checkpointState()),size=new Blob([text]).size
 if(size<=MAX_FILE)return exportJson('backup-v2',text)
 cancelPendingImport()
 const parts=[]
 if(size<=MAX_ARCHIVE){
  for(let start=0;start<text.length;){
   let end=Math.min(start+PART_CHARS,text.length)
   // Avoid splitting a surrogate pair across two independently read files.
   if(/[\uD800-\uDBFF]/.test(text[end-1]))end--
   parts.push(text.slice(start,end));start=end
  }
 }
 const id=Array.from(crypto.getRandomValues(new Uint32Array(4)),x=>x.toString(16).padStart(8,'0')).join('')
 archive={id,text,size,parts,checksum:backupChecksum(text),onReturn}
 modal('Large backup',stack(
  fullBackupNotice(),
  note('This backup is '+fmt(size)+' bytes. A single import can be up to 16 MiB.','warn'),
  parts.length?'<p>Download all '+parts.length+' parts. To restore, open Backup and recovery and select all of them together. Keep parts from different backups separate.</p>':
   note('This backup exceeds the 64 MiB recovery limit. Save the full archive. This app cannot import it directly.','warn'),
  ...parts.map((_,i)=>btn('exportPart:'+i,'Download part '+(i+1)+' of '+parts.length,'quiet','download')),
  btn('exportArchive','Download full archive only','quiet','download'),
  '<small>The complete archive is too large for a single import.</small>',onReturn?btn('returnExport','Back to review','text','back'):btn('backup','Back to recovery','text','back')))
}
actions.returnExport=()=>{
 const back=archive?.onReturn
 cancelPendingImport()
 if(back)back()
}
actions.exportPart=i=>{
 if(!archive)return
 const {parts,id,size}=archive,part=Number(i)+1
 const data=parts[i]
 const body={format:'beat-byte-v2-part',id,size,part,count:parts.length,checksum:archive.checksum,data}
 exportJson('backup-'+id.slice(0,8)+'-part-'+pad(part)+'-of-'+pad(parts.length),JSON.stringify(body))
 const button=$('modal').querySelector('[data-do="exportPart:'+i+'"]')
 if(button)button.textContent='Download part '+part+' of '+parts.length+' again'
}
actions.exportArchive=()=>{if(archive)exportJson('archive-v2',archive.text)}
actions.damagedExport=()=>{
 const {base}=unopenedPair||knownPair()
 if(base===null)return
 download('Beat-Byte-original.txt',base)
 if(pending?.local){
  $('fileConfirmed').disabled=false
  $('originalStatus').textContent='Check your downloads. The original in this browser is unchanged.'
 }
}
actions.editsExport=()=>{
 const {log}=unopenedPair||knownPair()
 if(log!==null)download('Beat-Byte-edits.txt',log)
}
actions.retrySave=async()=>{
 if(!passive&&!ownsStorage())passive=(await claimWriter())===false
 save(true);backupDialog()
}
actions.latestCopy=()=>modal('Reopen the saved record?',stack('<p>Unsaved changes in this tab will be lost. Download this tab’s backup first.</p>',fullBackupNotice(),btn('backupExport','Back up this tab','primary','download'),btn('reopen','Reopen saved data','quiet','reset')))
actions.reopen=()=>{
 let pair,candidate
 try{
  pair=readPair()
  candidate=decodePair(pair)
  if(!equalPair(pair,readPair()))throw Error()
  if(fallbackOwner&&!stillWriter(fallbackOwner))relinquish()
 }catch{return toast('Could not open the saved copy. This tab’s work is still here.')}
 if(ownsStorage()){passive=false;transferIssue='';ownershipChanged=false}
 stopWorker('');forgetEditorHistory();stopAnimation();expanded=false
 adoptPair(pair,candidate)
 if(!passive&&state.timer&&!state.timer.closed&&!state.timer.interrupted){state.timer.interrupted=true;save()}
 resetNavigation();closeModal();render(true,false)
}
function backupDestination(z){
 const [id,key,section]=z.route.split(':')
 if(id==='notebook'&&key)return pageInfo(key).title
 if(id==='place'&&key==='repair')return 'Placement · Python practice'
 if(id==='book'){
  const position=Number(section??z.v['pos.'+key]??0),book=DATA.books[key]
  return book.title+' · Section '+(integer(position,book.sections.length-1)?position+1:1)
 }
 if(id==='lab'&&key)return DATA.labs[key].title
 if(id==='play')return missions[key||z.v.mission||'signal'][0]
 if(id==='exam')return DATA.exams[key].name
 if(id==='history')return DATA.exams[z.runs[+key].id].name+' · Attempt '+(+key+1)
 if(id==='clinic')return {trie:'Tries',greedy:'Greedy scheduling',capacity:'Feasibility search'}[key]
 if(['day','quick','session'].includes(id))return ({day:'Day ',quick:'Quick check · Day ',session:'Focused practice · Day '})[id]+key+' · '+dayTitles[key]
 return {course:'Course',mocks:'Mock interviews',notebook:'Notebook',lab:'Labs',place:'Placement check',phone:'Phone rehearsal',readiness:'Readiness'}[id]||'Practice'
}
function timerOutcome(t){
 if(!t)return 'none'
 if(t.closed)return 'locked'
 if(t.paused)return 'paused'
 if(expiredMock(t))return 'expired'
 return t.timed?'running':'self'
}
function backupTimer(t,incoming){
 if(!t)return 'No open mock'
 const key=timerOutcome(t)
 const outcome=incoming?{
  locked:'Locked for review. Submitted work stays locked.',
  paused:'Paused. Keeps its remaining time and will be marked interrupted.',
  expired:'Time is up. Locks for review as interrupted.',
  running:'Still counting. Keeps its original deadline and will be marked interrupted.',
  self:'Self-paced. Continues as interrupted.'
 }:{
  locked:'Locked for review',paused:'Paused',expired:'Time is up',running:'Still counting',self:'Self-paced'
 }
 return DATA.exams[t.id].name+' · '+outcome[key]+(incoming?'':'. Replacing this tab removes this attempt.')
}
function backupEditor(key){
 if(Object.hasOwn(DATA.labs,key))return labTitle(key)+' · '+DATA.labs[key].title
 if(key==='baseline')return 'Placement check'
 if(key==='repairBaseline')return 'Placement · Python practice'
 const [,id,part]=key.match(/^mock([0-8])p([01])$/)
 return DATA.exams[id].name+' · Problem '+(+part?'B':'A')
}
function backupSummary(z,incoming,local=false){
 const active=[],previous=[],written=(key,x)=>writtenCode(editorSpec(key),x)
 let filled=0,reviewed=0,earlier=0,placement=0
 for(const [k,x] of Object.entries(z.v)){
  if(k.startsWith('n.')&&x.trim())filled++
  const key=k.slice(5)
  if((k.startsWith('code.')||k.startsWith('prev.'))&&written(key,x)){
   const list=k.startsWith('code.')?active:previous
   list.push(backupEditor(key))
  }
  if((k==='place.prior.code.baseline'||k==='place.prior.prev.baseline')&&written('baseline',x))placement++
 }
 for(const run of z.runs){
  for(const [k,x] of Object.entries(run.fields)){
   if(k.startsWith('code.')&&written(k.slice(5),x))reviewed++
   if(k.startsWith('prev.')&&written(k.slice(5),x))earlier++
  }
 }
 const older=historicalReports(z)
 const counts=[countText(active.length,'active code draft'),countText(previous.length,'previous draft'),
  placement&&countText(placement,'prior placement draft'),countText(filled,'filled notebook field'),
  countText(reflections(z).length,'reflection'),countText(z.runs.length,'reviewed mock'),
  reviewed&&countText(reviewed,'reviewed code draft'),earlier&&countText(earlier,'earlier reviewed draft')].filter(Boolean)
 const list=[active.length?'Active · '+active.join(', '):'',previous.length?'Previous · '+previous.join(', '):''].filter(Boolean)
 return '<section class="backup-summary"><h3>'+(incoming?local?'Repaired copy':'Selected backup':'This tab')+'</h3>'+
  '<p>Resume at '+esc(backupDestination(z))+'</p><small>'+esc(counts.join(' · '))+'</small>'+
  (older?'<p>'+countText(older,'historical test result')+' · Rerun editable drafts to check current code.</p>':'')+
  '<p>'+esc(backupTimer(z.timer,incoming))+'</p>'+
  (list.length?more('Show editors with drafts',list.map(x=>'<p>'+esc(x)+'</p>').join('')):'')+'</section>'
}
function previewBackup(z,source,version,repair='',local=false,refresh=false){
 const compare=backupSummary(state,false)+backupSummary(z,true,local)
 const separate=unread?'This tab could not check the local record. A separate copy may exist.':
  damaged?'The saved original is unreadable. It is separate from this tab.':
  volatile||stale?'This tab may differ from the saved record.':''
 modal(local?'Review repaired copy':'Review imported data',stack(
  refresh?note('The attempt or this tab changed during review. Check both copies again before replacing.','warn'):'',
  '<p class="backup-source">'+esc(source)+' · Version '+version+(version===1?' → 2':'')+'</p>',
  local?'':'<small>Different backups can have matching names and counts. Check the selected file before replacing your work.</small>',
  separate?note(separate,'warn'):'',
  '<div class="backup-comparison">'+compare+'</div>',
  '<small>Drafts count only nonblank code that differs from the starter. All editor contents stay in the backup.</small>',
  version===1?'<p>Earlier reviews may lack code or timing. Older self-reported results stay in the notes. Mission positions open at the closest new step. An invalid reverse route resets to A.</p>':'',
  '<p>Confirming replaces this tab and the saved local record. It does not merge data.</p>',
  repair?note('Proposed repair. '+repair,'warn'):'',
  originalActions(),
  local?'<fieldset class="repair-consent"><legend>Keep the original before applying?</legend>'+
   '<p id="originalStatus" role="status">A download request cannot confirm that the file was saved.</p>'+
   '<label class="check-field"><input type="radio" id="fileConfirmed" name="repairConsent" value="saved" disabled><span>I checked that the original file was saved.</span></label>'+
   '<label class="check-field"><input type="radio" name="repairConsent" value="without"><span>Proceed without a copy. I accept the loss described above.</span></label></fieldset>':'',
  fullBackupNotice(),btn('backupExport',damaged?'Back up this tab':'Save current backup','quiet','download'),
  line(btn('restoreBackup',local?'Apply repair':'Replace current data',damaged?'quiet':'primary','upload',local?'disabled':''),btn('cancelImport','Cancel'))))
 const button=$('modal').querySelector('[data-do="restoreBackup"]')
 pending={z,source,version,repair,local,button,outcome:timerOutcome(z.timer),current:modelVersion(),original:knownPair()}
 if(local)$('modal').querySelector('.repair-consent').addEventListener('change',()=>{
  button.disabled=!$('modal').querySelector('[name=repairConsent]:checked:enabled')
 })
}
actions.previewRepair=()=>{
 if(damaged&&ownsStorage()&&!passive&&!stale&&journal===null){
  try{
   const z=JSON.parse(baseline),repair=repairKnownRecord(z)
   if(repair)return previewBackup(z,'Original record on this device',2,repair,true)
  }catch{}
 }
 backupDialog()
}
class BackupError extends Error{}
function parseBackup(text){
 try{return JSON.parse(text)}
 catch{throw new BackupError('This file isn’t readable JSON. Try the original download.')}
}
async function readBackup(files,current){
 if(files.length>MAX_PARTS||files.some(file=>file.size>MAX_FILE))throw new BackupError('The import limit is 16 MiB per file and 64 MiB for a complete split backup. Select the downloaded parts together.')
 const parts=[],names=[]
 let id='',checksum='',size=0,chars=0
 for(const file of files){
  let text
  try{text=await file.text()}
  catch{throw new BackupError('This file could not be opened. Select the original download again.')}
  if(!current())return
  const item=parseBackup(text)
  if(item?.format!=='beat-byte-v2-part'){
   if(files.length!==1)throw new BackupError('Select one backup or all the parts from the same download.')
   return {incoming:item,source:file.name+' · Checksum '+backupChecksum(text)}
  }
  if(!integer(item.count,MAX_PARTS)||item.count<2||!integer(item.part,item.count)||!item.part||
   !integer(item.size,MAX_ARCHIVE)||item.size<=MAX_FILE||!plain(item.data,PART_CHARS)||!item.data||
   !plain(item.id,32)||!/^[0-9a-f]{32}$/.test(item.id)||!plain(item.checksum,8)||
   id&&(id!==item.id||size!==item.size||checksum!==item.checksum)||parts[item.part-1]!==undefined)
   throw new BackupError('The selected parts are damaged, repeated or from different backups. Select a complete matching set.')
  if(item.count!==files.length)throw new BackupError('This backup needs all '+item.count+' parts. Select them together.')
  id=item.id;checksum=item.checksum;size=item.size;chars+=item.data.length
  if(chars>size)throw new BackupError('The selected parts exceed the expected backup size.')
  parts[item.part-1]=item.data;names[item.part-1]=file.name
 }
 const text=parts.join('')
 if(new Blob([text]).size!==size||backupChecksum(text)!==checksum)throw new BackupError('The backup size or checksum does not match its parts.')
 return {incoming:parseBackup(text),source:names.join(' · ')+' · Checksum '+checksum}
}
async function checkBackup(files,current){
 const result=await readBackup(files,current)
 if(!current()||!result)return
 const {incoming,source}=result,version=incoming?.schema
 if(!Number.isSafeInteger(version))throw new BackupError('Choose a Beat Byte version 1 or 2 JSON file.')
 if(![1,2].includes(version))throw new BackupError('This backup uses version '+version+'. This app accepts versions 1 and 2.')
 try{
  const z=version===1?upgrade(incoming):incoming
  if(validShape(z))return {z,source,version}
  const repair=repairKnownRecord(z)
  if(repair)return {z,source,version,repair}
 }catch(error){if(error instanceof ReferenceError)throw error}
 throw new BackupError('Some required data is missing or invalid. Try another backup.')
}
// Deserializing a whole large profile can itself delay Cancel. Send the
// already validated fields and history in smaller message events. Only the
// last event carries a complete result, and only the caller can install it.
function sendBackup(result){
 const {z}=result
 let fields={},length=0
 for(const [key,value] of Object.entries(z.v)){
  fields[key]=value
  length+=key.length+value.length+6
  if(length>=256*1024){
   self.postMessage({v:fields})
   fields={};length=0
  }
 }
 z.v=fields
 for(const [key,count] of [['events',256],['runs',32]]){
  const entries=z[key]
  let start=0
  while(entries.length-start>count){
   self.postMessage({[key]:entries.slice(start,start+count)})
   start+=count
  }
  if(start)z[key]=entries.slice(start)
 }
 self.postMessage(result)
}
function collectBackup(parts,message){
 if(!message||message.rejected)return message
 if(message.v){Object.assign(parts.v,message.v);return}
 if(message.events){parts.events.push(...message.events);return}
 if(message.runs){parts.runs.push(...message.runs);return}
 const {z}=message
 z.v=Object.assign(parts.v,z.v)
 z.events=parts.events.concat(z.events)
 z.runs=parts.runs.concat(z.runs)
 return message
}
// Keep the single-file and offline builds self-contained. Only the app's
// functions form the worker script. Files are structured data sent after
// creation. The worker uses the same route, report and migration rules as
// startup and confirmation, without a second copy of validation policy.
function backupReader(){
 const functions={BackupError,parseBackup,readBackup,checkBackup,sendBackup,backupChecksum,legacyRoute,upgrade,
  editorSpec,wellFormedReport,validEntries,ownsAttemptFields,validShape,repairKnownRecord,
  validMilestones,validate,validRoute,validFields,keyOK,plain,record,integer,empty,skillInfo,
  validRun,validTimer,validScores,rubric,mockDuration,ownsMockKey,mockPrefix,
  validCheckTotal,getSpec,clipRunText,pageInfo,isDay,dk,isPath,choices,fmt,countText}
 // Only section counts are needed to validate reference routes.
 const books=Object.fromEntries(Object.entries(DATA.books).map(([k,b])=>[k,{sections:{length:b.sections.length}}]))
 const {labs,mockLabs,exams,quick,sheets}=DATA
 const context={DATA:{books,labs,mockLabs,exams,quick,sheets},MAX_FILE,MAX_ARCHIVE,PART_CHARS,MAX_PARTS,DAY,edges,milestoneKinds,
  mockRubrics,mockTasks,labelsForStudy,notebookPages,pages,pageLabels,dayTitles,
  screens:Object.fromEntries(Object.keys(screens).map(key=>[key,true])),
  missions:Object.fromEntries(Object.entries(missions).map(([key,[name]])=>[key,[name]]))}
 const declarations=Object.entries(functions).map(([name,fn])=>'const '+name+'='+fn.toString()+'\n').join('')
 const routes=Object.entries(routeTests).map(([key,test])=>JSON.stringify(key)+':'+test.toString()).join(',')
 const code=`'use strict'
 self.onmessage=async({data:{files,context}})=>{
  const {${Object.keys(context)}}=context
  ${declarations}
  const routeTests={${routes}}
  try{sendBackup(await checkBackup(files,()=>true))}
  catch(error){self.postMessage(error instanceof BackupError?{rejected:error.message}:null)}
 }`
 const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}))
 try{return {worker:new Worker(url),context}}
 finally{URL.revokeObjectURL(url)}
}
async function inspectBackup(files,current){
 const size=files.reduce((n,f)=>n+f.size,0)
 if(size>=1024*1024&&typeof Worker!=='undefined'){
  let result
  try{
   const {worker,context}=backupReader()
   result=await new Promise(resolve=>{
    const parts={v:{},events:[],runs:[]}
    function finish(value){
     clearTimeout(timeout)
     worker.onmessage=worker.onmessageerror=worker.onerror=null
     worker.terminate()
     if(cancelReader===finish)cancelReader=null
     resolve(value)
    }
    const timeout=setTimeout(finish,30000)
    cancelReader=finish
    worker.onmessage=e=>{
     if(!current())return finish()
     const result=collectBackup(parts,e.data)
     if(result!==undefined)finish(result)
    }
    worker.onerror=e=>{e.preventDefault();finish()}
    worker.onmessageerror=()=>finish()
    try{worker.postMessage({files,context})}catch{finish()}
   })
  }catch{} // Restricted workers use the same local reader directly.
  if(!current())return
  if(result?.rejected)throw new BackupError(result.rejected)
  if(result)return result
 }
 return checkBackup(files,current)
}
function showImportError(input,panel,error){
 const reason=error instanceof BackupError?error.message:'Could not check this file. Try another Beat Byte backup.'
 input.value=''
 input.setAttribute('aria-invalid','true')
 panel.className='import-error'
 panel.removeAttribute('role')
 panel.innerHTML='<strong>Nothing was replaced.</strong> '+esc(reason)
 const dlg=$('modal'),top=input.getBoundingClientRect().top
 const height=panel.getBoundingClientRect().bottom-top
 if(height<dlg.clientHeight-24){
  dlg.scrollTop+=top-dlg.getBoundingClientRect().top-10
  announce(panel.textContent)
 }else{
  // Keep the preservation notice and retry in the first screenful even
  // when the full explanation needs another swipe at a larger text size.
  panel.querySelector('strong').insertAdjacentHTML('afterend',btn('retryImport','Choose again','quiet'))
  panel.tabIndex=-1
  panel.setAttribute('role','group')
  panel.setAttribute('aria-label','Nothing was replaced. '+reason)
  panel.focus({preventScroll:true})
  dlg.scrollTop+=panel.getBoundingClientRect().top-dlg.getBoundingClientRect().top-10
 }
}
actions.retryImport=()=>{
 const input=$('importFile')
 if(input){input.focus();input.click()}
}
document.addEventListener('change',async e=>{
 if(e.target.id!=='importFile')return
 cancelPendingImport()
 const input=e.target,files=[...input.files],generation=importGeneration
 const panel=$('importStatus')
 const current=()=>generation===importGeneration&&panel.isConnected&&$('modal').open
 input.removeAttribute('aria-invalid')
 panel.removeAttribute('aria-label')
 panel.removeAttribute('tabindex')
 panel.className=''
 panel.setAttribute('role','status')
 panel.textContent=files.length?'Checking structure and version…':''
 if(!files.length)return
 try{
  const result=await inspectBackup(files,current)
  if(!current()||!result)return
  previewBackup(result.z,result.source,result.version,result.repair)
 }catch(error){
  if(current())showImportError(input,panel,error)
 }
})
actions.cancelImport=closeModal
actions.restoreBackup=()=>{
 if(!pending||!pending.button.isConnected||!$('modal').open||!validShape(pending.z)||stale||passive||
    receipt||stagedChange)return backupDialog()
 const {z,source,version,repair,local,button,outcome,current,original}=pending
 if(local&&(button.disabled||!damaged||journal!==null||!equalPair(knownPair(),original)||
   !$('modal').querySelector('[name=repairConsent]:checked:enabled')))return
 if(!modelMatches(current)||!equalPair(knownPair(),original)||outcome!==timerOutcome(z.timer))return previewBackup(z,source,version,repair,local,true)
 pending=null
 if(z.timer&&!z.timer.closed){
  z.timer.interrupted=true
  if(expiredMock(z.timer))freezeTimer(z.timer,true)
 }
 const prior=state,oldDamaged=damaged
 z.rev=prior.rev
 if(oldDamaged){
  // A replacement must supersede any parseable old log even when the old
  // checkpoint itself is unreadable and journal cleanup is later refused.
  for(const raw of [baseline,journal]){
   try{
    const rev=JSON.parse(raw)?.rev
    if(integer(rev,1e12-1))z.rev=Math.max(z.rev,rev)
   }catch{}
  }
 }
 state=z;damaged=false
 const committed=save(true)
 if(oldDamaged&&!committed&&!cleanupPending)unopenedPair=original
 if(!committed&&stale){
  state=prior;damaged=oldDamaged;backupDialog();return
 }
 storageAlert()
 stopWorker('');forgetEditorHistory();stopAnimation();expanded=false;resuming=true
 resetNavigation()
 closeModal();render(true,false)
 toast(committed?'Backup restored. Drafts were not executed.':
  cleanupPending?'Backup restored. Older edits may remain. Retry cleanup in Recovery.':
  receipt?'Restore unconfirmed. Back up this tab and retry local saving.':'Restored in this tab only. Local saving is unavailable.')
}

// The old assisted Day label could mean a learner's answer or generated
// Challenge feedback. Never include an unmarked item in bulk removal.
function retainedExcerpt(event){
 if(!event.detail)return false
 if(event.source!==undefined)return event.source==='answer'
 return event.kind!=='activity'&&/^(?:day\d+|variant\d+|explainv?\d+|signalExplain)$/.test(event.skill)
}
let pendingExcerpts=new WeakSet()
const excerptViews=new WeakMap()
actions.manageExcerpts=()=>{
 const items=state.events.filter(retainedExcerpt).reverse()
 const marked=items.filter(e=>e.source==='answer')
 const retry=unconfirmedChange()==='excerpts'
 const selected=new Set(items.filter(e=>retry&&pendingExcerpts.has(e)))
 const limit=20
 let page=0
 modal('Saved answer excerpts',stack(
  '<p>Practice history can keep up to 300 characters from a rated answer, even after edits. Review every retained excerpt here, including older entries.</p>',
  items.length?'<p>Removing excerpts keeps current drafts, scores, feedback and review dates. Other open tabs and earlier downloads can still contain copies.</p>':
   note('No saved answer excerpts to review.'),
  items.length!==marked.length?note('Older entries have no source label. Some may be feedback. Choose each one you want to remove.','warn'):'',
  retry?note('The last removal is unconfirmed. Retry the same selection or reopen the saved data.','warn'):'',
  items.length?fullBackupNotice()+btn('backupExport','Back up this tab','quiet','download'):'',
  marked.length?'<label class="check-field"><input id="selectAnswers" type="checkbox"><span>Select all '+esc(countText(marked.length,'labeled answer'))+'</span></label>':'',
  '<div id="excerptList" class="stack"></div>',
  line(items.length>limit?btn('excerptPage:-1','Newer','quiet','back')+btn('excerptPage:1','Older','quiet','next'):'',
   items.length?btn('removeExcerpts','Remove selected','primary','','disabled'):'',btn('close',items.length?'Cancel':'Close'))))
 const root=$('excerptList'),all=$('selectAnswers'),button=$('modal').querySelector('[data-do=removeExcerpts]')
 function update(){
  if(all){
   all.checked=marked.every(item=>selected.has(item))
   all.indeterminate=!all.checked&&marked.some(item=>selected.has(item))
   all.disabled=retry
  }
  if(button){
   button.textContent=(retry?'Retry removal':'Remove selected')+' ('+selected.size+')'
   button.disabled=!selected.size||stale||passive||damaged
  }
 }
 function show(){
  const offset=page*limit
  root.innerHTML=(items.length>limit?'<h3 tabindex="-1">Entries '+(offset+1)+'–'+Math.min(offset+limit,items.length)+' of '+items.length+'</h3>':'')+
   items.slice(offset,offset+limit).map((e,i)=>
    '<label class="check-field excerpt-entry"><input type="checkbox" value="'+(offset+i)+'" '+(selected.has(e)?'checked ':'')+(retry?'disabled':'')+'>'+
    '<span><strong>'+esc(skillInfo(e.skill).name)+'</strong><small>'+esc(stamp(e.when))+' · '+(e.source?'Answer':'Older · check source')+'</small>'+
    '<span>'+esc(e.detail)+'</span></span></label>').join('')
  if(items.length>limit){
   $('modal').querySelector('[data-do="excerptPage:-1"]').disabled=page===0
   $('modal').querySelector('[data-do="excerptPage:1"]').disabled=offset+limit>=items.length
  }
  update()
 }
 if(all)all.onchange=()=>{
  for(const item of marked)if(all.checked)selected.add(item);else selected.delete(item)
  show()
 }
 root.onchange=e=>{
  const item=items[e.target.value]
  if(e.target.checked)selected.add(item);else selected.delete(item)
  update()
 }
 excerptViews.set(root,{
  move(direction){page+=direction;show();focusInView(root.querySelector('h3'))},
  remove(){
   if(!selected.size||stale||passive||damaged)return
   const prior=state
   const events=state.events.map(e=>selected.has(e)?{...e,detail:''}:e)
   if(events.filter((e,i)=>state.events[i]!==e).length!==selected.size)return actions.manageExcerpts()
   state={...state,events}
   retainPracticeClocks(prior)
   if(!save(true,false,'excerpts')){
    state=prior
    if(unconfirmedChange()==='excerpts'){
     pendingExcerpts=new WeakSet(selected)
     actions.manageExcerpts()
    }else toast('Could not save this change. The excerpts are still available in this tab.')
    return
   }
   pendingExcerpts=new WeakSet()
   closeModal()
   if(here()==='readiness')render(false,false)
   toast('Removed '+countText(selected.size,'excerpt')+' from saved practice history.')
  }
 })
 show()
}
actions.excerptPage=direction=>excerptViews.get($('excerptList'))?.move(+direction)
actions.removeExcerpts=()=>excerptViews.get($('excerptList'))?.remove()

// --- blackout.js ---
function queueModel(backlog,workers,rate,seconds){
 const capacity=workers*500,net=capacity-rate
 const left=Math.max(0,backlog-net*seconds)
 return {left,net,capacity,arrived:rate*seconds,completed:backlog+rate*seconds-left,
  clear:backlog===0?0:net<=0?Infinity:Math.ceil(backlog/net)}
}
function queueState(){
 const s=num('black.step',4),initial=s===0?360000:216000,rate=s<2?1200:2400
 const w=s===0?4:s===2?6:Math.max(1,num('black.workers',14,s===1?4:6))
 const t=s===0?180:s===2?360:120
 const elapsed=num('black.time',1800)
 const result=queueModel(initial,w,rate,elapsed)
 const minimum=Math.ceil((rate+initial/t)/500)
 const won=elapsed>=t&&w===minimum
 return {s,initial,rate,w,t,elapsed,result,minimum,won}
}
const stat=(label,value)=>`<div class="stat"><small>${esc(label)}</small><strong>${esc(value)}</strong></div>`
function queueChart({s,initial,rate,w,t,elapsed,result:r}){
 const {left,capacity,net}=r
 // Keep zero fixed and choose 2–4 equal intervals over the actual range.
 const peak=Math.max(initial,left),unit=10**Math.floor(Math.log10(peak/4))
 const step=[1,2,2.5,5,10].find(n=>n*unit>=peak/4)*unit
 const intervals=Math.ceil(peak/step),top=intervals*step,range=Math.max(t,elapsed)
 const ticks=Array.from({length:intervals+1},(_,i)=>step*i)
 const tick=n=>n>=1e6?n/1e6+'M':n?n/1000+'k':'0'
 const x=seconds=>54+seconds/range*275
 const y=value=>156-value/top*131
 // The slope is constant until the exact instant the queue empties.
 const drained=net>0&&elapsed>initial/net?' L'+x(initial/net)+' 156':''
 const d='M'+x(0)+' '+y(initial)+drained+' L'+x(elapsed)+' '+y(left)
 // Past the staffing deadline the end of the curve and the graded point differ.
 const late=(s===1||s===3)&&elapsed>t,atDeadline=queueModel(initial,w,rate,t).left
 const deadlineLabel=late?fmt(atDeadline)+' at '+t+' seconds. ':''
 const labelOnAxis=late&&x(t)-x(0)>=48&&x(range)-x(t)>=48
 const deadline=late?`<g class="deadline"><path d="M${x(t)} 25V156" stroke-dasharray="5 4"/><path transform="translate(${x(t)} ${y(atDeadline)})" d="M0 -6L6 0 0 6 -6 0Z"/></g>`:''
 const chart=`<svg viewBox="0 0 360 191" class="queueplot" role="img" aria-label="${fmt(initial)} reports at zero seconds. ${deadlineLabel}${fmt(left)} at ${elapsed} seconds.">
 <defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffbd70" stop-opacity=".39"/><stop offset="1" stop-color="#ffbd70" stop-opacity=".02"/></linearGradient></defs>
 ${ticks.map(n=>`<path d="M${x(0)} ${y(n)}H${x(range)}" stroke="#3a4763" stroke-dasharray="4 4"/><text x="46" y="${y(n)+5}" text-anchor="end">${tick(n)}</text>`).join('')}
 ${[0,labelOnAxis?t:range/2,range].map(time=>`<text x="${x(time)}" y="181" text-anchor="${time?'middle':'start'}">${Math.round(time)}s</text>`).join('')}
 <path d="${d} L${x(elapsed)} 156 H${x(0)}Z" fill="url(#area)"/><path d="${d}" pathLength="1" stroke-linecap="round" stroke="#ffca7e" stroke-width="2.6" fill="none"/>
 ${deadline}<circle cx="${x(elapsed)}" cy="${y(left)}" r="5" fill="#ffd996" stroke="#463427" stroke-width="2"/></svg>
 ${late&&!labelOnAxis?`<small class="deadline-key">◇ Deadline · ${t} s · ${fmt(atDeadline)} waiting</small>`:''}`
 const workers=`<div class="stat"><small>Workers</small><strong aria-hidden="true">${w} × 500/s</strong>
 <div class="worker-lights" role="img" aria-label="${countText(w,'worker')} online at 500 reports per second each">${Array.from({length:14},(_,i)=>`<i class="${i<w?'on':''}"></i>`).join('')}</div></div>`
 return `<div class="queue-scope"><div class="between">${eyebrow('Report backlog','graph')}<span class="mono">T + ${elapsed} s</span></div>
 <div class="big-count">${fmt(left)} <small>waiting</small>${elapsed?'<small class="queue-start">Started at '+fmt(initial)+'</small>':''}</div>
 <div class="stat-grid staffing">${stat('Arrivals',fmt(rate)+'/s')}${workers}${stat('Capacity',fmt(capacity)+'/s')}</div>
 ${chart}<div class="stat-grid">${stat('Arrived','+'+fmt(r.arrived))}${stat('Processed','−'+fmt(r.completed))}${stat('Waiting',fmt(left))}</div></div>`
}
const objective=(title,body)=>`<div class="objective"><h2>${esc(title)}</h2><p>${body}</p></div>`
const predictions={0:['None','144,000','216,000'],2:['120 seconds','360 seconds','Never']}
function predictionText(step,index){
 const label=predictions[step]?.[index]
 if(typeof label!=='string')return ''
 if(+step===0)return (label==='None'?'0':label)+' reports'
 return label==='Never'?'Never drains':label
}
function predictionComparison(s){
 const choice=val('black.prediction'),answer=s===0?2:1
 // Do not infer an older turn's choice from its grade or event history.
 if(!/^[012]$/.test(choice)||(+choice===answer)!==flag('black.correct'))return ''
 const forecast=s===0&&choice==='0'?'None · 0 reports':predictionText(s,choice)
 return `<div class="prediction-comparison"><div>Your prediction <strong>${forecast}</strong></div><div>Actual <strong>${predictionText(s,answer)}</strong></div></div>`
}
function blackoutBoard(){
 const q=queueState(),{s,w,t,elapsed,result:r,initial,rate,minimum,won}=q
 if(s===4)return panel(eyebrow('The Blackout · debrief','check'),'<h2>Reserve capacity for recovery</h2><p>Queue age grows when arrivals exceed sustainable completions. To clear a backlog in T seconds, plan for arrivals plus backlog / T. Round workers up, then allow for variance, failures and downstream limits.</p>',
  note('216,000 / 120 = 1,800 extra completions per second. At 2,400 arrivals/s that means 4,200/s total. Eight workers fall short. Nine leave 300/s of headroom.'),
  field('black.explain','Defend the plan','Which signal shows customer impact? What if each new worker slows the database?'),
  line(link('day:17','Rehearse queue design','primary','course'),link('lab:17','Code a retry policy','quiet','lab'),btn('restartMission','Play again','','reset')))
 const prompts=[
  ['Three minutes to clear?','A five-minute outage left <b>360,000 reports</b>. Four workers each process 500/s while 1,200/s keep arriving. Predict what’s left after 180 seconds.'],
  ['Staff the recovery','Start with 216,000 waiting. Find the <b>fewest workers</b> that can empty the queue in 120 seconds. Each still handles 500/s.'],
  ['The reconnect surge','Rewind to 216,000 waiting with six workers. Arrivals doubled to <b>2,400/s</b>. Predict the time to drain the queue.'],
  ['Hold the deadline','Now keep arrivals at 2,400/s. Find the minimum staffing to clear 216,000 reports within 120 seconds.']
 ]
 let body=''
 if(predictions[s]){
  const guided=flag('black.help')
  if(!elapsed){
   body=missionChoices(s===0?'Reports waiting after 180 seconds':'Time to clear the queue',
    predictions[s].map((o,i)=>btn('predictQueue:'+i,o,'','',s===0?'aria-label="'+(i?'':'None · ')+predictionText(s,i)+'"':'')).join(''),true)
   if(guided)body+='<small>This correction counts as practice with help.</small>'
  }else{
   const correct=flag('black.correct')
   const verdict=correct?(guided?'Correct with help. ':'Correct. '):'Check the net rate. '
   const why=s===0?'Four workers process 360,000 in 180 s, but 216,000 new reports arrive. The queue shrinks by 800/s, leaving 216,000 waiting.':'Six workers process 3,000/s. After 2,400 arrivals/s, they drain 600/s. At 120 s, 144,000 would still be waiting. They need 360 s.'
   body=`<div class="notice ${correct?'yes':'warn'}">${predictionComparison(s)}${verdict}${why}</div>`+
    line(btn('queueNext',s===0?'Add workers':'Try to keep 120 s','primary','arrow'),correct?freshChoice():btn('rewind','Predict again','quiet','reset'))
  }
 }else{
  body=`<div class="stepper">${ib('workers:-1','Remove one worker','minus','',w===1?'disabled':'')}<strong>${countText(w,'worker')}</strong>${ib('workers:1','Add one worker','plus','',w===14?'disabled':'')}</div>`+
   line(btn('runQueue:30','+30 s','quiet','','aria-label="+30 s · Advance thirty seconds"'+(elapsed>=1800?' disabled':'')),btn('runQueue:120','Run to 120\u00a0s','primary grow queue-run','play',elapsed>=t?'disabled':''),ib('rewind','Rewind time','reset','',elapsed?'':'disabled'))
  if(elapsed){
   const why=r.net<=0?'No spare capacity. New reports arrive at least as fast as you can handle them.':
    'Net drain is '+fmt(r.net)+'/s. '+(initial%r.net?'Queue empty by '+r.clear+' s.':'Clearing '+fmt(initial)+' takes '+countText(r.clear,'second')+'.')
   const result=elapsed<t?'Check at 120 seconds.':w>minimum?'You can afford fewer workers.':w<minimum?'You need more capacity.':'That is the minimum. One fewer would leave '+fmt(queueModel(initial,w-1,rate,t).left)+' waiting.'
   const deadline=elapsed<t?'':'At 120 s, '+fmt(queueModel(initial,w,rate,t).left)+' waiting. '
   body+=note(deadline+result+' '+why,won?'yes':elapsed>=t?'warn':'')
   if(won)body+=btn('queueNext',s===1?'Double arrivals':'Defend the plan','primary','arrow')
  }else body+=guide('Change staffing, then advance time. Adjusting workers rewinds the simulation.')
 }
 return `<div class="console"><div class="sim-screen">${queueChart(q)}</div><section class="brief" aria-label="Blackout controls">${progress(s,4)}${objective(...prompts[s])}${body}</section></div>`
}
actions.predictQueue=k=>{
 const {s,t,elapsed}=queueState(),prediction=predictionText(s,k)
 if(elapsed||!prediction)return
 const pass=Number(k)===(s===0?2:1)
 set('black.prediction',k);set('black.correct',+pass);set('black.time',t)
 gradeChoice('black'+s,'black.help',pass,'Prediction · '+prediction)
 missionMove('.brief .notice')
}
actions.workers=n=>{
 const {s,w}=queueState()
 if(s!==1&&s!==3)return
 const next=Math.min(14,Math.max(1,w+Number(n)))
 if(next===w)return
 set('black.workers',next);drop('black.time')
 if(next===1||next===14)missionMove('.stepper button:not([disabled])','mission')
 else render(false,'mission')
 announce(countText(next,'worker')+'. Rewound to '+fmt(queueState().initial)+' waiting.')
}
actions.rewind=()=>{
 const {s,initial}=queueState()
 if(predictions[s])set('black.help',1)
 drop('black.time','black.correct','black.prediction')
 missionMove(predictions[s]?'.mission-choices button':'[data-do="runQueue:30"]')
 announce('Rewound to '+fmt(initial)+' waiting.'+(predictions[s]?' Try again with help.':''))
}
actions.runQueue=dt=>{
 const {s,elapsed,w,t,minimum}=queueState()
 const next=dt==='120'?t:Math.min(1800,elapsed+30)
 if(next<=elapsed||predictions[s]||s===4)return
 set('black.time',next)
 // Time only increases in one attempt. A staffing change or rewind starts another.
 const checked=elapsed<t&&next>=t
 if(checked)grade('black'+s,'independent',w===minimum,countText(w,'worker'))
 if(dt==='120'||next===1800)missionMove('.brief .notice')
 else{
  render()
  if(checked)document.querySelector('.brief .notice')?.scrollIntoView({block:'nearest'})
  announce(fmt(queueState().result.left)+' reports left after '+next+' seconds.'+(checked?' '+document.querySelector('.brief .notice').textContent:''))
 }
}
actions.queueNext=()=>{
 const {s,elapsed,won}=queueState()
 if(!elapsed||!predictions[s]&&!won)return
 set('black.step',s+1);drop('black.workers','black.time','black.correct','black.help','black.prediction');render(true)
}

// --- clinic.js ---
routeTests.clinic=(id,c)=>['greedy','trie','capacity'].includes(id)&&c===undefined
const clinicChoices={greedy:'clinic.blocks',trie:'clinic.trieIndex',capacity:'clinic.cap'}
const clinicProofSection={greedy:1,trie:3}
function clearClinicResult(id){
 const key='clinic.'+id
 // Older successes have only a solved flag and their submitted choices.
 // Editing those choices invalidates the verdict without starting a new try.
 if(clinicSolved(id))set(key+'.passed',1)
 drop(key,key+'.message',key+'.ok',key+'.verified')
}
function resetClinic(id){
 forgetPositions('clinic:'+id)
 if(id==='capacity'&&$('batching-proof'))$('batching-proof').open=false
 clearClinicResult(id)
 drop(clinicChoices[id],'clinic.'+id+'.coached','clinic.'+id+'.passed')
}
// Some older records kept a solved flag after losing the matching choices.
function clinicSolved(id){
 return flag('clinic.'+id)&&(id==='greedy'?reservationCheck().ok:id==='trie'?num('clinic.trieIndex',5)===5:capacityCheck().ok)
}
function proofCounts(id){
 return !clinicSolved(id)&&!flag('clinic.'+id+'.passed')&&!flag('clinic.'+id+'.coached')
}
// Only a worked proof requested for the current exercise assists this try.
// Browsing the reader independently has no effect on clinic or coding records.
navHooks.push((route,{back,viaSearch}={})=>{
 const [page,id]=view()
 if(page==='clinic'&&!back&&!viaSearch&&route==='book:clinic:'+clinicProofSection[id]&&proofCounts(id))set('clinic.'+id+'.coached',1)
})
document.addEventListener('toggle',event=>{
 const proof=event.target
 if(proof.id==='batching-proof'&&proof.open&&proof.isConnected&&proofCounts('capacity')){
  set('clinic.capacity.coached',1)
  render()
 }
},true)
const appointments=[[0,9],[0,3],[3,5],[4,7],[6,9],[9,10]]
function reservationCheck(){
 const chosen=[...new Set([...val('clinic.blocks')].filter(x=>/^[0-5]$/.test(x)).map(Number))].sort((a,b)=>appointments[a][0]-appointments[b][0])
 const collision=chosen.findIndex((id,i)=>i&&appointments[chosen[i-1]][1]>appointments[id][0])
 return {chosen,collision,ok:collision<0&&chosen.length===4}
}
function reserve(){
 const {chosen}=reservationCheck()
 return question('Reserve the most contacts','One antenna, equal value per contact. Tap compatible time slots. Endpoints may touch. Can you maximize how many fit?')+
  '<div class="schedule" role="group" aria-label="Contact reservations">'+appointments.map(([l,r],i)=>`<button class="${chosen.includes(i)?'selected':''}" data-do="reserve:${i}" aria-pressed="${chosen.includes(i)}"><span>${String.fromCharCode(65+i)} · [${l},${r})</span><i><u style="left:${l*10}%;width:${(r-l)*10}%"></u></i></button>`).join('')+'</div>'+
  line(btn('tryReserve','Check '+countText(chosen.length,'contact'),'primary','check'),btn('clinicReset','Clear reservations','','reset'))+
  (clinicSolved('greedy')?more('Why earliest finish?', '<p>Replace the first interval of an optimal schedule with the earliest-finishing available one. It cannot finish later, so every later interval still fits. Repeat on the suffix. Sorting costs O(n log n).</p><p>Twist · If A is worth 12 points and every other contact is worth 1, A and F earn 13. A count-maximizing rule no longer optimizes value. Compare taking an interval plus the best compatible prefix with skipping it.</p>',true):'')
}
actions.reserve=id=>{
 const a=reservationCheck().chosen.join('')
 clearClinicResult('greedy')
 set('clinic.blocks',a.includes(id)?a.replace(id,''):a+id)
 render()
}
const greedySuccess='Four fit. B touches C, C ends at 5 before E starts at 6, and E touches F. Gaps are allowed.'
actions.tryReserve=()=>{
 const {chosen,collision,ok}=reservationCheck()
 const msg=collision>0?'Overlapping reservations. '+[chosen[collision-1],chosen[collision]].map(i=>'['+appointments[i].join(',')+')').join(' and ')+' need the same antenna.':chosen.length<4?'More fit. Pick the contact that ends first, then repeat.':greedySuccess
 clinicResult('greedy',ok,msg,{coached:!ok&&collision<0})
}
const trieWords=['SAT','SEA','SET','S','SUN']
function trieBranches(i){
 const words=trieWords.slice(0,i),prefixes=[...prefixSet(i)]
 function branch(prefix){
  const children=prefixes.filter(p=>p.length===prefix.length+1&&p.startsWith(prefix))
  const label=(prefix||'Root')+(words.includes(prefix)?' • end':'')
  const list=children.length?`<ul class="${['stem','branches','leaves'][prefix.length]}" role="list">${children.map(branch).join('')}</ul>`:''
  return `<li><span class="token">${label}</span>${list}</li>`
 }
 return `<ul class="trie" role="list" aria-label="Inserted prefixes">${branch('')}</ul>`
}
function trieActivity(){
 const i=num('clinic.trieIndex',5)
 return question('Build a prefix tree','Insert '+trieWords.join(', ')+'. Predict how many new letter nodes each insertion allocates. Marking a word end costs no new letter.')+
  (i<5?cells(trieWords,i,i-1):cells(trieWords,-1,4))+
  trieBranches(i)+
  (i<5?'<h3>New nodes for '+trieWords[i]+'?</h3>'+activityGroup('New nodes for '+trieWords[i],[0,1,2,3].map(n=>btn('allocate:'+n,String(n),'grow')).join('')):note('A full lookup requires an end marker. SE is a valid prefix but it is not a stored word. With a transition map, a query costs expected O(length).','yes'))+
  btn('clinicReset','Rebuild tree','','reset')
}
function prefixSet(i){
 const s=new Set()
 for(const w of trieWords.slice(0,i))for(let j=1;j<=w.length;j++)s.add(w.slice(0,j))
 return s
}
actions.allocate=n=>{
 const i=num('clinic.trieIndex',4),a=prefixSet(i),b=prefixSet(i+1),count=b.size-a.size,correct=+n===count
 const noteText=correct?'Added '+countText(count,'letter node')+'. Mark '+trieWords[i]+' as a word.':'Count only new prefixes. '+(a.has(trieWords[i])?'The path already exists.':'Follow shared letters to the split.')
 if(correct)set('clinic.trieIndex',i+1)
 clinicResult('trie',i===4&&correct,noteText,{partial:correct&&i<4,coached:!correct})
}
const cargo=[6,2,5,4,3]
function batches(cap){
 const groups=[[]]
 for(const x of cargo){
  if(x>cap)return []
  if(groups.at(-1).reduce((a,b)=>a+b,0)+x>cap)groups.push([])
  groups.at(-1).push(x)
 }
 return groups
}
function capacityActivity(){
 const test=num('clinic.cap',20,10),slots=batches(test)
 return question('Find the feasibility boundary','Split [6, 2, 5, 4, 3] in order into at most three loads. Find the smallest possible capacity. Compare neighboring capacities to defend your choice.')+
  `<div class="stepper">${ib('cap:-1','Lower capacity','minus','',test<=5?'disabled':'')}<strong>Capacity ${test}</strong>${ib('cap:1','Raise capacity','plus','',test===20?'disabled':'')}</div>`+
  (slots.length?slots.map((arr,j)=>line(eyebrow('Load '+(j+1)),cells(arr))).join(''):note('The first item alone does not fit.','warn'))+
  line(btn('tryCap','Commit capacity','primary','check'),btn('clinicReset','Reset capacity','','reset'),link('lab:19','Code the search','quiet','lab'))+
  (clinicSolved('capacity')?note('Feasibility is monotone. With positive sizes, taking the longest fitting prefix never needs more loads than cutting earlier. Binary-search between max(sizes) and sum(sizes).','yes'):'')
}
actions.cap=d=>{
 const cap=Math.min(20,Math.max(5,num('clinic.cap',20,10)+Number(d)))
 clearClinicResult('capacity')
 set('clinic.cap',cap);render()
 const n=batches(cap).length
 acknowledgeMove('Capacity '+cap+(cap===5?', minimum':cap===20?', maximum':'')+'. '+(n?countText(n,'load')+'.':'The first item does not fit.'))
}
function capacityCheck(){
 const x=num('clinic.cap',20,10),n=batches(x).length,less=batches(x-1).length
 return {x,n,ok:n>0&&n<=3&&(less===0||less>3)}
}
actions.tryCap=()=>{
 if($('batching-proof').open&&proofCounts('capacity'))set('clinic.capacity.coached',1)
 const {x,n,ok}=capacityCheck()
 clinicResult('capacity',ok,ok?'7 fits as [6], [2,5], [4,3]. At 6, neither pair fits and five loads are needed.':(!n||n>3)?'The loads exceed your budget or an item cannot fit. Increase capacity.':'Capacity '+(x-1)+' also fits. Try a smaller upper bound.',{coached:!ok&&n>0&&n<=3})
}
function clinicResult(id,ok,msg,{partial=false,coached=false}={}){
 const key='clinic.'+id,skill='clinic'+id,guided=flag(key+'.coached')
 clearClinicResult(id)
 if(ok&&flag(key+'.passed')){
  logEvent(skill,'verification','pass',msg)
  set(key+'.verified',1)
 }else if(!partial)grade(skill,guided?'assisted':'independent',ok,msg)
 if(ok){
  set(key,1);set(key+'.passed',1)
 }else if(!partial&&(guided||coached)){
  // The disclosure affects subsequent submissions, including after a reload.
  set(key+'.coached',1);drop(key+'.passed')
 }
 set(key+'.message',msg);set(key+'.ok',ok||partial?1:0)
 render()
 if(partial)announce(msg)
 else showPracticeResult($('clinic-result'),ok)
}
actions.clinicReset=()=>{resetClinic(view()[1]);render()}
actions.freshClinic=()=>{
 resetClinic(view()[1])
 missionMove('.schedule button,[data-do^="allocate:"],.stepper button')
}
function clinicFeedback(id,solved){
 const key='clinic.'+id,guided=flag(key+'.coached'),verified=flag(key+'.verified')
 const message=id==='greedy'&&solved?greedySuccess:val(key+'.message')
 const status=verified?'Verified again. Review date unchanged. ':
  guided?solved?'With help. Review due. ':'Next try counts as practice with help. ':''
 const feedback=message&&(!flag(key)||solved)?`<div id="clinic-result" class="notice ${flag(key+'.ok')?'yes':'warn'}" ${solved?'tabindex="-1" data-focus-next':''}>${esc(status+message)}</div>`:''
 const fresh=guided||solved||flag(key+'.passed')
 return feedback+(fresh?line(btn('freshClinic','Try independently','text','reset'),'<small>'+(guided&&!feedback?'This attempt includes help. ':'')+'Reset this exercise and keep your explanation and earlier results.</small>'):'')
}
function batchingProof(){
 return more('Read the batching proof',
  '<p>For the same capacity, the longest fitting prefix leaves no more items than an earlier cut. Repeat for each load. This uses the fewest loads possible in the given order.</p>'+
  '<p>At 6, every adjacent pair exceeds the limit. At 7, the last four items fit into two pairs.</p>'+
  '<p><b>6 · five loads</b> [6], [2], [5], [4], [3]<br><b>7 · three loads</b> [6], [2, 5], [4, 3]</p>'+
  '<p>Any larger capacity admits every old split. Feasibility changes only once, so binary search can find the first capacity that works.</p>',false,'id="batching-proof"')
}
screens.clinic=id=>{
 const [title,fn]={greedy:['Greedy scheduling',reserve],trie:['Tries',trieActivity],capacity:['Feasibility search',capacityActivity]}[id]
 const solved=clinicSolved(id)
 const i=num('clinic.trieIndex',5)
 const resume={greedy:'Continue choosing compatible contacts.',trie:i===5?'The tree is complete. Explain why the lookup works.':'Resume at insertion '+(i+1)+'. Count only missing nodes.',capacity:'Continue at capacity '+num('clinic.cap',20,10)+'. Try a neighboring value.'}
 return heading('Advanced practice',title,resuming?(solved?'Solved. Explain why your approach works.':resume[id]):'',link('course','Course','quiet','back'))+
 '<div class="split">'+panel(fn(),clinicFeedback(id,solved))+
 panel(eyebrow('Explain the proof','mic'),'<p>What property lets you skip work? Give a counterexample when the assumption is removed.</p>',field('clinic.note.'+id,'My explanation'),
  proofCounts(id)?'<small>Opening the worked proof counts as help for this clinic attempt.</small>':'',
  id==='capacity'?batchingProof():link('book:clinic:'+clinicProofSection[id],'Read the worked proof','quiet','course'))+'</div>'
}


// --- continuity.js ---
// Save a location in the text the learner was editing. Restore on demand so
// opening a page never raises the software keyboard or hides the recap.
function rememberSelection(el){
 if(!el?.matches('main textarea[data-field]'))return false
 const k=el.dataset.field
 if(!Object.hasOwn(state.v,k)||val(k)!==el.value||!el.value)return false
 const pos=el.selectionEnd
 if(val('resume.page')===state.route&&val('resume.key')===k&&num('resume.at',40000)===pos)return false
 set('resume.page',state.route)
 set('resume.key',k)
 set('resume.at',pos)
 return true
}
function retireResume(){
 const prompt=$('main').querySelector('.resume-writing')
 if(prompt){prompt.remove();resuming=false}
}
inputs.push(el=>{
 if(el.matches('main textarea[data-field]'))retireResume()
 rememberSelection(el)
})
function captureSelection(){
 if(rememberSelection(document.activeElement)){
  retireResume()
  saveFields()
 }
}
document.addEventListener('selectionchange',captureSelection)
window.addEventListener('pagehide',captureSelection)
function lastField(){
 if(val('resume.page')!==state.route)return null
 const name=val('resume.key')
 if(!val(name))return null
 return [...$('main').querySelectorAll('textarea[data-field]')].find(el=>el.dataset.field===name)
}
function atCursor(el){return Math.min(num('resume.at',40000),el.value.length)}
function lineAt(el){return el.value.slice(0,atCursor(el)).split('\n').length}
hooks.push(()=>{
 if(!resuming)return
 const field=lastField()
 const heading=$('main').querySelector('.recap,.page-heading,.mission-title')
 if(!field||!heading)return
 const label=field.matches('.editor')?'Continue coding · line '+lineAt(field):field.dataset.field.startsWith('why.')?'Continue explanation':'Continue writing'
 heading.insertAdjacentHTML('afterend','<div class="resume-writing"'+(field.matches('.editor')?' data-coding':'')+'>'+btn('resumeText',label,'quiet','arrow')+'</div>')
})
actions.resumeText=()=>{
 const el=lastField()
 if(!el)return
 for(let p=el.parentElement;p;p=p.parentElement)if(p.matches('details'))p.open=true
 const pos=atCursor(el)
 el.focus({preventScroll:true})
 el.setSelectionRange(pos,pos)
 if(el.matches('.editor')){
  el.scrollTop=Math.max(0,(lineAt(el)-3)*parseFloat(getComputedStyle(el).lineHeight))
  showEditCursor(el)
 }
 el.scrollIntoView({block:'center'})
 retireResume()
}

// On mobile Safari the keyboard shrinks the visual viewport while the CSS
// layout viewport may stay unchanged. Leave room for the caret and editing row.
// Native focus scrolling accounts for both a storage warning and the timer.
function measureBars(){
 const size=el=>el&&getComputedStyle(el).position==='sticky'?el.offsetHeight:0
 const root=document.documentElement,tray=$('bar').querySelector('nav')
 const height=tray&&getComputedStyle(tray).position==='fixed'?tray.offsetHeight:0
 root.style.setProperty('--tray-height',height+'px')
 root.style.setProperty('--warning-height',size($('warning'))+'px')
 root.style.setProperty('--toolbar-height',size(document.querySelector('.mock-toolbar'))+'px')
}
if(window.ResizeObserver){
 const bars=new ResizeObserver(measureBars)
 hooks.push(()=>{
  bars.disconnect()
  bars.observe($('warning'))
  bars.observe($('bar').querySelector('nav'))
  const timer=document.querySelector('.mock-toolbar')
  if(timer)bars.observe(timer)
  measureBars()
 })
}
if(!window.ResizeObserver){
 hooks.push(measureBars)
 window.addEventListener('resize',measureBars)
}
const mobileViewport=window.visualViewport
let resizeFrame=0
function fitKeyboard(){
 if(!mobileViewport)return
 const root=document.documentElement,el=document.activeElement
 const typing=el?.matches('textarea,input[type=search],input[type=text],input[type=number]')
 cancelAnimationFrame(resizeFrame)
 const h=Math.floor(mobileViewport.height),top=mobileViewport.offsetTop
 const keyboard=innerHeight-h>=95||(h<480&&(navigator.maxTouchPoints||matchMedia('(pointer:coarse)').matches))
 if(!typing||Math.abs(mobileViewport.scale-1)>.05||!keyboard){
  root.removeAttribute('data-typing')
  return
 }
 root.dataset.typing=''
 root.style.setProperty('--usable-height',h+'px')
 root.style.setProperty('--visual-top',top+'px')
 if(el.closest('dialog'))return
 resizeFrame=requestAnimationFrame(()=>{
  if(!el.isConnected||document.activeElement!==el)return
  if(el.matches('.editor')&&el.selectionStart===el.selectionEnd)showEditCursor(el)
  const box=el.getBoundingClientRect()
  const inset=parseFloat(getComputedStyle(root).scrollPaddingTop)||0
  const pad=el.matches('.editor')&&h>=180?72:10
  if(box.top<top+inset||box.bottom>top+h-pad){
   const offset=Math.max(inset,(h+inset-box.height-pad)/2)
   scrollBy(0,box.top-top-offset)
  }
 })
}
mobileViewport?.addEventListener('resize',fitKeyboard)
document.addEventListener('focusin',fitKeyboard)
document.addEventListener('focusout',()=>queueMicrotask(fitKeyboard))
document.addEventListener('mousedown',e=>{
 const tools=e.target.closest('.edit-tools')
 if(tools&&tools.parentElement.querySelector('.editor')===document.activeElement)e.preventDefault()
})


// --- course.js ---
const dayId=n=>'day-'+pad(n)
const dayTitles=['','Python & boundaries','Loops & state','Sets & identity','Two pointers & windows','Intervals & binary search','Stacks, queues & linked lists','Timed coding','Trees & traversals','Graph search','Dependencies & cycles','Heaps & streams','Backtracking & DP','LRU & interfaces','Prefix sums & grids','Requests & reliability','APIs & indexes','Queues & idempotency','Retries & observability','Ground telemetry','Intermittent rollouts','Design defense','Leadership Principles','STAR & deep dives','On-call ownership','Leo role fit','Code review & work styles','Assessment','Four interview rounds','Phone rehearsal & repairs','Interview day & debrief']
const groups=[[1,7],[8,14],[15,21],[22,26],[27,30]]
const phases=['Challenge','Example','Solo','Twist','Takeaway']
const isDay=n=>/^(?:[1-9]|[12]\d|30)$/.test(n)
const dn=()=>Number(view()[1])
const dk=(key,n=dn())=>'d'+n+'.'+key
const v=(key,fallback)=>val(dk(key),fallback)
const put=(key,value)=>set(dk(key),value)
const readNum=(key,max,fallback)=>num(dk(key),max,fallback)
const has=k=>flag(dk(k))
const remove=(...names)=>drop(...names.map(k=>dk(k)))
const stage=n=>num(dk('step',n),4)
const byDay=n=>Object.keys(DATA.labs).filter(k=>!DATA.labs[k].base&&DATA.labs[k].day===n)
const mockIds=n=>DATA.exams.map((e,i)=>e.day===n?i:-1).filter(i=>i!==-1)
routeTests.day=(b,c)=>isDay(b)&&c===undefined
// A named step also belongs in the native link for copy and open-in-tab.
// Stored routes remain day:N so generic links still resume the saved step.
const dayDestinations={challenge:{phase:0},solo:{phase:2},twist:{phase:3,fresh:'0'},fresh:{phase:3,fresh:'1'}}
function studyLink(n,step,label,cls,glyph){
 const route='day:'+n,{phase,fresh}=dayDestinations[step]
 const intent='data-phase="'+phase+'"'+(fresh===undefined?'':' data-fresh="'+fresh+'"')
 return link(route,label,cls,glyph,intent,route+':'+step)
}
function enterStep({phase,fresh}){
 set(dk('step'),phase)
 if(phase===3&&['0','1'].includes(fresh))set(dk('fresh'),fresh)
}
screens.course=()=>{
 const completed=Object.keys(DATA.days).filter(n=>flag(dk('complete',n))).length
 const part=pick('course.filter',['all','0','1','2','3','4','new'])
 const active=val('course.last')
 const links=line(link('book:start:1','Your first 15 minutes','quiet','course'),link('place','Placement check','quiet','target'),btn('beginner','Beginner path','quiet','orbit'),btn('practice','Practice modes','quiet','clock'))
 let blocks=groups.map(([start,end],i)=>{
  if(!['all','new',String(i)].includes(part))return ''
  const days=[]
  for(let n=start;n<=end;n++){
   const won=flag(dk('complete',n)),step=stage(n)
   if(part==='new'&&won)continue
   const sub=dayTitles[n]+(step>0?' · '+phases[step]:'')
   const badge=won?'<span class="yes" aria-label="Reviewed">'+icon('check')+'</span>':''
   days.push(tile('day:'+n,pad(n),DATA.days[n].title,sub,badge))
  }
  return days.length?`<section class="shelf"><h2>${area(start)}</h2><div class="catalog">${days.join('')}</div></section>`:''
 }).join('')
 return heading('Amazon Leo · SDE II','Your course',completed+' of 30 days reviewed. Pick any starting point.',btn('reference','Search reference','quiet','search'))+
  stack(links,planCard(),isDay(active)?tile('day:'+active,'↗','Resume Day '+active+' · '+DATA.days[active].title,phases[stage(active)]):'',
  select('course.filter','Show',[['all','All study days'],['new','Unfinished days'],...defaultAreas.map((x,i)=>[i,x])],part,'data-refresh="1"'),
  blocks||note('All days reviewed. Try a fresh variant in Readiness.'),clinicLinks())
}
function clinicLinks(){
 return '<section class="shelf"><h2>Advanced practice</h2><div class="catalog">'+
  tile('clinic:greedy','01','Reserve a contact','Greedy scheduling')+tile('clinic:trie','02','Share a prefix','Tries')+
  tile('clinic:capacity','03','Find the smallest batch','Feasibility search')+tile('book:clinic:0','↗','Algorithm clinic','Worked examples and proofs')+'</div></section>'
}
function extraLinks(n){
 const labs=byDay(n).map(id=>tile('lab:'+id,id==='inbox'?'DB':id==='signal'?'↗':id,DATA.labs[id].title,labTitle(id)))
 const practice=mockIds(n).map(i=>tile('exam:'+i,'↗',DATA.exams[i].name,'Practice interview'))
 const missionsByDay={9:'signal',16:'inbox',17:'blackout',18:'blackout',19:'inbox',23:'follow',24:'follow'}
 const m=missionsByDay[n]
 return [...labs,...practice,m?tile('play:'+m,'↗',missions[m][0],'Interactive mission'):'',
  n===5?tile('clinic:greedy','↗','Greedy scheduling'):n===8?tile('clinic:trie','↗','Prefix trees'):n===27?tile('clinic:capacity','↗','Capacity search'):'',
  n===25?tile('notebook:role','↗','Job fit worksheet'):'',n===19||n===21?designChooser():'',
  n>=22&&n<=26?btn('storyBank','Open the story bank','quiet','notebook'):'',n===29?tile('phone','↗','25-minute phone rehearsal'):'',n===30?tile('notebook:final','↗','Interview-day notes'):''].join('')
}
function dayResources(n){
 return stack(panel(eyebrow('Explore','course'),link('book:'+dayId(n)+':'+num('pos.'+dayId(n),DATA.books[dayId(n)].sections.length-1),'Full lesson','quiet','course'),link('quick:'+n,'Two-minute check','quiet','clock'),link('notebook:daily'+n,'Day '+n+' notes','quiet','notebook')),extraLinks(n))
}
function daySteps(n,s){
 return `<div class="steps" role="group" aria-label="Study steps">${phases.map((p,i)=>`<button data-do="phase:${i}" ${s===i?'aria-current="step"':''}><span>${i+1}</span>${p}</button>`).join('')}</div>`
}
screens.day=id=>{
 const n=Number(id),s=stage(n),d=DATA.days[n]
 set('course.last',n)
 return heading('Day '+pad(n)+' / '+dayTitles[n],d.title,resuming?'You left off at '+phases[s].toLowerCase()+'. '+['Continue the challenge below.','Trace the next step.','Check your own attempt.','Explain the changed constraint.','Choose your next practice.'][s]:'',link('course','Course','quiet','back'))+
 daySteps(n,s)+`<div class="study-layout"><div class="stack active-lesson">${[challenge,walk,solo,twist,takeaway][s](n,d)}</div><aside>${dayResources(n)}</aside></div>`
}
actions.phase=p=>{
 put('step',p)
 render(false,true,{focus:false})
 const prompt=document.querySelector('.active-lesson h2')
 prompt.tabIndex=-1
 prompt.classList.add('study-target')
 prompt.insertAdjacentHTML('afterbegin','<span class="sr">Step '+(+p+1)+' of 5 · '+phases[+p]+'. </span>')
 focusInView(prompt)
}
const advance=(n,text)=>btn('phase:'+n,text,'primary','arrow')
function challenge(n,d){
 return panel(eyebrow('Try it','play'),`<div class="exercise stack ${challengeSolved()?'solved':''}">${activities[n][0]()}</div>`,
  `<div class="stack" id="challenge-feedback">${challengeFeedback(n,d)}</div>`,previousActivity(n))
}
function outdatedActivity(n){
 if(n===26)return (has('solved')||!!av('trace'))&&!currentTrace()
 return n===30&&has('solved')&&av('debrief')!==val('debrief.prompt')
}
function clearChallengeResult(){
 // Keep the recorded miss until the new draft has actually been checked.
 if(has('corrected')&&state.reviews['day'+dn()]?.miss)put('challengeMiss',1)
 remove('solved','missed','corrected','a.trace')
}
const challengeSolved=()=>has('solved')&&!outdatedActivity(dn())
const editCue=n=>n===26?'Times changed. Compare the traces again.':n===30?'Draft changed. Confirm the category to update Interview day.':'Response changed. Check your answer again.'
function challengeFeedback(n,d){
 if(challengeSolved()){
  const corrected=has('corrected')
  // Reopened plans need the same guidance as new ones. Keep the recorded
  // result and its original event intact.
  const guidance=n===27?switchAdvice(allocations()):n===21?quotaResult:v('message')
  const message=(has('small')?'With help. ':'')+guidance+(corrected?' Challenge corrected. Try Solo without help.':'')
  const soloButton=has('assist')||has('pass')||has('reveal')?btn('reviewSkill:day'+n,'Start a fresh Solo','primary','target'):advance(2,'Try Solo')
  return `<div class="notice yes" tabindex="-1" id="challenge-result" data-focus-next>${esc(message)}</div>`+
   line(corrected?soloButton:'',btn('phase:1','See a worked example',corrected?'quiet':'primary','arrow'),btn('restartDay',has('small')?'Retry without help':'Try again','quiet','reset'))+
   (has('small')?'<small>Retry resets the Challenge and its hint. Your earlier attempt stays in history.</small>':'')
 }
 const stale=outdatedActivity(n),message=stale?editCue(n):v('message')
 return (message?note(message,!stale&&has('missed')?'warn':''):'')+
  '<small>'+(has('small')?'This Challenge counts as assisted. Retry resets the activity and its hint.':'Opening the example marks this Challenge as assisted.')+'</small>'+
  line(btn('restartDay',has('small')?'Retry without help':'Reset activity','quiet','reset'),btn('small','Smaller example','text','bulb'))+
  (has('small')?guide(esc(studyHint(n,'challenge'))):'')
}
// Repeated changes to one value should announce its final state. Discard a
// pending message when a new view, dialog or result has already taken over.
let practiceSpeech
function acknowledgeMove(message){
 clearTimeout(practiceSpeech)
 const origin=document.activeElement
 practiceSpeech=setTimeout(()=>{
  if(origin.isConnected&&origin===document.activeElement&&!$('modal').open&&!$('announce').textContent)announce(message)
 },220)
}
function moveStatus(n,op,index){
 if(n===1)return document.querySelector('.exercise .notice')?.textContent
 if(n===4){
  const {l,r,span,k}=windowInfo()
  const bound=op==='l'?'Left edge at '+l+'. Range 0 to '+r:'Right edge at '+r+'. Range '+l+' to 6'
  return bound+'. Length '+span.length+', '+countText(k,'distinct ID')+'.'
 }
 if(n===12){
  const packs=numList('pack',5),total=packs.reduce((a,b)=>a+b,0)
  return total+' of 6 units. '+countText(packs.length,'packet')+(packs.length===6?' · Packet limit reached.':'.')
 }
 if(n===13)return 'Oldest to newest · '+[...av('cache')].join(', ')+'. Next · '+cacheOps[an('i')]+'.'
 if(n===15||n===16||n===23){
  const list=n===15?requestSteps:n===16?indexNames:starPieces
  const chosen=numList(n===15?'order':n===16?'cols':'lines',list.length)
  const position=chosen.indexOf(+index)
  const length=n===23?4:list.length
  return (position<0?'Removed. ':'Position '+(position+1)+'. ')+chosen.length+' of '+length+' selected.'
 }
 if(n===18)return document.querySelector('.budget-total')?.textContent
 if(n===19&&op==='inspect')return signals[index].join(' · ')
 if(n===21)return document.querySelector('.exercise .value:last-child strong')?.textContent+' slots in 60 seconds.'
 if(n===27){
  const times=allocations(),remaining=90-times.reduce((a,b)=>a+b,0)
  return assessmentBlocks[index]+' · '+times[index]+' minutes. '+Math.abs(remaining)+' minutes '+(remaining<0?'over budget.':'remaining.')
 }
}
function showPracticeResult(target,ok){
 clearTimeout(practiceSpeech)
 if(!target)return
 const origin=controlWithin($('main'),controlKey(actionOrigin))||document.activeElement
 if(target===origin)return
 if(ok){
  target.tabIndex=-1
  focusInView(target)
  return
 }
 const viewport=window.visualViewport,nav=$('bar').querySelector('nav')
 const inset=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||12
 const top=(viewport?.offsetTop||0)+inset
 const bottom=Math.min(viewport?viewport.offsetTop+viewport.height:innerHeight,
  getComputedStyle(nav).position==='fixed'?nav.getBoundingClientRect().top:innerHeight)-12
 const from=origin.getBoundingClientRect(),to=target.getBoundingClientRect()
 const start=Math.min(from.top,to.top),end=Math.max(from.bottom,to.bottom)
 if(end-start<=bottom-top){
  if(start<top)scrollBy(0,start-top)
  else if(end>bottom)scrollBy(0,end-bottom)
  if(origin!==document.activeElement)origin.focus({preventScroll:true})
  announce(target.textContent)
 }else{
  target.tabIndex=-1
  target.classList.add('study-target')
  if(origin.matches('main button')){
   target.insertAdjacentHTML('afterend',btn('backToAnswer','Back to answer','text','back'))
   origin.dataset.moveReturn=''
  }
  target.focus({preventScroll:true})
  scrollBy(0,to.top-top)
 }
}
actions.backToAnswer=()=>focusInView(document.querySelector('[data-move-return]'))
actions.move=(op,a,b)=>{
 if(challengeSolved())return
 const n=dn()
 if(n===25&&op==='track'&&+a===an('track',2))return
 if(outdatedActivity(n))clearChallengeResult()
 const missed=has('missed')||has('challengeMiss')
 const before=document.querySelector('.exercise [data-focus-next]')?.id
 const [result,msg,missing]=activities[n][1](op,a,b)||[]
 put('message',msg||'');put('missed',result===false?1:0)
 if(result===true){
  if(missed)put('corrected',1)
  remove('challengeMiss')
  put('solved',1);logEvent('day'+n,has('small')?'assisted':'activity','pass',msg||'')
 }else if(result===false){
  remove('corrected');put('challengeMiss',1);put('repair',1);grade('day'+n,has('small')?'assisted':'activity',false,msg||'')
 }
 render(false,true,{focus:!missing})
 if(typeof result==='boolean')return showPracticeResult(document.querySelector('#challenge-feedback .notice'),result)
 if(missing){
  const target=$(missing),message=document.querySelector('#challenge-feedback .notice')
  message.id='missing-choice';target.setAttribute('aria-describedby',message.id)
  return focusInView(target)
 }
 const next=document.querySelector('.exercise [data-focus-next]')
 if(next&&next.id!==before){
  if(next!==document.activeElement)focusInView(next)
  return
 }
 const item=document.querySelector('.exercise .current-item')
 if(msg||item)announce([msg,item?.textContent].filter(Boolean).join(' '))
 else{
  const status=moveStatus(n,op,a)
  if(status)acknowledgeMove(status)
 }
}
// Keep one recoverable draft per field outside the reset namespace. Timestamps
// are test data, recoverable here and in a backup but omitted from reflections.
const activityFields={
 3:[['explain','Comparison']],21:[['plan','Risk and fallback']],24:[['update','Handoff']],
 26:[['times','Test timestamps']],29:[['intro','Pitch'],['phone','Repair']],30:[['debrief','Debrief prompt']]
}
function previousActivityNotes(model=state){
 const notes=[]
 for(const [n,fields] of Object.entries(activityFields)){
  if(n==='26')continue
  for(const [key,label] of fields){
   const text=model.v[dk('previous.'+key,n)]
   if(text?.trim())notes.push(['Day '+n+' · Previous '+label.toLowerCase(),text])
  }
 }
 return notes
}
function previousActivity(n){
 const values=activityFields[n]?.filter(([key])=>v('previous.'+key))
 if(!values?.length)return ''
 return more(n===26?'Previous test input':n===29?'Previous responses':'Previous response',
  values.map(([key,label])=>'<h3>'+esc(label)+'</h3><p style="white-space:pre-wrap">'+esc(v('previous.'+key))+'</p>').join('')+
  btn('restoreActivity',n===26?'Restore test input':'Restore previous writing','quiet','undo'),false,'id="previous-activity"')
}
function activityConflicts(){
 return (activityFields[dn()]||[]).some(([k])=>av(k).trim()&&v('previous.'+k)&&av(k)!==v('previous.'+k))
}
function resetActivity(){
 forgetPositions()
 for(const el of document.querySelectorAll('.active-lesson details[open]'))el.open=false
 for(const [key] of activityFields[dn()]||[])if(av(key).trim())put('previous.'+key,av(key))
 for(const key of Object.keys(state.v))if(key.startsWith(dk('a.')))drop(key)
 clearChallengeResult();remove('message','small');render()
 announce($('previous-activity')?'Activity reset. Open the previous attempt to restore your work.':'Activity reset.')
}
actions.restartDay=()=>{
 if(!activityConflicts())return resetActivity()
 modal('Replace the previous attempt?',stack('<p>Resetting keeps your latest '+(dn()===26?'test input':'writing')+' and replaces the earlier copy for each changed field. Keep both in a backup before resetting if you need them.</p>',
  line(btn('replaceActivity','Replace and reset','primary','reset'),btn('close','Cancel','quiet'),btn('backup','Back up first','text','download'))))
}
actions.replaceActivity=()=>{closeModal();resetActivity()}
actions.restoreActivity=()=>{
 if(activityConflicts())return modal('Swap with the previous attempt?',stack('<p>Your current text will move to the previous attempt. You can swap back at any time before resetting.</p>',line(btn('swapActivity','Swap text','primary','undo'),btn('close','Cancel','quiet'))))
 actions.swapActivity()
}
actions.swapActivity=()=>{
 closeModal()
 let changed=false
 for(const [key] of activityFields[dn()]||[]){
  const old=v('previous.'+key),current=av(key)
  if(!old||old===current)continue
  if(current.trim())put('previous.'+key,current)
  ap(key,old);changed=true
 }
 if(!changed)return toast('This attempt already contains that text.')
 clearChallengeResult()
 put('message',dn()===26?'Test input restored. Compare the traces again.':'Writing restored. Continue the activity to check your answer.')
 render();announce(v('message'))
}
actions.small=()=>{put('small',1);render();announce(studyHint(dn(),'challenge'))}
function walk(n,d){
 const part=readNum('walk',2)
 return panel(eyebrow('Worked example','graph'),'<h2>'+esc(d.model)+'</h2>',
  d.steps.slice(0,part+1).map((t,i)=>`<div class="walk"><span class="tag">${i+1}</span><p>${esc(t)}</p></div>`).join(''),
  line(part<2?btn('walk','Next step','primary','arrow'):btn('phase:2','Try it independently','primary','arrow','id="walk-solo" data-focus-next'),part?btn('walk:back','Previous','quiet','back'):'',link('book:'+dayId(n)+':1','Go deeper','text','course')))
}
actions.walk=(dir='')=>{
 const step=Math.max(0,Math.min(2,readNum('walk')+(dir==='back'?-1:1)))
 put('walk',step)
 render(false,true,{focus:step!==0})
 if(!step)focusInView(document.querySelector('.active-lesson [data-do="walk"]'))
 announce(DATA.days[dn()].steps[step])
}
// Attach the question version only on actual input. Legacy answers still
// belong to their original slots and must not acquire today's question on read.
const studyKey=k=>k==='prior'?'answer':k.replace(/^prior\./,'')
const studyVersion=(n,k)=>n+'.'+studyKey(k)+'.1'
function studyQuestion(n,k,model=state){
 if(model.v[dk(k+'.question',n)]!==studyVersion(n,k))return ''
 const key=studyKey(k)
 return key==='answer'?DATA.days[n].solo:key==='why'?DATA.variations[n-1][0]:DATA.days[n].fresh[0]
}
function guardStudyRetry(n,key,commit){
 const from=dk(key,n),to=dk(key==='answer'?'prior':'prior.'+key,n)
 const name={answer:'Solo answer',why:'Twist · original case',alt:'Twist · second case'}[key]
 rotateAnswer(from,to,'Day '+n+' · '+name,()=>{
  if(val(from).trim()){
   const version=val(from+'.question')
   if(version)set(to+'.question',version)
   else drop(to+'.question')
  }
  drop(from+'.question')
  if(val('resume.key')===from)drop('resume.page','resume.key','resume.at')
  forgetPositions('day:'+n)
  commit()
 })
}
function studyHint(n,mode){
 return DATA.days[n][mode+'Hint']||'Check the order in the question. Try once more.'
}
function canonical(t){
 return t.toLowerCase().replace(/[\[\](),]/g,' ').replace(/\s+/g,' ').trim()
}
// A missing or contradictory unit must not turn into an answer. Names of
// optional units are scoped to the task that actually uses them.
const soloFormats={
 1:['Battery percentage · one integer',/\s*(?:%|percent)$/],
 2:['Current and longest runs · two numbers'],
 3:['Repeated ID and index · one letter and one number'],
 4:['Span length · one number',/\s*items?$/],
 5:['Index · one number',/^index\s+/],
 6:['Popped and queued IDs · two letters'],
 7:['Start and length · two numbers'],
 8:['Visit order · node letters in order'],
 9:['Hops · one number',/\s*hops?$/],
 10:['Rounds · one number',/\s*rounds?$/],
 11:['Descending values · three numbers'],
 12:['Packet count · one number',/\s*packets?$/],
 13:['Oldest to newest · two keys'],
 14:['Span count · one number',/\s*spans?$/],
 15:['Failures · one whole number',/\s*failures?$/],
 16:['Version · one number',/^(?:version|v)\s*/],
 17:['Total units · one number',/\s*units?$/],
 18:['Complete attempts · one number',/\s*attempts?$/],
 19:['Pre-ingest and processing delays · two numbers in seconds',/(\d)\s*(?:s|secs?|seconds?)(?=\s|$)/g,'$1'],
 20:['New installations · one number',/\s*install(?:ation)?s?$/],
 21:['Notifications of headroom · one number',/\s*notifications?$/],
 26:['Accepted alerts · one number',/\s*alerts?$/],
 27:['Maximum load · one number',/\s*units?$/],
 29:['Start time · one number']
}
function parseSolo(n,text){
 const [,unit,replacement='']=soloFormats[n]
 let value=canonical(text.replace(/→|->/g,' ')).replaceAll('−','-')
 if(unit)value=value.replace(unit,replacement).trim()
 if(n===3)return /^[qrs] -?\d+$/.test(value)?value:null
 if([6,8,13].includes(n)){
  const letters=value.replaceAll(' ','')
  const valid={6:/^[abc]{2}$/,8:/^[pqrst]{5}$/,13:/^[abcx]{2}$/}[n]
  return valid.test(letters)?[...letters].join(' '):null
 }
 const numbers=value.split(' '),count=n===11?3:[2,7,19].includes(n)?2:1
 if(numbers.length!==count||!numbers.every(x=>/^[+-]?\d+$/.test(x)&&Number.isSafeInteger(+x)))return null
 return numbers.map(Number).join(' ')
}
function solo(n,d){
 const auto=!!d.answers.length
 const format=auto&&d.answers[0].includes(' ')?'Use spaces or commas between values.':'Enter one whole number.'
 const prompt=lessonPrompt('solo-question',!has('pass')&&!has('reveal'))
 return panel(eyebrow(auto?'Independent check':'Independent rehearsal','target'),'<h2'+prompt+'>'+esc(d.solo)+'</h2>',
  field(dk('answer'),auto?soloFormats[n][0]:'Your response',auto?format:'Use your own words and evidence.',auto?2:6),
  `<div id="solo-feedback" class="stack">${soloFeedback(d)}</div>`,
  !auto?'<small>Self-review only. The app does not score the content of your response.</small>':'')
}
const soloMiss=d=>(d.answers.length?'That answer doesn’t fit this case. ':'You marked a point missing. Revise your response or try another case. ')+d.mini
function soloFeedback(d){
 const done=has('pass'),seen=has('reveal'),auto=!!d.answers.length,helped=has('assist')
 const result=done||seen?`<div class="notice ${done?'yes':''}" tabindex="-1" id="${done?'solo-result':'solo-comparison'}" data-focus-next>${done&&!auto?'You marked this response complete. ':''}${done&&helped?'With help. ':''}${esc(d.reason)}</div>`:
  has('wrong')?note(soloMiss(d),'warn'):''
 const controls=done?line(advance(3,'Change the constraint'),btn('soloReset',helped?'Retry without help':'Retry','quiet','reset')):
  seen?line(btn('rateSolo:yes','I covered these points','primary','check'),btn('rateSolo:no','I missed a point','quiet','reset')):
  line(btn('checkSolo',auto?'Check answer':'Compare my response','primary','check'),btn('soloHint','Hint','quiet','bulb'))
 return list([result,
  done&&helped?'<small>Retry starts a blank Solo without help and keeps your previous answer.</small>':'',
  !done?(helped?'<small>This attempt counts as assisted. Retry starts a blank answer without help.</small>':!seen?'<small>Opening a hint marks this Solo as assisted.</small>':''):'',
  !done&&(auto||seen)?excerptNotice():'',controls,
  !done&&helped?btn('soloReset','Retry without help','text','reset'):'',
  !done&&helped&&!has('wrong')?guide(esc(d.mini)):'',
  has('wrong')?line(btn('showSolo','Review the explanation','text','course'),btn('freshTwist','Try a fresh variant','text','arrow')):''])
}
actions.soloHint=()=>{put('assist',1);render();announce('This Solo counts as assisted. '+DATA.days[dn()].mini)}
actions.soloReset=()=>guardStudyRetry(dn(),'answer',()=>{
 remove('answer','assist','pass','wrong','reveal')
 render(false,true,{focus:false});focusInView($('solo-question'))
})
function recordSolo(ok,kind,answer){
 const helped=has('assist')
 grade('day'+dn(),helped?'assisted':kind,ok,answer,'answer')
 remove('challengeMiss','missed')
 if(ok){
  put('pass',1);remove('wrong')
  if(!helped)remove('repair','corrected')
 }else{
  remove('reveal','corrected')
  put('repair',1);put('wrong',1);put('assist',1)
 }
}
actions.checkSolo=()=>{
 const n=dn(),d=DATA.days[n],a=v('answer').trim()
 if(!a)return fieldError(dk('answer'),d.answers.length?'Write your prediction first.':'Write your response before comparing.')
 if(!d.answers.length){put('reveal',1);render();return}
 const parsed=parseSolo(n,a)
 if(parsed===null)return fieldError(dk('answer'),soloFormats[n][0]+(d.answers[0].includes(' ')?'. Separate the values with spaces or commas.':'. Check the unit and enter a whole number.'))
 const ok=d.answers.some(t=>canonical(t)===parsed)
 recordSolo(ok,'independent',a)
 render();if(!ok)announce(soloMiss(d))
}
actions.showSolo=()=>{put('assist',1);modal('What happens here?',stack('<p>'+esc(DATA.days[dn()].reason)+'</p>',btn('close','Try again','primary')));save()}
actions.rateSolo=id=>{
 if(!has('reveal')||has('pass')||!v('answer').trim())return
 recordSolo(id==='yes','self',v('answer'));render()
 if(id!=='yes')announce(soloMiss(DATA.days[dn()]))
}
function twist(n,d){
 const fresh=has('fresh')
 const [q]=fresh?d.fresh:DATA.variations[n-1]
 const prompt=lessonPrompt('twist-question',!has(fresh?'altSeen':'whySeen'))
 return panel(eyebrow(fresh?'Transfer · second case':'Change one constraint','mic'),'<h2'+prompt+'>'+esc(q)+'</h2>',
  n===3&&!fresh?'<p>Name the repeated ID and explain why the original stopping rule can now fail.</p>':'<p>Explain aloud what changed, then write the key point in your own words.</p>',
  field(dk(fresh?'alt':'why'),'Your explanation','My old approach would …',4),
  `<div id="twist-feedback" class="stack">${twistFeedback(n,d)}</div>`)
}
function twistFeedback(n,d){
 const fresh=has('fresh'),which=fresh?'alt':'why',checked=has(which+'Seen'),rated=has(which+'Rated')
 const [,a]=fresh?d.fresh:DATA.variations[n-1]
 const repair=has('twistRepair')||has('repair')||state.reviews['quick'+n]?.miss
 const other=btn('freshTwist',fresh?'Original case':'Another case',rated?'quiet':'text','reset')
 if(v(which).trim()&&!studyQuestion(n,which)&&(fresh?[4,15,20,25].includes(n):n===27)){
  return '<div id="earlier-case">'+note('Earlier response · The question has changed. Edit your response for this case or start a blank answer. Your earlier rating stays in history.')+
   line(btn('blankCase','Start a blank answer','quiet','reset'),other)+'</div>'
 }
 return list([checked?`<div class="stack" tabindex="-1" id="twist-comparison" data-focus-next>${eyebrow('Compare reasoning')}${note(a)}<p>Self-review · Did you account for the changed rule and give a reason or counterexample?</p></div>`:'',
  checked&&!rated?excerptNotice():'',
  rated?line(advance(4,'Interview takeaway'),other):
  checked?line(btn('rateTwist:yes','I explained it','primary','check'),btn('rateTwist:no','I need another try','quiet','reset')):
  line(btn('seeTwist','Compare reasoning','primary','mic'),other),
  repair&&!checked?guide(esc(d.bridge[Number(fresh)])):''])
}
actions.freshTwist=()=>{
 put('fresh',stage(dn())===3&&has('fresh')?0:1)
 actions.phase('3')
}
actions.seeTwist=()=>{
 const w=has('fresh')?'alt':'why'
 if(!v(w).trim())return fieldError(dk(w),'Record your reasoning before opening the comparison.')
 put(w+'Seen',1);render()
}
function resetTwist(n,key,after){
 guardStudyRetry(n,key,()=>{
  remove(key,key+'Seen',key+'Rated')
  after()
 })
}
actions.blankCase=()=>resetTwist(dn(),has('fresh')?'alt':'why',()=>actions.phase('3'))
actions.rateTwist=choice=>{
 const n=dn(),w=has('fresh')?'alt':'why',pass=choice==='yes'
 if(!has(w+'Seen')||has(w+'Rated')||!v(w).trim())return
 const rate=()=>grade('variant'+n,'explained',pass,v(w),'answer')
 if(pass){
  rate();put(w+'Rated',1);remove('twistRepair');render()
 }else resetTwist(n,w==='alt'?'why':'alt',()=>{
  rate();put('twistRepair',1);put('fresh',w==='alt'?0:1)
  actions.phase('3')
 })
}
function takeaway(n,d){
 const reviewed=has('complete')
 return panel(eyebrow('Interview takeaway','mic'),'<h2>'+esc(d.take)+'</h2>',
  field('next.'+n,'My next step','A case to test, a question to ask or a line to fix.',2),
  line(btn('reviewDay',reviewed?'Reviewed · undo':'Mark reviewed',reviewed?'quiet':'primary','check'),n<30?link('day:'+(n+1),'Day '+(n+1),reviewed?'primary':'quiet','arrow'):link('readiness','Review my evidence','primary','arrow')),
  '<small>Reviewed means you visited the material. Independent checks and explanations are recorded separately.</small>')
}
actions.reviewDay=()=>{put('complete',has('complete')?0:1);render()}
// Invalidate only the evaluated part. Leave the textarea, selection, native
// undo history and the next click intact, even before a blur or navigation.
inputs.push((el,k)=>{
 if(here()!=='day')return
 const n=dn(),d=DATA.days[n]
 for(const key of ['answer','why','alt'])if(k===dk(key)){
  if(el.value.trim())put(key+'.question',studyVersion(n,key))
  else remove(key+'.question')
 }
 if(k===dk('answer')&&(has('pass')||has('wrong')||has('reveal'))){
  remove('pass','wrong','reveal')
  $('solo-feedback').innerHTML=soloFeedback(d)
 }else if(k===dk('why')||k===dk('alt')){
  const id=k===dk('why')?'why':'alt'
  if(!has(id+'Seen')&&!has(id+'Rated')&&!$('earlier-case'))return
  remove(id+'Seen',id+'Rated')
  $('twist-feedback').innerHTML=twistFeedback(n,d)
 }else if(activityFields[n]?.some(([key])=>k===dk('a.'+key))){
  if(!has('solved')&&!av('trace')&&(!v('message')||v('message')===editCue(n)))return
  const evaluated=has('solved')||has('missed')||!!av('trace')
  clearChallengeResult()
  put('message',evaluated?editCue(n):'')
  const exercise=el.closest('.exercise')
  exercise.classList.remove('solved')
  for(const button of exercise.querySelectorAll('[data-do^="move:"]:disabled'))button.disabled=false
  $('activity-trace')?.remove()
  $('challenge-feedback').innerHTML=challengeFeedback(n,d)
  if(evaluated)announce(editCue(n))
 }else return
 // The prompt is already on screen. A new check should keep a surviving
 // action focused, just as it would for a first attempt.
 const prompt=el.closest('.active-lesson').querySelector('h2[id]')
 if(prompt)prompt.dataset.focusNext=''
})


// --- follow.js ---
const probes=[
 ['What did you personally decide?', 'I replaced our blanket retries with a cap for transient failures. I wrote a replay test and asked the on-call engineer to stage the change.', 'Ownership is clearer. What changed after rollout?'],
 ['How did you measure the outcome?', 'In the next two reconnect drills, the oldest queued report fell from eight minutes to two. We didn’t measure dashboard latency.', 'Queue age is a proxy. Ask what changed for actual customers.'],
 ['Who was affected?', 'Operators sometimes saw stale station status while a site reconnected. Our drills recreated the queue, but not the customer dashboard.', 'The incident has a user now. Check whether the claimed benefit was measured.'],
 ['Why not add workers?', 'We considered it. During each reconnect our workers were already retrying permanent errors. More workers could have increased load on a struggling database.', 'That explains the rejected option. Can you connect it to an individual decision?'],
 ['What would you change today?', 'I would compare dashboard freshness before and after rollout, and keep a holdout group. Two drills alone cannot establish causation.', 'Reflection helps. Separate what was observed from what is still unknown.']
]
const followOpening='We fixed a reliability issue and improved the customer experience.'
const bubble=(who,text,opposite=false)=>`<div class="bubble ${opposite?'answer':''}"><strong>${esc(who)}</strong><p>${esc(text)}</p></div>`
const followIds=()=>[...new Set([...val('follow.asked')].filter(x=>/^[0-4]$/.test(x)))]
const hasMetric=t=>/\d|percent|twice|half|doubled/i.test(t)
const unmeasured=t=>/\b(?:unknown|unmeasured|no (?:measured|measurable) (?:results?|outcomes?|change|impact))\b/i.test(t)||
 /\b(?:no (?:measurements?|metrics?|data|numbers?|evidence)|(?:wasn['’]t|was not|not) measured)\b/i.test(t)||
 /\b(?:never|didn['’]t|couldn['’]t|did not|could not) (?:measured?|track(?:ed)?|quantif(?:y|ied))\b/i.test(t)
const uncertainProbe=['Uncertainty','Name one thing you verified directly, one thing you don’t know, and how you would measure it next time.']
const probeCues={
 Ownership:'My part was …', Attribution:'I compared … over … or observed …',
 Disagreement:'The strongest counterargument was …', 'Trade-off':'An alternative I considered …',
 Measurement:'The comparison showed … but left out …', Uncertainty:'I could verify … I still don’t know …',
 Result:'I can verify …'
}
function probeFor(str){
 if(/\b(we|our team)\b/i.test(str)&&!/\bI\b/i.test(str))return ['Ownership','Which choice was yours? What would the team have done if you had stayed silent?']
 if(unmeasured(str))return uncertainProbe
 if(hasMetric(str))return ['Attribution','Is that a measured result? If so, what did you compare, over what period, and what else might explain it? Otherwise, what did you observe?']
 if(/\b(disagree|argue|conflict|oppose|push)/i.test(str))return ['Disagreement','What was the strongest argument against your position? How did you act once the decision was final?']
 return ['Trade-off','What other option did you seriously consider? Name a constraint that made your actual decision preferable.']
}
function evidenceProbe(text){
 if(unmeasured(text))return uncertainProbe
 if(hasMetric(text))return ['Measurement','Did you measure a change? If so, what did the comparison miss? Otherwise, what did you observe and who was affected?']
 return ['Result','What changed for someone else? Give one observation you can verify, even if you don’t have a number.']
}
const storySlot=()=>Math.max(1,num('follow.story',8,1))
const followKey=(part,story=storySlot())=>'follow.'+part+(story===1?'':'.'+story)
const followValue=part=>val(followKey(part))
const followParts=['','decision','answer','evidence']
function followTurn(step){
 const part=followParts[step]
 const [label,question]=step===2?probeFor(followValue('decision')):evidenceProbe(followValue('answer'))
 const text=followValue(part),original=followValue(part+'Question')
 return {part,label,question,text,original,changed:!!text.trim()&&original!==question}
}
// An older draft may have no question attached. Never infer a pairing from a
// later edit, even when a restored record was already on the review screen.
function followStep(){
 const step=num('follow.step',4)
 if(step>1&&!followValue('decision').trim())return 1
 for(const n of [2,3]){
  if(step<=n)break
  const turn=followTurn(n)
  if(turn.changed||!turn.text.trim())return n
 }
 return step
}
inputs.push((el,k)=>{
 if(!k.startsWith('follow.'))return
 // A restored draft can open before its stored step. Anchor to the visible
 // turn on the first edit so completing it does not jump past the next probe.
 if(k==='follow.story')return set('follow.step',1)
 if(k===followKey('decision'))set('follow.step',1)
 else for(const n of [2,3])if(k===followKey(followParts[n])){
  set('follow.step',n)
  const {part,question}=followTurn(n)
  set(followKey(part+'Question'),question)
 }
 set(followKey('turn'),followStep())
})
function followNotes(model=state){
 const fields=[]
 for(let i=1;i<=8;i++){
  const prefix='Story '+i+' · '
  fields.push([followKey('decision',i),prefix+'decision'])
  for(const part of ['answer','evidence'])for(const suffix of ['','Previous']){
   const key=followKey(part+suffix,i),text=model.v[key]
   if(!text?.trim())continue
   const question=model.v[followKey(part+suffix+'Question',i)]
   fields.push([key,prefix+(suffix?'previous ':'')+part+' · '+(question?.trim()?question:'Original question unavailable')])
  }
 }
 return fields
}
// Compare only the recorded pairs. A new script or a changed decision must
// never supply the missing question for an older answer.
function rehearsalDraft(story,model=state){
 const read=part=>model.v[followKey(part,story)]||''
 const turns=[['Decision',read('decision')],...['answer','evidence'].map(part=>[read(part+'Question'),read(part)])]
 const saved=model.v['rehearsal.story'+story]||''
 const attached=saved.trim()?saved:''
 const draft=turns.some(([,a])=>a.trim())
 const unknown=turns.some(([q,a])=>a.trim()&&!q.trim())
 const transcript=turns.map(([q,a])=>q+'\n'+a).join('\n\n')
 const difference=attached&&draft?(unknown?'Compare draft':transcript!==attached?'Different draft':''):''
 return {attached,draft,difference,transcript}
}
function changedProbe({original,text}){
 const known=!!original.trim()
 return note(known?'The question changed. Review your earlier answer before using it here.':'This draft has no recorded question. Check that the answer fits before using it here.','warn')+
  `<div class="earlier-reply" role="region" aria-label="Earlier question and answer" tabindex="0">${bubble('Earlier question',known?original:'Question unavailable')}${bubble('Your earlier answer',text,true)}</div>`+
  line(btn('switchProbe:new','Write a new answer','primary'),btn('switchProbe:reuse','Use this answer'))
}
function matchingDraft({part,question}){
 return followValue(part+'PreviousQuestion')===question?followValue(part+'Previous'):''
}
function storyContext(story,titleOnly=false){
 const name=val('n.story'+story+'.0')
 return name.trim()?more('Show Story '+story+(titleOnly?' full title':' details'),codeBlock(titleOnly?titleLine(name):name)):''
}
function rehearsalLimit(length,dialog=false){
 const excess=length-40000
 if(excess<=0)return ''
 return `<div${dialog?'':' id="followSize"'} class="notice warn" role="alert">This rehearsal is ${countText(excess,'character')} over the 40,000-character limit. Questions and line breaks count. Some symbols count twice. Shorten an answer to continue.</div>`+
  line(...['decision','defense','evidence'].map((label,i)=>
   btn('reviseFollow:'+(i+1),'Revise '+label+' · '+fmt(followValue(followParts[i+1]).length),'quiet','back')))
}
function followBoard(){
 const s=followStep(),asked=followIds()
 const first=followValue('decision'),second=followTurn(2),third=followTurn(3)
 let transcript='',body=''
 const story=storySlot()
 if(s===0){
  transcript=bubble('Mira · fictional engineer',followOpening)+asked.map(i=>bubble('You',probes[i][0],true)+bubble('Mira',probes[i][1])).join('')
  const ready=asked.includes('0')&&asked.includes('1')
  body=objective('You’re the interviewer',ready?'You have an individual decision and a measured result. What does the evidence actually support?':'A vague claim isn’t enough. Find a specific decision and an observable result.')+
   (ready?btn('followNext','Switch seats','primary','mic'):'')+
   probes.map(([q],i)=>asked.includes(String(i))?'':btn('ask:'+i,q,'question')).join('')+
   (asked.length?note(ready?'The drill measured queue age. Claiming the dashboard improved would go beyond the evidence.':probes[+asked.at(-1)][2]):'')
 }else{
  transcript=bubble('Interviewer','Tell me about a time a plan went wrong. What did you personally decide?')
  if(s>=2)transcript+=bubble('You',first,true)+bubble('Interviewer · '+second.label,second.question)
  if(s>=3)transcript+=bubble('You',second.text,true)+bubble('Interviewer · '+third.label,third.question)
  if(s===4)transcript+=bubble('You',third.text,true)
  const turn=s===2?second:s===3?third:null
  if(s===1)body=objective('Your turn','Choose a real decision from work, school or a personal project. Leave out confidential details. Speak first, then capture the essentials.')+
   storyTitleHint+select('follow.story','Story slot',Array.from({length:8},(_,i)=>[i+1,storyName(i+1)]),story,'data-refresh="1" aria-describedby="story-title-hint"')+
   storyContext(story)+field(followKey('decision'),'My decision','I chose … because …',4)
  if(turn){
   body=objective(turn.label,esc(turn.question))+
    (turn.changed?changedProbe(turn):field(followKey(turn.part),s===2?'My defense':'My evidence',probeCues[turn.label],4))
   const earlier=matchingDraft(turn)
   if(earlier.trim()&&(turn.changed||!turn.text.trim()))body+=more('Earlier draft for this question',codeBlock(earlier)+btn('switchProbe:restore','Restore this draft','','undo'))
  }
  if(s<4)body+=line(turn?.changed?'':btn('followNext',s===3?'Review my answer':'Ask a follow-up','primary','arrow'),btn('followBack','Back','quiet','back'))
  else{
   const limit=rehearsalLimit(rehearsalDraft(story).transcript.length)
   body=objective('Listen for evidence','Could a listener name your decision, a credible alternative and a verified result? Is any team claim still unclear?')+
    note('Self-review only. This practice uses scripted follow-ups based on wording. It cannot verify your experience.')+
    '<strong>'+esc(storyName(story))+'</strong>'+storyContext(story,true)+
    limit+btn('saveFollow','Add rehearsal to story '+story,'primary','save',limit?'disabled aria-describedby="followSize"':'')+
    line(limit?'':btn('followBack','Revise','','back'),link('notebook:story'+story,'Open story','quiet','notebook'))+
    studyLink(23,'challenge','Try the STAR challenge','text','arrow')
  }
 }
 return `<div class="console follow-console"><div class="interview"><div class="between">${eyebrow(s?'Candidate seat':'Interviewer seat','mic')}<small>Scripted practice</small></div><div class="transcript" tabindex="0" role="region" aria-label="Interview transcript">${transcript}</div></div><section class="brief" aria-label="Interview controls">${progress(s,5)}${body}</section></div>`
}
hooks.push(()=>{
 const t=document.querySelector('.transcript')
 if(t)t.scrollTop=t.scrollHeight
})
actions.ask=id=>{
 const ids=followIds()
 if(ids.includes(id))return
 const buttons=[...document.querySelectorAll('.brief .question')].map(b=>b.dataset.do)
 const i=buttons.indexOf('ask:'+id)
 const next=buttons[i+1]||buttons[i-1]
 set('follow.asked',ids.join('')+id)
 const ready=followIds().includes('0')&&followIds().includes('1')
 const target=ready&&(id==='0'||id==='1'||!next)?'followNext':next
 missionMove('[data-do="'+target+'"]')
 announce(probes[+id][1]+(target==='followNext'?' You can switch seats.':''))
}
actions.switchProbe=(choice,confirmed=false)=>{
 const s=followStep()
 if(s!==2&&s!==3)return
 const turn=followTurn(s),{part,original,question,text,changed}=turn
 const earlier=matchingDraft(turn)
 if(choice==='restore'?!earlier.trim():!changed)return
 const prior=part+'Previous'
 const replacement=choice==='reuse'?text:choice==='restore'?earlier:''
 const old=followValue(prior),oldPrompt=followValue(prior+'Question')
 // A swap is reversible. Reusing the same words under a different question
 // preserves a pair only if its original question is preserved too.
 const kept=oldPrompt.trim()&&((oldPrompt===original&&old===text)||(oldPrompt===question&&old===replacement))
 if(confirmed!==true&&old.trim()&&!kept){
  const label='Story '+storySlot()+' · Earlier '+(part==='answer'?'defense':'evidence')+' · '+
   (oldPrompt.trim()?'“'+oldPrompt+'”':'Original question unavailable')
  const keys=['follow.story','follow.step',...['decision','answer','answerQuestion',part,part+'Question',prior,prior+'Question'].map(k=>followKey(k))]
  return guardReplacement(label,keys,()=>actions.switchProbe(choice,true))
 }
 // Keep one previous response per turn and story, including its actual prompt.
 set('follow.step',s)
 set(followKey('turn'),s)
 if(text.trim()){set(followKey(prior),text);set(followKey(prior+'Question'),original)}
 else drop(followKey(prior),followKey(prior+'Question'))
 set(followKey(part),replacement);set(followKey(part+'Question'),question)
 missionMove('.brief textarea')
}
function visitTurn(n,edit=false){
 set('follow.step',n)
 if(n)set(followKey('turn'),n)
 missionMove(edit?'.brief textarea,.brief [data-do="switchProbe:new"]':'.brief .objective h2')
}
actions.followNext=()=>{
 const s=followStep()
 if(s===4||s>1&&followTurn(s).changed)return
 if(s>0&&!followValue(followParts[s]).trim())return fieldError(followKey(followParts[s]),'Add a sentence from your own experience to continue.')
 visitTurn(s+1)
}
actions.followBack=()=>visitTurn(Math.max(0,followStep()-1))
actions.reviseFollow=n=>{closeModal();visitTurn(+n,true)}
const replacingRehearsal=new WeakMap()
function attachRehearsal(confirmed){
 if(followStep()!==4){closeModal();return missionMove('.brief .objective h2')}
 const j=storySlot(),base='story'+j,key='rehearsal.'+base
 const {transcript:run,attached}=rehearsalDraft(j)
 if(run.length>40000){
  if($('modal').open)return modal('Shorten this rehearsal',stack(rehearsalLimit(run.length,true),btn('close','Cancel')))
  return missionMove('#followSize')
 }
 if(confirmed&&(confirmed.model!==state||confirmed.key!==key||confirmed.attached!==attached||confirmed.run!==run)){
  closeModal()
  return missionMove('.brief .objective h2')
 }
 if(attached&&attached!==run&&!confirmed){
  modal('Replace the rehearsal for Story '+j+'?',stack('<strong>'+esc(storyName(j))+'</strong>',storyContext(j,true),'<p>The story card stays as written. Only its attached practice transcript will change.</p>',line(btn('replaceFollow','Replace rehearsal','primary'),btn('close','Cancel'))))
  replacingRehearsal.set($('modal').querySelector('[data-do="replaceFollow"]'),{model:state,key,attached,run})
  return
 }
 const before=state.rev
 set(key,run);logEvent('follow','rehearsal','saved','Story '+j)
 go('notebook:'+base)
 // This receipt belongs only to the just-completed handoff. It is never
 // restored on Back, or shown when the replacement was canceled.
 $('main').querySelector('.page-heading').insertAdjacentHTML('afterend',line(
  '<div class="notice" id="attachment-receipt" data-before="'+before+'" data-story="'+j+'"></div>',btn('viewTranscript','View transcript','quiet','notebook')))
 updateAttachmentReceipt()
 announce($('attachment-receipt').textContent)
}
function updateAttachmentReceipt(){
 const receipt=$('attachment-receipt')
 if(!receipt)return
 const persisted=state.rev>Number(receipt.dataset.before)
 const status=persisted?'':unconfirmedSave()?' Saving could not be verified.':' This copy is in this tab only.'
 receipt.textContent='Rehearsal added to Story '+receipt.dataset.story+'.'+status
 receipt.classList.toggle('warn',!persisted)
}
actions.saveFollow=()=>attachRehearsal()
actions.replaceFollow=()=>{
 const confirmation=replacingRehearsal.get(actionOrigin)
 if(confirmation)attachRehearsal(confirmation)
}

// --- inbox.js ---
// The simulator shares the workshop's composite key and latest-read semantics.
// It deliberately models a lost reply separately from the durable insert.
const reportQueue=[
 ['A',4,'ok','A timed out before receiving the acknowledgment. The sender repeats the same report.'],
 ['B',4,'down','Station B reconnected using the same sequence number as A.'],
 ['A',2,'down','An earlier message was delayed in transit. Keep a complete report history.'],
 ['A',4,'down','The sender now claims station A was down in report 4.'],
 ['A',9,'ok','An incomplete batch has left a gap in the sequence. Gaps are allowed.']
]
function decision(rows,[station,seq,status]){
 const old=rows.find(r=>r[0]===station&&r[1]===seq)
 return !old?'store':old[2]===status?'replay':'conflict'
}
function committedThrough(n){
 const rows=[['A',4,'ok']]
 for(const r of reportQueue.slice(0,n))if(decision(rows,r)==='store')rows.push(r.slice(0,3))
 return rows
}
const latest=(rows,station)=>rows.filter(r=>r[0]===station).sort((a,b)=>b[1]-a[1])[0]
const describeRow=r=>r.slice(0,3).join(' · ')
function inboxTurn(){
 const s=num('inbox.step',7),event=reportQueue[s-1],answer=val('inbox.choice')
 const rows=committedThrough(Math.max(0,s-1))
 const expected=event?decision(rows,event):s===6?String(latest(rows,'A')[1]):''
 return {s,event,rows,answer,expected,done:!!expected&&answer===expected}
}
function delivery(before,event,stage,done){
 const rows=done&&event?committedThrough(stage):before
 const inserted=rows.length>before.length
 const packet=event||['A',4,'ok']
 const label=stage===0?'Acknowledgment lost':stage===6?'Simulated restart':!done?'Arriving':
  inserted?'Report added':decision(before,packet)==='replay'?'Replay acknowledged':'Conflict flagged'
 const change=inserted?' · Added 1':done||stage===6?' · Unchanged':''
 return `<div class="sim-screen"><div class="delivery">
  <div class="mini">${icon('inbox',18)}${label}</div>
  <div class="in-transit"><span>${asset('satellite.svg')}<small>Station ${packet[0]}</small></span>
  <div class="transit"><div class="packet">${stage===6?'latest("A")':describeRow(packet)}</div><div class="wire">${icon('arrow',23)}</div><small>${stage===0?'× No ACK':stage===6?'Read request':done?'Decision recorded':'Incoming'}</small></div>
  <span>${icon('inbox',45)}<small>Inbox</small></span></div>
  <div class="db"><div class="between"><h2>Committed rows</h2><span class="mono">${countText(rows.length,'row')}${change}</span></div>
  <div class="inbox-table" role="region" aria-label="Committed reports" tabindex="0">
  <table aria-label="Committed rows"><thead><tr><th scope="col">Station</th><th scope="col">Seq</th><th scope="col">Status</th></tr></thead>
  <tbody>${rows.map((r,i)=>`<tr class="${i>=before.length?'new':''}"><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}${i>=before.length?'<span class="row-added">Added</span>':''}</td></tr>`).join('')}</tbody></table></div></div>
  <p>${stage===6?'Read the highest sequence for A.':'Identity = station + sequence'}</p></div></div>`
}
const inboxChoices=[['store','Store as new'],['replay','Acknowledge replay'],['conflict','Flag conflict']]
function explainInbox(rows,r,move){
 const [station,seq,status]=r,correct=decision(rows,r)
 const match=rows.find(x=>x[0]===station&&x[1]===seq)
 if(move===correct){
  if(correct==='conflict')return 'Same identity, different contents. Preserve '+match[2]+' and surface the conflict. Do not overwrite the first report.'
  if(correct==='replay')return 'The first commit survived the timeout. Acknowledge it without inserting another row or repeating any side effect.'
  const newest=latest(rows,station)
  return !newest?'B owns a separate sequence. A/4 and B/4 are distinct, even when they arrive together.':newest[1]>seq?'Save this late report. A/4 is still newer than A/2, so the latest read is unchanged.':'A gap is allowed. The highest sequence now changes even though A was already ok.'
 }
 if(correct==='store')return 'There is no committed '+station+'/'+seq+'. '+(station==='B'?'A key on sequence alone would discard B’s first report.':'Ignoring unseen IDs would lose part of the history.')
 if(move==='store')return 'A/'+seq+' already exists. Inserting again would violate the unique key. Compare '+match[2]+' with '+status+'.'
 return correct==='replay'?'Both copies say '+status+'. A conflict would raise a false alarm for a normal retry.':'The first write says '+match[2]+', but this delivery says '+status+'. A replay acknowledgment would hide the discrepancy.'
}
function inboxBoard(){
 const {s,event,answer,rows,done}=inboxTurn()
 if(s===7)return panel(eyebrow('Station Inbox · debrief','check'),'<h2>What if two workers race?</h2><p>Both workers see an empty inbox. Both try to write A/4. Say what must stop the duplicate, then describe the response for a conflict.</p>',
  field('inbox.explain','My guarantee','Where is the decision atomic?'),
  more('Compare reasoning','<p>Give the database a unique key on (station, sequence). Try the insert atomically. On a collision read and compare the original status in a transaction. Acknowledge after commit. A process-local set cannot protect against a second process or a restart.</p>'),
  line(link('lab:inbox','Build it in SQLite','primary','lab'),link('day:17','Delivery semantics','quiet','course'),btn('restartMission','Play again','','reset')))
 let panelContent=''
 if(!s){
  panelContent=objective('Did the write land?','A/4 was committed. The acknowledgment vanished on the way back. Station A can’t tell what happened.')+btn('inboxNext','Resend report A/4','primary','reset')+guide('The sender will transmit the report again. Watch the committed rows.')
 }else{
  const options=event?inboxChoices:[rows[2],rows[0],rows[3]].map(r=>[String(r[1]),describeRow(r)])
  const buttons=options.map(([id,label])=>{
   const selected=id===answer
   return btn((event?'deliver:':'readLatest:')+id,label,selected?done?'right':'wrong':'',selected&&event?done?'check':'close':'',
    'aria-pressed="'+selected+'"'+(done?' disabled':''))
  }).join('')
  const explain=event?explainInbox(rows,event,answer):done?
   'A/9 has the highest sequence. Neither replay nor the simulated restart changed its identity.':
   'A/'+answer+' is committed, but a later sequence exists. Sort by sequence descending, then read one row.'
  const verdict=done?flag('inbox.help')?'Correct with help. ':'Correct. ':'Try again with help. '
  const next=s===6?'Defend the design':s===5?'Restart the service':'Deliver next report'
  panelContent=(event?objective('Handle '+event[0]+'/'+event[1],event[3]):
   objective('Read after restart','After a simulated restart, which report does <code>latest("A")</code> return?'))+
   missionChoices(event?'Handle this delivery':'Latest report from station A',buttons,!event)+
   (answer?note(verdict+explain,done?'yes':'warn'):'')+
   (done?btn('inboxNext',next,'primary','arrow')+(flag('inbox.help')?freshChoice():''):'')
 }
 return `<div class="console">${delivery(rows,event,s,done)}<section class="brief" aria-label="Inbox controls">${progress(s,7)}${panelContent}</section></div>`
}
actions.inboxNext=()=>{
 const {s,done}=inboxTurn()
 if(s&&!done)return
 set('inbox.step',s+1);drop('inbox.choice','inbox.help');render(true)
 if(reportQueue[s]&&!prefersReduced())document.querySelector('.packet')?.classList.add('arriving')
}
actions.deliver=actions.readLatest=move=>{
 const {s,event,answer,expected,done}=inboxTurn()
 if(!expected||done)return
 const ok=move===expected
 gradeChoice('inbox'+s,'inbox.help',ok,event?describeRow(event)+' · '+move:'A/'+move,!!answer)
 set('inbox.choice',move)
 if(ok)missionMove('.brief .notice')
 else showCorrection()
}


// --- lab.js ---
const coreLabIds=Array.from({length:21},(_,i)=>pad(i+1))
const variantId=id=>Object.hasOwn(DATA.labs,'v'+id)?'v'+id:''
const labTitle=id=>DATA.labs[id]?.base?'Lab '+DATA.labs[id].base+' · Changed rule':id==='inbox'?'SQLite project':id==='signal'?'Signal Run · extension':'Python lab '+id
const signature=l=>l.starter.match(/def \w+\(.*\):/)?.[0]||''
function labCards(ids){
 return ids.map(id=>{
  const l=DATA.labs[id],r=resultFor(id)
  const progress=r?.historical?'Historical · '+r.passed+'/'+r.total:r?(!r.checks.length?'Checks couldn’t start':r.passed+'/'+r.total+' · '+(r.assisted?'Help used':'Without requested help')):
   val('runState.'+id)?resultSummary(null,val('runState.'+id)):val('code.'+id)?'Draft in progress':l.checks+' checks'
  return tile('lab:'+id,id==='signal'?'↗':id==='inbox'?'DB':l.base||id,l.title,'Day '+l.day+' · '+progress)
 }).join('')
}
screens.lab=id=>{
 if(!id)return heading('Practice workspace','Code lab','21 Python labs, a SQLite project and a weighted route challenge.')+stack(
  more('Change the rules · 21 coding follow-ups',stack('<p>Try a different contract without looking at your first solution. Each problem has a separate editor, tests and an explanation prompt.</p>',
  '<div class="catalog">'+labCards(coreLabIds.map(variantId))+'</div>'),false,'id="changed-rules"'),
  '<div class="catalog">'+labCards([...coreLabIds,'inbox','signal'])+'</div>')
 const l=DATA.labs[id],how=num('hint.'+id,3),solution=flag('show.'+id)&&flag('help.'+id)
 const info=panel(sectionHeading('Contract','target'),id!=='inbox'?'<code class="signature">'+esc(signature(l))+'</code>':'',
  '<p>'+esc(l.contract)+'</p>',id==='signal'?flightRecap():'',eyebrow('Examples'),l.examples.map(x=>'<pre class="sample">'+esc(x)+'</pre>').join(''),
  id==='inbox'?link('book:workshop:0','SQLite workshop','text','course'):'',
  more('Test plan · '+l.checks+' checks',id==='inbox'?'<p>Unknown station, new report and replay, conflict, out-of-order arrival, reopen, invalid input and a second connection.</p>':'<ul>'+l.cases.map(c=>'<li>'+esc(c.label)+'</li>').join('')+'</ul>'))
 const help=panel(sectionHeading('Coaching','bulb'),usedHelp(id)?
  '<p>This draft used help. Your next run will count as assisted. Start fresh to run independently.</p>':
  '<p>Requesting a hint or opening the reference'+(l.base?' or comparison':'')+' marks your next run as assisted.</p>',
  l.hints.slice(0,how).map((text,i)=>note('Hint '+(i+1)+' · '+text)).join(''),
  line(how!==3?btn('labHint:'+id,'Hint '+(how+1)+' of 3','','bulb'):'',btn('solution:'+id,solution?'Hide reference':'View reference','quiet','lab')),
  solution?stack(workedSolution(l),'<h3>Why it works</h3><p>'+esc(l.why)+'</p>',l.base?'':note(l.target),'<h3>Cost</h3><p>'+esc(l.cost)+'</p>',btn('exportReference:'+id,'Download worked solution','text','download')):'')
 const change=variantId(id)
 const prompt=l.base?l.target:'Describe the invariant, a counterexample to a simpler idea, and the time and space costs.'
 const explain=panel(sectionHeading('Talk it through','mic'),'<p tabindex="-1" id="lab-prompt">'+esc(prompt)+'</p>',field('why.'+id,'My explanation','What must be true after every step?',3),
  l.base?stack(line(btn('compareLab:'+id,'Compare my reasoning','primary','mic'),link('lab:'+l.base,'Original lab','quiet','back')),
    val('previous.why.'+id)?btn('previousExplanation:'+id,'Read previous explanation','text','notebook'):'',
    '<small>Self-review only. Comparing marks later tests on this draft as assisted.</small>'):'',
  change?tile('lab:'+change,'↗','Try a changed rule',DATA.labs[change].title):'',
  line(studyLink(l.day,'challenge','Day '+l.day+' challenge','quiet','course'),id==='signal'?link('play:signal','Return to Signal Run','text','orbit'):link('notebook:daily'+l.day,'Practice notes','text','notebook')))
 const tools=line(link('lab','All labs','quiet','list'),btn('labEditor:'+id,'Go to editor','lab-jump text','lab'))
 return heading(labTitle(id),l.title,resuming?(val('code.'+id)?'Your draft is here. Continue at the editor.':'Resume with the contract below.'):'',tools)+
 `<div class="lab-layout"><div class="task-panel" tabindex="-1" role="region" aria-label="Lab contract">${info}</div><div class="lab-editor">${btn('labContract','Back to contract','lab-jump text','back')}${editor(id)}</div><div class="lab-help">${help}</div></div><div class="lab-walk">${explain}</div>`
}
actions.labEditor=id=>{
 const el=getEditor(id)
 el.focus({preventScroll:true})
 if(el.selectionStart===el.selectionEnd)showEditCursor(el)
 el.scrollIntoView({block:'center'})
}
actions.previousExplanation=id=>modal('Previous explanation',note(val('previous.why.'+id)))
actions.labContract=()=>{
 const panel=document.querySelector('.task-panel')
 panel.focus({preventScroll:true})
 panel.scrollIntoView({block:'start'})
}
actions.labHint=(id,first)=>{
 const current=num('hint.'+id,3),next=first?Math.max(1,current):Math.min(3,current+1)
 set('hint.'+id,next);set('help.'+id,1);render()
 announce(DATA.labs[id].hints[first?0:next-1])
}
actions.solution=id=>{
 const show=!flag('show.'+id)||!flag('help.'+id)
 set('help.'+id,1);set('show.'+id,show?1:0);render()
}
actions.exportReference=id=>download('Beat-Byte-'+id+'-solution.py',getSpec(id).solution,'text/x-python')

actions.compareLab=id=>{
 if(!val('why.'+id).trim())return fieldError('why.'+id,'Record your reasoning before opening the comparison.')
 const l=DATA.labs[id]
 set('help.'+id,1)
 render()
 modal('Compare your reasoning',stack(eyebrow('Your explanation','mic'),note(val('why.'+id)),eyebrow('One way to reason about it','course'),
  note(l.why),'<p>Did you account for the changed rule and use an example to explain it?</p>',
  excerptNotice(),line(btn('reviewLab:'+id+':yes','I explained it','primary','check'),btn('reviewLab:'+id+':no','More practice','quiet','reset')),
  '<small>This is a self-review. Your automated results stay separate.</small>'))
}
actions.reviewLab=(id,choice)=>{
 set('whyRated.'+id,1)
 grade('explain'+id,'explained',choice==='yes',val('why.'+id),'answer')
 save();closeModal()
 toast(choice==='yes'?'See the review date in Readiness.':'Another try is due in Readiness.')
}

function workedSolution(lab){
 // Spans leave literal newlines in the code. Only the display wraps.
 const lines=lab.solution.split('\n').map(line=>'<span>'+esc(line)+'</span>').join('\n')
 return btn('wrapSolution','Wrap lines','quiet wrap-choice','','aria-pressed="false" aria-controls="worked-code" hidden')+
  '<pre id="worked-code" role="region" tabindex="0" aria-label="Worked solution"><code>'+lines+'</code></pre>'
}
// Chromium can omit the final line break when copying a whole preformatted
// block. Use only the user's selection inside this read-only solution.
document.addEventListener('copy',event=>{
 const pre=$('worked-code'),selected=document.getSelection()
 if(!pre||event.defaultPrevented||!event.clipboardData||selected?.rangeCount!==1||selected.isCollapsed)return
 if(event.target.closest?.('input,textarea,[contenteditable]'))return
 const range=selected.getRangeAt(0)
 if(!pre.contains(range.commonAncestorContainer)||range.toString()!==pre.textContent)return
 event.clipboardData.setData('text/plain',pre.textContent)
 event.preventDefault()
})
function drawContinuations(pre){
 // A decorative dash in the hanging inset stays out of accessible and copied text.
 const top=pre.getBoundingClientRect().top
 const marks=[]
 for(const line of pre.querySelectorAll('code>span')){
  const rows=new Set([...line.getClientRects()].map(rect=>Math.round(rect.top+rect.height/2-top)))
  for(const y of [...rows].slice(1))marks.push('0 '+(y-1)+'px currentColor')
 }
 pre.style.setProperty('--continuations',marks.join(',')||'none')
}
actions.wrapSolution=()=>{
 const pre=$('worked-code'),button=document.querySelector('.wrap-choice')
 if(!pre||!button)return
 if(!pre.classList.contains('wrapped'))pre.dataset.left=pre.scrollLeft
 const wrapped=pre.classList.toggle('wrapped')
 button.setAttribute('aria-pressed',String(wrapped))
 button.classList.toggle('selected',wrapped)
 pre.scrollLeft=wrapped?0:+pre.dataset.left
 if(wrapped)drawContinuations(pre)
}
function measureLab(){
 const panel=document.querySelector('.lab-editor')
 if(!panel)return
 const root=getComputedStyle(document.documentElement)
 const room=(window.visualViewport?.height||innerHeight)-parseFloat(root.scrollPaddingTop)-parseFloat(root.scrollPaddingBottom)
 panel.toggleAttribute('data-sticky',panel.offsetHeight<=room)
 const pre=$('worked-code'),button=document.querySelector('.wrap-choice')
 if(!pre||!button)return
 const wrapped=pre.classList.contains('wrapped')
 if(wrapped)pre.classList.remove('wrapped')
 const fits=pre.scrollWidth<=pre.clientWidth
 if(wrapped&&!fits){
  pre.classList.add('wrapped')
  drawContinuations(pre)
 }else if(wrapped){
  button.setAttribute('aria-pressed','false')
  button.classList.remove('selected')
 }
 if(fits&&document.activeElement===button)pre.focus({preventScroll:true})
 button.hidden=fits
 pre.tabIndex=fits?-1:0
}
const labMeasure=typeof ResizeObserver==='undefined'?null:new ResizeObserver(measureLab)
hooks.push(()=>{
 labMeasure?.disconnect()
 const editor=document.querySelector('.lab-editor')
 if(!editor)return
 const field=document.querySelector('.lab-walk textarea')
 const limits=field.getAttribute('aria-describedby')
 field.setAttribute('aria-describedby',limits?'lab-prompt '+limits:'lab-prompt')
 for(const el of [editor,$('warning'),$('bar'),$('worked-code')])if(el)labMeasure?.observe(el)
 measureLab()
})
window.addEventListener('resize',measureLab)
window.visualViewport?.addEventListener('resize',measureLab)
document.fonts?.addEventListener('loadingdone',measureLab)

// --- mock-model.js ---
// The published targets apply separately to each problem. A zero matters
// independently of the total only for the required items in that rubric.
const mockRubrics={
 solo:{max:1,min:4,required:[3],condition:' with correct code and tests',labels:['Clarified return value','Baseline and cost','Invariant','Correct code and tests','Time and space']},
 pair:{max:2,min:8,paired:true,required:[2],condition:' on each problem with runnable code',labels:['Contract and examples','Approach and invariant','Runnable implementation','Boundary tests','Complexity']},
 design:{max:2,min:9,required:[3,4],condition:' with at least one point each for end-to-end flow and failure behavior',labels:['Requirements','Scale','Interfaces and data','End-to-end flow','Failure behavior','Operations and judgment']},
 oa:{max:1,min:4,paired:true,required:[],condition:' on each problem',labels:['Contract','Ordinary cases','Boundary cases','Feasible cost','Independent explanation']},
 judge:{max:1,min:3,paired:true,required:[],condition:' on each judgment answer',labels:['Impact','Reversible or replay-safe action','Verified effect']},
 loop:{max:2,min:8,required:[0,1,2,3,4],condition:' with at least one point in every dimension',labels:['Contract','Technical outcome','Justification','Boundary or failure test','Behavioral evidence']}
}
for(const rule of Object.values(mockRubrics)){
 rule.size=rule.labels.length
 rule.target='Practice target · '+rule.min+'/'+(rule.size*rule.max)+rule.condition+'.'
 if(rule.paired)rule.labels=['A','B'].flatMap(k=>rule.labels.map(l=>k+' · '+l))
}
const rubric=i=>mockRubrics[DATA.exams[i].rating]
const validScores=(id,scores)=>Array.isArray(scores)&&scores.length===rubric(id).labels.length&&scores.every(v=>integer(v,rubric(id).max))
const validRun=r=>record(r)&&integer(r.id,8)&&integer(r.when,8.64e15)&&['Timed','Interrupted','Self-paced'].includes(r.mode)&&plain(r.body)&&plain(r.evidence)&&validScores(r.id,r.scores)&&validFields(r.fields)&&integer(r.elapsed,8.64e15)&&(r.durationMissing===undefined||typeof r.durationMissing==='boolean')&&
 (r.unverified===undefined||Array.isArray(r.unverified)&&r.unverified.length<=mockTasks[r.id].length&&r.unverified.every(j=>integer(j,mockTasks[r.id].length-1)))
const validTimer=t=>t===null||record(t)&&integer(t.id,8)&&integer(t.end,8.64e15)&&integer(t.left,DAY)&&integer(t.start,8.64e15)&&integer(t.elapsed,8.64e15)&&['timed','interrupted','paused','closed'].every(k=>typeof t[k]==='boolean')
const mockTasks=[['07'],['windows','area'],[],['quiet','pool'],[],['budget'],['plan'],[],['gate']]
const mockCategories=['Coding','Two problems','System design','Coding assessment','Judgment & reflection','Round 1 · Coding','Round 2 · Problem solving','Round 3 · System design','Round 4 · Interface design']
const mockProbes=[
 ['Do I return the actual identifiers? Are empty identifiers allowed?','Return just a length. Treat the empty string as a valid identifier.'],
 ['Can values be negative? Which cells are neighbors?','Zeros and negatives are legal. Only shared edges connect grid cells. Do not modify the grid.'],
 ['What is the notification deadline, provider capacity and source of the incident ID?',''],
 ['Should duplicates count? Can the horizon exceed available memory?','Busy minutes may repeat. The horizon reaches one trillion. Needed relay capabilities include multiplicities.'],
 ['What is reversible? What if the job commits but the acknowledgment disappears?','A rollback is available for the release. The report job can be redelivered after a partial failure. State your assumptions about external side effects.'],
 ['Does equality count? Can timestamps repeat?','Only a sum strictly greater than the budget triggers. Process tied timestamps in input order.'],
 ['Are duplicate edges distinct? Does any valid order work?','Treat duplicates as one requirement. Choose the lexicographically smallest complete order.'],
 ['Who publishes and what does a disconnected client use?','Assume an authorized human planner, immutable versions and an explicit expiration time. Explain how a late client fetches the latest valid version.'],
 ['Does suppression extend the cooldown? Are different stations coupled?','Only allowed alerts reset the cooldown. Each station has an independent clock.']
]
const mockDuration=i=>DATA.exams[i].mins||28
const mockPrefix=i=>'mock'+i+'.'
const mockCodeKey=(i,j)=>'mock'+i+'p'+j
const ownsMockKey=(i,k)=>k.startsWith(mockPrefix(i))||k==='attempt.'+i||k==='evidence.'+i||k.startsWith('score.'+i+'.')||
 ['code','prev','hadhelp','check','runState','hint','help','show'].some(pre=>k.startsWith(pre+'.mock'+i+'p'))
const fieldsFor=i=>Object.fromEntries(Object.entries(state.v).filter(([k])=>ownsMockKey(i,k)))
const lastRun=i=>state.runs.findLast(r=>r.id===i)
function currentLoopRun(i){
 // Old backups have only a date. The index also handles two reviews saved
 // in the same millisecond and changes to the device clock.
 const offset=num('loop.offset',state.runs.length,-1),start=num('loop.start',8.64e15)
 return state.runs.findLast((r,j)=>r.id===i&&(offset<0?r.when>=start:j>=offset))
}
function scoreText(i,scores){
 const {max,paired,size}=rubric(i),total=a=>a.reduce((x,y)=>x+y,0)+'/'+(a.length*max)
 return paired?'A '+total(scores.slice(0,size))+' · B '+total(scores.slice(size)):total(scores)
}
const modeFor=t=>t.interrupted?'Interrupted':t.timed?'Timed':'Self-paced'
const runDuration=r=>r.durationMissing?'Duration unavailable in this backup':readableTime(r.elapsed)
const stampOptions={dateStyle:'medium',timeStyle:'short'}
const stamp=when=>new Date(when).toLocaleString(undefined,stampOptions)
function mockResults(i,fields){
 return mockTasks[i].map((_,j)=>resultFor(mockCodeKey(i,j),fields))
}
function mockTestSummary(i,fields){
 const reports=mockResults(i,fields)
 return reports.map((r,j)=>(reports.length>1?(j?'B':'A')+' · ':'')+resultSummary(r,fields['runState.'+mockCodeKey(i,j)])).join(' · ')
}
// Each position follows its own rubric, including both halves of paired
// questions. The exercise on the destination page is part of the repair.
const mockDrills=[
 [
  ['day:7','Restate the span','Give the length for an empty list and explain why an empty identifier still counts.'],
  ['lab:07','Enumerate spans','Grow a set from each start and count the work when every identifier differs.'],
  ['day:7','Keep the left boundary','Trace A B B A and show why the last A cannot move the boundary backward.'],
  ['lab:07','Check unique spans','Pass repeated, all-distinct and empty inputs and explain an old duplicate outside the window.'],
  ['book:clinic:5','Cost the window','Count advances of both pointers and bound stored keys by the number of distinct identifiers.']
 ],
 [
  ['lab:14','Count whole windows','List all three nonempty target-2 slices in [2, -2, 2].'],
  ['lab:14','Count earlier boundaries','Trace two zeros at target zero and show why the query precedes each insert.'],
  ['lab:14','Implement the prefix count','Pass a negative input and count all three matches for two zeros.'],
  ['lab:14','Test the first boundary','Show that [] gives zero matches and [0] gives one at target zero.'],
  ['book:clinic:5','Bound prefix storage','Count one lookup and update per item and bound the number of distinct prefixes.'],
  ['day:14','Define a region','Draw diagonal ones in a two-by-two grid and explain why the largest area is one.'],
  ['lab:15','Trace one component','Mark each cell on discovery and show how to count its area once.'],
  ['lab:15','Measure component size','Adapt the traversal to return the largest area and show that the input stays unchanged.'],
  ['day:14','Test a narrow grid','Trace a row of 101 and a long row of ones without wrapping edges or recursing.'],
  ['book:clinic:5','Bound the traversal','Count four neighbor checks per visited cell and bound the stack and visited set.']
 ],
 [
  ['book:day-15:1','Define notification success','Name an eligible subscriber, a channel and a measurable provider acceptance deadline.'],
  ['book:day-15:3','Check the burst quota','Compute how many of 6,000 sends fit in a minute at 80 per second and compare with 95%.'],
  ['book:day-16:2','Identify a delivery','Give the incident revision, subscriber and channel keys that distinguish a retry from a new update.'],
  ['book:day-17:1','Trace an alert','Trace intake through durable work, acknowledgment and provider outcome, then identify what survives a crash.'],
  ['play:inbox','Replay a send','Lose the provider acknowledgment and explain when a repeated send is safe and when its outcome is ambiguous.'],
  ['book:day-21:2','Investigate a missing alert','Trace one recipient from eligibility to the last provider receipt and defend one delivery trade-off.']
 ],
 [
  ['book:day-05:1','Define a quiet gap','For a three-minute gap in a nine-minute horizon, name the earliest and latest legal starts before blocking each busy minute.'],
  ['book:day-05:1','Walk busy minutes','Order the busy records and trace the first fitting gap, including the tail after the last record.'],
  ['book:day-05:1','Test gap boundaries','Check duplicate and out-of-range minutes and a gap that fits the width exactly.'],
  ['book:clinic:5','Bound the horizon cost','Explain why sorting 100,000 records fits where allocating a trillion slots cannot.'],
  ['book:day-05:1','Defend the first gap','Without looking at a solution, prove why no earlier start works after a short gap.'],
  ['day:4','Define a relay slice','State the exclusive end and return the earliest tied pair of plain integer positions.'],
  ['lab:04','Adapt the relay window','Trace a request for two As and one B, shrinking only while all required copies remain.'],
  ['day:4','Probe missing relays','Check the empty request, one missing copy and two shortest tied slices.'],
  ['book:clinic:5','Count relay moves','Bound advances of both pointers and explain how to store only requested names.'],
  ['day:4','Explain multiplicity','Use a repeated requirement to show why counting distinct names can accept an invalid slice.']
 ],
 [
  ['day:24','Measure release impact','Name the affected customers and compare deadline misses and queued age across rollout cohorts.'],
  ['day:24','Contain the rollout','Pause expansion and state the version-specific observation that would justify a rollback.'],
  ['day:24','Verify rollout recovery','After pausing the rollout, compare queue freshness and deadline misses by cohort to show recovery.'],
  ['book:day-17:1','Identify duplicate effects','Describe how a report and a separate notification can each appear twice after a crash.'],
  ['lab:inbox','Protect concurrent writes','Replay two concurrent requests with one report ID and show that a conditional write accepts only one.'],
  ['play:inbox','Verify replay safety','Crash after commit and before acknowledgment, replay the job and verify one visible report and one notification.']
 ],
 [
  ['day:4','Define the budget window','Name the first included second and show that equality with the budget does not trigger.'],
  ['lab:20','Adapt a sliding window','Replace the peak with a running byte sum and return the first over-budget event index.'],
  ['lab:20','Bound event work','Show that each event enters and leaves once and bound storage by events still in the window.'],
  ['day:4','Test tied timestamps','Trace tied events in input order and evict the event exactly one width behind.'],
  ['play:follow','Explain a changed choice','Give a customer signal that changed your decision, how you checked it and the observed result.']
 ],
 [
  ['book:day-10:1','Orient the edges','Draw a parent before its child and count a duplicate dependency only once.'],
  ['lab:10','Build a valid order','Choose the smallest eligible name each time and return None if a cycle blocks completion.'],
  ['day:11','Justify the ready queue','Show why the smallest available name minimizes the first possible difference in valid orders.'],
  ['lab:10','Test blocked updates','Trace a duplicate edge, a self-cycle and an independent component to the correct return value.'],
  ['play:follow','Revisit a disagreement','Explain the other engineer’s evidence, your own decision and the observed result.']
 ],
 [
  ['book:day-20:1','Define plan ownership','Name an authorized publisher, a freshness promise and the fallback after expiration.'],
  ['book:day-20:2','Trace plan delivery','Trace publication through a durable version, client application and operator acknowledgment.'],
  ['book:day-20:3','Defend the rollout','Estimate peak bytes per second for 2,000 reconnects and justify where to cache versions.'],
  ['day:20','Test recovery','Interrupt publication, then replay an old acknowledgment and show why the applied version cannot move backward.'],
  ['play:follow','Own an incident','Name the hard decision you owned, who helped and the signal that showed recovery.']
 ],
 [
  ['day:26','Define cooldown','State which call resets the per-station interval and what happens at exact equality.'],
  ['book:day-26:2','Implement alert admission','Trace A at 10 and 12, B at 12 and A at 15 with cooldown five and allow all except A at 12.'],
  ['book:day-26:1','Bound gate state','Explain why one accepted time per station suffices and when it can safely be evicted.'],
  ['day:26','Test independent gates','Reject a repeat at the same second, allow a second station and test the exact cooldown boundary.'],
  ['play:follow','Show a lasting fix','Describe how you helped prevent a defect and what evidence showed the improvement lasted.']
 ]
]
function assessRun(r){
 const i=r.id,{labels,max,min,size,required,paired}=rubric(i),scores=r.scores
 // Preserve old reviews. When an imported open attempt has no current
 // result, its historical evidence cannot fill that slot at review time.
 const reports=mockResults(i,r.fields)
 const repeat=r.mode==='Interrupted'?' Repeat the timing in an uninterrupted block.':''
 const failed=reports.findIndex((x,j)=>!r.unverified?.includes(j)&&x?.checks.some(c=>!c.ok))
 const unrun=reports.findIndex((x,j)=>r.unverified?.includes(j)||!x||x.issue||x.passed!==x.total)
 const missing=scores.findIndex((score,j)=>!score&&required.includes(j%size))
 const low=(paired?[0,size]:[0]).find(start=>scores.slice(start,start+size).reduce((a,b)=>a+b,0)<min)
 const weakest=Math.min(...scores),weak=scores.indexOf(weakest)
 const gap=missing>=0?missing:low===undefined?weak:scores.indexOf(Math.min(...scores.slice(low,low+size)),low)
 if(failed>=0||unrun<0&&(missing>=0||low!==undefined)){
  const focus=failed<0?gap:failed*size+(i>=5?1:i===0?3:2)
  const [route,drill,success]=mockDrills[i][focus]
  const why=failed>=0?'Automated checks found a counterexample in '+getSpec(mockTasks[i][failed]).title:
   (missing>=0?'Required evidence missing · ':'Below the practice target · ')+labels[focus]
  return {needsRepair:true,route,drill,success,reason:why+'. '+drill+' · '+success+repeat}
 }
 if(unrun>=0){
  const report=reports[unrun],status=r.fields['runState.'+mockCodeKey(i,unrun)]
  const result=resultSummary(report,status)
  const action=report?.issue?'Correct the error before retrying.':
   'In a fresh attempt, run the checks where available or download them for Python 3.10+.'
  return {needsRepair:true,route:'exam:'+i,unrun:true,reason:getSpec(mockTasks[i][unrun]).title+' · '+result+'. '+action+repeat}
 }
 if(repeat)return {needsRepair:true,route:'exam:'+i,reason:'The attempt was interrupted.'+repeat}
 const route=i>=5?'readiness':i===3?'exam:4':'day:29'
 const reason='Practice target met. '+(i===3?'Continue to judgment and unscored work styles.':i>=5?'Check the remaining rounds and review your evidence.':'Try a fresh problem to check transfer beyond the original prompt.')
 const [destination,drill,success]=mockDrills[i][weak]
 const optional=weakest<max?{route:destination,drill,success}:null
 const coach=optional?'Optional practice · '+labels[weak]+'. '+drill+' · '+success:''
 return {route,reason,needsRepair:false,coach,optional}
}
// The wall clock catches up after sleep. A live monotonic clock continues
// through a clock correction. Only the saved remainder survives a reload.
const mockTicks=new WeakMap()
function mockTime(t,now=Date.now()){
 const tick=mockTicks.get(t),limit=mockDuration(t.id)*60000
 const mono=Math.floor(performance.now()),running=!t.paused&&!t.closed
 const live=tick?mono-tick.origin:0
 const elapsed=running?Math.min(t.timed?limit:8.64e15,Math.max(t.elapsed,t.elapsed+now-t.start,live)):t.elapsed
 const spent=elapsed-t.elapsed
 const left=Math.max(0,Math.min(limit-(t.timed?elapsed:0),t.left-spent,running?t.end-now:t.left))
 const rollback=running&&now<(tick?.wall??t.start)
 // Keep a common origin through edits so the two clocks' millisecond
 // rounding can never be accumulated once per keystroke.
 const origin=!tick||rollback||elapsed>live+1?mono-elapsed:tick.origin
 return {elapsed,left,origin,rollback}
}
const leftFor=(t,now)=>mockTime(t,now).left
const elapsedFor=(t,now)=>mockTime(t,now).elapsed
function checkpointMock(t,now=Date.now()){
 if(t.closed||t.paused||passive)return
 const {elapsed,left,origin,rollback}=mockTime(t,now)
 if(rollback){t.interrupted=true;t.end=now+left}
 t.left=left;t.elapsed=elapsed;t.start=now
 mockTicks.set(t,{wall:now,origin})
}
function freezeTimer(t,closed=false){
 checkpointMock(t)
 t.paused=!closed;t.closed=closed
 if(!closed)t.interrupted=true
 mockTicks.delete(t)
}
const atMock=t=>state.route==='exam:'+t.id
const expiredMock=t=>t.timed&&!t.paused&&!t.closed&&!leftFor(t)
function canEditMock(i){
 const t=state.timer
 return !passive&&t?.id===i&&atMock(t)&&!t.paused&&!t.closed&&!expiredMock(t)
}
function interruptMock(checkpoint=true){
 const t=state.timer
 if(!passive&&t&&!t.closed&&(checkpoint||!t.interrupted)){t.interrupted=true;save()}
}
function finishMock(){
 const t=state.timer
 if(passive||!t||t.closed)return
 const active=atMock(t),expired=expiredMock(t),dlg=$('modal')
 if(active)stopWorker('Run ended with the attempt.')
 freezeTimer(t,true);pausedWork.delete(t);save()
 if(dlg.open&&dlg.querySelector('[data-mock-dialog="'+t.id+'"]'))closeModal()
 if($('pending-round'))$('pending-round').textContent=pendingRound(t)
 if(active)render(!dlg.open,false)
 else{
  // Expiry on a different screen must not replace an editor, dialog or run.
  $('mock-pace')?.querySelector('[data-mock-clock]')?.remove()
  if($('mock-card-status'))$('mock-card-status').textContent=mockAction(t)
  if($('open-mock'))$('open-mock').querySelector('.notice').textContent=otherAttempt(t)
 }
 for(const el of document.querySelectorAll('[data-mock-action="'+t.id+'"]')){
  const label=el.matches('a')?el.lastChild:el
  label.textContent=label.textContent.replace(/Continue attempt|Open paused attempt|Resume attempt|View attempt/,'Review attempt')
 }
 if(expired){
  const message='Time is up for mock '+pad(t.id+1)+'. '+(active?'Ready for review.':'Choose Review attempt.')
  toast(message,'background')
 }
}
navHooks.push(next=>{if(state.timer&&next!=='exam:'+state.timer.id)interruptMock(false)})
// Include the other practice clocks in the last write before ownership ends.
window.addEventListener('pagehide',()=>{checkpointPractice();interruptMock()})
document.addEventListener('visibilitychange',()=>{if(document.hidden)interruptMock()})
// An edit can arrive between the deadline and the next half-second tick.
document.addEventListener('input',event=>{
 const t=state.timer,k=event.target.dataset.field
 if(t&&k&&!t.closed&&ownsMockKey(t.id,k)&&!canEditMock(t.id)){
  event.stopPropagation()
  tickMock()
 }
},true)
function tickMock(){
 const t=state.timer
 if(!t||t.closed)return
 const wall=Date.now(),{origin,rollback}=mockTime(t,wall)
 if(!passive&&!t.paused){
  if(rollback){checkpointMock(t,wall);save()}
  else mockTicks.set(t,{origin,wall})
 }
 if(!passive&&expiredMock(t))return finishMock()
 const clock=$('mockclock'),interrupt=$('interrupt')
 const time=readableTime(t.timed?leftFor(t):elapsedFor(t))
 if(clock&&clock.textContent!==time)clock.textContent=time
 if(interrupt&&interrupt.hidden===t.interrupted)interrupt.hidden=!t.interrupted
}
timers.push(tickMock)
timerActive.push(()=>state.timer&&!state.timer.closed&&!state.timer.paused&&(!passive||!expiredMock(state.timer)))
hooks.push(()=>{
 const t=state.timer
 if(!t)return
 if(!atMock(t))$('main').insertAdjacentHTML('afterbegin',mockPace(t))
 if(expiredMock(t))queueMicrotask(tickMock)
 else tickMock()
})


// --- mocks.js ---
routeTests.exam=(b,c)=>/^[0-8]$/.test(b)&&c===undefined
routeTests.history=(b,c)=>/^\d+$/.test(b)&&integer(+b)&&c===undefined
function mockLabel(i){
 return mockDuration(i)+' min · '+mockCategories[i]
}
function mockAction(t){
 return t.closed?'Review attempt':passive?'View attempt':t.paused?'Open paused attempt':'Continue attempt'
}
function mockClock(t){
 const label=t.timed?'Remaining':'Elapsed'
 return `<small>${t.paused?'Paused · ':''}${label} <span id="interrupt" class="warn" ${t.interrupted?'':'hidden'}>· Interrupted</span></small> <span id="mockclock" role="timer" aria-label="Mock · ${label}" class="mono">—</span>`
}
function mockPace(t){
 return `<div class="pace" id="mock-pace" role="group" aria-label="Mock interview">${link('exam:'+t.id,'Mock '+pad(t.id+1)+' · '+mockAction(t),'text','clock','data-mock-action="'+t.id+'"')}${t.closed?'':'<div data-mock-clock>'+mockClock(t)+'</div>'}</div>`
}
function otherAttempt(t){
 const action=t.closed?'Review or discard the locked attempt':t.paused?'Finish or discard the paused attempt':'Finish or discard the open attempt'
 return action+' before starting another mock.'
}
function openMock(t){
 return stack(note(otherAttempt(t)),link('exam:'+t.id,mockAction(t),'primary','arrow','data-mock-action="'+t.id+'"'))
}
function mockSummary(r,date=stamp){
 return [date(r.when),r.mode,'Self-review '+scoreText(r.id,r.scores),mockTestSummary(r.id,r.fields)].filter(Boolean).join(' · ')
}
function mockCard(i){
 const m=DATA.exams[i],latest=lastRun(i),t=state.timer
 const previous=latest?(i>=5&&!currentLoopRun(i)?' · Earlier loop · ':' · ')+mockSummary(latest):''
 return tile('exam:'+i,pad(i+1),m.name,mockLabel(i)+previous,t?.id===i?'<small class="yes" id="mock-card-status">'+mockAction(t)+'</small>':'')
}
function attemptTile(index,date=stamp){
 const r=state.runs[index]
 return tile('history:'+index,pad(index+1),DATA.exams[r.id].name,mockSummary(r,date))
}
// This state follows the in-memory navigation entry. No response, paging
// position or practice context is placed in the URL or a saved profile.
const attemptViews=new Map(),historyPageSize=12
function attemptView(){
 for(const key of attemptViews.keys())if(key!==entryID&&!pagePositions.has(key))attemptViews.delete(key)
 if(attemptViews.get(entryID)?.route!==state.route)attemptViews.set(entryID,{route:state.route})
 return attemptViews.get(entryID)
}
function attemptHistory(i){
 const indices=[]
 for(let j=state.runs.length-1;j>=0;j--)if(i===undefined||state.runs[j].id===i)indices.push(j)
 const total=indices.length
 if(!total)return ''
 const view=attemptView(),anchor=indices.indexOf(view.anchor)
 const start=view.all||anchor<0?0:Math.floor(anchor/historyPageSize)*historyPageSize
 const end=view.all?total:Math.min(total,start+historyPageSize)
 const show=(action,label)=>btn('attemptPage:'+action,label,'quiet')
 const controls=total<=historyPageSize?'':view.all?show('recent','Show recent'):
  line(start?show('newer','Newer'):'',end<total?show('older','Older'):'',
   end+historyPageSize<total?show('oldest','Oldest'):'',show('all','Show all for Find'))
 const format=new Intl.DateTimeFormat(undefined,stampOptions).format
 return '<div id="attempt-list" class="stack"><small tabindex="-1">'+countText(total,'attempt')+
  (total>historyPageSize?' · Showing '+(start+1)+'–'+end+' · Newest first':'')+'</small>'+controls+
  indices.slice(start,end).map(j=>attemptTile(j,format)).join('')+'</div>'
}
actions.attemptPage=action=>{
 const list=$('attempt-list'),view=attemptView()
 if(!list)return
 const i=here()==='exam'?+state.route.split(':')[1]:undefined
 const links=list.querySelectorAll('a'),first=+links[0].dataset.go.split(':')[1],last=+links[links.length-1].dataset.go.split(':')[1]
 const eligible=r=>i===undefined||r.id===i
 view.all=action==='all'
 if(action==='newer')view.anchor=state.runs.findIndex((r,j)=>j>first&&eligible(r))
 else if(action==='older')view.anchor=state.runs.findLastIndex((r,j)=>j<last&&eligible(r))
 else if(action==='oldest')view.anchor=state.runs.findIndex(eligible)
 else delete view.anchor
 list.outerHTML=attemptHistory(i)
 focusInView($('attempt-list').querySelector('small'))
}
// Save the selected original number so an appended run cannot push its
// tile off the returning page. Carry a named drill only on that navigation.
navHooks.push((route,{to,origin,back})=>{
 if(back||!origin?.dataset.go)return
 if(origin.closest('#attempt-list'))attemptView().anchor=+origin.dataset.go.split(':')[1]
 if(origin.dataset.mockRepair)attemptViews.set(to,{route,drill:+origin.dataset.mockRepair})
})
hooks.push(()=>{
 const j=attemptView().drill,run=state.runs[j]
 if(!run)return
 const result=assessRun(run),repair=result.optional||result
 if(!repair.drill||repair.route!==state.route)return
 const heading=$('main').querySelector('.page-heading,.mission-title')
 heading?.insertAdjacentHTML('afterend','<aside class="mock-drill notice"><strong>Attempt '+(j+1)+' · '+esc(repair.drill)+'</strong><p>'+esc(repair.success)+'</p>'+
  link('history:'+j,'Review attempt '+(j+1),'text','list')+'</aside>')
})
screens.mocks=()=>heading('Practice scenarios','Mock interviews','Choose a timer or go at your own pace. These are rehearsals. Follow your invitation for the actual format.',link('phone','Phone rehearsal','quiet','mic'))+
 '<div class="stack">'+
 [['Skill checks',[0,1,2]],['Assessment',[3,4]],['Four-round interview loop',[5,6,7,8]]].map(([name,ids])=>`<section class="shelf"><div class="between"><h2>${name}</h2>${ids[0]===5?btn('loop','Rehearse the loop','text','play'):''}</div><div class="catalog">${ids.map(mockCard).join('')}</div></section>`).join('')+
 '<section class="shelf"><h2>Attempt history</h2>'+(attemptHistory()||note('Finish a rehearsal and save your self-review to begin your history.'))+'</section></div>'
function mockChecksPossible(){
 return canRun&&(navigator.onLine||offline.appOk&&offline.pyOk&&!offline.working)
}
function mockRuntimeDescription(){
 if(!canRun)return runnerUnavailable()+' Try a compatible browser or practice self-paced with the download.'
 const ready=offline.appOk&&offline.pyOk&&!offline.working
 const cache=ready?'':!offlineCapable?'Offline caching unavailable. ':offline.working?'Checking local Python files. ':
  offline.failed?'Local setup incomplete. ':'Python files not verified for offline use. '
 const fallback=mockChecksPossible()?'Downloadable tests also work with Python 3.10+.':'You appear offline. Reconnect to prepare Python or practice self-paced with downloaded tests.'
 return cache+(mockChecksPossible()?runtimeHint()+' ':'')+fallback
}
window.addEventListener('online',refreshMockRuntime)
window.addEventListener('offline',refreshMockRuntime)
function refreshMockRuntime(){
 const text=$('mock-runtime')
 if(text&&text.textContent!==mockRuntimeDescription())text.textContent=mockRuntimeDescription()
 if(!state.timer)for(const label of document.querySelectorAll('[data-unrun-retake]')){
  if(label.lastChild.textContent!==unrunLabel())label.lastChild.textContent=unrunLabel()
 }
}
const unrunLabel=()=>mockChecksPossible()?'Retake and run checks':'Retake with downloaded tests'
function retakeLink(i,unrun=false,primary=false){
 const t=state.timer,live=t?.id===i
 const label=live?(t.closed?'Review attempt':passive?'View attempt':'Resume attempt'):
  t?'Open mock introduction':unrun?unrunLabel():'Retake'
 return link('exam:'+i,label,primary?'primary':'quiet','reset',live?'data-mock-action="'+i+'"':unrun&&!t?'data-unrun-retake':'')
}
function mockRepairLink(j,repair){
 const i=state.runs[j].id
 return repair.route==='exam:'+i?retakeLink(i,repair.unrun,true):
  link(repair.route,repair.needsRepair?'Practice the repair':i===3?'Continue to judgment':'Continue','primary','arrow',repair.drill?'data-mock-repair="'+j+'"':'')
}
function nextLoopStep(){
 const t=state.timer
 if(t?.id>=5)return {route:'exam:'+t.id,html:link('exam:'+t.id,mockAction(t)+' · Round '+(t.id-4),'primary','mocks','data-mock-action="'+t.id+'"')}
 const pending=newestRepair()
 if(pending)return {route:pending.repair.route,html:line(mockRepairLink(pending.j,pending.repair),link('history:'+pending.j,'Review attempt '+(pending.j+1),'quiet','list'))}
 const next=[5,6,7,8].find(i=>!currentLoopRun(i))
 return next?{route:'exam:'+next,html:link('exam:'+next,'Continue with round '+(next-4)+' · '+mockCategories[next].split(' · ')[1],'primary','arrow')}:
  {route:'readiness',html:btn('reviewEvidence','Review Day 30 evidence','primary','readiness')}
}
const loopNextAction=()=>nextLoopStep().html
actions.loop=()=>{
 const ids=[5,6,7,8],reviews=ids.map(currentLoopRun),count=reviews.filter(Boolean).length,t=state.timer
 modal('Four-round rehearsal',stack('<p>Four 55-minute practice rounds. Each has a technical problem, a behavioral follow-up and a separate review. Stop between rounds and pick up here.</p>',note(count+' of 4 rounds reviewed in this loop.'),
 ...ids.map((i,j)=>{
  const r=reviews[j],earlier=lastRun(i)
  const detail=r?'Reviewed · '+mockSummary(r):'No review in this loop'+(earlier?' · Earlier loop · '+mockSummary(earlier):'')
  return tile(r?'history:'+state.runs.lastIndexOf(r):'exam:'+i,String(i-4),mockCategories[i],detail)
 }),
 loopNextAction(),
 count?'<p>Starting another loop repeats the same four prompts. Earlier reviews stay in history.</p>':'',
 count&&t?.id>=5?roundNotice(t):'',
 count?btn('newLoop','Start another loop','quiet','reset'):''))
}
const pendingRound=t=>'Round '+(t.id-4)+' is '+(t.closed?'awaiting review':t.paused?'paused':'open')+'. Saving its review after a reset counts it in the new loop. Its clock stays unchanged.'
const roundNotice=t=>'<div class="notice warn" id="pending-round">'+pendingRound(t)+'</div>'
actions.newLoop=()=>{
 const t=state.timer
 if(t?.id>=5)return modal('Start another loop?',stack(roundNotice(t),
  line(link('exam:'+t.id,'Return to round '+(t.id-4),'primary','mocks'),btn('loop','Cancel','quiet'),
   btn('confirmNewLoop','Start with this round','quiet','reset'))))
 actions.confirmNewLoop()
}
actions.confirmNewLoop=()=>{
 set('loop.start',Date.now());set('loop.offset',state.runs.length)
 render();actions.loop()
}
function examIntro(i){
 const e=DATA.exams[i],history=attemptHistory(i)
 return heading('Mock '+pad(i+1)+' · '+mockLabel(i),e.name,'',link('mocks','Mocks','quiet','back'))+
 '<div class="split">'+panel(eyebrow('Before you begin','clock'),
  '<h2>'+esc(i===4?'Two judgment questions and two reflections':mockTasks[i].length===2?'Two problems share one clock':i>=5?'Technical work and a real story':mockCategories[i])+'</h2>',
  '<p>'+esc(e.tip||(i===0?'Clarify, write a baseline, implement, test and explain.':i===1?'Read both questions before choosing your order. Leave room to test both.':'Use a blank workspace to reason out loud.'))+'</p>',
  i===0||history?note((history?'A retake repeats this prompt. ':'')+(i===0?'This task also appears in Day 7.':'')):'',
  '<p>Prompts open when you begin. Finish locks your work for review. Pausing, leaving or backgrounding marks an interruption. Timed work ends at zero. Self-paced work has no deadline.</p>',
  mockTasks[i].length?'<div class="runtime-hint"><small id="mock-runtime">'+esc(mockRuntimeDescription())+'</small>'+(canRun&&offlineCapable?btn('runtimeSettings','Python settings','text'):'')+'</div>':'',
  i===4?note('Only the two judgment decisions have a rubric. Work-style reflection stays unscored.','yes'):'',
  state.timer?'<div id="open-mock">'+openMock(state.timer)+'</div>':passive?btn('takeControl','Take control in this tab','primary'):
  line(btn('beginMock:'+i+':1','Start timed','primary','clock'),btn('beginMock:'+i+':0','Self-paced','quiet','play')))+
 panel(eyebrow('Review criteria','list'),'<p>Self-review · '+rubric(i).labels.length+' criteria, each worth up to '+rubric(i).max+'.</p>',note(rubric(i).target),
  '<p>Interrupted attempts need a fresh rehearsal.'+(mockTasks[i].length?' A missing or failing automated check also calls for practice. Checks stay separate from your score.':'')+'</p>',
  more('Show rubric','<ol>'+rubric(i).labels.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol>'),
 history?'<h3>Earlier attempts</h3>'+history:'<small>No attempts saved yet.</small>')+'</div>'
}
function clarification(i){
 const [prompt,answer]=mockProbes[i]
 return more('Clarification desk',stack(field(mockPrefix(i)+'clarify','Ask before revealing','What do I need to clarify?',2),
  '<p>'+esc(prompt)+'</p>',more('Reveal interviewer response',i===2?article(DATA.exams[i].more):'<p>'+esc(answer)+'</p>')))
}
function designDesk(i){
 const key=mockPrefix(i)+'design',full=designPath(val(key)).length===20
 return stack(eyebrow('Sketch the path','graph'),'<p>Append components in request order. Describe the branches and what survives a crash below.</p>',
  '<div id="design-flow">'+designFlow(val(key))+'</div>',
  line(...designNodes.map((node,j)=>btn('designNode:'+i+':'+j,node,'quiet','plus',full?'aria-disabled="true" tabindex="-1"':'')),ib('designUndo:'+i,'Remove last component','undo')),
  '<small id="design-limit" '+(full?'':'hidden')+'>'+designLimit+'</small>',
  field(key+'scope','Users, scope and success metric','State assumptions and units.'),
  field(key+'load','Load and capacity','Peak before average.'),
  field(key+'data','API and persistence','Identity, index and consistency.'),
  field(key+'fault','Failure and operations','Inject a lost acknowledgment or disconnected client.'),
  field('attempt.'+i,'Design defense','What trade-off did you choose and when would you revisit it?',5))
}
const designNodes=['Client','API','Queue','Store','Worker','Provider','Cache','Monitor']
const designLimit='20 of 20 components. Undo one or describe branches in Design defense.'
// An older backup may contain extra or unknown entries. Bound the view
// and the counter together. Merely opening the sketch must not change it.
const designPath=value=>(value||'').replace(/[^0-7]/g,'').slice(0,20)
const designParts=value=>[...designPath(value)].map(x=>designNodes[+x])
function designFlow(value){
 const nodes=designParts(value)
 const warning=designPath(value)!==value?note('Only the first 20 recognized components can be shown. Back up the original before editing this sketch.','warn'):''
 return warning+(nodes.length?'<ol class="row diagram-flow" role="list" aria-label="Request path">'+nodes.map((node,j)=>'<li>'+(j?icon('arrow',16):'')+'<span class="token">'+node+'</span></li>').join('')+'</ol>':note('The diagram starts empty.'))
}
function updateDesign(i,n){
 if(!canEditMock(+i))return tickMock()
 const key=mockPrefix(i)+'design',before=designPath(val(key))
 if(n?before.length===20||!/^[0-7]$/.test(n):!before)return
 const after=n?before+n:before.slice(0,-1),full=after.length>=20
 set(key,after);saveFields()
 $('design-flow').innerHTML=designFlow(after)
 $('design-limit').hidden=!full
 for(const add of document.querySelectorAll('[data-do^="designNode:"]')){
  // The just-used button remains focused, so repeated Enter cannot undo.
  if(full){add.setAttribute('aria-disabled','true');add.tabIndex=-1}
  else{add.removeAttribute('aria-disabled');add.removeAttribute('tabindex')}
 }
 announce((n?'Added ':'Removed ')+designNodes[n||before.at(-1)]+'.'+(full?' '+designLimit:''))
 if(document.activeElement.closest('.mock-desk'))focusInView(document.activeElement)
}
actions.designNode=updateDesign
actions.designUndo=i=>updateDesign(i)
function mockWork(i){
 const tasks=mockTasks[i],prefix=mockPrefix(i)
 const j=tasks.length===2?num(prefix+'problem',1):0
 if([2,7].includes(i))return designDesk(i)
 if(i===4)return stack(eyebrow('Scored by you · judgment','target'),field('attempt.4','A · Rollout decision','Action, impact, change signal and verification.',5),field(prefix+'job','B · Report redelivery','Durable fix and a crash test.',5),
  eyebrow('Unscored · work styles','notebook'),field(prefix+'uncertainty','A real time I acted on incomplete evidence'),field(prefix+'peer','A real disagreement and when I would act differently'))
 const id=tasks[j]||tasks[0]
 return stack(tasks.length>1?'<div data-problems="'+i+'"><div class="segment" role="group" aria-label="Choose a problem">'+tab(prefix+'problem',0,'Problem A',j)+tab(prefix+'problem',1,'Problem B',j)+'</div><small data-switch-warning hidden>Switching problems stops the current run.</small></div>':'',
  '<h3>'+(tasks.length>1?'Problem '+(j?'B':'A')+' · ':'')+esc(getSpec(id).title)+'</h3>',codeBlock(id==='gate'?'AlertGate(cooldown).allow(station, second)':signature(getSpec(id))),
  editor(id,mockCodeKey(i,j),12),field('attempt.'+i,'Reasoning, tests and cost',tasks.length===2?'Label your reasoning for A and B.':'State the invariant and a case that could break it.',5))
}
function activeExam(i){
 const e=DATA.exams[i],t=state.timer,paused=t.paused,code=mockTasks[i].length
 const pause=paused?btn('pauseMock','Resume practice','primary','play'):ib('pauseMock','Pause mock','pause','quiet')
 const pace=!t.timed?'Self-paced. The clock counts up. Time budgets are suggestions. Finish locks your work.':
  (i===4?e.tip:'One '+mockDuration(i)+'-minute clock.')+' Work locks at zero or when you finish.'
 const top=`<div class="mock-toolbar" role="group" aria-label="Mock timer and controls"><div class="grow">${mockClock(t)}</div>${line(pause,btn('endMock','Finish','quiet','check'))}</div>`+
  (paused?'':'<p class="mock-pace-note">'+esc(pace)+'</p>')
 const prompt=panel(eyebrow('Candidate brief','course'),article(e.prompt),clarification(i),e.more&&i!==2?more('Open follow-up questions',article(e.more)):'',
  i>=5?field(mockPrefix(i)+'story','Behavioral response','Use one true story and answer the follow-up.',5):'')
 const activePart=code===2?'problem '+(num(mockPrefix(i)+'problem',1)?'B':'A'):code?'your code':i===4?'your judgment responses':'your design'
 return heading(t.timed?mockLabel(i):'Self-paced · '+mockCategories[i],e.name,resuming&&!paused&&t.interrupted?'Interrupted. Continue with '+activePart+'.':'')+top+
 (paused?panel('<h2>Paused</h2><p>The '+(t.timed?'timed':'self-paced')+' clock stays paused until you resume. This rehearsal is marked interrupted.</p>'):`<div class="split mock-desk">${prompt}<div class="stack">${code?mockWork(i):panel(mockWork(i))}</div></div>`)+
 line(btn('discardMock','Discard attempt','text','reset'),link('mocks','All mocks','text','list'))
}
const mockFieldLabels={design:'System sketch',clarify:'Clarifications',story:'Behavioral response',job:'Report redelivery',uncertainty:'Incomplete evidence · unscored',peer:'Peer disagreement · unscored',designscope:'Scope',designload:'Capacity',designdata:'API and data',designfault:'Operations'}
function workReview(i,fields,body){
 const p=mockPrefix(i),submitted=Object.entries(fields).filter(([k,v])=>(k.startsWith(p)&&!['problem','design'].includes(k.slice(p.length))||k.startsWith('code.mock'))&&v.trim())
 const sketch=fields[p+'design']
 return more('Prompt and your work',article(DATA.exams[i].prompt)+(DATA.exams[i].more?article(DATA.exams[i].more):'')+
  (body.trim()?'<h3>Response</h3>'+codeBlock(body):'')+
  (sketch?'<div>System sketch · '+designFlow(sketch)+'</div>':'')+
  submitted.map(([k,v])=>'<h3>'+esc(k.startsWith('code.')?'Python · '+(k.endsWith('p1')?'B':'A'):mockFieldLabels[k.slice(p.length)]||'Note')+'</h3>'+codeBlock(v)).join('')+
  (!submitted.length&&!body.trim()&&!sketch?note('No draft saved. Use your spoken work for self-review.'):''))
}
function automaticReview(i,fields){
 const reports=mockResults(i,fields)
 return reports.length?stack(eyebrow('Automated results','lab'),...reports.map((r,j)=>{
  const name=getSpec(mockTasks[i][j]).title
  const firstFailure=Array.isArray(r?.checks)?r.checks.find(x=>x?.ok===false):null
  return stack(note(name+' · '+resultSummary(r,fields['runState.'+mockCodeKey(i,j)]),r&&!r.historical&&!r.issue&&r.passed===r.total?'yes':''),
   r?.issue?codeBlock(r.issue):'',
   firstFailure?more('First failed check',codeBlock(firstFailure.label+'\n'+firstFailure.detail)):'')
 })):''
}
function earlierDrafts(i,fields,editing=false){
 const items=mockTasks[i].map((id,j)=>{
  const k=mockCodeKey(i,j),code=fields['prev.'+k],name='Problem '+(j?'B':'A')
  if(!writtenCode(getSpec(id),code))return ''
  const detail=fields['hadhelp.'+k]==='1'?' · Help used':''
  return more('Earlier draft · '+name+detail,codeBlock(code))+
   (editing?`<label class="check-field"><input type="checkbox" data-omit="${k}">Omit the earlier draft for ${name}</label>`:'')
 }).filter(Boolean)
 return items.length?stack('<h3>Earlier code</h3>',editing?'<p>The review and full backup keep this code unless you omit it. Final answers and test results stay.</p>':'',...items):''
}
function scoring(i,fields){
 const r=rubric(i)
 return panel(eyebrow('Self-review','list'),
  '<h2>'+esc(i===4?'Judgment only':'Score your evidence')+'</h2>',
  note(r.target),
  '<p>'+esc(r.max===1?'0 for missing. 1 for demonstrated.':i===2?'0 for missing. 1 for asserted. 2 for demonstrated with the example.':'0 for missing. 1 for partial or prompted. 2 for clear and independent.')+'</p>',
  ...r.labels.map((title,j)=>{
   const key='score.'+i+'.'+j
   return `<fieldset class="rating"><legend>${esc(title)}</legend>${Array.from({length:r.max+1},(_,k)=>`<label><input type="radio" name="${key}" data-field="${key}" value="${k}" ${val(key)===String(k)?'checked':''}><span>${k}</span></label>`).join('')}</fieldset>`
  }),field('evidence.'+i,'Evidence and next repair','One specific observation. Include the first mistake or one point to improve.'),
  earlierDrafts(i,fields,true),'<div role="alert" id="score-error" class="warn" hidden></div>',
  '<small id="score-count" hidden></small>',btn('saveMock',canPersist()||unconfirmedChange()==='omit'?'Save review':'Keep review in this tab','primary','save'))
}
function scoreGaps(id,submit=false){
 const error=$('score-error'),summary=$('score-count')
 if(!error||!submit&&summary.hidden)return
 const r=rubric(id),evidence='evidence.'+id
 const gaps=r.labels.map((label,j)=>['score.'+id+'.'+j,'Choose a score for '+label+'.'])
  .filter(([key])=>val(key)===''||!integer(+val(key),r.max))
 if(!val(evidence).trim())gaps.push([evidence,'Add a specific observation before saving.'])
 summary.hidden=false
 summary.textContent=gaps.length?countText(gaps.length,'answer')+' remaining.':'Ready to save.'
 if(!submit&&gaps.some(([key])=>key===error.dataset.key))return
 const invalid=$('main').querySelector('[data-score-invalid]')
 if(invalid){
  for(const el of [invalid,...invalid.querySelectorAll('input')]){
   el.removeAttribute('aria-invalid')
   const rest=(el.getAttribute('aria-describedby')||'').split(' ').filter(k=>k&&k!=='score-error')
   if(rest.length)el.setAttribute('aria-describedby',rest.join(' '))
   else el.removeAttribute('aria-describedby')
  }
  delete invalid.dataset.scoreInvalid
 }
 error.hidden=true;error.textContent='';delete error.dataset.key
 if(!submit||!gaps.length)return
 const [key,message]=gaps[0],el=document.querySelector('[data-field="'+key+'"]')
 const group=el.closest('fieldset')||el
 group.dataset.scoreInvalid=''
 for(const input of [group,...group.querySelectorAll('input')]){
  input.setAttribute('aria-invalid','true')
  input.setAttribute('aria-describedby',((input.getAttribute('aria-describedby')||'')+' score-error').trim())
 }
 error.dataset.key=key
 el.closest('.rating,.field').before(error)
 error.hidden=false;error.textContent=message
 focusInView(el);error.scrollIntoView({block:'nearest'})
 return true
}
inputs.push((el,key)=>{
 if(state.timer?.closed&&/^(score|evidence)\./.test(key))scoreGaps(state.timer.id)
})
function reviewExam(i,index){
 const e=DATA.exams[i],t=state.timer,r=state.runs[index]
 const fields=r?.fields||fieldsFor(i),mode=r?.mode||modeFor(t)
 const body=r?.body??val('attempt.'+i)
 const next=r?assessRun(r):null
 const loop=r&&i>=5&&!next.needsRepair?nextLoopStep():null
 const draft=r&&val('repair.'+index).trim(),confirmed=draft&&flag('repaired.'+index)
 const history=r?panel(eyebrow('Self-review','list'),'<h2>'+scoreText(i,r.scores)+'</h2>',note(rubric(i).target),
  ...rubric(i).labels.map((title,j)=>`<div class="between"><span>${esc(title)}</span><b>${r.scores[j]} / ${rubric(i).max}</b></div>`),
  '<h3>Evidence</h3>',note(r.evidence),eyebrow(next.needsRepair?(confirmed?'Original repair':'Targeted repair'):'Next practice','target'),note(next.reason),
  next.optional?'<div class="notice"><p>'+esc(next.coach)+'</p>'+
   link(next.optional.route,'Try this exercise','text','arrow','data-mock-repair="'+index+'"')+'</div>':'',retestStatus(index),
  state.timer&&state.timer.id!==i?note(otherAttempt(t)):'',
  line(loop?loop.html:confirmed&&next.needsRepair?'':mockRepairLink(index,next),
   confirmed&&next.needsRepair||(loop||next).route!=='exam:'+i?retakeLink(i):'',
   next.needsRepair||draft?retestAction(index):''),
  i===3&&next.route!=='exam:4'?link('exam:4','Continue to judgment','quiet','arrow'):'',
  i>=5?btn('loop','Review the loop','quiet','mocks'):'',link('readiness','Readiness','text','readiness')):scoring(i,fields)
 return heading(r?'Attempt history · '+pad(index+1):'Review your attempt',e.name,(r?stamp(r.when)+' · ':'')+mode+' · '+runDuration(r||t)+(i===4?' · Work styles unscored':'')+(resuming&&!r?' · Finish your self-review.':''),link('mocks','All mocks','quiet','back'))+
  `<div class="split"><div class="stack">${panel(automaticReview(i,fields),workReview(i,fields,body),r?earlierDrafts(i,fields):'',eyebrow('Reference & rubric','course'),article(e.key))}${r?'':btn('discardMock','Discard this attempt','quiet','reset')}</div><div>${history}</div></div>`
}
function readOnlyExam(i){
 const t=state.timer,fields=fieldsFor(i)
 const status=t.closed?'Locked for review':t.paused?'Paused':expiredMock(t)?'Time reached':t.timed?'Timed':'Self-paced'
 return heading('Read-only copy · '+status,DATA.exams[i].name,ownerWarning(),link('mocks','All mocks','quiet','back'))+
  panel(t.closed?'':line(mockClock(t)),btn('takeControl','Take control in this tab','primary'),btn('latestCopy','Reopen saved data','quiet'),workReview(i,fields,val('attempt.'+i)),automaticReview(i,fields),
   t.closed?article(DATA.exams[i].key):'')
}
screens.exam=b=>{
 const i=Number(b)
 if(state.timer?.id!==i)return examIntro(i)
 if(passive)return readOnlyExam(i)
 return state.timer.closed?reviewExam(i):activeExam(i)
}
screens.history=b=>state.runs[+b]?reviewExam(state.runs[+b].id,+b):panel('<h1>Attempt unavailable</h1>',link('mocks','Back to mocks','primary'))
actions.beginMock=(id,timed)=>{
 if(passive||state.timer)return
 const i=+id,ms=mockDuration(i)*60000,now=Date.now()
 state.timer={id:i,timed:timed==='1',end:now+ms,left:ms,start:now,elapsed:0,interrupted:false,paused:false,closed:false}
 render(true)
}
const pausedWork=new WeakMap()
actions.pauseMock=()=>{
 const t=state.timer
 if(!t||passive||t.closed||!atMock(t))return
 if(expiredMock(t))return tickMock()
 if(t.paused){
  t.left=leftFor(t);t.start=Date.now();t.end=t.start+t.left;t.paused=false
  mockTicks.delete(t);render()
  const before=pausedWork.get(t)
  if(before)restoreRedraw(before,document.activeElement,false)
  pausedWork.delete(t)
 }else{
  pausedWork.set(t,captureRedraw(document.activeElement))
  stopWorker('');freezeTimer(t);render()
 }
}
actions.endMock=()=>{
 const t=state.timer
 if(!t||passive||t.closed||!atMock(t))return
 if(expiredMock(t))return tickMock()
 const clock=t.paused?'The clock stays paused.':t.timed?'The countdown continues until you finish or time runs out.':'Elapsed time keeps counting until you finish.'
 const stop=!t.paused&&mockTasks[t.id].length?' Any running code will stop.':''
 modal('Finish and review?',stack('<p data-mock-dialog="'+t.id+'">Finishing locks your attempt and makes the answer key available.'+stop+' '+clock+'</p>',
  line(btn('finishMock','Finish attempt','primary','check'),btn('close',t.paused?'Keep paused':'Keep working'))))
}
actions.finishMock=()=>{if(state.timer&&atMock(state.timer))finishMock()}
function clearAttempt(i){
 if(ownsMockKey(i,val('resume.key')))drop('resume.key','resume.page','resume.at')
 for(const k of Object.keys(state.v))if(ownsMockKey(i,k))drop(k)
 state.timer=null
}
// A record that was never readable can only have a new, tab-local attempt.
// A read failure after a successful write is different. Keep that draft.
const tabOnlyMock=stored=>!unconfirmedSave()&&(stored===false||damaged||stored===null&&volatile&&baseline===null&&state.rev===0)
// Stage destructive changes until both the checkpoint and any earlier edit
// log have been verified. A failed save keeps the original review editable.
function stageMock(){
 const prior=state,dirty=[...changed]
 state={...state,v:{...state.v}}
 retainPracticeClocks(prior)
 return ()=>{
  state=prior;changed.clear()
  for(const key of dirty)changed.add(key)
 }
}
function endMockEditing(i){
 mockTasks[i].forEach((_,j)=>forgetEditorHistory(mockCodeKey(i,j)))
}
function discardFailure(t,stored){
 const problem=stale||passive?'The saved data or writer changed. Back up any separate edits here before reopening.':
  discardPending()?'Removal could not be verified. Retry discard to check the saved copy.':
  stored?'The saved draft or its edit log may still be in this browser. Restore local saving and retry.':'Local storage could not be checked. A saved copy may remain. Retry when storage is available.'
 modal('Attempt kept',stack('<p data-mock-dialog="'+t.id+'">Your draft for '+esc(DATA.exams[t.id].name)+' is still in this tab. '+problem+'</p>',
  line(!stale&&!passive?btn('confirmDiscard','Retry discard','primary','reset'):btn('latestCopy','Reopen saved data','quiet'),btn('backup','Recovery options','quiet'),btn('close','Keep attempt','text'))))
}
actions.discardMock=()=>{
 const t=state.timer
 if(!t||passive||!atMock(t))return
 if(expiredMock(t))return tickMock()
 if(stale||discardPending())return discardFailure(t)
 if(unconfirmedChange())return actions.backup()
 const hereOnly=!canPersist()&&tabOnlyMock(hasStoredMock(t.id))
 const message='Remove the '+(t.closed?'answers, review draft and timing':'draft answers and timing')+' for '+DATA.exams[t.id].name+' from '+(hereOnly?'this tab':'this browser’s saved practice')+'? Earlier reviews stay. Other open tabs and downloaded copies may still contain your answers.'
 modal('Discard this attempt?',stack('<p data-mock-dialog="'+t.id+'">'+esc(message)+'</p>',
  damaged?note('The unreadable original will stay in this browser.','warn'):hereOnly&&baseline===null?note('Any inaccessible local record will stay untouched.','warn'):'',
  line(btn('close','Keep attempt','primary'),btn('confirmDiscard',hereOnly?'Discard in this tab':'Discard','quiet'))))
}
actions.confirmDiscard=()=>{
 const t=state.timer
 if(!t||passive||!atMock(t))return
 if(expiredMock(t))return tickMock()
 const stored=hasStoredMock(t.id),hereOnly=!canPersist()&&!discardPending()&&tabOnlyMock(stored)
 const rollback=stageMock()
 clearAttempt(t.id)
 if(stale||!hereOnly&&!save(true,false,'discard')){
  rollback()
  return discardFailure(t,stored)
 }
 pausedWork.delete(t);stopWorker('');endMockEditing(t.id);go('mocks')
 if(hereOnly)toast(damaged?'Removed from this tab. The unreadable original is unchanged.':'Attempt removed from this tab.')
}
function reviewedRun(t,omitted){
 const id=t.id,fields=fieldsFor(id),scores=rubric(id).labels.map((_,j)=>+val('score.'+id+'.'+j))
 const run={id,scores,when:Date.now(),mode:modeFor(t),elapsed:t.elapsed,body:val('attempt.'+id),evidence:val('evidence.'+id).trim(),fields}
 // Canonical values are sufficient only on an exact match. Keep authored
 // whitespace and any other original representation in the snapshot.
 function omitCopy(key,value){if(fields[key]===value)delete fields[key]}
 omitCopy('attempt.'+id,run.body);omitCopy('evidence.'+id,run.evidence)
 scores.forEach((score,j)=>omitCopy('score.'+id+'.'+j,String(score)))
 for(const key of omitted){delete fields['prev.'+key];delete fields['hadhelp.'+key]}
 const old=mockResults(id,fields).flatMap((r,j)=>r?.historical?[j]:[])
 if(old.length)run.unverified=old
 return run
}
actions.saveMock=confirmed=>{
 const t=state.timer
 if(!t?.closed||passive||!atMock(t)||scoreGaps(t.id,true))return
 if(discardPending())return discardFailure(t)
 const omitted=[...document.querySelectorAll('[data-omit]:checked')].map(el=>el.dataset.omit)
 if(omitted.length&&confirmed!=='omit'){
  const names=omitted.map(k=>'Problem '+(k.endsWith('p1')?'B':'A')).join(' and ')
  return modal('Omit earlier code?',stack(note(names,'warn'),
   '<p>This review will leave out the selected earlier code and its help marker. Final code, results, other drafts and earlier reviews stay. Existing downloads and open tabs may retain copies.</p>',
   line(btn('close','Cancel','quiet'),btn('saveMock:omit','Omit and save review','primary'))))
 }
 if(unconfirmedChange()&&!omitted.length)return actions.backup()
 const id=t.id,run=reviewedRun(t,omitted)
 let rollback
 if(omitted.length){
  rollback=stageMock()
  state.runs=state.runs.slice();state.events=state.events.slice()
  if(state.milestones)state.milestones=JSON.parse(JSON.stringify(state.milestones))
 }
 state.runs.push(run)
 const review=assessRun(run)
 logEvent('mock'+id,'self',review.needsRepair?'miss':'pass',scoreText(id,run.scores))
 clearAttempt(id)
 if(rollback&&!save(true,false,'omit')){
  rollback()
  return modal('Review kept open',stack('<p>Saving without the earlier code could not be verified. Both your final and earlier drafts are still in this tab.</p>',
   line(btn('close','Return to review','primary'),btn('backup','Recovery options','quiet'))))
 }
 endMockEditing(id);go('history:'+(state.runs.length-1))
 if(!canPersist())toast(unconfirmedSave()||cleanupPending?storageProblem():'Review kept in this tab only. Back up before closing.')
}

// --- notebook.js ---
const pages=['role','base','daily','design','story','score','final']
const pageLabels=['Job fit','My baseline','Daily practice','System designs','Story bank','Rehearsal scores','Interview day']
function pageInfo(id){
 const name=id.replace(/\d+/g,''),i=pages.indexOf(name)
 const total=[1,1,30,6,8,1,1][i],idx=Number(id.slice(name.length))||1
 const fields=DATA.sheets[i][1]
 const title=[pageLabels[0],pageLabels[1],'Day '+idx+' · '+dayTitles[idx],'Design '+idx,'Story '+idx,pageLabels[5],pageLabels[6]][i]
 const options=Array.from({length:total},(_,j)=>name+(total>1?j+1:''))
 return {i,name,total,idx,title,fields,options}
}
const notebookPages=pages.flatMap((p,i)=>Array.from({length:[1,1,30,6,8,1,1][i]},(_,j)=>p+([2,3,4].includes(i)?j+1:'')))
routeTests.notebook=(b,c)=>c===undefined&&(b===undefined||notebookPages.includes(b))
const storyPrompts=[
 'What decision did you make, and what did someone else own?',
 'What alternative did you reject? What was the trade-off?',
 'What evidence shows the result? How reliable was the comparison?',
 'Where did you disagree, and whose evidence changed your mind?',
 'What surprised you, and what did you change afterward?',
 'Which stakeholder experienced the outcome directly?'
]
const designPrompts=[
 'What is the critical write, and what state survives a timeout?',
 'How would you recover after the slowest dependency fails?',
 'What do you measure at ingress and what does the customer see?',
 'What fails first at ten times this load?',
 'How do you make a retry safe across process restarts?'
]
function noteSize(id){
 return pageInfo(id).fields.filter((_,j)=>val('n.'+id+'.'+j).trim()).length
}
// Stored event excerpts count UTF-16 units. Keep a whole grapheme where
// supported and at least a whole code point elsewhere, including the marker.
const graphemes=typeof Intl.Segmenter==='function'?new Intl.Segmenter(undefined,{granularity:'grapheme'}):null
function excerpt(value,limit){
 if(value.length<=limit)return value
 let end=0,boundary=0
 for(const part of graphemes?graphemes.segment(value):value){
  const text=part.segment??part
  // Even with only a code-point iterator, back up past a joiner sequence.
  if(graphemes||value[end-1]!=='\u200d'&&!/[\u200d\p{M}\p{Emoji_Modifier}]/u.test(text))boundary=end
  if(end+text.length>=limit)break
  end+=text.length
 }
 return value.slice(0,boundary)+'…'
}
const titleLine=text=>text.trimStart().split(/[\r\n\u2028\u2029]/,1)[0].trimEnd()
const storyName=n=>'Story '+n+' · '+(excerpt(titleLine(val('n.story'+n+'.0')),36)||'Untitled')
const storyTitleHint='<small id="story-title-hint">Story lists show the first nonempty line. Put details below.</small>'
function storyGrid(){
 return '<div class="catalog">'+Array.from({length:8},(_,i)=>{
  const n=i+1,id='story'+n,title=storyName(n)
  const tags=storyTags(id),tag=tags.length?DATA.principles[tags[0]][0]+(tags.length>1?' · +'+(tags.length-1)+' more':''):''
  const {draft,attached,difference}=rehearsalDraft(n)
  const status=attached?'Rehearsed'+(difference?' · '+difference:''):draft?'Rehearsing':''
  return `<a href="#notebook:${id}" data-go="notebook:${id}" class="tile story-card"><span class="grow"><strong>${esc(title)}</strong><small>${noteSize(id)} of 9 answered${status?' · '+status:''}</small>${tag?'<small>'+esc(tag)+'</small>':''}</span>${icon('next',18)}</a>`
 }).join('')+'</div>'
}
function lastSheet(name){
 const id=val('notebook.last.'+name)
 return id.startsWith(name)&&notebookPages.includes(id)?id:''
}
inputs.push((el,k)=>{
 const lab=k.split('.')[1]
 if(k==='why.'+lab&&DATA.labs[lab]?.base){
  set('whyPrompt.'+lab,DATA.labs[lab].target)
  drop('whyRated.'+lab)
 }
 if(here()!=='notebook')return
 const id=view()[1]
 if(id?.startsWith('story')&&k==='n.'+id+'.0'){
  const picker=$('main').querySelector('select[data-jump]'),idx=pageInfo(id).idx
  const option=picker.options[idx-1],title=storyName(idx)
  if(option.textContent!==title){
   option.textContent=title
   updateJump(picker)
  }
 }
 if(!id||!/^(daily|design)\d+$/.test(id))return
 const {name,idx}=pageInfo(id)
 if(k.startsWith('n.'+id+'.')||k.startsWith('probeNote.'+id+'.')||k==='next.'+idx)set('notebook.last.'+name,id)
})
function notebook(){
 const selected=isDay(val('course.last'))?val('course.last'):1
 return heading('Private practice','Notebook','Capture real decisions and results. Omit confidential names, customer data and private interview questions.',line(btn('notesExport','Export notes','quiet','download'),btn('backup','Backup','quiet','save')))+
  stack('<section class="shelf"><h2>Worksheets</h2><div class="catalog">'+
  ['role','base',lastSheet('daily')||'daily'+selected,lastSheet('design')||'design1','score','final'].map((id,j)=>{
   const info=pageInfo(id),resume=lastSheet(info.name)?'Continue '+(info.name==='daily'?'Day ':'Design ')+info.idx+' · ':''
   return tile('notebook:'+id,pad(j+1),pageLabels[info.i],info.total===1?noteSize(id)+' of '+info.fields.length+' prompts answered':resume+info.total+' pages')
  }).join('')+'</div></section>', '<section class="shelf"><div class="between"><h2 id="storyBank" tabindex="-1">Your stories</h2>'+link('play:follow','Rehearse follow-ups','text','mic')+'</div><p>Build six to eight examples. Focus on the decision, the evidence and what you learned.</p>'+storyGrid()+'</section>',
  more('Practice notes and reflections','',false,'id="reflections"'),line(link('phone','Phone rehearsal','quiet','mic'),link('mocks','Mock history','quiet','mocks')))
}
function showNotebookTarget(el){
 if(!el)return
 el.focus({preventScroll:true})
 el.scrollIntoView({block:'start'})
}
function notebookDestination(route){go(route,'push',undefined,{focus:false})}
actions.storyBank=()=>{notebookDestination('notebook');showNotebookTarget($('storyBank'))}
const promptList=id=>id.startsWith('story')?storyPrompts:designPrompts
function savedProbe(id){
 const prompts=promptList(id),current=num('probe.'+id,prompts.length-1)
 const answer=i=>val('probeNote.'+id+'.'+i).trim()
 return answer(current)?current:prompts.findIndex((_,i)=>answer(i))
}
function designChooser(){
 const ids=pageInfo('design1').options
 const started=id=>noteSize(id)||savedProbe(id)>=0
 const recent=lastSheet('design')
 const resume=recent&&started(recent)?recent:ids.find(started)
 return (resume?link('notebook:'+resume,'Continue '+pageInfo(resume).title,'quiet','notebook'):'')+
  more('Choose a design worksheet',ids.map(id=>link('notebook:'+id,pageInfo(id).title+' · '+(started(id)?'In progress':'Blank'),'quiet')).join(''))
}
function savedPracticeLinks(id){
 const {name,title,idx}=pageInfo(id),story=name==='story'
 const {attached,draft,difference}=story?rehearsalDraft(idx):{}
 return (savedProbe(id)>=0?btn('savedProbe:'+id,title+' · Follow-up answer','text'):'')+
  (attached?btn('viewTranscript:'+id,title+' · Attached rehearsal','text'):'')+
  (draft&&(!attached||difference)?btn('resumeFollow:'+id,title+' · '+(difference||'Rehearsal draft'),'text'):'')+
  (story?storyContext(idx,true):'')
}
actions.savedProbe=id=>{
 const index=savedProbe(id)
 if(index<0)return
 set('probe.'+id,index)
 notebookDestination('notebook:'+id)
 showNotebookTarget($('probe-heading'))
}
actions.viewTranscript=id=>{
 if(id)notebookDestination('notebook:'+id)
 const details=$('attached-rehearsal')
 if(details){details.open=true;showNotebookTarget(details.querySelector('summary'))}
}
function storyTags(id){
 return [...new Set(val('tags.'+id).split(',').filter(x=>x!==''&&integer(+x,15)).map(Number))]
}
function principles(id){
 const selected=storyTags(id)
 return more('Tag Leadership Principles · '+selected.length,DATA.principles.map(([name,q,e],i)=>
  `<label class="lp"><input type="checkbox" data-tag="${i}" data-story="${id}" ${selected.includes(i)?'checked':''}><span><strong>${esc(name)}</strong><small>${esc(q)}</small></span></label>`).join(''))
}
document.addEventListener('change',e=>{
 const {tag,story}=e.target.dataset
 if(tag===undefined||!story)return
 const old=storyTags(story),next=e.target.checked?[...old,+tag]:old.filter(x=>x!==+tag)
 set('tags.'+story,[...new Set(next)].join(','))
 e.target.closest('details').querySelector('summary').textContent='Tag Leadership Principles · '+next.length
 save()
})
function testRecord(report,status,showHelp=false){
 const help=showHelp&&report?(report.assisted?' · With requested help':' · Without requested help'):''
 return resultSummary(report,status)+help+(report?.issue?'\n'+report.issue:'')
}
function placementEvidence(prior=false){
 const fields=placementAttempt(prior),report=resultFor('baseline',fields)
 const code=fields['code.baseline']??(report?initialCode('baseline'):'')
 const entries=[]
 if(code.trim())entries.push(['Python attempt',code])
 if(report||fields['runState.baseline']||code.trim()){
  entries.push(['Python tests',testRecord(report,fields['runState.baseline'],true)])
 }
 for(const [i,[type]] of placementPrompts.entries()){
  const result=fields['place.result'+i]
  if(['yes','no'].includes(result))entries.push([type+' · Self-review',result==='yes'?'I can do this':'Needs practice'])
 }
 return entries
}
function baselinePanel(){
 const report=resultFor('baseline'),source=val('code.baseline')
 const show=prior=>placementEvidence(prior).map(([title,text])=>'<h3>'+esc(title)+'</h3>'+codeBlock(text)).join('')
 const answers=(prior=false)=>placementPrompts.map(([type],i)=>{
  const prefix=prior?'place.prior.':''
  const entry=(key,label)=>prior?(val(prefix+key).trim()?'<h3>'+esc(label)+'</h3>'+codeBlock(val(prefix+key)):''):field(key,label,'',2)
  return (i?entry('place.note'+i,type+' baseline'):'')+entry('place.gap'+i,type+' · What to practice')
 }).join('')
 return panel(sectionHeading('Placement check','target'),link('place','Open placement check','primary'),show(false),
  source.trim()&&report?.checks.length&&!report.assisted&&!report.historical&&source!==val('n.base.1')?btn('copyPlacement','Copy Python to worksheet','quiet','notebook'):'',
  answers(),previousPlacement()?more('Previous placement',show(true)+answers(true)+btn('placePrevious','Restore previous placement','quiet','undo')):'')
}
actions.copyPlacement=()=>modal('Copy Python to your worksheet?',stack(
 '<p>Only use this code if you wrote and ran it without help.</p>',
 note('Worksheet question · '+DATA.sheets[1][1][1]),
 val('n.base.1')?note('This will replace your existing answer.','warn'):'',
 line(btn('close','Cancel'),btn('copyPlacementCode','Copy Python','primary','notebook'))))
actions.copyPlacementCode=()=>{
 set('n.base.1',val('code.baseline'))
 closeModal();render()
}
function extraSheet(id,info){
 const {name,idx}=info
 if(name==='story'||name==='design'){
  const list=promptList(id),j=num('probe.'+id,list.length-1)
  const {attached,draft,difference}=name==='story'?rehearsalDraft(idx):{}
  return panel(sectionHeading('Defend the decision','mic'),
   '<h3 id="probe-heading" tabindex="-1"><small>Question '+(j+1)+' of '+list.length+'</small> '+esc(list[j])+'</h3>',
   field('probeNote.'+id+'.'+j,'My answer','Evidence I can verify…'),
   line(btn('previousProbe:'+id,'Previous question','quiet','back'),btn('probe:'+id,'Next question','quiet','arrow')),
   name==='story'?line(btn('useStory:'+id,'Switch seats','text','mic'),draft&&(!attached||difference)?btn('resumeFollow:'+id,'Resume draft','quiet','arrow'):''):link('exam:2','Try a design mock','text','clock'),
   difference?note(difference==='Compare draft'?'A draft is missing a recorded question. Compare it with the attached copy.':'The draft differs from the attached rehearsal.'):'',
   attached?more('View attached rehearsal transcript',codeBlock(attached),false,'id="attached-rehearsal"'):'')
 }
 if(name==='daily'){
  const book=dayId(idx),sections=DATA.books[book].sections,at=num('pos.'+book,sections.length-1)
  return panel(sectionHeading('Day '+idx),'<h3>'+esc(DATA.days[idx].title)+'</h3>',field('next.'+idx,'Where I’ll resume','The next thing to try.',2),
   link('day:'+idx,'Open activity','primary','play'),link(sectionRoute(book,at),at?'Resume lesson · Section '+(at+1)+' · '+sections[at][0]:'Open lesson','quiet','course'),
   at?link(sectionRoute(book,0),'Open lesson overview','text'):'')
 }
 if(name==='base')return baselinePanel()
 if(name==='final')return panel(sectionHeading('Before you leave'),note(val('debrief.prompt')?'Day 30 · Committed prompt · '+val('debrief.prompt'):'What will you check first after the interview?'),btn('jumpDay:30:0','Update the Day 30 prompt','text','course'),...['Time zone and invitation','Camera, audio and editor','Backup connection and contact','Two questions for the team'].map((x,j)=>checkField('final.'+j,x)),link('phone','Practice the handoff','quiet','mic'))
 if(name==='score')return panel(sectionHeading('Reviewed attempts'),state.runs.length?attemptHistory():note('Save a mock review to see it here.'),link('mocks','Open mocks','primary'))
 return panel(sectionHeading('Role fit','target'),link('day:25','Match responsibilities to evidence','quiet','course'),link('book:references:0','Role references','quiet','search'))
}
function checkField(k,label){
 return `<label class="check-field"><input type="checkbox" data-field="${k}" ${flag(k)?'checked':''}><span>${esc(label)}</span></label>`
}
screens.notebook=id=>{
 if(!id)return notebook()
 const info=pageInfo(id),{name,fields,title,total,options}=info
 const switcher=total>1?`<label class="field">Switch page<select data-jump="1">${options.map(k=>`<option value="notebook:${k}" ${k===id?'selected':''}>${esc(name==='story'?storyName(pageInfo(k).idx):pageInfo(k).title)}</option>`).join('')}</select></label>`:''
 return heading('Notebook · '+pageLabels[info.i],title,resuming?noteSize(id)+' of '+fields.length+' prompts filled. '+(noteSize(id)===fields.length?'Review your evidence.':'Continue your notes below.'):'',link('notebook','Worksheets','quiet','back'))+
  '<div class="study-layout">'+panel(switcher,name==='story'?principles(id)+storyTitleHint:'',...fields.map((q,j)=>field('n.'+id+'.'+j,q,'',j===0?2:3)))+
  '<aside class="stack">'+extraSheet(id,info)+line(btn('notesExport','Export notes','quiet','download'),btn('backup','Backup','quiet','save'))+'</aside></div>'
}
hooks.push(()=>{
 if(here()!=='notebook')return
 for(const [key,id] of [['probeNote.','probe-heading'],['n.story','story-title-hint']]){
  const field=$('main').querySelector('[data-field^="'+key+'"]')
  if(field)field.setAttribute('aria-describedby',(id+' '+(field.getAttribute('aria-describedby')||'')).trim())
 }
})
function changeProbe(id,delta){
 const len=promptList(id).length
 set('probe.'+id,(num('probe.'+id,len-1)+delta+len)%len)
 render(false,true,{focus:false})
 showNotebookTarget($('probe-heading'))
}
actions.probe=id=>changeProbe(id,1)
actions.previousProbe=id=>changeProbe(id,-1)
actions.useStory=id=>{set('follow.story',+id.slice(5));set('follow.step',1);go('play:follow')}
actions.resumeFollow=id=>{
 set('follow.story',pageInfo(id).idx)
 set('follow.step',num(followKey('turn'),4,4)||1)
 set('follow.step',followStep())
 go('play:follow')
}
const phonePrompts=[
 ['Introduction',1,'Who do you build for? State your role, one contribution and why this problem interests you.'],
 ['Project overview',2,'Give the user, constraint, action and observed outcome. Identify your part in the team effort.'],
 ['Project deep dive',5,'Which alternative did you reject? What surprised you? How did you know your change helped?'],
 ['Explain a repair',10,'Solve a case aloud. Clarify the contract, state the invariant, test a boundary and name the cost.'],
 ['Interviewer questions',7,'Ask what the team owns and how it measures customer impact. Keep scheduling details in Interview day notes.']
]
screens.phone=()=>{
 const i=num('phone.step',5),p=phonePrompts[i]
 const nav=line(i?btn('phoneStep:-1','Previous','quiet','back'):'',i<5?btn('phoneStep:1',i===4?'Debrief':'Next cue','primary','arrow'):btn('phoneStep:-5','Rehearse again','quiet','reset'))
 const repair=i===3?stack('<small>Use your own case or a partner’s, or choose a Day 29 prompt. Use Back to return to Cue 4.</small>',
  line(...['Coding · Meeting windows','Graph · Relay hops','Design · Status freshness'].map((label,j)=>link('book:day-29:'+(j+1),label,'quiet','course')))):''
 const left=panel('<h2 id="phone-cue" tabindex="-1"><span class="eyebrow">'+icon('mic',16)+
  (i<5?'Cue '+(i+1)+' of 5 · '+p[1]+' min':'Debrief')+'</span>'+(i<5?p[0]:'What would you change?')+'</h2>',
  i<5?stack('<p>'+p[2]+'</p>',repair,i===4?btn('logistics','Interview day logistics','text','notebook'):'',
   '<small>Speak first. Beat Byte doesn’t record audio.</small>',field('phone.'+i,'My talking points','',6)):stack(
  field('phone.5','One strength, one repair and one follow-up'),link('notebook:final','Interview-day notes','primary','notebook')),nav)
 return heading('Day 29 · 25-minute practice','Phone rehearsal',resuming?(i<5?'Resume cue '+(i+1)+'. Say your answer aloud.':'Record one repair from your call.'):'Use your own experience. Follow the timing in your invitation for an actual call.',link('mocks','Mocks','quiet','back'))+
 '<div class="split">'+left+
 panel(sectionHeading('Five spoken segments','clock'),focusButtons(25,29),'<div class="stack" role="group" aria-label="Phone cues">'+phonePrompts.map(([name,min],j)=>btn('phoneStep:'+(j-i),min+' min · '+name,i===j?'selected question':'question',i===j?'mic':'',i===j?'aria-current="step"':'')).join('')+'</div>',link('book:day-29:4','Rehearsal guide','text','course'))+'</div>'
}
actions.phoneStep=d=>{
 set('phone.step',Math.min(5,Math.max(0,num('phone.step',5)+Number(d))))
 render(false,true,{focus:false})
 showNotebookTarget($('phone-cue'))
}
actions.logistics=()=>{
 notebookDestination('notebook:final')
 showNotebookTarget(document.querySelector('[data-field="n.final.0"]'))
}
actions.reviewPhone=()=>{set('phone.step',4);go('phone')}
function reflectionEntry(model,key,title){
 const text=model.v[key]
 const day=key.match(/^d(\d+)\.(answer|prior|(?:prior\.)?(?:why|alt))$/)
 if(day){
  const n=+day[1],slot=day[2],part=studyKey(slot),question=studyQuestion(n,slot,model)
  const solo=part==='answer',previous=slot.startsWith('prior')
  const marked=k=>model.v[dk(k,n)]==='1'
  const status=previous?'Previous response':solo?
   (marked('pass')||marked('wrong')?DATA.days[n].answers.length?'Checked':'Self-reviewed':'Draft'):
   marked(part+'Rated')?'Self-reviewed':'Draft'
  const phase=solo?'solo':part==='alt'?'fresh':'twist'
  const subject=question?title+' · '+dayTitles[n]+' · '+status:'Day '+n+' · Earlier response · '+dayTitles[n]
  const activity=solo?'Solo':part==='alt'?'Fresh example':'Twist'
  const label=question?'Open Day '+n+' · '+activity+(previous?' (current)':''):'Open Day '+n+' activity'
  return [subject,text,question,question?studyLink(n,phase,label,'text','arrow'):link('day:'+n,label,'text','arrow')]
 }
 const lab=key.match(/^(previous\.)?why\.([^.]+)$/)
 if(lab&&DATA.labs[lab[2]]?.base){
  const prefix=lab[1]||'',id=lab[2],target=DATA.labs[id].target
  const question=model.v[prefix+'whyPrompt.'+id]===target?target:''
  const status=prefix?'Previous explanation':model.v['whyRated.'+id]==='1'?'Self-reviewed':'Draft'
  return [(question?status:'Earlier response')+' · '+DATA.labs[id].title,text,question,link('lab:'+id,(prefix?'Open current ':'Open ')+labTitle(id),'text','arrow')]
 }
 return [title,text]
}
// Keep preview counts on the supplied record. Worksheet fields and Python
// drafts already have their own counts in the backup preview.
function reflections(model=state,includeRetests=true){
 const read=k=>Object.hasOwn(model.v,k)?model.v[k]:''
 const items=[
  ['sig.explain','Signal Run'],['sig.prior','Signal Run · previous explanation'],['black.explain','The Blackout'],['inbox.explain','Station Inbox'],
  ...followNotes(model),
  ['debrief.prompt','Interview day · Committed prompt'],
  ...['greedy','trie','capacity'].map(id=>['clinic.note.'+id,'Algorithm clinic · '+id]),
  ...[...phonePrompts,['Debrief']].map(([t],j)=>['phone.'+j,'Phone · '+t]),
  ...Object.keys(DATA.labs).map(id=>['why.'+id,DATA.labs[id].title])
 ]
 for(const prior of [false,true])for(const [i,[type]] of placementPrompts.entries()){
  const key=prior?'place.prior.place.':'place.',label=(prior?'Previous placement':'Placement')+' · '+type
  if(i)items.push([key+'note'+i,label+' baseline'])
  items.push([key+'gap'+i,label+' · What to practice'])
 }
 for(let n=1;n<=30;n++)for(const [k,t] of [['answer','Solo'],['prior','Solo'],['prior.why','Twist'],['prior.alt','Fresh example'],['why','Twist'],['alt','Fresh example'],['a.explain','Comparison'],['a.plan','Risk'],['a.update','Handoff'],['a.intro','Pitch'],['a.phone','Repair'],['a.debrief','Draft prompt']]){
  if(k==='a.debrief'&&read(dk(k,n))===read('debrief.prompt'))continue
  items.push([dk(k,n),'Day '+n+' · '+t])
 }
 for(const [k,x] of Object.entries(model.v)){
  if(!x.trim())continue
  const [group,id,j]=k.split('.')
  if(group==='previous'&&id==='why'&&Object.hasOwn(DATA.labs,j))items.push([k,'Previous explanation · '+DATA.labs[j].title])
  if(group==='probeNote'&&notebookPages.includes(id)){
   const prompts=id.startsWith('story')?storyPrompts:designPrompts
   items.push([k,pageInfo(id).title+' · '+(prompts[j]||'Follow-up')])
  }
  if(group==='rehearsal'&&notebookPages.includes(id))items.push([k,pageInfo(id).title+' · Rehearsal transcript'])
  if(includeRetests&&group==='repair'&&/^\d+$/.test(id)&&model.runs[id])items.push([k,retestLabel(+id,model)])
  if(includeRetests&&group==='retest'&&id==='draft'&&/^\d+$/.test(j)&&model.runs[j])items.push([k,retestLabel(+j,model,true)])
  if(group==='e')items.push([k,'Earlier self-assessment · '+(defaultAreas[id]||'Evidence')])
  if(group==='result'&&Object.hasOwn(DATA.labs,id))items.push([k,'Earlier self-report · '+DATA.labs[id].title])
  if(isDay(id)){
   if(group==='reason')items.push([k,'Day '+id+' · Explanation'])
   if(group==='next')items.push([k,'Day '+id+' · Resume here'])
   if(group==='twist'&&j==='note'&&x!==read(dk('why',id)))items.push([k,'Day '+id+' · Earlier note'])
  }
 }
 return items.filter(([k])=>read(k).trim()).map(([k,title])=>reflectionEntry(model,k,title)).concat(previousActivityNotes(model))
}
// Keep all answers in the native disclosure for Find and Back. Insert the
// bodies as literal text before scroll restoration, without parsing long notes.
hooks.push(()=>{
 const fold=$('reflections')?.querySelector('.fold')
 if(!fold)return
 const items=reflections(),links=new Set()
 fold.innerHTML=items.length?items.map(([title,,question,action])=>{
  // Several earlier responses can share one unversioned day. Give them one
  // link so Back can identify the exact control used to leave this list.
  const show=action&&!links.has(action)
  if(show)links.add(action)
  return '<h3>'+esc(title)+'</h3>'+(question?'<p>'+esc(question)+'</p><small>Your response</small>':'')+
   '<pre class="sample"><code></code></pre>'+(show?action:'')
 }).join(''):
  note('Your explanations from missions, labs, phone practice and daily challenges will appear here.')
 fold.querySelectorAll('pre code').forEach((el,i)=>{el.textContent=items[i][1]})
})
const allNotesScope='Readable notes include worksheets, stories, placement code, test summaries and errors, practice responses, retest notes and reviewed mock summaries, including work styles.'
const backupScope='Only a full JSON backup restores editable practice, including lab and mock source files, open attempts and complete test records.'
// Exact field keys only. The general export already includes the additional
// prompts in its reflections, independently of any open worksheet or fold.
function worksheetEntries(id,includeLogistics,single){
 const {name,idx,fields}=pageInfo(id)
 const entries=fields.map((label,j)=>[label,includeLogistics||id!=='final'||j?val('n.'+id+'.'+j):''])
 if(name==='story')entries.unshift(['Principles',storyTags(id).map(i=>DATA.principles[i][0]).join(', ')])
 if(single){
  if(name==='daily')entries.push(['Where I’ll resume',val('next.'+idx)])
  if(name==='story'||name==='design'){
   promptList(id).forEach((q,i)=>entries.push([q,val('probeNote.'+id+'.'+i)]))
  }
  if(name==='story')entries.push(['Attached rehearsal transcript',val('rehearsal.'+id)])
 }
 return entries.filter(([,text])=>text.trim())
}
function exportNotes(includeLogistics=false,sheet=''){
 const lines=['BEAT BYTE · PRIVATE NOTES',stamp(Date.now())]
 const add=(title,text)=>{if(text?.trim())lines.push('',title,text)}
 if(!sheet)lines.push(allNotesScope,backupScope,'Phone talking points are included. Free text may contain code and private details.')
 if(!sheet||sheet==='final')lines.push(includeLogistics?'Includes the Interview day logistics field.':'Interview day logistics field omitted.')
 for(const id of sheet?[sheet]:notebookPages){
  const entries=worksheetEntries(id,includeLogistics,!!sheet)
  if(entries.length||sheet)lines.push('','—— '+pageInfo(id).title+' ——')
  if(sheet&&!entries.length)lines.push('No written answers in this selection.')
  for(const [label,text] of entries)add(label,text)
 }
 if(sheet)return lines.join('\n')+'\n'
 lines.push('','—— Practice reflections ——')
 for(const prior of [false,true])for(const [label,text] of placementEvidence(prior))add((prior?'Previous placement':'Placement')+' · '+label,text)
 for(const [label,text,question] of reflections(state,false))add(label,question?question+'\nYour response\n'+text:text)
 for(const [id,lab] of Object.entries(DATA.labs)){
  const report=resultFor(id),status=val('runState.'+id)
  if(report||status)add('Lab tests · '+lab.title,testRecord(report,status,true))
 }
 for(const [index,r] of state.runs.entries()){
  const i=r.id
  lines.push('','—— Attempt '+(index+1)+' · '+DATA.exams[i].name+' · '+stamp(r.when)+' ——',r.mode+' · '+runDuration(r),'Self-review · '+scoreText(i,r.scores))
  rubric(i).labels.forEach((label,j)=>lines.push(label+' · '+r.scores[j]+'/'+rubric(i).max))
  lines.push('',rubric(i).target)
  add('Attempt',r.body);add('Evidence',r.evidence)
  mockResults(i,r.fields).forEach((result,j)=>{
   const status=r.fields['runState.'+mockCodeKey(i,j)]
   add('Automated · '+getSpec(mockTasks[i][j]).title,testRecord(result,status))
  })
  for(const [k,t] of Object.entries(r.fields))if(k.startsWith(mockPrefix(i))&&k!==mockPrefix(i)+'problem'){
   const suffix=k.slice(mockPrefix(i).length)
   add(mockFieldLabels[suffix]||'Notes',suffix==='design'?designParts(t).join(' → '):t)
  }
  const assessment=assessRun(r)
  add(assessment.needsRepair?'Original repair':'Next practice',assessment.reason)
  if(assessment.coach)add('Additional practice',assessment.coach)
  add(retestLabel(index),val('repair.'+index))
  add(retestLabel(index,state,true),val('retest.draft.'+index))
 }
 return lines.join('\n')+'\n'
}
function notesDialog(id,all){
 const sheet=all?'':id
 const option=(key,text,active)=>btn('notesScope:'+key,text,active?'selected':'quiet','','aria-pressed="'+active+'"')
 const scope=id?line(option('sheet','This worksheet · '+pageInfo(id).title,!all),option('all','All notes',all)):''
 const extra=sheet&&({story:'Principles, follow-up answers and the attached rehearsal transcript are included. Separate rehearsal drafts stay out.',
  design:'Follow-up answers are included.',daily:'Your resume note is included.'})[pageInfo(sheet).name]
 modal('Export private notes',stack(scope,
  sheet?'<p>Only this worksheet’s written answers. '+(extra||'')+'</p>':'<p>'+allNotesScope+'</p>',
  '<small>Keep the text file private. Free text may contain personal details or code.</small>',
  !sheet||sheet==='final'?'<label class="check-field"><input type="checkbox" id="include-logistics"><span>Include the Interview day invitation and logistics field</span></label>':'',
  sheet?'':stack('<small>Phone talking points are included. Check for private details even with this box off.</small>',btn('reviewPhone','Review phone talking points','text','mic')),
  line(btn('downloadNotes','Download notes','primary','download','data-notes-sheet="'+sheet+'"'),btn('close','Cancel')),
  sheet?'':stack('<small>'+backupScope+' Practice history can retain answer excerpts of up to 300 characters after edits.</small>',
   fullBackupNotice(),btn('backupExport','Save private JSON backup','quiet','download'))))
}
actions.notesExport=()=>{
 const id=here()==='notebook'&&!$('modal').open?view()[1]:''
 notesDialog(id,!id)
}
actions.notesScope=scope=>notesDialog(view()[1],scope==='all')
actions.downloadNotes=()=>{
 const sheet=$('modal').querySelector('[data-notes-sheet]')?.dataset.notesSheet
 if(sheet===undefined||sheet&&state.route!=='notebook:'+sheet)return
 download('Beat-Byte-'+(sheet||'notes')+'.txt',exportNotes(!!$('include-logistics')?.checked,sheet))
 closeModal()
}


// --- play.js ---
const missions={
 signal:['Signal Run','Graph search',signalBoard,'sig'],
 blackout:['The Blackout','Queue capacity',()=>blackoutBoard(),'black'],
 inbox:['Station Inbox','Idempotency',()=>inboxBoard(),'inbox'],
 follow:['The Follow-Up','Behavioral interview',()=>followBoard(),'follow']
}
const currentMission=()=>Object.hasOwn(missions,view()[1])?view()[1]:'signal'
// Use only when a deliberate action removes the control or changes seats.
// Otherwise preserve focus and scroll, including during frontier playback.
function missionMove(selector,saveMode=true){
 render(false,saveMode,{focus:false})
 const target=$('main').querySelector(selector)
 if(!target)return
 if(target.tabIndex<0)target.tabIndex=-1
 focusInView(target)
}
function missionChoices(label,html,short=false){
 return `<div class="mission-choices${short?' compact-choices':''}" role="group" aria-label="${esc(label)} · 3 choices">${html}</div>`
}
function showCorrection(){
 render()
 const notice=document.querySelector('.brief .notice')
 notice.scrollIntoView({block:'nearest'})
 const active=document.activeElement
 if(active.closest('.mission-choices')&&active.getBoundingClientRect().top<0){
  // At large type the choice and its feedback may not fit together.
  notice.tabIndex=-1
  focusInView(notice)
 }else announce(notice.textContent)
}
function gradeChoice(skill,helpKey,ok,detail,disclosed=false){
 const guided=flag(helpKey)||disclosed
 if(!ok||guided)set(helpKey,1)
 grade(skill,guided?'assisted':'independent',ok,detail)
}
const freshChoice=()=>btn('freshChoice','Try independently','text','reset')
actions.freshChoice=()=>{
 if(currentMission()==='blackout'&&[0,2].includes(queueState().s))drop('black.help','black.time','black.correct','black.prediction')
 else if(currentMission()==='inbox')drop('inbox.help','inbox.choice')
 else if(currentMission()==='signal'&&signalStep()===3)drop('sig.heapHelp','sig.heap')
 else return
 missionMove('.mission-choices button')
 announce('Fresh attempt. Answer without help.')
}
function missionList(){
 return `<section class="mission-list"><div class="between"><h2>Missions</h2>${btn('practice','Practice modes','text','clock')}</div><div class="mission-grid">${Object.entries(missions).map(([id,[name,topic,fn,k]],i)=>`<a href="#play:${id}" class="mission ${id}" data-go="play:${id}" ${id===currentMission()?'aria-current="step"':''}><span class="emblem">${asset(id==='signal'?'satellite.svg':id+'.svg','mission-icon')}</span><div><strong>${name}</strong><small>${topic}</small></div>${id===currentMission()?'<i class="active-dot"></i>':''}</a>`).join('')}</div></section>`
}
screens.play=()=>{
 const id=currentMission(),[name,topic,board,key]=missions[id]
 set('mission',id)
 const idx=Object.keys(missions).indexOf(id)
 const recap=resuming&&(num(key+'.step')||id==='signal'&&(pathNow().length>1||val('sig.feedback')||flag('sig.hint'))||
  id==='blackout'&&queueState().elapsed||id==='follow'&&followIds().length)
 return `<div class="mission-title"><div>${eyebrow('Mission '+pad(idx+1)+' / '+topic,'orbit')}<h1 tabindex="-1">${name}</h1></div>
 ${line(btn('restartMission','Restart','quiet','reset'),btn('missionPicker','Missions','quiet','grid'))}</div>
 ${recap?`<p class="recap">${esc(missionRecap(id))}</p>`:''}
 ${board()}${missionList()}`
}
function missionRecap(id){
 if(id==='signal'){
  const s=signalStep(),p=pathNow()
  if(s===6)return state.reviews.signalExplain?.miss?'Flight complete. Rehearse your explanation or try the code challenge.':'Flight complete. Try the code challenge.'
  if(s===2){
   const f=frontier()
   const next=flag('sig.seen0')&&flag('sig.seen1')?'Fix the heap.':f.index===f.frames.length-1?'Switch searches.':'Advance the search.'
   return (f.weighted?'Dijkstra':'BFS')+' · frontier frame '+(f.index+1)+'. '+next
  }
  if(s===3)return val('sig.heap')==='1'?'Heap fixed. Try the new delays.':'Compare the heap operations.'
  if(s===5)return spaced(p)+'. '+(signalCompared()?'Rate your explanation.':'Explain your stopping rule.')
  const next=routeWon(s,p)?['Reveal the delays.','Compare searches.','','','Explain your route.'][s]:
   p.endsWith('F')?terminalTip:'Choose your next satellite.'
  return spaced(p)+'. '+next
 }
 if(id==='blackout'){
  const {s,elapsed,t,result,won}=queueState()
  if(s===4)return 'Recovery complete. Defend your staffing choice.'
  const next=s%2===0?(elapsed?s===0?'Try staffing the recovery.':'Try to keep the deadline.':s===0?'Predict the backlog.':'Predict the drain time.'):
    won?s===1?'Double the arrivals.':'Defend the plan.':elapsed>=t?'Adjust the worker count.':'Advance time.'
  return fmt(result.left)+' waiting at '+elapsed+' s. '+next
 }
 if(id==='inbox'){
  const {s,event,rows,done}=inboxTurn()
  if(!s)return 'Resend report A/4.'
  if(s===7)return 'Your rows survived the simulated restart. Explain the write guarantee.'
  const prompt=s===6?done?'Defend the design.':'Choose the latest A report.':
   done?s===5?'Restart the service.':'Deliver the next report.':'Decide how to handle '+event[0]+'/'+event[1]+'.'
  return (done&&event?committedThrough(s).length:rows.length)+' committed. '+prompt
 }
 const seat=followStep(),asked=followIds()
 if(!seat)return asked.length+' asked. '+(asked.includes('0')&&asked.includes('1')?'Switch seats.':'Ask another follow-up.')
 return 'Story '+storySlot()+'. '+['','Describe your decision.','Defend your choice.','Support the result.','Review your evidence.'][seat]
}
actions.missionPicker=()=>modal('Choose a mission',stack(
 ...Object.entries(missions).map(([id,m],i)=>tile('play:'+id,pad(i+1),m[0],m[1])),
 btn('practice:missions','Interview practice · 2 minutes to a full mock','text','clock')),'missionPicker')
actions.restartMission=()=>modal('Restart '+missions[currentMission()][0]+'?',stack('<p>Clear the current moves. Keep your drafts, explanations and past results.</p>',line(btn('confirmRestart','Start over','primary','reset'),btn('close','Keep playing'))))
const missionMoves={
 sig:['step','path','hint','feedback','won0','won1','won4','weighted','frame','frame0','frame1','seen0','seen1','heap','heapHelp','compare','retry'],
 black:['step','workers','time','correct','help','prediction'],
 inbox:['step','choice','help'],
 follow:['step','asked']
}
actions.confirmRestart=()=>{
 const prefix=missions[currentMission()][3]
 for(const move of missionMoves[prefix])drop(prefix+'.'+move)
 stopAnimation();expanded=false;closeModal();resuming=false;render(true)
}


// --- practice.js ---
const readableTime=ms=>{
 const t=Math.max(0,Math.ceil(ms/1000))
 return pad(Math.floor(t/60))+':'+pad(t%60)
}
const firstUnfinished=()=>Array.from({length:30},(_,i)=>i+1).find(i=>!flag(dk('complete',i)))||1
const topicSelect=(dest,current)=>`<label class="field">Choose a topic<select data-jump="1">${dayTitles.slice(1).map((t,i)=>`<option value="${dest}:${i+1}" ${Number(current)===i+1?'selected':''}>Day ${i+1} · ${t}</option>`).join('')}</select></label>`
function topicDay(route){
 const [section,n]=route.split(':')
 return ['quick','session','day'].includes(section)&&isDay(n)?+n:0
}
navHooks.push(next=>{
 const day=topicDay(next)||topicDay(state.route)
 if(day)set('practice.topic',day)
})
const chosenDay=()=>topicDay(state.route)||num('practice.topic',30)||num('course.last',30)
// A visit updates the resume link, never the explicitly adopted sequence.
function studyPlan(evidence=studyEvidence()){
 const start=num('course.start',30)
 if(!start)return null
 const untried=n=>!evidence.solved.has('day'+n)
 const days=dayTitles.map((_,n)=>n).slice(1)
 const earlier=days.find(n=>n<start&&untried(n))||0
 return {start,next:days.find(n=>n>=start&&untried(n))||earlier,earlier}
}
function planCard(){
 const plan=studyPlan()
 if(!plan)return ''
 const {start,next,earlier}=plan,t=state.timer
 const repair=newestRepair(),due=studyReviews().find(x=>x.r.due<=Date.now())
 const priority=t?link('exam:'+t.id,mockAction(t)+' · Mock '+pad(t.id+1),'primary','clock','data-mock-action="'+t.id+'"'):
  focusLeft()?link(focusRoute(),'Continue '+focusOwner(),'primary','clock'):
  repair||due?link('readiness',repair?'Review the mock repair':'Review due practice','primary','target'):''
 return panel(eyebrow('Study plan · From Day '+start,'course'),line(priority,
  next?link('day:'+next,'Next · Day '+next+' · '+dayTitles[next],priority?'quiet':'primary','arrow'):
   link('readiness','Practice evidence for all 30 days','quiet','target'),
  earlier&&earlier!==next?link('day:'+earlier,'Earlier gap · Day '+earlier,'quiet','course'):'',
  btn('releasePlan','Stop following this plan','text')))
}
actions.adoptStart=n=>{
 if(!isDay(n)||+n!==placementDay())return
 set('course.start',n);go('day:'+n)
}
actions.releasePlan=()=>{drop('course.start');render()}
actions.practice=()=>{
 const placement=placementDay(),repair=newestRepair(),due=studyReviews().find(x=>x.r.due<=Date.now())
 const plan=studyPlan(),t=state.timer
 const urgent=(focusLeft()&&focusDay())||(repair&&DATA.exams[repair.run.id].day)||due?.info.day
 const id=(plan?urgent||plan.next:chosenDay()||urgent)||placement||firstUnfinished()
 modal('Choose your practice',stack(link('book:start:1','Your first 15 minutes','text','course'),
  plan&&t?link('exam:'+t.id,mockAction(t)+' · Mock '+pad(t.id+1),'primary','clock','data-mock-action="'+t.id+'"'):'',
  tile('place','01','Placement check',placement?'Self-reported starting point · Day '+placement:'Three tasks to choose a starting point'),
  btn('beginner','Start with Python','question','course'),
  plan&&plan.earlier&&plan.earlier!==id?link('day:'+plan.earlier,'Earlier gap · Day '+plan.earlier,'text','course'):'',
  tile('quick:'+id,'02','Two-minute check','Day '+id+' · One prediction and a twist'),
  tile('session:'+id,'15','15-minute session','Day '+id+' · Recall, try, then explain'),
  tile('mocks','↗','Full interview practice','Nine scenarios including a four-round loop'),
  tile('phone','25','Phone rehearsal','Five spoken segments'),link('readiness','See recommended repairs','text','arrow')),'practice')
}
actions.beginner=()=>modal('Beginner path',stack('<p>Start with one prediction. Each day has a guided activity, a worked example and an independent attempt. Stop after any step.</p>',
 ...[1,2,3,4,5,6,7].map(n=>tile('day:'+n,pad(n),DATA.days[n].title,dayTitles[n])),link('book:day-01:1','First time using Python?','text','course')))
routeTests.quick=routeTests.session=(b,c)=>isDay(b)&&c===undefined
function quickStatus(n){
 const choice=val('quickTry.'+n),review=state.reviews['quick'+n]
 if(!choice)return val('quick.'+n)||review?'reset':'new'
 if(choice!==String(DATA.quick[n-1][2]))return 'miss'
 return review?.assisted?'corrected':'pass'
}
function predictionPlan(n){
 const status=quickStatus(n)
 return {
  new:'Start with a prediction.',
  reset:val('quick.'+n)?'Solved earlier. Try a new prediction.':'Try a new prediction.',
  miss:'Your last prediction missed. Try the smaller case.',
  corrected:'Corrected with help. Try again without help.',
  pass:'Prediction complete. Open the challenge.'
 }[status]
}
screens.quick=b=>{
 const n=+b,[q,opts,a,why]=DATA.quick[n-1],choice=val('quickTry.'+n),won=String(a)===choice,miss=choice!==''&&!won
 return heading('Two-minute practice · Day '+n,dayTitles[n],resuming?(won&&quickStatus(n)==='pass'?'You solved this check. Explain what changes in the twist.':predictionPlan(n)):'' ,btn('practice','Practice modes','quiet','clock'))+
 '<div class="split">'+panel(eyebrow('Predict','target'),'<h2 id="prediction">'+esc(q)+'</h2>',
 '<div class="stack" role="group" aria-labelledby="prediction">'+opts.map((name,i)=>{
  const selected=choice===String(i)
  return btn('quickAnswer:'+i,name,'question '+(selected?won?'right':'wrong':''),selected?won?'check':'close':'',`aria-pressed="${selected}" ${won?'disabled':''}`)
 }).join('')+'</div>',
 won?note((quickStatus(n)==='corrected'?'Corrected with help. ':'Correct. ')+why,'yes'):miss?note('Try a smaller case. '+studyHint(n,'quick'),'warn'):'',
 won?line(btn('jumpDay:'+n+':3','Explain the twist','primary','mic','id="after-check" data-focus-next'),btn('quickReset','Retry','quiet','reset')):'')+
 panel(eyebrow('Practice time','clock'),'<p>One problem is a complete session. The timer is optional and never submits work.</p>',
 focusButtons(2,n),topicSelect('quick',n),link('day:'+n,'Full Day '+n+' activity','quiet','course'))+'</div>'
}
actions.quickAnswer=i=>{
 const n=dn(),a=DATA.quick[n-1],ok=+i===a[2],prior=val('quickTry.'+n)
 set('quickTry.'+n,i)
 if(ok)set('quick.'+n,'yes')
 grade('quick'+n,prior?'assisted':'independent',ok,a[1][+i])
 render();announce(ok?(prior?'Corrected with help. ':'Correct. ')+a[3]:studyHint(n,'quick'))
}
actions.quickReset=()=>{drop('quickTry.'+dn());render()}
actions.jumpDay=(id,phase)=>go('day:'+id,'push',undefined,{phase:+phase})
// The wall deadline counts time in the background. If the wall clock moves
// backwards, a running page can only lose time from the last observation.
const practiceClocks=new WeakMap()
// Removing a mock keeps this tab's optional clocks. A full profile restore
// starts with the restored deadlines instead.
function retainPracticeClocks(prior){
 if(practiceClocks.has(prior))practiceClocks.set(state,practiceClocks.get(prior))
}
function activeClocks(){
 if(!practiceClocks.has(state))practiceClocks.set(state,{})
 return practiceClocks.get(state)
}
const practiceBound=key=>key==='pitch'?dk('a.bound',29):'focus.bound'
function practiceClock(key,end,duration){
 let clock=activeClocks()[key]
 const wall=end-Date.now(),at=performance.now()
 if(!clock||clock.end!==end){
  const [deadline,saved]=val(practiceBound(key)).split(' ').map(Number)
  const limit=deadline===end&&integer(saved,duration)?saved:duration
  const left=Math.max(0,Math.min(limit,wall))
  clock={end,at,left,started:left>0,notify:left>0}
  activeClocks()[key]=clock
 }else{
  clock.left=Math.max(0,Math.min(wall,clock.left-Math.max(0,at-clock.at)))
  clock.at=at
 }
 return clock
}
const focusMinutes=()=>num('focus.minutes',25)
const focusDay=()=>Math.max(1,num('focus.day',30,1))
const focusClock=()=>practiceClock('focus',num('focus.end',8.64e15),focusMinutes()*60000)
const focusLeft=()=>focusMinutes()?focusClock().left:0
// The pagehide handler invokes this before interrupting an open mock. That
// checkpoint includes these bounds even when the mock is paused. A matching
// deadline prevents an older build's restart from reusing a stale bound.
function checkpointPractice(){
 if(!practiceClocks.has(state)||!canPersist())return
 let updated=false
 for(const key of ['focus','pitch']){
  if(key==='pitch'&&num(dk('a.talk',29),2)!==1)continue
  const endKey=key==='pitch'?dk('a.end',29):'focus.end'
  const clock=activeClocks()[key]
  if(!clock?.started||clock.end!==num(endKey,8.64e15))continue
  const duration=key==='pitch'?60000:focusMinutes()*60000
  const left=practiceClock(key,clock.end,duration).left
  const field=practiceBound(key),bound=clock.end+' '+Math.floor(left)
  if(bound!==val(field)){set(field,bound);updated=true}
 }
 if(updated&&(!state.timer||state.timer.closed))saveFields()
}
const focusOwner=()=>focusMinutes()===25?'Phone rehearsal':(focusMinutes()===15?'Session':'Quick check')+' · Day '+focusDay()
const focusRoute=()=>focusMinutes()===25?'phone':(focusMinutes()===15?'session:':'quick:')+focusDay()
const restartTimerLabel=()=>'Restart '+focusMinutes()+'-minute timer · '+focusOwner()
function focusButtons(min,n){
 const active=focusMinutes(),same=min===active&&n===focusDay()
 const name='Start '+min+'-minute practice timer'
 const start=btn('focus:'+min+':'+n,name+(active?' · '+(min===25?'Phone rehearsal':'Day '+n):''),'quiet','clock','id="practice-start"')
 if(!active)return start
 const restart=same?btn('focus:'+min+':'+n,restartTimerLabel(),'quiet','clock','data-restart disabled'):start
 return line(btn('endFocus','End practice timer','quiet','stop','id="practice-end"'),restart)
}
actions.focus=(mins,id)=>{
 const global=!!(actionOrigin||document.activeElement).closest('#focus-pace')
 delete activeClocks().focus
 drop('focus.bound')
 set('focus.minutes',mins);set('focus.day',id)
 set('focus.end',Date.now()+Number(mins)*60000)
 render(false,true,{focus:false})
 focusInView(!global&&$('practice-end')||$('pace-stop'))
}
actions.endFocus=()=>{
 delete activeClocks().focus
 drop('focus.minutes','focus.end','focus.day','focus.bound')
 render(false,true,{focus:false})
 focusInView($('practice-start')||$('main').querySelector('h1'))
}
function practiceTick(rendering=false){
 const messages=[]
 let adjusted=false
 function paint(el,clock,text,name){
  if(el.textContent!==text)el.textContent=text
  if(!clock.left&&clock.notify){
   clock.notify=false
   // If monotonic time ran out before the stored wall deadline, keep this
   // clock finished across reload. Ordinary visual ticks never save.
   if(clock.end>Date.now()){
    set(el.id==='pitch'?dk('a.end',29):'focus.end',0)
    adjusted=true
   }
   messages.push(name+' · Time reached. You can keep working.')
  }
 }
 const pace=$('pace'),pitch=$('pitch')
 if(pace){
  const clock=focusClock()
  paint(pace,clock,clock.left?readableTime(clock.left):'Time reached',focusOwner())
  if(!clock.left)for(const btn of document.querySelectorAll('[data-restart]:disabled'))btn.disabled=false
 }
 if(pitch){
  const clock=practiceClock('pitch',an('end',8.64e15),60000)
  paint(pitch,clock,Math.ceil(clock.left/1000)+' s','Day 29 pitch')
 }
 if(adjusted&&!rendering)saveFields()
 if(messages.length)announce(messages.join(' '))
}
hooks.push(()=>{
 const m=focusMinutes()
 if(m){
  const restart=document.querySelector('[data-restart]')?'':ib('focus:'+m+':'+focusDay(),restartTimerLabel(),'reset','','data-restart disabled')
  const bar=`<div id="focus-pace" class="pace" role="group" aria-label="Practice timer"><div class="practice-clock">${link(focusRoute(),focusOwner(),'text','clock')}<span class="mono" id="pace" role="timer" aria-label="Practice time left"></span></div>${restart}${ib('endFocus','End practice timer','close','','id="pace-stop"')}</div>`
  if($('mock-pace'))$('mock-pace').insertAdjacentHTML('afterend',bar)
  else $('main').insertAdjacentHTML('afterbegin',bar)
 }
 practiceTick(true)
})
timers.push(practiceTick)
timerActive.push(()=>!!($('pace')&&activeClocks().focus?.notify||$('pitch')&&activeClocks().pitch?.notify))
screens.session=b=>{
 const n=+b,d=DATA.days[n],next=val('next.'+n).trim()
 return heading('Focused practice · Day '+n,'15 minutes on '+dayTitles[n],resuming?predictionPlan(n)+(next?' Your next step · '+excerpt(next,120):''):'Stop after any activity. Return to your notes from the Notebook.',btn('practice','Change mode','quiet','clock'))+
 '<div class="split">'+panel(eyebrow('Your plan','clock'),
  tile('quick:'+n,'2m','Retrieve one idea',predictionPlan(n)),
  btn('jumpDay:'+n+':0','8 min · '+d.title,'question','play'),
  btn('jumpDay:'+n+':3','5 min · Explain the changed rule','question','mic'),
  focusButtons(15,n))+
  panel(eyebrow('Choose your focus','target'),topicSelect('session',n),field('next.'+n,'Where I’ll resume','One sentence to bring the idea back.'),link('readiness','Review evidence','text','arrow'))+'</div>'
}
const placementPrompts=[
 ['Python','Write below_ten(values). Count readings strictly below 10. What should an empty list return?','Start a counter at zero. For each value, increment only if it is less than 10. For [8, 10, 3] return 2. For [] return 0.'],
 ['Design','A client retries a write after a timeout. How could a duplicate happen, and what must protect the effect?','A write may have committed before its response vanished. Store a stable ID and the effect atomically. On replay compare the original payload before acknowledging.'],
 ['Story','Tell a 90-second story about a real decision. Who was affected? What evidence showed the result? Capture a brief outline.','Check for a personal choice and rationale, named contributions from others and a real, verifiable result. State unknowns plainly.']
]
function placementDay(){
 if(num('place.index',3)!==3||!placementPrompts.every((_,j)=>['yes','no'].includes(val('place.result'+j))))return 0
 return [1,17,22].find((n,j)=>val('place.result'+j)!=='yes')||7
}
// A retake swaps one bounded, independent copy. Report chunks keep older v2
// readers within the normal 40,000-character field limit for non-check keys.
const placementKeys=['place.index','place.note1','place.note2',
 ...placementPrompts.flatMap((_,i)=>['place.seen'+i,'place.result'+i,'place.gap'+i]),
 ...['code','prev','hadhelp','help','hint','show','runState','recalled','hadRecall'].map(k=>k+'.baseline')]
const priorReportKeys=Array.from({length:4},(_,i)=>'place.prior.report.'+i)
const previousPlacement=()=>flag('place.prior.exists')
function placementAttempt(prior=false){
 const prefix=prior?'place.prior.':'',fields={}
 for(const key of placementKeys)if(Object.hasOwn(state.v,prefix+key))fields[key]=val(prefix+key)
 // A fresh-attempt marker alone is not a placement to displace.
 if(Object.keys(fields).length===1&&fields['recalled.baseline']==='0')delete fields['recalled.baseline']
 const report=prior?priorReportKeys.map(k=>val(k)).join(''):val('check.baseline')
 if(report&&wellFormedReport('baseline',report))fields['check.baseline']=report
 return fields
}
function changePlacement(restore){
 forgetPositions('place');forgetEditorHistory('baseline')
 if(placementKeys.includes(val('resume.key')))drop('resume.page','resume.key','resume.at')
 stopWorker('')
 const current=placementAttempt(),next=restore?placementAttempt(true):{}
 if(restore||Object.keys(current).length){
  drop('place.prior.exists',...placementKeys.map(k=>'place.prior.'+k),...priorReportKeys)
  if(Object.keys(current).length)set('place.prior.exists',1)
  for(const key of placementKeys)if(Object.hasOwn(current,key))set('place.prior.'+key,current[key])
  const report=current['check.baseline']||''
  for(let i=0;i<report.length;i+=40000)set(priorReportKeys[i/40000],report.slice(i,i+40000))
 }
 drop(...placementKeys,'check.baseline','place.review')
 if(!restore)set('recalled.baseline',0)
 for(const [k,value] of Object.entries(next))set(k,value)
 go('place')
}
function placementMockOffer(){
 const active=state.timer?.id===0
 const repeated=!!lastRun(0)
 return stack(link('exam:0',active?'Mock 01 · '+mockAction(state.timer):'Preview Mock 01 · 35 minutes','quiet','clock',active?'data-mock-action="0"':''),
  '<small>'+(repeated?'This repeats your earlier packet. ':'')+'Mock 01 shares the Day 7 window problem.'+(active?'':' Previewing it starts no clock.')+'</small>')
}
function placementNeedsRepair(){
 const review=state.reviews.labbaseline
 if(review)return !!(review.miss||review.assisted)
 const report=resultFor('baseline')
 return !!report&&!report.historical&&(report.assisted||report.issue!==''||report.passed<report.total)
}
function placementResult(key){
 const r=resultFor(key),status=val('runState.'+key)
 const boundary=r&&!r.historical&&r.checks.some(c=>!c.ok&&c.label==='boundary')
 return (r&&status?resultSummary(null,status)+'. ':'')+resultSummary(r,status)+
  (r&&!r.historical?(r.assisted?' · With help':' · Without recorded help'):'')+
  (boundary?'. The check at exactly 10 failed.':'')
}
function placementRepair(){
 const key='repairBaseline'
 const started=['code','check','runState'].some(k=>Object.hasOwn(state.v,k+'.'+key))
 const repair=placementNeedsRepair()
 return stack(started?note('Python practice · '+placementResult(key)):'',
  repair?'<p>Pass all checks without help on a fresh draft to clear this repair.</p>':'',
  link('place:repair',started?'Open Python practice':'Practice Python only',repair?'primary':'quiet','lab'))
}
function placementPractice(){
 const [type,q]=placementPrompts[0]
 const solved=flag('recalled.repairBaseline')
 return heading('Placement · '+type,'Practice the function','Use a separate draft. Your original placement answers, tests and ratings stay intact.',link('place','Placement check','quiet','back'))+
  panel('<h2>'+esc(q)+'</h2>',
   solved?stack(note('This attempt already passed. Rechecking it verifies your work. Start fresh to '+(placementNeedsRepair()?'clear the current repair.':'practice from memory.')),
    btn('freshPlacementPractice','Start a fresh draft','quiet','reset')):'',
   editor('baseline','repairBaseline',6),
   line(link('place','Back to placement','quiet','back'),link('readiness','Review progress','quiet','target')))
}
actions.freshPlacementPractice=()=>actions.drafts('baseline','repairBaseline')
function placementControls(){
 return line(Object.keys(placementAttempt()).length?btn('placeReset','Retake','quiet','reset'):'',
  previousPlacement()?btn('placePrevious','Restore previous placement','text','undo'):'')
}
const placementRating=i=>val('place.result'+i)==='yes'?'I can do this':'Needs practice'
const ratingTask=()=>num('place.review',2,3)
const placementTask=()=>Math.min(num('place.index',3),ratingTask())
routeTests.place=(b,c)=>(b===undefined||b==='repair')&&c===undefined
screens.place=mode=>{
 if(mode==='repair')return placementPractice()
 const i=placementTask(),ideal=placementDay()
 if(i===3){
  const reason={1:'You marked Python for practice. Start with boundaries and a runnable function.',17:'You marked Design for practice. Rehearse a lost reply and an atomic replay rule.',22:'You marked Story for practice. Find evidence for a personal decision before rehearsing.',7:'You rated all three tasks positively. Choose a timed problem before reading the worked loop, or start with guided practice.'}[ideal]
  const ratings=placementPrompts.map(([type],j)=>btn('reviewRating:'+j,type+' · '+placementRating(j),'question','target')).join('')
  const start=num('course.start',30)
  return heading('Placement check · Self-review',ideal?'Start with Day '+ideal:'Placement incomplete')+
   '<div class="split">'+panel(note(reason||'Retake the check to rate all three tasks.'),
    ideal===7?placementMockOffer():'',
    ideal?line(btn('adoptStart:'+ideal,start===ideal?'Continue from Day '+ideal:'Start my plan at Day '+ideal,'primary','course'),
     link('day:'+ideal,'Open Day '+ideal,'quiet','arrow')):'',
    ideal?'<small>'+(start?'Current plan starts at Day '+start+'. ':'')+'Opening a day leaves your plan unchanged.</small>':'',
    ideal?more('Review ratings',ratings):'',link('notebook:base','Baseline notes','quiet','notebook'),placementControls())+
   panel(eyebrow('Python · Original test','lab'),note(placementResult('baseline')),
    '<small>Automated checks are separate from your self-rating.</small>',placementRepair())+'</div>'
 }
 const [type,q,review]=placementPrompts[i],seen=flag('place.seen'+i),editing=i<num('place.index',3)
 const start=panel('<h2>'+esc(q)+'</h2>',
  editing?note('Current rating · '+placementRating(i)+'. Cancel keeps that rating. Any help you open stays with this attempt.'):
   '<p>This records your self-rating. '+(i?'Writing an answer is optional.':'Coding and tests are optional.')+'</p>',
  seen||editing?'':line(btn('placeNext:no','Needs practice · '+(i===2?'see my starting day':'next question'),'quiet','arrow')),
  editing?btn('cancelRating','Cancel rating change','quiet','back'):i?btn('reviewRating:'+(i-1),'Previous task','text','back'):'')
 const compare=panel(eyebrow('Self-review','target'),
  seen?note(review):'<p>'+(i?'Compare when you’re ready to rate your answer.':'Opening the answer marks further tests on this attempt as assisted. Earlier test results stay unchanged.')+'</p>',
  seen?line(btn('placeNext:yes',editing?'Save · I can do this':'I can do this','primary','check','id="place-rating" data-focus-next'),btn('placeNext:no',editing?'Save · Needs practice':'Needs practice')):line(btn('showPlacement','Compare with answer','primary','course')),
  editing?(val('place.gap'+i).trim()?codeBlock(val('place.gap'+i)):''):field('place.gap'+i,'What to practice · '+type,'Capture one gap for later.',2),
  '<small>Self-review and automated test results stay separate.</small>')
 const answer=editing?
  panel(eyebrow('Saved answer'),codeBlock(val(i?'place.note'+i:'code.baseline')||'No written response.'),
   i?'':note(placementResult('baseline')),i?'':showResults('baseline',true)):
  i?panel(field('place.note'+i,'My answer','Try without hints.',6)):editor('baseline','baseline',6)
 return heading((editing?'Review rating':'Placement check')+' · '+(i+1)+' / 3',type,resuming?(seen?'You opened the comparison. Rate your answer.':'Continue the '+type+' baseline below.'):'This check suggests a starting point. You can choose any topic.')+
  '<div class="split">'+stack(start,answer)+
  stack(compare,placementControls())+'</div>'
}
actions.reviewRating=i=>{
 if(!/^[012]$/.test(i)||+i>=num('place.index',3))return
 set('place.review',i);stopWorker('');render(true)
}
actions.cancelRating=()=>{drop('place.review');stopWorker('');render(true)}
actions.showPlacement=()=>{
 const i=placementTask()
 set('place.seen'+i,1)
 if(!i)set('help.baseline',1)
 render();announce(placementPrompts[i][2])
}
actions.placeNext=x=>{
 const i=placementTask()
 if(i>=3||x==='yes'&&!flag('place.seen'+i))return
 set('place.result'+i,x)
 if(i===num('place.index',3))set('place.index',i+1)
 drop('place.review');stopWorker('');render(true)
}
actions.placeReset=()=>{
 const displaced=previousPlacement()&&Object.keys(placementAttempt()).length>0
 const draft=val('place.prior.prev.baseline').trim()
 modal('Retake placement?',stack(
  '<p>Start all three tasks again with no answers, comparisons or test results showing. Your worksheet, study plan and practice history stay intact.</p>',
  displaced?note('Your current placement will replace the previous placement, including its answers, tests'+(draft?', earlier Python draft':'')+' and help record. Readable notes omit previous code drafts.','warn'):note('You can restore your current placement later.'),
  displaced?stack(btn('placementBackup','Download full private JSON backup','quiet','download'),fullBackupNotice(),
   '<small>Check that you have the file or all its parts before you start the retake.</small>'):'',
  line(here()==='place'?btn('close','Cancel','quiet'):link('place','Continue placement','quiet'),btn('placeStart','Start retake','primary','reset'))))
}
actions.placementBackup=()=>{
 try{exportBackup(actions.placeReset)}
 catch{toast('The backup could not start. Your placement is unchanged.')}
}
actions.placeStart=()=>changePlacement(false)
actions.placePrevious=()=>modal('Restore previous placement?',stack('<p>Return to your earlier answers, test results and help status. Any current work moves to the previous placement slot.</p>',line(btn('close','Cancel'),btn('placeRestore','Restore placement','primary','undo'))))
actions.placeRestore=()=>changePlacement(true)

// --- readiness.js ---
const labelsForStudy={verification:'Verification',assisted:'With help',independent:'Independent',explained:'Explained · self-review',self:'Self-review',activity:'Activity',rehearsal:'Rehearsal'}
function skillInfo(key){
 const match=key.match(/^(variant|day|quick)(\d+)$/)
 if(match&&isDay(match[2])){
  const n=+match[2]
  return {day:n,name:({variant:'Explain',quick:'Recall',day:'Solve'})[match[1]]+' · '+dayTitles[n],route:(match[1]==='quick'?'quick':'day')+':'+n,type:match[1]}
 }
 if(/^explainv\d{2}$/.test(key)){
  const id=key.slice(7),l=DATA.labs[id]
  if(l?.base)return {day:l.day,name:'Explain · '+l.title,route:'lab:'+id,type:'explainLab',id}
 }
 if(key.startsWith('lab')){
  const id=key.slice(3),l=getSpec(id)
  if(l&&Object.hasOwn(DATA.labs,id))return {day:l.day,name:l.title,route:'lab:'+id,type:'lab',id}
  if(id==='baseline')return {day:1,name:'Placement · Python',route:'place:repair',type:'placement'}
 }
 if(key.startsWith('clinic')&&['capacity','greedy','trie'].includes(key.slice(6)))return {name:'Advanced · '+key.slice(6),route:'clinic:'+key.slice(6),type:'clinic'}
 if(/^mock[0-8]$/.test(key))return {name:DATA.exams[+key.slice(4)].name,route:'exam:'+key.slice(4)}
 if(/^(signal[014]|signalExplain|heap|black[0-3]|inbox[1-6]|follow)$/.test(key)){
  const id=key.startsWith('black')?'blackout':key.startsWith('inbox')?'inbox':key==='follow'?'follow':'signal'
  const parts={signal0:'fewest hops',signal1:'delay budget',signal4:'changed delays',signalExplain:'explain the search',heap:'heap operation',follow:'rehearsal',
   black0:'backlog prediction',black1:'recovery staffing',black2:'drain time prediction',black3:'surge staffing',inbox6:'latest report'}
  return {name:missions[id][0]+' · '+(parts[key]||'delivery '+key.at(-1)),route:'play:'+id,type:'mission',id,day:{signal:9,blackout:17,inbox:16,follow:23}[id]}
 }
 return null
}
const localReviewTime=new Intl.DateTimeFormat(undefined,{year:'numeric',month:'short',day:'numeric',hour:'numeric',minute:'2-digit',second:'2-digit',timeZoneName:'short'})
function reviewReason({r,info},now=Date.now()){
 if(r.due>now)return 'Scheduled · '+localReviewTime.format(r.due)+'. Early practice keeps this date.'
 if(info.type==='placement'&&(r.miss||r.assisted)){
  const placement=placementDay()
  return (placement?'Your ratings suggest Day '+placement+'. ':'')+'Original Python test · '+placementResult('baseline').replace(/\.$/,'')+'. '+(r.assisted?'Try the Python check without help.':'Retry Python without repeating placement.')
 }
 if(info.type==='day'&&(r.miss||r.assisted)){
  if(flag(dk('corrected',info.day)))return 'Challenge corrected. Try Solo without help.'
  if(challengeMiss(info,r))return 'Try a smaller example and correct the Challenge.'
 }
 if(r.miss&&info.type==='lab'){
  const report=resultFor(info.id)
  if(report&&!report.checks.length)return 'Checks couldn’t start. Fix the reported error and run again.'
 }
 if(r.miss)return 'A miss needs a smaller example and a fresh attempt.'
 if(r.assisted)return 'You used help. Retrieve it again independently.'
 return 'Due now · '+gaps[r.level-1]+'-day review.'+(info.type==='lab'||info.type==='clinic'?' Start a fresh attempt for recall. Checking a solved attempt only verifies it.':'')
}
function challengeMiss(info,r){
 return info.type==='day'&&r?.miss&&(flag(dk('challengeMiss',info.day))||flag(dk('missed',info.day)))&&!flag(dk('wrong',info.day))&&!flag(dk('corrected',info.day))
}
function studyReviews(){
 return Object.entries(state.reviews).map(([key,r])=>({key,r,info:skillInfo(key)})).filter(x=>x.info)
  .sort((a,b)=>Number(b.r.miss)-Number(a.r.miss)||Number(b.r.assisted)-Number(a.r.assisted)||a.r.due-b.r.due)
}
const studyLabel=(text,info)=>'aria-label="'+esc(text+' · '+info.name)+'"'
function freshReview(key,info){
 const alt=info.type==='lab'?variantId(info.id):''
 if(alt){
  const change={v15:'Count exposed sides',v19:'Limit both load and item count',v20:'Track max minus min in each window',v21:'Count distinct feeds for each timestamp'}
  const label='Changed rule '+info.id+' · '+(change[alt]||DATA.labs[alt].title)
  return btn('freshVariant:'+alt,label,'quiet','arrow',studyLabel(label,info))
 }
 // A wider drill cannot clear a different skill's review.
 const related={inbox6:['inbox','SQLite · latest report'],signal0:['09','Minimum-hop routes'],signal1:['signal','Minimum-delay routes'],signal4:['signal','Minimum-delay routes']}[key]
 if(related)return link('lab:'+related[0],'Related practice · '+related[1],'text','lab')
 if(info.type==='day'||info.type==='quick'){
  const label='Related practice · Day '+info.day+' Twist'
  return btn('jumpDay:'+info.day+':3',label,'text','arrow',studyLabel(label,info))
 }
 return ''
}
function reviewActions({key,r,info},recommended=false){
 const corrected=info.type==='day'&&flag(dk('corrected',info.day))
 const label=info.type==='placement'?'Practice Python only':recommended?(corrected?'Try Solo':'Start practice'):'Retry'
 return line(btn('reviewSkill:'+key,label,recommended?'primary':'quiet',recommended?'arrow':'reset',studyLabel(label,info)),r.miss?freshReview(key,info):'')
}
function dueBlock(entry,now){
 const {key,info}=entry
 return `<div class="review-entry" data-review="${esc(key)}"><div><strong>${esc(info.name)}</strong><p>${esc(reviewReason(entry,now))}</p></div>${reviewActions(entry)}</div>`
}
function newestRepair(){
 const seen=new Set()
 for(let j=state.runs.length-1;j>=0;j--){
  const run=state.runs[j]
  if(seen.has(run.id))continue
  seen.add(run.id)
  if(flag('repaired.'+j)&&val('repair.'+j).trim())continue
  const repair=assessRun(run)
  if(repair.needsRepair)return {run,repair,j}
 }
 return null
}
function studyEvidence(){
 const independent=lifetimeSkills('independent'),self=lifetimeSkills('self')
 return {independent,self,explained:lifetimeSkills('explained'),solved:new Set([...independent,...self])}
}
// Offer one way back to real unfinished input. A visit or a checked
// Takeaway alone is not an unfinished exercise.
function continuation(target,phase){
 // A later visit can change course.last without adding any work.
 const candidates=new Set([num('course.last',30)]),challenges=new Set()
 for(const k of Object.keys(state.v)){
  const match=/^d(\d{1,2})\.(a\.|answer$|alt$|why$)/.exec(k)
  if(!match||!isDay(match[1])||!val(k).trim())continue
  const n=Number(match[1])
  candidates.add(n)
  if(match[2]==='a.')challenges.add(n)
 }
 for(const n of candidates){
  if(!n||flag(dk('complete',n)))continue
  const s=stage(n)
  if(target==='day:'+n&&(phase===undefined||s===phase))continue
  const key=s===2?'answer':flag(dk('fresh',n))?'alt':'why'
  const pending=s===0?challenges.has(n)&&!flag(dk('solved',n)):
   (s===2||s===3)&&val(dk(key,n)).trim()&&!flag(dk(s===2?'pass':key+'Rated',n))
  if(pending)return link('day:'+n,'Continue Day '+n+' · '+phases[s],'text','course')
 }
 return ''
}
function nextAction(reviews,evidence,now){
 const mock=newestRepair()
 if(mock){
  const {run,repair,j}=mock
  return panel(eyebrow('Next repair · mock '+pad(run.id+1),'target'),'<h2>'+esc(DATA.exams[run.id].name)+'</h2>',note(repair.reason),
   line(mockRepairLink(j,repair),link('history:'+j,'Review attempt '+(j+1),'quiet','list'),retestAction(j)),continuation(repair.route))
 }
 const due=reviews.find(x=>x.r.due<=now)
 if(due){
  const {info,r}=due
  const step=info.type==='day'?(challengeMiss(info,r)?0:2):info.type==='variant'?3:undefined
  return panel(eyebrow('Recommended practice','target'),'<h2>'+esc(info.name)+'</h2>',note(reviewReason(due,now)),
   info.type==='placement'?placementRepair():reviewActions(due,true),continuation(info.route,step))
 }
 if(placementNeedsRepair())return panel(eyebrow('Placement · Python','lab'),'<h2>Practice the original check</h2>',
  note(placementResult('baseline')),placementRepair(),continuation())
 const plan=studyPlan(evidence)
 const untried=plan?.next||Object.keys(DATA.days).find(id=>!evidence.solved.has('day'+id))
 if(!untried){
  const reviewed=loopRounds.every(currentLoopRun)&&!(state.timer?.id>=5)
  const prompt=reviewed?'<h2>Review your evidence</h2><p>You reviewed all four rounds in this loop. Compare your examples and choose what to rehearse next.</p>':
   '<h2>Rehearse the loop</h2><p>You have Solo evidence across all 30 days. Practice four timed conversations.</p>'
  return panel(eyebrow('Next exercise','target'),prompt,loopNextAction(),btn('loop','Open loop practice','quiet','mocks'),continuation())
 }
 const placement=placementDay()
 if(!plan&&placement&&!reviews.some(x=>x.info.type!=='placement')&&!evidence.solved.has('day'+placement)){
  return panel(eyebrow('Placement · Self-review','target'),'<h2>'+esc(dayTitles[placement])+'</h2>','<p>Your self-reported starting point is Day '+placement+'. You can choose another topic at any time.</p>',
   placement===7?placementMockOffer():'',line(link('day:'+placement,'Open Day '+placement,'primary','play'),link('place','Review placement','quiet','target')),continuation('day:'+placement))
 }
 const n=+untried,route='day:'+n,independent=evidence.independent
 const record=[...byDay(n).filter(id=>independent.has('lab'+id)).map(id=>'Lab '+id),independent.has('quick'+n)?'Day '+n+' Quick check':''].filter(Boolean)
 const solo=record.length||stage(n)>0||flag(dk('solved',n))||val(dk('answer',n)).trim()
 const kind=DATA.days[n].answers.length?'automated check':'self-review'
 const context=plan?'Your plan · starts on Day '+plan.start:'Next exercise'
 return panel(eyebrow(context,'target'),'<h2>Day '+n+' · '+esc(dayTitles[n])+'</h2>',
  record.length?note('Passed without recorded help · '+record.join(' · '),'yes'):'',
  '<p>No Solo pass recorded for Day '+n+' ('+kind+'). '+(solo?'Your other practice stays on record.':'Try the Challenge, then the Solo task.')+'</p>',
  line(solo?btn('jumpDay:'+n+':2','Open Solo · Day '+n,'primary','play'):link(route,'Open Day '+n,'primary','play'),
   plan?.earlier&&plan.earlier!==n?link('day:'+plan.earlier,'Earlier practice · Day '+plan.earlier,'quiet','course'):'',
   link('place',placement?'Review placement':'Check my starting point','text','target')),
  continuation(route,solo?2:undefined))
}
function evidenceSummary({independent,self,explained}){
 const entries=[
  ['Help used',helpCount(),'Assisted attempts, including misses'],
  ['Independent',independent.size,'Distinct checks passed without a recorded hint or assisted correction'],
  ['Explained',explained.size,'Distinct topics with a self-reviewed explanation'],
  ['Self-review',self.size,'Distinct open responses or mocks you reviewed successfully']
 ]
 return sectionHeading('All-time evidence','readiness')+'<div class="evidence-grid">'+entries.map(([name,n,sub])=>`<section class="panel"><span class="mini">${name}</span><strong class="large">${fmt(n)}</strong><small>${sub}</small></section>`).join('')+'</div>'+
  '<small>Totals include earlier passes, even after a miss. A revised route or staffing plan starts a new attempt. A route hint stays with that flight until an independent retry.</small>'
}
function codeTransfer({independent,explained}){
 const solved=coreLabIds.filter(id=>independent.has('labv'+id)).length
 const said=coreLabIds.filter(id=>explained.has('explainv'+id)).length
 return tile('lab','↗','Changed coding rules',solved+'/21 independently passed · '+countText(said,'explanation')+' self-reviewed','','','data-collection="variants"')
}
function evidenceForAreas({solved,explained}){
 return defaultAreas.map((name,i)=>{
  const [a,b]=groups[i],indices=Array.from({length:b-a+1},(_,j)=>a+j)
  const tries=indices.filter(n=>solved.has('day'+n)),spoken=indices.filter(n=>explained.has('variant'+n))
  const missing=indices.find(n=>!tries.includes(n))||indices.find(n=>!spoken.includes(n))
  return tile('day:'+(missing||a),pad(a),name,tries.length+'/'+indices.length+' solo tasks · '+countText(spoken.length,'topic')+' explained')
 }).join('')
}
const loopRounds=[5,6,7,8]
function loopEvidence(){
 const rounds=loopRounds.map(currentLoopRun),earlier=[]
 const cards=loopRounds.map((i,j)=>{
  const current=rounds[j],prior=lastRun(i)
  if(prior&&!current)earlier.push(attemptTile(state.runs.lastIndexOf(prior)))
  return tile(current?'history:'+state.runs.lastIndexOf(current):'exam:'+i,String(j+1),mockCategories[i].split(' · ')[1],current?mockSummary(current):'No review in this loop')
 })
 return panel(eyebrow('Interview loop','mocks'),'<h2>'+rounds.filter(Boolean).length+' of 4 rounds reviewed in this loop</h2>',...cards,
  earlier.length?more('Earlier loop results',earlier.join('')):'',
  line(btn('loop','Open loop practice','quiet','mocks'),link('mocks','All interviews','text','arrow')))
}
function worksheetLinks(name,total){
 const title=name==='story'?'Story':'Design'
 const ids=Array.from({length:total},(_,i)=>name+(i+1))
 const used=ids.filter(id=>noteSize(id)),saved=ids.map(savedPracticeLinks).filter(Boolean)
 return stack(line('<small>'+used.length+' of '+total+' worksheets started</small>',...(used.length?used:ids.slice(0,1)).map(id=>link('notebook:'+id,title+' '+id.slice(name.length),'text'))),
  saved.length?line(...saved):'')
}
actions.reviewEvidence=()=>{
 go('readiness','push',undefined,{focus:false})
 const section=$('evidence-review')
 section.open=true
 focusInView(section.querySelector('summary'))
}
function explainAtLab(id){
 go('lab:'+id,'push',undefined,{focus:false})
 focusInView($('lab-prompt'))
}
actions.explainVariant=explainAtLab
function variantEvidence(id,explained){
 const key='v'+id,reviewed=explained.has('explain'+key),r=resultFor(key)
 const status=resultSummary(r,val('runState.'+key))+(r?.assisted?' · With help':'')
 return `<div class="variant-evidence">${link('lab:'+key,'Variant '+id+' · '+DATA.labs[key].title,'text','lab')}
  <small>Past independent pass · ${reviewed?'Explanation self-reviewed':'No explanation self-review yet'}</small>
  <small>${esc(status)}</small>
  ${reviewed?'':btn('explainVariant:'+key,'Explain variant '+id+' · include time and space costs','text','mic')}</div>`
}
function finalReview({independent,explained}){
 const assessment=lastRun(3),rounds=loopRounds.map(currentLoopRun)
 const variants=coreLabIds.filter(id=>independent.has('labv'+id)),untried=coreLabIds.find(id=>!independent.has('labv'+id))
 return more('Day 30 · Review your evidence',stack(
  '<p>Use these practice targets for your own review. Worksheet counts show where you have notes. Judge the quality of the examples yourself.</p>',
  link('book:day-30:3','Read the Day 30 decision guide','quiet','course'),
  '<h3>Coding</h3><p>Aim for at least 4/5 on each assessment problem. Solve a fresh variation with tests and a complexity argument.</p>',
  assessment?attemptTile(state.runs.lastIndexOf(assessment)):tile('exam:3','↗','Coding assessment','No reviewed attempt'),
  '<small>'+countText(variants.length,'changed rule')+' passed independently</small>',
  variants.length?stack('<small>Explanations and passes are historical. They can come from different drafts.</small>',...variants.map(id=>variantEvidence(id,explained))):'',
  untried?btn('freshVariant:v'+untried,'Try variant '+untried,'quiet','lab'):link('lab','All coding problems','text','lab'),
  '<h3>Design</h3><p>Explain two systems in 35 minutes each. Estimate load, locate durable state and trace a failure and a trade-off.</p>',
  worksheetLinks('design',6),
  '<h3>Behavioral stories</h3><p>Prepare six distinct decisions and outcomes, including a failure and a disagreement. Rehearse follow-ups.</p>',
  worksheetLinks('story',8),
  '<h3>Role depth</h3><p>Match two requirements to evidence. Explain a trade-off and the scope of your own work.</p>',
  tile('notebook:role','↗','Job fit',noteSize('role')+' of '+pageInfo('role').fields.length+' prompts answered'),
  '<h3>Communication</h3><p>Look for 8/10 or better with no zero in each independent round. Repeat interrupted attempts and check automated results separately.</p>',
  ...rounds.map((run,j)=>run?attemptTile(state.runs.lastIndexOf(run)):link('exam:'+(j+5),'Round '+(j+1)+' · No review in this loop','text','mocks')),
  link('notebook:score','Rehearsal scores','quiet','notebook')),false,'id="evidence-review"')
}
function eventDetail(event){
 const match=event.detail.match(/^Prediction (\d+)$/)
 if(match&&/^black[02]$/.test(event.skill))return predictionText(+event.skill.at(-1),+match[1])||event.detail
 if(/^black[13]$/.test(event.skill)&&event.detail==='1 workers')return '1 worker'
 return event.detail
}
function recentPractice(){
 const rows=state.events.slice(-40).reverse().map(e=>{
  const outcome=e.skill==='follow'&&e.outcome==='saved'?'Added to story':e.skill.startsWith('mock')?'Recorded at the time · '+e.outcome:e.outcome
  const self=e.source==='answer'&&e.kind==='assisted'&&/^day(22|23|24|25|28|30)$/.test(e.skill)
  const kind=self?'Self-review · with help':labelsForStudy[e.kind]||e.kind
  return `<div class="history-line"><strong>${esc(skillInfo(e.skill)?.name||e.skill)}</strong><small>${esc(stamp(e.when))} · ${esc(kind)} · ${esc(outcome)}</small>${e.detail?'<p>'+esc(eventDetail(e))+'</p>':''}</div>`
 })
 return more('Recent practice · last 40 events',stack(btn('manageExcerpts','Manage answer excerpts','text','notebook'),rows.join('')||note('Complete an activity to start a practice record.')))
}
function reviewSchedule(reviews,now){
 const due=reviews.filter(({r})=>r.due<=now),later=reviews.filter(({r})=>r.due>now)
 return panel(eyebrow('Review schedule','clock'),'<h2 id="due-count" aria-live="polite">'+due.length+' due for practice</h2><p>Reviews are spaced by 1, 3, 7 and 14 days. Early success keeps the date. A miss or a helped answer on a scheduled check is due again now.</p><p>A Challenge pass is recorded separately. Complete Solo to schedule that day. Checking a solved coding or clinic attempt records a verification. Start fresh to advance recall.</p>',
  '<div id="due-empty" '+(due.length?'hidden':'')+'>'+note('No overdue reviews. Try an unfamiliar problem at your own pace.')+'</div>',
  '<div id="due-list">'+due.map(item=>dueBlock(item,now)).join('')+'</div>',
  more('Scheduled · '+later.length,later.map(item=>dueBlock(item,now)).join(''),false,'id="scheduled" '+(later.length?'':'hidden')))
}
screens.readiness=()=>{
 const reviews=studyReviews(),now=Date.now(),evidence=studyEvidence()
 return heading('Evidence and next steps','Readiness','Practice evidence guides your next task. It does not predict an interview outcome.',btn('practice','Practice modes','quiet','clock'))+
  stack('<div id="next-practice" data-due="'+esc(reviews.find(x=>x.r.due<=now)?.key)+'">'+nextAction(reviews,evidence,now)+'</div>',evidenceSummary(evidence),finalReview(evidence),
  '<div class="split">'+stack(panel(eyebrow('Course evidence','readiness'),'<p>Solo counts include independently checked tasks and self-reviewed open responses. Opening a day never adds evidence.</p>',evidenceForAreas(evidence),codeTransfer(evidence)),loopEvidence())+
  stack(reviewSchedule(reviews,now),retestLinks(),recentPractice())+'</div>')
}
// The spacing clock never submits work. Move only the rows that changed
// groups and leave open details, dialogs and text selections intact.
let reviewAlarm
function refreshReviews(){
 clearTimeout(reviewAlarm)
 if(here()!=='readiness'||document.hidden||!$('due-list'))return
 const now=Date.now(),reviews=studyReviews(),future=reviews.filter(x=>x.r.due>now)
 const due=$('due-list'),details=$('scheduled'),later=details.querySelector('.fold')
 const count=reviews.length-future.length
 if(count!==due.childElementCount){
  const active=document.activeElement,primary=$('next-practice'),replaceFocus=primary.contains(active)
  const rows=new Map([...$('main').querySelectorAll('[data-review]')].map(el=>[el.dataset.review,el]))
  const ordered=new Map([[due,0],[later,0]])
  for(const entry of reviews){
   const row=rows.get(entry.key),list=entry.r.due<=now?due:later,position=ordered.get(list)
   ordered.set(list,position+1)
   if(row!==list.children[position]){
    list.insertBefore(row,list.children[position]||null)
    row.querySelector('p').textContent=reviewReason(entry,now)
   }
  }
  $('due-count').textContent=count+' due for practice'
  $('due-empty').hidden=!!count
  details.querySelector('summary').textContent='Scheduled · '+future.length
  details.hidden=!future.length&&!details.open&&!details.contains(active)
  const changed=reviews.find(x=>x.r.due<=now)?.key||''
  if(primary.dataset.due!==changed&&!newestRepair()){
   primary.dataset.due=changed
   primary.innerHTML=nextAction(reviews,studyEvidence(),now)
   if(replaceFocus)focusInView(primary.querySelector('button,a'))
  }
  if(active.isConnected&&document.activeElement!==active&&!$('modal').open){
   if(later.contains(active))details.open=true
   focusInView(active)
  }
 }
 // A wall-clock correction may move a due item back to Scheduled even
 // when no future deadline existed at the previous check.
 if(reviews.length)reviewAlarm=setTimeout(refreshReviews,Math.min(60000,...future.map(x=>x.r.due-now)))
}
hooks.push(refreshReviews)
document.addEventListener('visibilitychange',refreshReviews)
window.addEventListener('focus',refreshReviews)
const retestRecorded=j=>val('repaired.'+j)==='0'&&!!val('repair.'+j).trim()
const retestKey=j=>(retestRecorded(j)?'retest.draft.':'repair.')+j
function retestLabel(j,model=state,draft=false){
 const r=model.runs[j],disposition=model.v['repaired.'+j],when=+model.v['retest.when.'+j]
 const label=disposition==='1'?'Confirmed retest · Repair closed':disposition==='0'?'Retest recorded · Keep practicing':''
 const status=draft||!label?'Retest draft':label+(integer(when,8.64e15)?' · '+stamp(when):'')
 return status+' · Attempt '+(j+1)+' · '+DATA.exams[r.id].name+' · '+stamp(r.when)
}
function retestStatus(j){
 const text=val('repair.'+j),draft=val('retest.draft.'+j)
 return text.trim()?stack('<h3>'+esc(retestLabel(j))+'</h3>',codeBlock(text),
  draft.trim()?'<h3>Next retest draft</h3>'+codeBlock(draft):''):''
}
function retestLinks(){
 const links=state.runs.map((r,j)=>val('repair.'+j).trim()?link('history:'+j,retestLabel(j),'text','list'):'').filter(Boolean)
 return links.length?more('Retest notes · '+links.length,links.reverse().join('')):''
}
function retestAction(j){
 if(flag('repaired.'+j)&&val('repair.'+j).trim())return ''
 const label=val(retestKey(j)).trim()?'Resume retest':retestRecorded(j)?'Record another retest':'Record a retest'
 return btn('repairNote:'+j,label,'text','check')
}
actions.repairNote=j=>{
 if(!state.runs[j]||flag('repaired.'+j)&&val('repair.'+j).trim())return
 const route=state.route,key=retestKey(j),before=val(key),recorded=retestRecorded(j)
 modal(before.trim()?'Resume retest':recorded?'Record another retest':'Record a retest',stack(
  note('Attempt '+(+j+1)+' · '+DATA.exams[state.runs[j].id].name+' · '+stamp(state.runs[j].when)),
  recorded?more('Recorded observation',codeBlock(val('repair.'+j))):'',
  '<p>Describe the fresh problem and what you observed. Closing this window keeps a draft. Each attempt keeps one recorded observation. Keep practicing leaves the recommendation open. Close repair removes it. Your original score stays the same.</p>',
  field(key,'What changed on the new attempt?'),
  line(btn('confirmRepair:'+j+':0','Keep practicing','primary','save'),btn('confirmRepair:'+j+':1','Close repair','quiet','check'))))
 const input=$('modal').querySelector('textarea')
 input.required=true
 // A restored flag without an observation cannot classify fresh writing.
 // Opening and canceling leave the incoming record untouched.
 if(!recorded&&!before.trim())input.addEventListener('input',()=>drop('repaired.'+j,'retest.when.'+j),{once:true})
 $('modal').addEventListener('close',()=>{
  if(before!==val(key)&&key===retestKey(j)&&!flag('repaired.'+j)&&state.route===route&&!$('modal').open)render(false,false)
 },{once:true})
}
actions.confirmRepair=(j,choice)=>{
 const run=state.runs[j],key=retestKey(j),text=val(key),saved='repair.'+j
 if(!run||!['0','1'].includes(choice)||!$('modal').querySelector('[data-field="'+key+'"]'))return
 if(!text.trim())return fieldError(key,'Describe what changed before keeping this retest.')
 const commit=()=>{
  if(state.runs[j]!==run||key!==retestKey(j)||val(key)!==text)return
  set(saved,text);drop('retest.draft.'+j)
  set('repaired.'+j,choice);set('retest.when.'+j,Date.now());closeModal();render()
 }
 if(key!==saved&&val(saved)!==text)return guardReplacement('Attempt '+(+j+1)+' · Recorded retest observation',[saved,key,'repaired.'+j,'retest.when.'+j],commit)
 commit()
}
actions.transfer=n=>{
 const key=flag(dk('fresh',n))?'alt':'why',k=dk(key,n)
 guardStudyRetry(n,key,()=>{
  drop(k,k+'Seen',k+'Rated')
  go('day:'+n,'push',undefined,{phase:3})
 })
}
actions.reviewSkill=key=>{
 const info=skillInfo(key)
 if(!info)return
 const {type,day:n,id,route}=info
 if(type==='lab')return actions.drafts(id,id,'readiness')
 if(type==='explainLab')return retryExplanation(id,()=>{
  forgetPositions(route)
  explainAtLab(id)
 })
 if(type==='day'){
  if(challengeMiss(info,state.reviews[key]))return actions.jumpDay(n,0)
  return guardStudyRetry(n,'answer',()=>{
   for(const k of ['answer','assist','pass','wrong','reveal'])drop(dk(k,n))
   actions.jumpDay(n,2)
  })
 }else if(type==='variant')return actions.transfer(n)
 else if(type==='mission'){
  if(id==='signal'){
   if(key==='signalExplain')return startSignalExplanationRetry()
   set('sig.step',key==='heap'?3:+key.at(-1));newPath()
   drop('sig.hint','sig.heap','sig.heapHelp','sig.compare','sig.retry')
  }else if(id==='blackout'){
   set('black.step',+key.at(-1));drop('black.time','black.workers','black.correct','black.help','black.prediction')
  }else if(id==='inbox'){
   set('inbox.step',+key.at(-1));drop('inbox.choice','inbox.help')
  }
 }else if(type==='quick')drop('quickTry.'+n)
 else if(type==='clinic')resetClinic(key.slice(6))
 go(route)
}

// --- reference.js ---
// All rich HTML below is authored course content audited at build time. Drafts,
// searches, notes and backup data are always text, never part of this markup.
const sectionRoute=(book,i)=>'book:'+book+':'+i
routeTests.book=(b,c)=>Object.hasOwn(DATA.books,b)&&(c===undefined||/^\d+$/.test(c)&&integer(Number(c),DATA.books[b].sections.length-1))
function article(html){
 return '<article class="reader">'+html.replaceAll('<table>','<div class="table-scroll" tabindex="0" role="region" aria-label="Scrollable table"><table>').replaceAll('</table>','</table></div>')+'</article>'
}
screens.book=(id,c)=>{
 const book=DATA.books[id],last=book.sections.length-1,i=c===undefined?num('pos.'+id,last):Number(c)
 if(!previewingBook())set('pos.'+id,i)
 const [title,body]=book.sections[i],day=id.startsWith('day-')?+id.slice(-2):0
 const outline=book.sections.map(([label],j)=>link(sectionRoute(id,j),(j+1)+'   '+label,j===i?'selected':'quiet','',j===i?'aria-current="page"':'')).join('')
 const end=day?studyLink(day,'challenge','Day '+day+' challenge','primary','play'):id==='workshop'?link('lab:inbox','Try SQLite','primary','lab'):link('course','Browse course','primary','course')
 const jump=`<label class="field">Sections<select data-jump="1">${book.sections.map(([label],j)=>`<option value="${sectionRoute(id,j)}" ${j===i?'selected':''}>${j+1} · ${esc(label)}</option>`).join('')}</select></label>`
 const lesson=day?link('day:'+day,'Day '+day,'quiet','back'):btn('reference','Reference','quiet','back')
 return heading((day?'Day '+day+' · ':'')+'Section '+(i+1)+' / '+(last+1),book.title,resuming?(day&&val('next.'+day).trim()?'Your note · '+excerpt(val('next.'+day),120):'Continue reading “'+title+'”.'):'',lesson)+
 '<div class="study-layout reading"><div class="stack">'+
  '<div class="mobile-index">'+jump+'</div>'+
  panel('<h2 id="reader-section" tabindex="-1" aria-label="'+esc('Section '+(i+1)+' of '+(last+1)+' · '+title)+'">'+esc(title)+'</h2>',article(body),line(i?link(sectionRoute(id,i-1),'Previous','quiet','back'):'',i<last?link(sectionRoute(id,i+1),'Next section','primary','arrow'):end))+
  (day?more('Remember a stopping point',field('next.'+day,'Next time','One line to bring this idea back.',2)):'' )+
  '</div><aside class="stack"><div class="reader-index">'+panel(eyebrow('Contents','list'),outline)+'</div>'+
  (day?link('day:'+day,'Back to the activity','primary','play')+extraLinks(day):link('course','All days','quiet','course'))+'</aside></div>'
}
// Only published lesson material belongs in this index. User responses never do.
const referenceIndex=[]
let searchLimit=20,unindexed=referenceEntries()
// Classify only non-ASCII characters with Unicode properties. The much
// larger pass over English lessons can then use simple character ranges.
const keepLetterOrNumber=c=>/[\p{L}\p{N}]/u.test(c)?c:' '
const wordsOf=text=>text.toLowerCase().replace(/[^\x00-\x7f]/gu,keepLetterOrNumber)
 .replace(/[^a-z0-9\u0080-\uffff]+/g,' ').trim()
function* referenceEntries(){
 function entry(route,title,label,alias,body){
  const exact=[title,alias].filter(Boolean).map(wordsOf)
  const heading=' '+exact.join(' ')+' '+wordsOf(label)+' '
  return {route,title,label,exact,heading,text:heading+wordsOf(body)+' '}
 }
 for(const [id,b] of Object.entries(DATA.books)){
  const label=id.startsWith('day-')?'Day '+Number(id.slice(-2))+' · '+b.title:b.title
  for(const [i,[t,html]] of b.sections.entries()){
   // The published lessons encode <, > and &. Like all punctuation,
   // these and the markup separate words in the search index.
   const body=html.replace(/<[^>]+>|&(?:lt|gt|amp);/g,' ')
   yield entry(sectionRoute(id,i),t==='Overview'?b.title:t,label,'',t+' '+body)
  }
 }
 for(const [id,l] of Object.entries(DATA.labs)){
  const alias=id==='signal'?'Signal Run':id==='inbox'?'Station Inbox':'Lab '+id
  yield entry('lab:'+id,l.title,labTitle(id),alias,[l.contract,l.target,l.function,l.cost].join(' '))
 }
 for(const [id,d] of Object.entries(DATA.days))yield entry('day:'+id,d.title,'Day '+id+' · '+dayTitles[id],'Day '+id,d.model+' '+d.take)
 for(const [name,q,e] of DATA.principles)yield {...entry('book:day-22:2',name,'Leadership Principles · Day 22','',q+' '+e),principle:name}
}
// Prepare immutable lesson text in short idle slices after the page loads.
// A query can finish a partial index. Idle callbacks never touch the results.
function prepareReference(idle){
 const until=performance.now()+4
 while(unindexed){
  if(idle&&(idle.timeRemaining()<1||performance.now()>=until)){
   requestIdleCallback(prepareReference)
   return
  }
  const next=unindexed.next()
  if(next.done)unindexed=null
  else referenceIndex.push(next.value)
 }
}
if(window.requestIdleCallback)window.addEventListener('load',()=>requestIdleCallback(prepareReference),{once:true})
function referenceHits(query){
 const phrase=wordsOf(query),words=phrase.split(/\s+/)
 if(!phrase)return []
 if(unindexed)prepareReference()
 const numbered=/^lab (\d{1,2})$/.exec(phrase)
 const lab=numbered&&pad(+numbered[1])
 const results=[],whole=' '+phrase+' ',tokens=words.map(w=>' '+w+' ')
 for(const item of referenceIndex){
  if(lab&&(item.route==='lab:'+lab||item.route==='lab:v'+lab)){
   results.push({item,rank:item.route==='lab:'+lab?-2:-1})
   continue
  }
  if(!words.every(w=>item.text.includes(w)))continue
  const rank=item.exact.includes(phrase)?0:item.heading.includes(whole)?1:
   tokens.every(w=>item.heading.includes(w))?2:item.text.includes(whole)?3:
   tokens.every(w=>item.text.includes(w))?4:item.heading.includes(phrase)?5:6
  results.push({item,rank})
 }
 const hits=results.sort((a,b)=>a.rank-b.rank).map(r=>r.item)
 const mission=Object.keys(missions).find(id=>wordsOf(missions[id][0])===phrase)
 if(mission){
  // Keep the coding extension in its original position.
  const index=hits[0]?.route==='lab:'+mission?1:0
  hits.splice(index,0,{route:'play:'+mission,title:missions[mission][0],mission:true,label:'Open mission · '+missions[mission][1]})
 }
 return hits
}
function referenceHome(){
 return stack(eyebrow('Desk reference'),...['fieldguide','clinic','workshop','lab-guide','start','references'].map((id,i)=>{
  const book=DATA.books[id]
  return tile(sectionRoute(id,num('pos.'+id,book.sections.length-1)),pad(i+1),book.title,countText(book.sections.length,'section'))
 }),tile('book:day-22:2','LP','All 16 Leadership Principles','Prompts and evidence'),link('course','30 study days','quiet','course'))
}
function showSearchResults(limit=20,start=0){
 const query=$('search').value.trim(),out=$('matches')
 searchLimit=limit
 if(!query){
  $('matchCount').textContent=''
  out.innerHTML=referenceHome()
  return
 }
 const hits=referenceHits(query),visible=hits.slice(start,limit)
 const moreCount=Math.min(Math.max(0,hits.length-limit),20)
 $('matchCount').textContent=countText(hits.length,'match','matches')+(hits.length>20?' · Showing '+Math.min(hits.length,limit):'')
 const t=state.timer
 const warning=visible.some(x=>x.mission)&&t&&atMock(t)&&!t.paused&&!t.closed&&!passive?
  note('Leaving this attempt marks it interrupted. The clock keeps running.','warn'):''
 const rows=list([warning,...visible.map(x=>tile(x.route,'',x.title,x.label,x.mission?icon('play',20):'','',x.principle?'data-principle="'+esc(x.principle)+'"':'')),moreCount?btn('moreMatches','Show '+moreCount+' more','quiet','down'):'',
  hits.length?'':note('Try a shorter term, such as heap, retry or ownership.')])
 if(start)out.querySelector('[data-do=moreMatches]').outerHTML=rows
 else out.innerHTML=stack(rows)
}
actions.moreMatches=()=>{
 const start=searchLimit
 showSearchResults(start+20,start)
 focusSearchResult(start)
}
function focusSearchResult(index){
 const el=$('matches').querySelectorAll('[data-go]')[index]||$('search')
 el.focus({preventScroll:true})
 el.scrollIntoView({block:'nearest'})
}
function searchPosition(active){
 if(!$('modal').open||!$('search'))return
 return {query:$('search').value,limit:searchLimit,scroll:$('modal').scrollTop,index:[...$('matches').querySelectorAll('[data-go]')].indexOf(active)}
}
function openReference(previous){
 modal('Search reference','<label class="field">Lessons, labs, patterns and mission titles<input type="search" maxlength="140" id="search" placeholder="Try BFS, latency, STAR…" autocomplete="off"></label><small id="matchCount" role="status" aria-atomic="true"></small><div id="matches"></div>')
 $('search').value=previous?.query||''
 showSearchResults(previous?.limit)
 if(previous){
  $('modal').scrollTop=previous.scroll
  focusSearchResult(previous.index)
 }else $('search').focus()
 if(unindexed&&!window.requestIdleCallback)setTimeout(prepareReference,0)
}
actions.reference=()=>openReference()
document.addEventListener('input',e=>{if(e.target.id==='search')showSearchResults()})


function focusPrinciple(name){
 const cell=[...$('main').querySelectorAll('.reader tbody tr > :first-child')].find(el=>el.textContent.trim()===name)
 if(!cell)return
 cell.tabIndex=-1
 cell.classList.add('principle-target')
 focusInView(cell)
}
// Keep the native table, column headings and keyboard-scrollable region.
function tableCue(region){
 const hint=region.previousElementSibling
 const show=region.clientWidth>0&&region.scrollWidth>region.clientWidth+1
 if(show===!hint.hidden)return
 hint.hidden=!show
 if(show)region.setAttribute('aria-describedby',hint.id)
 else region.removeAttribute('aria-describedby')
}
const readerObserver=window.ResizeObserver&&new ResizeObserver(entries=>{
 for(const {target} of entries){
  const region=target.closest('.table-scroll')
  if(region?.isConnected)tableCue(region)
 }
})
function measureTables(){
 for(const region of $('main').querySelectorAll('.reader .table-scroll'))tableCue(region)
}
hooks.push(()=>{
 readerObserver?.disconnect()
 const readers=$('main').querySelectorAll('.reader')
 let index=0
 for(const reader of readers){
  const sources=reader.querySelectorAll('a[target="_blank"]')
  if(sources.length){
   const id='source-note-'+(++index)
   reader.insertAdjacentHTML('afterbegin',`<small class="source-note" id="${id}"><span aria-hidden="true">↗ </span>Each marked source opens in a new tab or window.</small>`)
   for(const source of sources){
    source.setAttribute('aria-describedby',id)
    source.insertAdjacentHTML('beforeend','<span aria-hidden="true"> ↗</span>')
   }
  }
  for(const region of reader.querySelectorAll('.table-scroll')){
   region.insertAdjacentHTML('beforebegin',`<small class="table-cue" id="table-cue-${++index}" hidden>Scroll sideways for more columns.</small>`)
   tableCue(region)
   readerObserver?.observe(region)
   readerObserver?.observe(region.querySelector('table'))
  }
 }
})
if(!readerObserver){
 window.addEventListener('resize',measureTables)
 document.addEventListener('toggle',measureTables,true)
}
document.fonts?.addEventListener('loadingdone',measureTables)

// --- runner.js ---
// Code is inert text until an explicit Run. A run gets one worker, token and
// snapshot. Never attach a late result to a draft that has since changed.
let flight=null
const canRun=!runnerUnavailable()
const getSpec=id=>DATA.labs[id]||DATA.mockLabs?.[id]
const initialCode=id=>id==='signal'?'':getSpec(id).starter
const scopeCode=(id,key)=>val('code.'+key,initialCode(id))
const specFor=lab=>({id:lab.id,checks:lab.checks,runner:lab.runner,cases:lab.cases,function:lab.function})
const getEditor=key=>document.querySelector('textarea[data-field="code.'+CSS.escape(key)+'"]')
const runnerBox=key=>document.querySelector('[data-results="'+CSS.escape(key)+'"]')
// Python counts Unicode code points. Record limits and textareas count UTF-16
// units, so keep the marker inside that budget without splitting a pair.
function clipRunText(value,limit){
 if(value.length<=limit)return value
 const marker='\n[output truncated]'
 let end=limit-marker.length
 if(/[\uD800-\uDBFF]/.test(value[end-1]))end--
 return value.slice(0,end)+marker
}
// A result is evidence for one editor, one submission and one set of checks.
// These short checksums catch accidental mismatches. They cannot authenticate a file.
function fingerprint(text){
 let a=0x811c9dc5,b=0x9e3779b9
 for(let i=0;i<text.length;i++){
  const c=text.charCodeAt(i)
  a=Math.imul(a^c,16777619)
  b=Math.imul(b^c,2246822519)
 }
 return [a,b].map(n=>(n>>>0).toString(16).padStart(8,'0')).join('')
}
const gradingVersion=fingerprint(DATA.grader)
const contractVersion=spec=>fingerprint(JSON.stringify([gradingVersion,spec.contract,specFor(spec)]))
function validCheckTotal(spec,r){
 if(r.total===spec.checks)return true
 // These earlier suites are exact prefixes. No nine-check Lab 20 shipped.
 const previous={'12':7,'13':7,'20':8,v10:7,v16:6,v20:8}
 return Object.hasOwn(previous,spec.id)&&r.total===previous[spec.id]&&Array.isArray(r.checks)&&
  r.checks.every((c,i)=>c?.label===spec.cases[i]?.label)
}
function matchingChecks(spec,r){
 if(r.total!==spec.checks)return false
 const labels=spec.id==='inbox'?
  [...spec.runner.matchAll(/^\s*def test_(\w+)\(/gm)].map(m=>m[1]).sort().map(s=>s.replaceAll('_',' ')):
  spec.cases.map(c=>c.label)
 return labels.length===spec.checks&&r.checks.every((c,i)=>c.label===labels[i])
}
function checkLabel(id,label){
 return id==='signal'&&label==='relay beats direct'?'three hops beat two':label
}
const usedHelp=key=>num('hint.'+key,3)>0||flag('help.'+key)
function verifiedResult(job,raw){
 const {key,binding,assisted}=job
 if(!record(raw)||!Array.isArray(raw.checks)||!plain(raw.issue)||!plain(raw.output))return null
 if(!raw.checks.every(x=>record(x)&&plain(x.label)&&plain(x.detail)))return null
 const checks=raw.checks.map(({ok,label,detail})=>({ok,label:clipRunText(label,1000),detail:clipRunText(detail,1600)}))
 const r={passed:raw.passed,total:raw.total,checks,issue:clipRunText(raw.issue,2000),output:clipRunText(raw.output,4300),assisted,binding}
 if(!matchingChecks(getSpec(job.id),r)||r.issue&&r.passed===r.total)return null
 if(job.recalled&&!assisted&&!r.issue&&r.passed===r.total)r.verification=true
 const encoded=JSON.stringify(r)
 return plain(encoded,160000)&&wellFormedReport(key,encoded)?r:null
}
function historyReason(key,fields,r,spec){
 if(fields['runState.'+key])return 'A later run has no result.'
 if(r.total!==spec.checks)return 'Earlier test set.'
 if(!r.binding)return 'Earlier grading rules or unverified draft.'
 if(r.binding.key!==key)return 'Different editor.'
 const text=fields['code.'+key]??initialCode(spec.id)
 if(r.binding.source!==fingerprint(text))return 'Different draft.'
 if(r.binding.contract!==contractVersion(spec)||!matchingChecks(spec,r))return 'Earlier grading rules.'
 return ''
}
// Called only with a validated profile. Count each saved result once,
// including a previous placement whose report spans several small fields.
function historicalReports(profile){
 let count=0
 function inspect(fields){
  for(const [name,text] of Object.entries(fields))if(name.startsWith('check.')){
   const key=name.slice(6)
   if(historyReason(key,fields,JSON.parse(text),editorSpec(key)))count++
  }
 }
 const v=profile.v
 inspect(v)
 const prior=priorReportKeys.map(key=>v[key]||'').join('')
 if(prior)inspect({'check.baseline':prior,'code.baseline':v['place.prior.code.baseline'],
  'runState.baseline':v['place.prior.runState.baseline']})
 for(const run of profile.runs)inspect(run.fields)
 return count
}
function resultFor(key,fields=state.v){
 const encoded=fields['check.'+key]
 if(!encoded||!wellFormedReport(key,encoded))return null
 const r=JSON.parse(encoded),spec=editorSpec(key)
 r.historical=historyReason(key,fields,r,spec)
 for(const c of r.checks)c.label=checkLabel(spec.id,c.label)
 return r
}
function resultSummary(r,status=''){
 if(!r){
  if(status==='stopped')return 'Run stopped · no result'
  if(status==='timeout')return 'Run timed out · no result'
  if(status==='unavailable')return 'Python unavailable · no result'
  return 'No result for this draft'
 }
 const score=!r.checks.length?'Checks couldn’t start · 0 of '+r.total+' ran':
  r.passed+' / '+r.total+' checks passed · '+r.checks.length+' ran'
 if(r.historical)return 'Historical result · '+score+' · '+r.historical
 return (r.verification?'Verification · ':'')+score
}
function showResults(key,readOnly=false){
 const r=resultFor(key)
 if(!r)return ''
 const bad=r.checks.find(c=>!c.ok)
 const change=variantId(key),lab=DATA.labs[key]
 const ok=r.passed===r.total&&!r.issue
 const headline=r.checks.length?r.passed+' / '+r.total+' checks passed':'Checks couldn’t start'
 const failed=!r.historical&&!ok
 const attributed=key.startsWith('mock')?'':'<small>'+(r.historical?'Earlier run':'Last run')+' · '+(r.assisted?'with requested help':'without requested help')+'</small>'
 const back=failed&&!readOnly&&editable(key)?btn('returnDraft:'+key,'Return to draft','primary','back'):''
 let coach=''
 if(!readOnly&&!r.historical&&r.verification){
  coach=note('Verified this solution. Your recall date stayed the same. Start fresh to practice from memory.','yes')
 }else if(!readOnly&&!r.historical&&lab&&!r.issue){
  if(ok)coach=note(r.assisted?'Start from a blank editor to try without help.':'Explain a changed case to test transfer.','yes')
  else if(lab.small&&lab.small===lab.hints[0]){
   coach=num('hint.'+key,3)?note('Hint 1 · '+lab.small):
    btn('labHint:'+key+':first','Show Hint 1 · counts as help','quiet','bulb')
  }else coach=note(lab.small?'Smaller example · '+lab.small:'Try the smallest failure by hand. Compare the state just before the wrong result.')
 }
 return `<div class="result stack" role="region" aria-label="${r.historical?'Historical test results':'Test results'}" tabindex="-1"><strong class="${r.historical?'':ok?'yes':'warn'}">${r.historical?'Historical result · ':''}${headline}</strong>`+
 (r.historical?note(readOnly?r.historical:r.historical+' '+(canRun?'Run tests to check this draft.':'Choose Export Python + tests to check this draft.')):'')+
 (r.issue?'<pre>'+esc(r.issue)+'</pre><small>'+r.checks.length+' of '+r.total+' checks ran.</small>':'')+
 (bad?'<b>'+esc(bad.label)+'</b><pre>'+esc(bad.detail)+'</pre>':'')+
 back+attributed+(key==='signal'?flightResults(r):'')+
 (r.output?more('Your output','<pre>'+esc(r.output)+'</pre>',true):'')+
 (r.checks.length?more('All checks',r.checks.map(x=>`<div class="${x.ok?'yes':'warn'}">${x.ok?'✓ Passed':'× Failed'} · ${esc(x.label)}</div>${!x.ok?'<pre>'+esc(x.detail)+'</pre>':''}`).join('')):'')+
 coach+(!readOnly&&!r.historical&&change?btn('freshVariant:'+change,ok?'Solve a changed rule':'Try a fresh contract','quiet','arrow'):'')+'</div>'
}
actions.runFailure=key=>{
 const result=runnerBox(key)?.querySelector('.result')
 if(!result||!editable(key))return
 result.focus({preventScroll:true})
 result.scrollIntoView({block:'start'})
}
actions.returnDraft=key=>{
 const el=getEditor(key)
 if(!el||!editable(key))return
 const view=editHistory.get(key)?.view
 el.focus({preventScroll:true})
 if(view?.text===el.value)positionEditor(el,view)
 else el.setSelectionRange(0,0)
 showEditCursor(el)
 el.scrollIntoView({block:'center'})
}
function runnerUnavailable(){
 if(PORTABLE)return 'Portable edition · Choose Export Python + tests to run the file with Python 3.10+ or use the full app for in-browser checks.'
 if(!/^https?:$/.test(location.protocol))return 'In-browser checks need the full app over HTTP or HTTPS. Choose Export Python + tests to run the file with Python 3.10+.'
 if(typeof Worker!=='function')return 'This browser cannot start a Python worker. Choose Export Python + tests to run the file with Python 3.10+.'
 if(typeof globalThis.WebAssembly?.instantiate!=='function')return 'This browser needs WebAssembly to run Python. Choose Export Python + tests to run the file with Python 3.10+.'
 return ''
}
function runtimeHint(key=''){
 if(!canRun)return runnerUnavailable()
 const local=offlineCapable&&!offline.working&&offline.appOk&&offline.pyOk
 const files=local?'Python and SQLite verified offline.':'The first run may download about 14 MB.'
 const timed=key.startsWith('mock')&&state.timer?.timed
 return files+' Code runs in this browser. The six seconds start after setup.'+(timed?' The mock clock keeps running.':'')
}
function refreshRuntimeStatus(){
 if(prepared&&!canPrepare(prepared.key))discardPreparation()
 const el=document.querySelector('[data-runtime]')
 if(el){
  const cue=runtimeHint(el.closest('[data-editor]')?.dataset.editor)
  if(el.textContent!==cue)el.textContent=cue
 }
 refreshMockRuntime()
}
actions.runtimeSettings=()=>actions.settings()

function editor(id,key=id,rows=13){
 const draft=scopeCode(id,key),status=val('runState.'+key)
 const report=resultFor(key)
 const initial=flight?.key===key?flight.status:!canRun?runnerUnavailable():
  status?resultSummary(null,status):report&&!report.historical?resultSummary(report):'Run when you’re ready.'
 const failed=report&&!report.historical&&(report.issue||report.passed!==report.total)
 const bar=line(ib('editUndo:'+key,'Undo edit','undo','','disabled'),ib('editRedo:'+key,'Redo edit','undo','redo','disabled'),
  ib('exportCode:'+id+':'+key,'Download Python with tests','download'),ib('drafts:'+id+':'+key,'Start a fresh draft or restore the last one','reset'))
 // The HTML parser consumes the first LF of a textarea. Supply it explicitly
 // so that intentional blank lines in the draft survive a render.
 return `<div class="editor-box" data-editor="${key}">
 <div class="editor-top"><span>${icon('lab',17)}Python</span>${bar}</div>
 <label class="sr" for="editor-${key}">Python draft</label>
 <textarea id="editor-${key}" class="editor" data-field="code.${key}" rows="${rows}" maxlength="40000" autocomplete="off" autocapitalize="off" spellcheck="false" autocorrect="off" wrap="off" placeholder="Write your solution from memory…">
${esc(draft)}</textarea>
 <div class="edit-tools" role="group" aria-label="Indentation and symbols">${btn('indent:out:'+key,'−4','indent','','aria-label="Outdent four spaces"')}${btn('indent:in:'+key,'+4','indent','','aria-label="Indent four spaces"')}${[':','()','[]','='].map((n,i)=>btn('indent:'+i+':'+key,n,'symbol')).join('')}</div>
 <div class="run-bar">${canRun?btn('run:'+id+':'+key,'Run tests','primary grow','play')+btn('stop','Stop','','stop','disabled'):btn('exportCode:'+id+':'+key,'Export Python + tests','primary grow','download')}</div>
 <div class="fallback" ${canRun&&status==='unavailable'?'':'hidden'}>${btn('exportCode:'+id+':'+key,'Download this draft with tests','quiet','download')}</div>
 <div class="engine" role="status" aria-atomic="true">${esc(initial)}</div>
 ${btn('runFailure:'+key,'View first failure','failure-link text','arrow',failed?'':'hidden')}
 ${key==='baseline'&&usedHelp(key)?note('This draft used help. Your next run will count as assisted.'):''}
 ${canRun?'<div class="runtime-hint"><small data-runtime>'+runtimeHint(key)+'</small>'+btn('runtimeSettings','Settings','text')+'</div>':''}</div>
 <div data-results="${key}">${showResults(key)}</div>`
}
function editorState(key,busy,msg,fallback=false){
 refreshProblems()
 const box=document.querySelector('[data-editor="'+CSS.escape(key)+'"]')
 if(!box)return
 if(busy&&flight?.key===key)flight.status=msg
 const run=box.querySelector('[data-do^="run:"]'),stop=box.querySelector('[data-do="stop"]')
 if(run){
  const next=busy?stop:run,previous=busy?run:stop
  if(next.disabled)next.disabled=false
  if(previous===document.activeElement)next.focus({preventScroll:true})
  if(!previous.disabled)previous.disabled=true
 }
 const download=box.querySelector('.fallback'),hideDownload=!fallback
 if(download.hidden!==hideDownload)download.hidden=hideDownload
 const status=box.querySelector('.engine')
 if(status.textContent!==msg)status.textContent=msg
 const previous=busy?null:resultFor(key)
 box.querySelector('.failure-link').hidden=!previous||!!previous.historical||(!previous.issue&&previous.passed===previous.total)
}

function refreshProblems(){
 const group=document.querySelector('[data-problems]')
 if(!group)return
 const i=+group.dataset.problems
 for(const [j,btn] of [...group.querySelectorAll('.segment button')].entries()){
  const key=mockCodeKey(i,j),report=resultFor(key),pending=flight?.key===key
  const stopped={stopped:'Stopped',timeout:'Timed out',unavailable:'Unavailable'}[val('runState.'+key)]
  const status=pending?flight.sent?'Running':'Starting':stopped||(
   report?.historical?'Historical':report?.issue?'Error':report?report.passed+'/'+report.total:
   writtenCode(editorSpec(key),val('code.'+key))?'Draft':'No run')
  const label='Problem '+(j?'B':'A')+' · '+status
  if(btn.textContent!==label)btn.textContent=label
 }
 const warning=group.querySelector('[data-switch-warning]')
 if(warning)warning.hidden=!flight?.key.startsWith('mock'+i+'p')
}

// One single-use worker can prepare from verified local files after a
// completed Run. It holds no source or grader until the next explicit Run.
let prepared=null
const editable=key=>!key.startsWith('mock')||canEditMock(+key[4])
function canPrepare(key){
 return canRun&&offlineCapable&&navigator.serviceWorker.controller&&offline.appOk&&offline.pyOk&&!offline.working&&
  !acceptingUpdate&&!document.hidden&&getEditor(key)&&editable(key)&&!navigator.connection?.saveData&&
  navigator.deviceMemory>=4&&navigator.hardwareConcurrency>=2
}
function releaseWorker(job){
 clearTimeout(job.alarm)
 job.worker?.terminate()
 job.worker=null
}
function discardPreparation(){
 if(prepared)releaseWorker(prepared)
 prepared=null
}
function prepareNext(id,key){
 if(!canPrepare(key))return
 const job=prepared={id,key}
 job.alarm=setTimeout(()=>{
  if(prepared!==job)return
  if(!canPrepare(key))return discardPreparation()
  startWorker(job,true)
 },400)
}
function stopWorker(message='',fallback=false){
 discardPreparation()
 if(!flight)return
 const job=flight
 flight=null
 releaseWorker(job)
 editorState(job.key,false,message,fallback)
 notifyRunSettled()
}
function abortRun(status,message){
 if(!flight)return
 set('runState.'+flight.key,status)
 stopWorker(message,status==='unavailable')
 save()
}
actions.stop=()=>stopWorker('Run stopped. You can run this draft again.')
navHooks.push(()=>stopWorker())
window.addEventListener('pagehide',()=>stopWorker('Run interrupted. Run again when ready.'))
document.addEventListener('visibilitychange',()=>{if(document.hidden)discardPreparation()})
if(canRun&&isSecureContext&&'serviceWorker' in navigator)navigator.serviceWorker.addEventListener('controllerchange',discardPreparation)
hooks.push(()=>{
 refreshProblems()
 if(prepared&&!canPrepare(prepared.key))discardPreparation()
 if(!flight)return
 if(getEditor(flight.key)&&editable(flight.key))editorState(flight.key,true,flight.status)
 else{
  const interrupted=flight.key.match(/^mock(\d)p([01])$/)
  stopWorker()
  if(interrupted&&document.querySelector('[data-problems]'))announce('Problem '+(+interrupted[2]?'B':'A')+' stopped. Run it again when ready.')
 }
})
function timeoutWorker(job,ms){
 clearTimeout(job.alarm)
 job.alarm=setTimeout(()=>{
  if(prepared===job)return discardPreparation()
  if(flight!==job)return
  if(ms===6000)abortRun('timeout','The checks stopped after 6 seconds. Check loop exits and repeated work, then run again. To try a smaller example separately, download the draft and run your own call in Python.')
  else abortRun('unavailable','Python took too long to load. '+(offlineCapable?'Check offline files in Settings':'Reconnect')+' or download your draft with tests.')
 },ms)
}
function stillCurrent(job){
 return flight===job&&getEditor(job.key)&&editable(job.key)&&scopeCode(job.id,job.key)===job.source
}
function runReady(job){
 if(!stillCurrent(job))return stopWorker('Run interrupted. Run again for this draft.')
 if(job.sent)return
 const {id,key,source,token,worker}=job,lab=getSpec(id)
 job.sent=true
 timeoutWorker(job,6000)
 editorState(key,true,'Running '+lab.checks+' checks…')
 try{worker.postMessage({type:'run',token,source,spec:specFor(lab),grader:DATA.grader})}
 catch{runtimeFailure(job)}
}
function acceptResult(job,raw){
 const {id,key}=job
 if(!stillCurrent(job))return stopWorker('Run interrupted. Run again for this draft.')
 const r=verifiedResult(job,raw)
 if(!r)return abortRun('unavailable','Unexpected Python response. Run again or download your draft with tests.')
 const summary=resultSummary(r)
 drop('runState.'+key)
 set('check.'+key,JSON.stringify(r))
 if(!key.startsWith('mock')){
  const pass=r.passed===r.total&&!r.issue
  if(r.verification)logEvent('lab'+id,'verification','pass',summary)
  else grade('lab'+id,r.assisted?'assisted':'independent',pass,summary)
  if(pass&&!r.assisted)set('recalled.'+key,1)
 }
 stopWorker(summary)
 save()
 const box=runnerBox(key)
 if(box)box.innerHTML=showResults(key)
 prepareNext(id,key)
}
function runtimeFailure(job){
 const verify=!job.sent&&offlineCapable&&!offline.working&&offline.pyOk
 if(prepared===job){
  discardPreparation()
  if(verify)workerQuery()
  return
 }
 if(flight!==job)return
 if(verify)workerQuery()
 if(job.cacheOnly&&!job.sent){
  // A cache entry might have disappeared since verification. One cold start
  // is safe before dispatch. Never automatically execute a draft twice.
  releaseWorker(job)
  startWorker(job,false)
  return
 }
 abortRun('unavailable',job.sent?
  'The checks stopped without a result. Run again or download the draft and tests.':
  'Python could not load. Reconnect'+(offlineCapable?' and verify files in Settings':'')+' or download the draft and tests.')
}
const workerProtocol=2
function startWorker(job,cacheOnly){
 job.cacheOnly=cacheOnly
 job.ready=false
 try{
  const worker=job.worker=new Worker(cacheOnly?'worker.js?prepare=1':'worker.js')
  const token=job.token=Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-')
  timeoutWorker(job,60000)
  worker.onerror=e=>{e.preventDefault();if(job.worker===worker)runtimeFailure(job)}
  worker.onmessage=({data})=>{
   if(worker!==job.worker||data?.token!==token)return
   const {type,value}=data
   if(data.protocol!==workerProtocol){
    if(prepared===job)return discardPreparation()
    if(flight===job)abortRun('unavailable','This tab and Python need the same update. Back up your work, then reload this tab and press Run tests.')
    return
   }
   if(type==='error')return runtimeFailure(job)
   if(type==='ready'&&!job.ready){
    job.ready=true
    if(flight===job)runReady(job)
   }else if(type==='progress'&&flight===job&&!job.sent&&plain(value,160))editorState(job.key,true,value)
   else if(type==='result'&&flight===job&&job.sent)acceptResult(job,value)
  }
  worker.postMessage({type:'init',protocol:workerProtocol,token,sqlite:job.id==='inbox',cacheOnly})
 }catch{runtimeFailure(job)}
}
actions.run=(id,key)=>{
 if(!canRun||acceptingUpdate||flight||!getEditor(key)||!editable(key))return
 const source=scopeCode(id,key)
 if(!source.trim())return editorState(key,false,'Write some Python before running the checks.')
 if(prepared&&(!prepared.worker||prepared.key!==key||!canPrepare(key)))discardPreparation()
 const job=flight=prepared||{id,key}
 prepared=null
 job.source=source
 job.assisted=usedHelp(key)
 job.binding={key,source:fingerprint(source),contract:contractVersion(getSpec(id))}
 job.recalled=recalledDraft(id,key)
 // A reload or interruption before a result must not look like an untested
 // draft or a failed case. Only the completed result replaces this marker.
 drop('check.'+key)
 set('runState.'+key,'stopped')
 runnerBox(key).replaceChildren()
 if(!job.ready)editorState(key,true,'Setting up Python…')
 save()
 if(job.ready)runReady(job)
 else if(job.worker)timeoutWorker(job,60000)
 else startWorker(job,false)
}
inputs.push((el,k)=>{
 if(!k.startsWith('code.'))return
 const key=k.slice(5)
 if(suspendedEdit?.key===key)forgetSuspendedEdit()
 drop('check.'+key,'runState.'+key)
 const msg=canRun?'Draft changed · Run to check this version.':runnerUnavailable()
 if(flight?.key===key)stopWorker(msg)
 else editorState(key,false,msg)
 const box=runnerBox(key)
 if(box?.firstChild)box.replaceChildren()
})

function exportedCode(id,key){
 const lab=getSpec(id),source=scopeCode(id,key)
 // Keep the editable module at the top and execute only the appended
 // checks in a new global namespace. Even a helper can shadow a draft name.
 return '# '+lab.title+'\n# '+lab.contract.replaceAll('\n','\n# ')+
 '\n# Run this file with Python 3.10+ after reviewing your code.\n\n'+source+
 '\n\n# --- Beat Byte checks below ---\n'+
 'if __name__ == "__main__":\n'+
 '    __import__("builtins").exec(r\'\'\'\n'+DATA.grader+
 '\nspec = json.loads(_spec_text)\nraise SystemExit(print_result(grade_python("", spec, _student)))\n'+
 '\'\'\', {"_student": __import__("builtins").globals(),\n'+
 '      "_spec_text": '+JSON.stringify(JSON.stringify(specFor(lab)))+'})\n'
}
actions.exportCode=(id,key)=>download('Beat-Byte-'+id+'.py',exportedCode(id,key),'text/x-python')

// One restore slot per editor. Empty editors and untouched templates are
// transitions, not authored code, and must not consume the last real draft.
function writtenCode(spec,source){
 if(!spec||!source?.trim()||source===spec.starter)return false
 if(spec.id==='inbox'){
  const intro='"""Implement the three public methods. Keep the constructor and close method."""\n'
  const earlier=intro+spec.starter.slice(spec.starter.indexOf('import sqlite3'))
   .replace('for the largest sequence at this station, or None.','for the highest sequence or None.')
  if(source===earlier)return false
 }
 return true
}
const authoredCode=(id,key)=>writtenCode(getSpec(id),scopeCode(id,key))
// Recall belongs to an attempt. Swapping a draft must neither erase an
// earlier pass nor attach it to an independent attempt still in progress.
function recalledDraft(id,key,previous=false){
 if(key.startsWith('mock'))return false
 const marker=(previous?'hadRecall.':'recalled.')+key
 if(Object.hasOwn(state.v,marker))return flag(marker)
 // Older records can have a review date but no retained event.
 const text=previous?val('prev.'+key):scopeCode(id,key)
 return key!=='repairBaseline'&&writtenCode(getSpec(id),text)&&
  (state.reviews['lab'+id]?.level>0||lifetimeSkills('independent').has('lab'+id))
}

actions.freshVariant=id=>{
 if(!DATA.labs[id]?.base)return
 const touched=['code','check','runState','why','hint','help','show','prev'].some(k=>Object.hasOwn(state.v,k+'.'+id))
 if(!touched)return go('lab:'+id)
 actions.drafts(id,id,'variant')
}
const explanationKeys=id=>['why.','whyPrompt.','whyRated.','previous.why.','previous.whyPrompt.','show.'].map(p=>p+id)
function replacingExplanation(id){
 const now=val('why.'+id),prior=val('previous.why.'+id)
 return !!(DATA.labs[id]?.base&&now.trim()&&prior.trim()&&now!==prior)
}
function rememberExplanation(id){
 if(!DATA.labs[id]?.base)return
 const now=val('why.'+id),prompt=val('whyPrompt.'+id)
 if(now.trim()){
  set('previous.why.'+id,now)
  if(prompt)set('previous.whyPrompt.'+id,prompt)
  else drop('previous.whyPrompt.'+id)
 }
 drop('why.'+id,'whyPrompt.'+id,'whyRated.'+id,'show.'+id)
}
function retryExplanation(id,commit){
 const reset=()=>{rememberExplanation(id);commit()}
 if(replacingExplanation(id))return guardReplacement(getSpec(id).title+' · Previous explanation',explanationKeys(id),reset)
 reset()
}
actions.drafts=(id,key,origin='')=>{
 if(!editable(key))return
 const previous=val('prev.'+key),authored=authoredCode(id,key)
 const copy=authored?(previous?'Your current code will replace the previous draft. Only one draft can be restored.':'Your current code will be available as the previous draft.'):
  previous?'Your previous draft stays available.':''
 const explanation=DATA.labs[key]?.base&&val('why.'+key).trim()
 const revisit=origin?link('lab:'+id,origin==='variant'?'Revisit variant':'Revisit lab','quiet','back'):''
 const owned=key.startsWith('mock')?' data-mock-dialog="'+key[4]+'"':''
 modal(origin==='variant'?'Revisit or start fresh?':'Fresh attempt',stack(
  '<p'+owned+'>'+(origin?'Revisit to keep this attempt as it is. ':'')+'Starting fresh clears this attempt’s tests and hints. '+copy+'</p>',
  explanation?note('Changing drafts moves your explanation to Previous explanation.'):'',
  line(revisit,btn('fresh:'+id+':'+key+':blank','Blank editor','primary'),btn('fresh:'+id+':'+key+':starter','Use starter')),
  previous&&!origin?btn('fresh:'+id+':'+key+':prev','Restore previous draft'+(flag('hadhelp.'+key)?' · used help':''),'','undo'):'',
  btn('close','Cancel','quiet')))
}
actions.fresh=(id,key,mode)=>{
 if(!editable(key))return
 const previous=val('prev.'+key),restore=mode==='prev',timer=state.timer
 if(restore&&!previous)return
 const commit=()=>{
  if(!editable(key)||key.startsWith('mock')&&state.timer!==timer)return
  const next=restore?previous:mode==='blank'?'':getSpec(id).starter
  const helped=restore&&flag('hadhelp.'+key),open=!getEditor(key)
  const recalled=restore&&recalledDraft(id,key,true)
  stopWorker()
  forgetPositions(open?'lab:'+id:state.route)
  forgetEditorHistory(key)
  if(authoredCode(id,key)){
   set('hadhelp.'+key,usedHelp(key)?1:0)
   if(!key.startsWith('mock'))set('hadRecall.'+key,recalledDraft(id,key)?1:0)
   set('prev.'+key,scopeCode(id,key))
  }else if(restore)drop('prev.'+key,'hadhelp.'+key,'hadRecall.'+key)
  rememberExplanation(key)
  if(['code.'+key,'why.'+key].includes(val('resume.key')))drop('resume.page','resume.key','resume.at')
  if(key==='baseline')drop('place.seen0')
  if(!key.startsWith('mock'))set('recalled.'+key,recalled?1:0)
  set('code.'+key,next)
  drop('check.'+key,'runState.'+key,'hint.'+key,'help.'+key,'show.'+key)
  if(helped)set('help.'+key,1)
  if(open)return go('lab:'+id)
  closeModal();render(true)
  actions.returnDraft(key)
 }
 const conflicts=[]
 if(!restore&&authoredCode(id,key)&&writtenCode(getSpec(id),previous)&&scopeCode(id,key)!==previous)conflicts.push('previous code draft')
 if(replacingExplanation(key))conflicts.push('previous explanation')
 if(!conflicts.length)return commit()
 const keys=['code.','prev.','help.','hadhelp.','recalled.','hadRecall.','hint.','check.','runState.'].map(p=>p+key).concat(explanationKeys(key))
 return guardReplacement(getSpec(id).title+' · '+conflicts.join(' and '),keys,commit)
}

// Textareas cannot add setRangeText edits to the native undo manager. Keep
// both typing and commands in one bounded in-memory history per active draft.
// The record contains only the current text, never this sequence of edits.
const editHistory=new Map()
const editKey=el=>el.dataset.field.slice(5)
const editView=el=>({text:el.value,a:el.selectionStart,b:el.selectionEnd,direction:el.selectionDirection,top:el.scrollTop,left:el.scrollLeft})
function positionEditor(el,view){
 el.setSelectionRange(view.a,view.b,view.direction)
 el.scrollTop=view.top
 el.scrollLeft=view.left
}
function editButtons(el,history){
 const box=el.closest('.editor-box')
 box.querySelector('[data-do^="editUndo:"]').disabled=!history.undo.length
 box.querySelector('[data-do^="editRedo:"]').disabled=!history.redo.length
}
// A single Search detour may keep recent Undo and Redo steps in this tab.
// Cap the retained UTF-16 text at 1 MiB even for very long drafts.
let suspendedEdit=null
function forgetSuspendedEdit(){suspendedEdit=null}
function forgetEditorHistory(key){
 if(!key||suspendedEdit?.key===key)forgetSuspendedEdit()
 if(key)editHistory.delete(key)
 else editHistory.clear()
 // A former writer can continue in the same textarea after yielding.
 const el=document.querySelector('textarea.editor')
 if(el&&(!key||editKey(el)===key)){
  const clean={owner:state,timer:state.timer,view:editView(el),undo:[],redo:[]}
  editHistory.set(editKey(el),clean)
  editButtons(el,clean)
 }
}
function compactHistory(h){
 let remaining=512*1024-h.view.text.length
 const undo=[],redo=[]
 for(let i=1;i<=80;i++){
  for(const [steps,kept] of [[h.undo,undo],[h.redo,redo]]){
   const step=steps.at(-i)
   if(!step||kept.length!==i-1)continue
   const size=step.before.text.length+step.after.text.length
   if(size>remaining)continue
   kept.unshift(step);remaining-=size
  }
 }
 return {owner:h.owner,timer:h.timer,view:h.view,undo,redo}
}
navHooks.push((next,{viaSearch,back,from,to}={})=>{
 const el=document.querySelector('textarea.editor'),key=el&&editKey(el)
 const history=editHistory.get(key)
 editHistory.clear()
 if(viaSearch&&history&&editable(key)&&!passive&&!stale){
  suspendedEdit={key,entry:from,route:state.route,history:compactHistory(history)}
 }else if(suspendedEdit&&back&&suspendedEdit.entry===to){
  const {key,route,history}=suspendedEdit
  if(next===route&&history.owner===state&&history.timer===state.timer&&!passive&&!stale&&
   (!key.startsWith('mock')||state.timer&&!state.timer.closed&&!expiredMock(state.timer)))editHistory.set(key,history)
  forgetSuspendedEdit()
 }else if(!next.startsWith('book:'))forgetSuspendedEdit()
})

hooks.push(()=>{
 const el=document.querySelector('textarea.editor')
 for(const [key,h] of editHistory){
  const paused=key.startsWith('mock')&&state.timer?.paused&&!state.timer.closed
  if(h.owner!==state||h.timer!==state.timer||!el&&!paused)editHistory.delete(key)
 }
 if(!el)return
 const key=editKey(el),previous=editHistory.get(key)
 if(previous&&previous.view.text===el.value){
  positionEditor(el,previous.view)
  editButtons(el,previous)
 }else editHistory.set(key,{owner:state,timer:state.timer,view:editView(el),undo:[],redo:[]})
})
function rememberEditPosition(el){
 if(!el?.matches?.('textarea.editor'))return
 const history=editHistory.get(editKey(el))
 if(history&&el.isConnected&&history.view.text===el.value)history.view=editView(el)
}
document.addEventListener('selectionchange',()=>rememberEditPosition(document.activeElement))
document.addEventListener('focusout',e=>rememberEditPosition(e.target))
document.addEventListener('scroll',e=>rememberEditPosition(e.target),true)
function commitEdit(el,history,before){
 const after=history.view=editView(el)
 history.before=null
 if(before.text===after.text)return
 history.undo.push({before,after})
 if(history.undo.length>80)history.undo.shift()
 history.redo.length=0
 editButtons(el,history)
}
function replayEdit(el,redo,notify=true){
 const key=editKey(el),history=editHistory.get(key)
 if(!history||history.composition||!editable(key))return
 const step=(redo?history.redo:history.undo).pop()
 if(step){
  const destination=redo?history.undo:history.redo
  destination.push(step)
  history.view=redo?step.after:step.before
 }
 history.before=null
 el.focus({preventScroll:true})
 el.value=history.view.text
 positionEditor(el,history.view)
 editButtons(el,history)
 if(step&&notify){
  history.replaying=true
  el.dispatchEvent(new Event('input',{bubbles:true}))
  history.replaying=false
 }
}
actions.editUndo=key=>replayEdit(getEditor(key),false)
actions.editRedo=key=>replayEdit(getEditor(key),true)
document.addEventListener('compositionstart',e=>{
 const el=e.target
 if(el.matches('.editor'))editHistory.get(editKey(el)).composition=editView(el)
})
document.addEventListener('compositionend',e=>{
 const el=e.target
 if(!el.matches('.editor'))return
 const h=editHistory.get(editKey(el))
 if(h?.composition){commitEdit(el,h,h.composition);h.composition=null}
})
const historyInput=e=>e.inputType==='historyUndo'||e.inputType==='historyRedo'
document.addEventListener('input',e=>{
 const el=e.target
 if(!el.matches('.editor'))return
 const h=editHistory.get(editKey(el))
 if(!h||h.replaying||h.composition)return
 // Some platform undo gestures send only a non-cancelable input. Restore
 // our transaction before the shared input listener saves the draft.
 if(historyInput(e))replayEdit(el,e.inputType==='historyRedo',false)
 else commitEdit(el,h,h.before||h.view)
},true)
function showEditCursor(el){
 const style=getComputedStyle(el),height=parseFloat(style.lineHeight)
 const end=el.selectionDirection==='backward'?el.selectionStart:el.selectionEnd
 const lines=el.value.slice(0,end).split('\n'),top=(lines.length-1)*height
 if(top<el.scrollTop)el.scrollTop=top
 else if(top+height+24>el.scrollTop+el.clientHeight)el.scrollTop=top+height+24-el.clientHeight
 if(el.selectionStart!==el.selectionEnd)return
 const ctx=document.createElement('canvas').getContext('2d')
 if(!ctx)return
 ctx.font=style.font
 const tab=ctx.measureText('    ').width
 const width=lines.at(-1).split('\t').reduce((x,s,i)=>(i?x+tab-x%tab:0)+ctx.measureText(s).width,0)
 if(width<el.scrollLeft)el.scrollLeft=Math.max(0,width-12)
 else if(width+30>el.scrollLeft+el.clientWidth)el.scrollLeft=width+30-el.clientWidth
}
function editAt(el,op){
 const key=editKey(el),history=editHistory.get(key)
 if(!editable(key)||!history||history.composition)return
 const view=editView(el),{a,b,text}=view
 const start=a?text.lastIndexOf('\n',a-1)+1:0,line=text.slice(start,a)
 let x=a,y=b,insert='',offset=0,low=a,high=b
 const block=op==='out'||(op==='in'&&a!==b)
 if(block){
  x=start
  // A selection ending at the next line's first column excludes that line.
  const end=a===b?b:text.indexOf('\n',text[b-1]==='\n'?b-1:b)
  y=end===-1?text.length:end
  let row=start
  insert=text.slice(x,y).split('\n').map(s=>{
   const next=op==='in'?'    '+s:s.replace(/^(?: {0,3}\t| {1,4})/,'')
   const delta=next.length-s.length
   if(a>row)low+=Math.max(row-a,delta)
   if(b>row)high+=Math.max(row-b,delta)
   row+=s.length+1
   return next
  }).join('\n')
 }else if(op==='enter')insert='\n'+line.match(/^[ \t]*/)[0]+(line.trimEnd().endsWith(':')?'    ':'')
 else if(op==='in')insert='    '
 else{
  insert=[':','()','[]','='][+op]
  if(insert.length===2){insert=insert[0]+text.slice(a,b)+insert[1];offset=-1}
 }
 if(text.length-(y-x)+insert.length>el.maxLength)return fieldError(el.dataset.field,'This edit would exceed 40,000 text units. Shorten the draft first.')
 el.focus({preventScroll:true})
 if(insert===text.slice(x,y)){
  if(!block)el.setSelectionRange(y,y)
  return
 }
 history.before=view
 el.setRangeText(insert,x,y,'end')
 if(!block)low=high=x+insert.length+offset
 positionEditor(el,{...view,a:low,b:high})
 showEditCursor(el)
 el.dispatchEvent(new Event('input',{bubbles:true}))
}
actions.indent=(op,key)=>editAt(getEditor(key),op)
document.addEventListener('keydown',e=>{
 const el=e.target
 if(!el.matches('.editor')||e.isComposing||e.defaultPrevented)return
 const command=(e.ctrlKey||e.metaKey)&&!e.altKey,k=e.key.toLowerCase()
 if(command&&(k==='z'||k==='y')){
  e.preventDefault();replayEdit(el,k==='y'||e.shiftKey)
 }else if(command&&e.key==='Enter'){
  e.preventDefault()
  el.closest('.editor-box').querySelector('[data-do^="run:"]')?.click()
 }else if(e.key==='Enter'||(e.key==='Tab'&&e.altKey)){
  e.preventDefault();editAt(el,e.key==='Enter'?'enter':e.shiftKey?'out':'in')
 }
})
document.addEventListener('beforeinput',e=>{
 const el=e.target
 if(!el.matches('.editor')||e.defaultPrevented||e.isComposing)return
 if(e.cancelable&&historyInput(e)){
  e.preventDefault();replayEdit(el,e.inputType==='historyRedo')
 }else if(e.cancelable&&e.inputType==='insertLineBreak'){
  e.preventDefault();editAt(el,'enter')
 }else editHistory.get(editKey(el)).before=editView(el)
})

// --- settings.js ---
// Cache readiness is reported by the active, controlling worker. A successful
// registration alone says nothing about which files actually survived storage.
const offlineCapable=!PORTABLE&&isSecureContext&&/^https?:$/.test(location.protocol)&&'serviceWorker' in navigator
let registration=null,acceptingUpdate=null,cacheJob=null,updateChoice=null,updateAlarm
let offline={status:'Checking local files…',appOk:false,pyOk:false,version:'',working:true}
const settingsButton=(k,value,label)=>btn('preference:'+k+':'+value,label,
 val(k,k==='theme'?'dark':'0')===value?'selected':'','','aria-pressed="'+(val(k,k==='theme'?'dark':'0')===value)+'"')
let versionMessage='',checkingUpdate=false,runBlocked=false
function offlinePanel(){
 if(PORTABLE)return note('This single file includes lessons, missions, editors and downloadable Python tests. The full app adds in-browser Python and SQLite.')
 const capability=canRun?'':note(runnerUnavailable(),'warn')
 if(!offlineCapable)return stack(note('Offline caching needs a secure site and service workers. '+(canRun?'Run tests while connected or download them to keep.':'You can still edit drafts and download tests.')),capability)
 return stack('<section class="stack offline-group" aria-labelledby="cache-title"><h3 id="cache-title">Offline files</h3>',
  '<div id="cacheState" class="notice" role="status" tabindex="-1"></div>',capability,
  btn('repairCache','Retry app caching','primary','reset'),
  canRun?btn('cacheRuntime','Save Python + SQLite · 14 MB','primary','download'):'',
  line(btn('verifyCache','Verify files','quiet','saved')),
  '<small id="cacheVersion"></small>',
  '<small id="cacheHint" hidden>After you run tests, Beat Byte may briefly prepare a fresh interpreter from local files to speed up the next run. Your code runs only when you start a test.</small></section>',
  '<section class="stack offline-group" id="updateGroup" aria-labelledby="update-title"><h3 id="update-title">App updates</h3>',
  '<div id="versionState" class="notice" role="status" tabindex="-1"></div>',
  line(btn('checkUpdate','Check for update','quiet','reset'),btn('applyUpdate','Save drafts and update','quiet','reset'),
   btn('deferUpdate','Continue rehearsal','primary'),btn('confirmUpdate','Update now','quiet','reset')),'</section>')
}
function showUpdate(message){
 versionMessage=message;runBlocked=false
 updateOffline({})
 if(message&&!$('versionState'))toast(message,'background')
}
function notifyRunSettled(){
 if(!runBlocked)return
 runBlocked=false
 updateOffline({})
}
function updateStatus(waiting){
 if(acceptingUpdate)return 'Drafts saved. Applying the new version…'
 if(versionMessage)return versionMessage
 if(!waiting)return ''
 if(!canPersist())return 'An update is waiting. Check saving in Backup and recovery before reloading.'
 if(runBlocked&&flight)return 'Finish the active Python run before updating.'
 if(updateChoice){
  const t=updateChoice.timer
  if(t.closed)return 'The rehearsal ended. Your answers are locked for review and will stay saved after the update.'
  if(t.interrupted)return 'This rehearsal is already marked interrupted. Your answers will stay saved after the update.'
  return 'Updating reloads the app and marks this rehearsal interrupted. '+
   (t.timed?'The clock keeps running with the same deadline.':'Your self-paced time keeps running.')+' Your answers will be saved.'
 }
 return 'An update is ready. Save your drafts and update when you’re ready.'
}
function updateOffline(change){
 offline={...offline,...change}
 refreshRuntimeStatus()
 const box=$('offlineBox')
 if(!$('modal').open||!box||!$('cacheState'))return
 const {status,working,appOk,pyOk,version}=offline
 const warning=offline.failed||!appOk&&!working
 const result=$('cacheState'),update=$('versionState')
 result.className='notice'+(warning?' warn':appOk&&pyOk&&!working?' yes':'')
 if(result.textContent!==status)result.textContent=status
 $('cacheVersion').textContent=version?'Local build · '+version:''
 $('cacheHint').hidden=!canRun||!pyOk
 const waiting=!!registration?.waiting
 const message=updateStatus(waiting)
 update.hidden=!message
 if(update.textContent!==message)update.textContent=message
 if(updateChoice){
  const defer=box.querySelector('[data-do="deferUpdate"]')
  defer.textContent=updateChoice.timer.closed?'Review rehearsal':'Continue rehearsal'
 }
 $('updateGroup').hidden=!message&&!waiting&&!appOk
 const visible={repairCache:!appOk,cacheRuntime:appOk&&!pyOk,verifyCache:appOk,checkUpdate:appOk&&!waiting,
  applyUpdate:waiting&&!updateChoice,confirmUpdate:!!updateChoice,deferUpdate:!!updateChoice}
 const active=document.activeElement
 for(const el of box.querySelectorAll('button')){
  const action=el.dataset.do
  const busy=!!(working||checkingUpdate||acceptingUpdate)
  el.setAttribute('aria-disabled',String(busy&&action!=='deferUpdate'))
  el.hidden=!visible[action]&&!(working&&el===active)
 }
 if(active?.hidden&&box.contains(active)){
  const target=active.closest('#updateGroup')&&message?update:result
  target.focus({preventScroll:true});target.scrollIntoView({block:'nearest'})
 }
}
// Only equivalent reads can share a pending port. A repair, activation
// or timeout invalidates it. Completed results never satisfy a new check.
function retireCacheJob(){
 if(!cacheJob)return
 clearTimeout(cacheJob.alarm)
 cacheJob.port.close()
 cacheJob=null
}
function workerQuery(op='verify'){
 const worker=navigator.serviceWorker?.controller
 if(!worker||acceptingUpdate||op==='runtime'&&!canRun)return
 if(cacheJob?.worker===worker&&(op==='verify'||cacheJob.op!=='verify'))return
 retireCacheJob()
 const channel=new MessageChannel(),job={worker,op,port:channel.port1}
 cacheJob=job
 const current=()=>cacheJob===job&&worker===navigator.serviceWorker.controller
 const optional='Couldn’t save Python and SQLite. Reconnect or free space, then retry.'
 function finish(change){
  if(!current())return
  retireCacheJob()
  updateOffline({...change,working:false})
 }
 function fail(){
  if(!current())return
  if(op==='runtime'){
   retireCacheJob()
   return workerQuery('lessons')
  }
  const status=(op==='lessons'?optional+' ':'')+'Could not verify the app files. Reconnect and choose Retry app caching.'
  finish({status,appOk:false,pyOk:false,failed:true})
 }
 const status=op==='runtime'?'Saving the Python runtime…':op==='repair'?'Refreshing app files…':
  op==='lessons'?optional+' Checking lessons…':'Verifying cached files…'
 updateOffline({failed:false,working:true,status,...(op==='lessons'?{appOk:false,pyOk:false}:{})})
 const renew=()=>{clearTimeout(job.alarm);job.alarm=setTimeout(fail,60000)}
 renew()
 job.port.onmessage=({data})=>{
  if(!current())return
  if(data?.type==='progress'){
   renew()
   updateOffline({status:'Verified '+data.count+' of '+data.total+' files…'})
  }else if(data?.type==='status'&&typeof data.appOk==='boolean'&&typeof data.pyOk==='boolean'){
   const {appOk,pyOk,version}=data
   const partial=op==='lessons'||op==='runtime'&&!pyOk
   const message=!appOk?'App cache incomplete. Reconnect and choose Retry app caching.':
    !canRun||partial?'Lessons ready offline.':pyOk?'Ready offline · lessons, Python and SQLite verified.':'Lessons ready offline · Python and SQLite are not fully cached.'
   finish({status:(partial?optional+' ':'')+message,appOk,pyOk,version,failed:!appOk||partial})
  }else fail()
 }
 try{worker.postMessage({op},[channel.port2])}catch{fail()}
}
// The last countdown tick can finish a rehearsal while the choice is open.
timers.push(()=>{
 if(updateChoice&&$('versionState')&&updateStatus(!!registration?.waiting)!==$('versionState').textContent)updateOffline({})
})
function updateNotice(){
 if(registration?.waiting){versionMessage='';updateChoice=null}
 updateOffline({})
}
async function registerOffline(){
 if(!offlineCapable)return
 try{
  updateOffline({working:true,status:'Saving and checking the app…'})
  registration=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'})
  const observe=worker=>worker?.addEventListener('statechange',()=>{
   if(worker.state==='installed'&&navigator.serviceWorker.controller)setTimeout(updateNotice,0)
   if(worker.state==='redundant'&&!navigator.serviceWorker.controller)updateOffline({status:'App files could not be saved. Reconnect and choose Retry app caching.',working:false,appOk:false})
  })
  observe(registration.installing)
  registration.addEventListener('updatefound',()=>observe(registration.installing))
  if(registration.waiting)updateNotice()
  if(navigator.serviceWorker.controller)workerQuery()
  else if(!registration.installing&&!registration.active)throw Error()
  else setTimeout(()=>{
   if(!navigator.serviceWorker.controller)updateOffline({status:'Offline access is unverified. Reconnect and choose Retry app caching.',working:false})
  },30000)
 }catch{updateOffline({status:'Couldn’t start offline storage. Reconnect and choose Retry app caching. If it still fails, check site storage permissions.',working:false,appOk:false})}
}
function wouldInterrupt(t){
 return !!(t&&!t.closed&&!t.paused&&!t.interrupted)
}
function finishUpdate(message){
 clearTimeout(updateAlarm)
 acceptingUpdate=updateChoice=null
 showUpdate(message)
}
function onControllerChange(){
 retireCacheJob()
 if(acceptingUpdate){
  const {worker,timer}=acceptingUpdate
  tickMock()
  const current=navigator.serviceWorker.controller
  const safe=current===worker&&!flight&&(!wouldInterrupt(state.timer)||timer===state.timer)
  if(safe&&canPersist()&&save(true)){location.reload();return}
  finishUpdate('The update was installed. Keep this tab open and back up your work before reloading.')
  if(!canPersist())backupDialog()
 }else{
  updateChoice=null;versionMessage='';runBlocked=false
 }
 if(navigator.serviceWorker.controller)workerQuery()
 else updateOffline({appOk:false,pyOk:false,working:false,status:'Offline access is unverified. Choose Retry app caching.'})
}
if(offlineCapable){
 navigator.serviceWorker.addEventListener('controllerchange',onControllerChange)
 window.addEventListener('load',registerOffline,{once:true})
}
actions.verifyCache=()=>workerQuery()
actions.repairCache=()=>navigator.serviceWorker.controller?workerQuery('repair'):registerOffline()
actions.cacheRuntime=()=>workerQuery('runtime')
actions.checkUpdate=async()=>{
 if(checkingUpdate||acceptingUpdate)return
 checkingUpdate=true
 showUpdate('Checking for a newer version…')
 updateOffline({})
 try{
  await registration.update()
  if(registration.waiting)updateNotice()
  else if(registration.installing){
   const next=registration.installing
   showUpdate('Checking the new version. Your current files stay available.')
   next.addEventListener('statechange',()=>{
    if(next.state==='redundant')showUpdate('The new version could not be verified. Your current version is still available.')
   })
  }else{showUpdate('No newer version found.');workerQuery()}
 }catch{showUpdate('Could not check for an update. Try again when connected.')}
 finally{checkingUpdate=false;updateOffline({})}
}
function applyUpdate(choice){
 if(checkingUpdate||acceptingUpdate||offline.working)return
 updateChoice=null
 const waiting=registration?.waiting
 if(!waiting)return actions.checkUpdate()
 if(choice&&choice.worker!==waiting)return showUpdate('The available update changed. Review it before continuing.')
 if(flight){
  versionMessage='';runBlocked=true
  return updateOffline({})
 }
 tickMock()
 if(!canPersist()||!save(true)){
  versionMessage=''
  return backupDialog()
 }
 // An update is allowed to interrupt only the specific live attempt the
 // learner chose. A paused, locked or already interrupted run needs no prompt.
 const timer=state.timer
 if(wouldInterrupt(timer)&&choice?.timer!==timer){
  updateChoice={timer,worker:waiting}
  versionMessage=''
  updateOffline({})
  return focusInView($('offlineBox').querySelector('[data-do="deferUpdate"]'))
 }
 stopWorker('')
 acceptingUpdate={worker:waiting,timer}
 retireCacheJob()
 updateOffline({})
 updateAlarm=setTimeout(()=>finishUpdate('Activation is taking longer than expected. Check for updates again before reloading.'),30000)
 try{waiting.postMessage({op:'activate'})}
 catch{finishUpdate('The update couldn’t start. Check for updates and try again.')}
}
actions.applyUpdate=()=>applyUpdate()
actions.confirmUpdate=()=>{if(updateChoice)applyUpdate(updateChoice)}
actions.deferUpdate=()=>{
 updateChoice=null
 closeModal()
}
actions.settings=()=>{
 updateChoice=null
 modal('Settings',stack(eyebrow('Appearance','sun'),
  '<div class="segment" role="group" aria-label="Theme">'+['Dark','Light','System'].map(n=>settingsButton('theme',n.toLowerCase(),n)).join('')+'</div>',
  '<div class="segment" role="group" aria-label="Motion">'+settingsButton('quiet','0','System motion')+settingsButton('quiet','1','Reduce motion')+'</div>',
  eyebrow('Your progress','notebook'),btn('backup','Backup and recovery','quiet','saved'),
  '<small>Local saves belong to this site and browser profile. Keep a private backup before changing devices or clearing site data.</small>',
  PORTABLE||!offlineCapable?eyebrow(PORTABLE?'Portable edition':'Offline access','download'):'','<div id="offlineBox">'+offlinePanel()+'</div>',
  more('Keyboard and access','<p>Use Tab and Shift + Tab to move between controls. Enter or Space activates a button. Escape closes dialogs. Ctrl or ⌘ + K opens search. In a full-app editor, Ctrl or ⌘ + Enter runs tests. Enter continues indentation. The −4 and +4 keys above Run change indentation.</p>'),
  more('About Beat Byte',stack('<p>Independent practice for Amazon Leo SDE II. Interview formats are rehearsal scenarios. Coaching is scripted. There is no audio recording or remote evaluator.</p>',
  ...Object.entries(DATA.licenses).filter(([n])=>!PORTABLE||!['pyodide','python'].includes(n)).map(([n,s])=>more(n+' · license','<pre class="license">'+esc(s)+'</pre>'))))), 'settings')
 updateOffline({})
 if(offlineCapable&&navigator.serviceWorker.controller&&!cacheJob)workerQuery()
}
actions.preference=(key,value)=>{
 set(key,value);theme();save()
 const clicked='preference:'+key+':'+value
 for(const el of $('modal').querySelectorAll('[data-do^="preference:'+key+':"]')){
  const pressed=el.dataset.do===clicked
  el.classList.toggle('selected',pressed);el.setAttribute('aria-pressed',String(pressed))
 }
 if(key==='quiet'&&value==='1')pausePlayback()
}


// --- signal.js ---
// All totals and all frontier frames are derived from this small directed graph.
const edges=['AB','BF','AC','CD','DF','BD']
const firstDelay=[4,38,7,3,6,16],stormDelay=[3,23,10,17,6,4]
const cost=(path,delay)=>Array.from(path.slice(1),(n,i)=>delay?delay[edges.indexOf(path[i]+n)]:1).reduce((a,b)=>a+b,0)
const choices=n=>edges.filter(e=>e[0]===n).map(e=>e[1])
const isPath=p=>typeof p==='string'&&p.length<=5&&p.startsWith('A')&&Array.from(p.slice(1)).every((n,i)=>choices(p[i]).includes(n))
const hops=n=>n+' hop'+(n===1?'':'s')
const spaced=path=>[...path].join(' → ')
const routeNames=['Fewest hops','Beat 20 ms','Explore the frontier','Fix the heap','Beat 15 ms','Explain your route']
function trace(delay){
 const frames=[],best={A:0},settled=[],queue=[['A',0,'A']]
 function frame(tip,path=''){
  frames.push({tip,path,settled:[...settled],queue:queue.map(x=>[...x]),best:{...best}})
 }
 frame(delay?'Start with A at 0 ms. The heap selects the smallest arrival time.':'Put A in a FIFO queue. Each link counts as one hop.')
 while(queue.length){
  const [node,d,path]=queue.shift()
  if(best[node]<d){frame(node+' at '+d+' is stale. A cheaper route already exists.');continue}
  settled.push(node)
  if(node==='F'){
   frame('F leaves the '+(delay?'heap':'queue')+' at '+(delay?d+' ms':hops(d))+'. '+spaced(path)+' wins.',path);break
  }
  const msg=[]
  for(const dest of choices(node)){
   const next=d+(delay?delay[edges.indexOf(node+dest)]:1)
   if(next<(best[dest]??Infinity)){
    msg.push(best[dest]===undefined?dest+' enters at '+next:dest+' improves from '+best[dest]+' to '+next)
    best[dest]=next;queue.push([dest,next,path+dest])
   }else msg.push(dest+' keeps '+best[dest])
  }
  if(delay)queue.sort((a,b)=>a[1]-b[1])
  frame('Remove '+node+'. '+msg.join('. ')+'.',path)
 }
 return frames
}
const signalStep=()=>num('sig.step',6)
const pathNow=()=>isPath(val('sig.path'))?val('sig.path'):'A'
const delayFor=i=>i===4||i===5?stormDelay:i>0?firstDelay:null
const optimal=delay=>trace(delay).at(-1).best.F
const routeWon=(s,p)=>p.endsWith('F')&&(s===0?cost(p)===optimal(null):cost(p,delayFor(s))<(s===4?15:20))
const terminalTip='F ends this route. Undo a hop or retry from A.'
const inFrontier=(frame,[n,d])=>frame.best[n]===d&&!frame.settled.includes(n)
function frontier(){
 const weighted=flag('sig.weighted'),frames=trace(weighted?firstDelay:null)
 // The single cursor in an earlier save belongs only to the current search.
 const index=Math.min(num('sig.frame'+Number(weighted),9999,num('sig.frame')),frames.length-1)
 return {weighted,frames,index,current:frames[index]}
}
function saveFrame(weighted,index){
 set('sig.frame'+Number(weighted),index)
 drop('sig.frame')
}
let flying='',frontierTimer=0,expanded=false
const positions={A:[13,43],B:[46,18.5],C:[34,66],D:[68,61.5],F:[87.5,33]}
const compactPositions={A:[14,40],B:[44,15],C:[31,64],D:[69,65],F:[86,35]}
const shortMapRule='(min-width:721px) and (max-width:1000px) and (orientation:landscape)'
// The paths stretch to the panel. Keep the labels in their own pixel aspect
// ratio so a larger explanation or a rotated phone cannot squash the type.
function measureNetwork(){
 const svg=document.querySelector('svg.network')
 if(!svg||!svg.querySelector('.sticker'))return
 const {width,height}=svg.getBoundingClientRect()
 if(!width||!height)return
 const compact=svg.classList.contains('compact')
 const px=width<365?11.4:width<500?12:width<700?13:15
 const ratio=px/(compact?12:15)
 const {width:w,height:h}=svg.viewBox.baseVal
 for(const label of svg.querySelectorAll('.sticker'))label.setAttribute('transform','scale('+(w/width*ratio)+' '+(h/height*ratio)+')')
}
const mapObserver=typeof ResizeObserver!=='undefined'?new ResizeObserver(measureNetwork):null
const flightPortrait=matchMedia('(min-width:481px) and (max-width:820px) and (orientation:portrait)')
function flightHeight(){
 const map=document.querySelector('.console:not(.expanded) .flight-map')
 if(!map||!flightPortrait.matches||$('flight-result'))return
 const controls=document.querySelector('.route-controls')
 if(!controls)return
 const nav=document.querySelector('nav')
 const bottom=getComputedStyle(nav).position==='fixed'?nav.getBoundingClientRect().top:innerHeight
 const box=document.querySelector('.route-box')
 // Reserve one line for the equation before the second weighted hop.
 const extra=signalStep()&&!box.querySelector('small')?1.32*parseFloat(getComputedStyle(document.documentElement).fontSize)+parseFloat(getComputedStyle(box).rowGap):0
 const space=bottom-12-scrollY-controls.getBoundingClientRect().bottom+map.getBoundingClientRect().height-extra
 map.style.setProperty('--flight-room',Math.floor(space)+'px')
}
const flightObserver=typeof ResizeObserver!=='undefined'?new ResizeObserver(flightHeight):null
window.addEventListener('resize',flightHeight)
function watchNetwork(){
 mapObserver?.disconnect()
 flightObserver?.disconnect()
 const map=document.querySelector('.map')
 if(!map)return
 mapObserver?.observe(map)
 if(map.matches('.flight-map')){
  for(const element of document.querySelectorAll('#bar,nav,#warning,.pace,.mission-title,.objective,.route-box,.route-controls'))flightObserver?.observe(element)
  flightHeight()
 }
 measureNetwork()
}
hooks.push(watchNetwork)
function mapHTML(s,p,delay,frame=null){
 const compact=matchMedia('(max-width:600px)').matches
 const pos=compact?compactPositions:positions
 const w=compact?370:800,h=compact?345:472
 const point=n=>[pos[n][0]*w/100,pos[n][1]*h/100]
 const cur=p.slice(-1),active=choices(cur),done=frame?frame.settled:Array.from(p)
 const moving=(!prefersReduced()&&flying) || ''
 const flight=[0,1,4].includes(s),interactive=flight&&!routeWon(s,p)
 const links=edges.map((edge,i)=>{
  let [a,b]=edge,[x,y]=point(a),[u,v]=point(b)
  const short=(compact||matchMedia(shortMapRule).matches)&&['AC','DF'].includes(edge)
  const on=p.includes(edge),arrowT=short?.53:delay?.68:.57
  const X=t=>x+(u-x)*t, Y=t=>y+(v-y)*t
  const tx=X(arrowT),ty=Y(arrowT)
  let d=`M${x},${y} L${u},${v}`
  const [rx,ry]=edge==='BD'?[.48,.48]:[.42,.42]
  const labelX=short?X(.5)+(edge==='AC'?-27:26)*(compact?1:2):X(rx),labelY=short?Y(.5)+(compact?35:34):Y(ry)
  const mw=compact?43:57,mh=compact?21:26
  const label=delay?`<g transform="translate(${labelX} ${labelY})"><g class="sticker"><rect x="${-mw/2}" y="${-mh/2}" width="${mw}" height="${mh}" rx="${mh*.47}" /><text y="1" text-anchor="middle" dominant-baseline="middle">${delay[i]} ms</text></g></g>`:''
  const pulse=edge===moving?`<circle r="${compact?5:7}" fill="white" class="pulse"><animateMotion path="${d}" dur=".43s" fill="freeze"/></circle>`:''
  return `<g class="edge ${on?'lit':''}"><path class="track" d="${d}"/><path class="direction" transform="translate(${tx} ${ty}) rotate(${Math.atan2(v-y,u-x)*180/Math.PI})" d="${compact?'M-5 -5 3 0-5 5':'M-8 -7 4 0-8 7'}"/>${label}${pulse}</g>`
 }).join('')
 flying=''
 const nodes=Object.keys(pos).map(n=>{
  const [x,y]=pos[n],on=done.includes(n),focus=cur===n
  const queued=frame?.queue.some(entry=>entry[0]===n&&inFrontier(frame,entry))
  const targets=choices(n).map(k=>k+(delay?' in '+delay[edges.indexOf(n+k)]+' milliseconds':'')).join(', ')
  const desc=[n,n==='A'?'start':n==='F'?'destination':'satellite',focus?'current position':on?'visited':interactive&&active.includes(n)?'available':'',queued?'live in the frontier at '+(delay?frame.best[n]+' milliseconds':hops(frame.best[n])):'',targets?'outgoing to '+targets:''].filter(Boolean).join(', ')
  const stateClass=[n==='F'?'goal':'',on?'visited':'',focus?'current':'',queued?'queued':''].join(' ')
  const name=interactive?'button':'div'
  return `<${name} class="sat ${stateClass}" style="left:${x}%;top:${y}%;" ${interactive?`data-do="fly:${n}"`:'role="img"'} ${focus?'aria-current="location"':''} aria-label="${desc}"><span class="orbit-ring"></span>${asset('satellite.svg','orbiter')}<span class="letter">${n}</span></${name}>`
 }).join('')
 const desc=edges.map((e,i)=>e[0]+' to '+e[1]+(delay?' '+delay[i]+' ms':'')).join(', ')
 return `<div class="map ${interactive?'tappable':'static-map'}${flight?' flight-map':''}" role="group" aria-label="Satellite network. Directed links. ${desc}">
  <div class="map-grid"></div>
  <svg class="network ${compact?'compact':''}" aria-hidden="true" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${links}</svg>
  ${nodes}
  <div class="map-tools">${ib('fullscreen',expanded?'Exit focus view':'Focus on network',expanded?'shrink':'expand')}</div>
  <div class="legend"><span><i></i>Current · ${cur}</span><span><i></i>Destination · F</span></div>
 </div>`
}
function progress(step,n=6){
 return `<div class="stage"><span class="mono">STEP ${step+1} OF ${n}</span><div class="meter" aria-hidden="true">${Array.from({length:n},(_,i)=>`<i class="${i<=step?'active':''}"></i>`).join('')}</div></div>`
}
const guide=(msg,action='',label='Hint')=>`<div class="guide">${asset('byte.svg','bot')}<div class="grow">${msg}${action?btn(action,label,'text','bulb'):''}</div></div>`
function linkDelays(p,delay){
 if(!delay)return ''
 const links=edges.map(([from,to],i)=>`<li>${from} → ${to} · ${delay[i]} ms</li>`).join('')
 return more('Link delays',`<p>Current · ${p.at(-1)}</p><ul>${links}</ul>`,false,'class="link-delays"')
}
function routeStrip(p,delay){
 const n=cost(p,delay)
 const route=p.endsWith('F')?p:p+'?'
 const chain=[...route].map((node,i)=>{
  const target=`<span class="${node==='F'?'last':node==='?'?'upcoming':''}">${node}</span>`
  return i?`<div class="route-hop">${icon('arrow',17)}${target}</div>`:target
 }).join('')
 return `<div class="route-box"><div class="between"><span class="mini">Your route</span><b>${delay?n+' ms':hops(n)}</b></div><div class="route-chain" role="img" aria-label="Your route · ${spaced(p)}">${chain}</div>${delay&&p.length>2?`<small class="mono">${[...p.slice(1)].map((n,i)=>delay[edges.indexOf(p[i]+n)]).join(' + ')} = ${n} ms</small>`:''}</div>`
}
const hints=[
 'Each arrow costs one hop. Work backward from F. Which satellites point to it?',
 'Trace a path through C. Add all the delays, even when the path uses more arrows.',
 '', '', 'The link from B to D just got faster. Compare it with B to F.'
]
function routePanel(s,p,delay){
 const end=p.endsWith('F'),won=routeWon(s,p),feedback=val('sig.feedback')
 const questions=[
  'Tap satellites to send a signal from <b class="mint">A</b> to <b class="gold">F</b> in the fewest hops.',
  'Your two-hop route took <b>'+cost('ABF',firstDelay)+' ms</b>. Each link has a delay. Can you get below 20 ms?',
  '','','The delays have changed. Find a new route from <b class="mint">A</b> to <b class="gold">F</b> under 15 ms.'
 ]
 const hinted=flag('sig.hint'),review=state.reviews['signal'+s]
 const tip=s===0?'You’re at '+p.at(-1)+'. Follow an arrow.':s===1?'More hops can still be faster.':'Which cost changed most?'
 const outcomes=[
  'Two hops! No direct link joins A and F. Now let’s measure the time.',
  'In '+cost(p,delay)+' ms you beat the two-hop path. See what changes in the search.',
  '','','You got '+cost(p,delay)+' ms. A new price on one link can change the best path.'
 ]
 const actionTitle=['Reveal delays','Compare searches','','','Explain it']
 const status=end&&review?review.assisted?'With help. ':'Independent. ':''
 const result=won?guide(esc(status+outcomes[s])):feedback?note(status+feedback,'warn'):end?guide(terminalTip):''
 const hint=hinted?guide('<span id="flight-hint" tabindex="-1">'+esc(hints[s])+' This flight counts as practice with help.</span>'):
  guide('<span>'+tip+' <small id="hint-effect">A hint counts as help for this flight.</small></span>'+btn('sigHint','Get a hint','text','bulb','aria-describedby="hint-effect"'))
 const retry=hinted?line(btn('reviewSkill:signal'+s,'Try independently','text','reset'),'<small>'+(end?'Review due. ':'')+'Restart this flight at A without the hint. Past results stay.</small>'):''
 return `${progress(s)}<div class="objective"><h2>${routeNames[s]}</h2><p>${questions[s]}</p></div>
 ${routeStrip(p,delay)}
 ${result?`<div id="flight-result" tabindex="-1">${result}</div>`:''}
 ${won?line(btn('sigNext',actionTitle[s],'primary grow','arrow'),btn('undo','Undo last hop','quiet','undo')):
  `<div class="route-controls">${btn('undo','Undo','','undo',p.length===1?'disabled':'')}${btn('routeReset',end?'Retry':'Reset',end?'primary':'','reset',p.length===1?'disabled':'')}</div>`}
 ${end?(!won&&feedback?guide(terminalTip):''):hint}${retry}`
}
function frontierPanel({weighted,frames,index,current}){
 const end=index===frames.length-1
 const both=flag('sig.seen0')&&flag('sig.seen1')
 const entries=current.queue.map(entry=>{
  const [n,d]=entry,live=inFrontier(current,entry),value=n+' · '+d
  const desc=n+' at '+(weighted?d+' milliseconds':hops(d))+(live?', live':', stale')
  return `<span role="listitem" aria-label="${desc}" class="token ${live?'live':'stale'}">${live?value:'<s>'+value+'</s> stale'}</span>`
 }).join('')
 return progress(2)+`<h2>Explore the frontier</h2>
 <div class="segment" role="group" aria-label="Search algorithm">${btn('algorithm:0','BFS',weighted?'':'selected','','aria-pressed="'+!weighted+'"')}${btn('algorithm:1','Dijkstra',weighted?'selected':'','','aria-pressed="'+weighted+'"')}</div>
 <p>${weighted?'Settle the smallest known total delay first. Nonnegative costs make that choice final.':'Use a first-in, first-out queue. Finish a layer of equal hop count before the next.'}</p>
 <div class="frontier"><div class="between mini">${weighted?'Min-heap · ms':'Queue · hops'}<small aria-label="Frame ${index+1} of ${frames.length}">${index+1} / ${frames.length}</small></div>
 <div class="queue-key"><span>Current · ${current.path.at(-1)||'A'}</span><span>Dashed ring · live</span></div>
 <div class="row" role="list" aria-label="Frontier entries">${entries||'<span role="listitem">Empty</span>'}</div><p>${current.tip}</p></div>`+
 line(ib('frame:-1','Previous frame','back','',!index?'disabled':''),btn('animate',frontierTimer?'Pause':end?'Replay':index?'Resume':'Animate','grow',frontierTimer?'pause':end?'reset':'play'),ib('frame:1','Next frame','next','',end?'disabled':''))+
 (both?note('BFS minimizes edges. Dijkstra can improve F from 42 to 16 before settling it. A visited-on-enqueue rule would lock in 42.','yes')+btn('sigNext','Fix the heap','primary','arrow'):
  end?btn('algorithm:'+(weighted?'0':'1'),weighted?'Watch BFS':'Watch Dijkstra','primary','arrow'):'<small>Watch both searches to compare their final routes.</small>')
}
const heapOptions=['heap.pop()','heapq.heappop(heap)','heap.pop(0)']
function heapPanel(){
 const v=val('sig.heap')
 const tips=['The last item can be 20 even when the root is 7. A heap only orders parents against their children.','The minimum leaves first. Sifting preserves the heap. Each pop costs O(log V) for a heap of V entries.','Removing index 0 shifts every item. In [3, 9, 4, 12] it leaves 9 ahead of 4 and costs O(n).']
 return progress(3)+'<h2>Fix the heap</h2><p>Which operation removes the cheapest arrival and leaves a valid min-heap?</p><pre><code>while heap:\n    ms, node = ___\n    if ms != best[node]:\n        continue</code></pre>'+
 missionChoices('Min-heap operation',heapOptions.map((name,i)=>btn('heap:'+i,name,'code-option '+(v===String(i)?i===1?'right':'wrong':''),v===String(i)?i===1?'check':'close':'','aria-pressed="'+(v===String(i))+'"'+(v==='1'?' disabled':''))).join(''))+
 (v!==''?note((v!=='1'?'Try again with help. ':flag('sig.heapHelp')?'Correct with help. ':'Correct. ')+tips[num('sig.heap',2)],v==='1'?'yes':'warn'):'')+
 (v==='1'?btn('sigNext','Change the delays','primary','arrow')+(flag('sig.heapHelp')?freshChoice():''):'')
}
const signalCompared=()=>flag('sig.compare')&&!!val('sig.explain').trim()
const codeRouteLabel=emptyLabel=>val('code.signal')?'Continue route code':emptyLabel
function signalReview(){
 return signalCompared()?note('A queue sees the fewest edges first. A min-heap takes the least total cost. With nonnegative delays, stop when F leaves the heap at its current best distance. Discovering F can be too early.')+
  excerptNotice()+line(btn('defend:yes','I explained both','primary'),btn('defend:no','More practice')):
  btn('compareSignal','Compare my explanation','primary','mic')
}
function defendPanel(p){
 return progress(5)+'<h2>Explain your route</h2><p>'+spaced(p)+' took '+cost(p,stormDelay)+' ms. Say why a network with unequal costs needs a different search. When is it safe to stop?</p>'+
 field('sig.explain','Your reasoning','Say it first, then capture the key idea.',3)+
 '<div id="signalReview" class="stack">'+signalReview()+'</div>'+
 link('lab:signal',codeRouteLabel('Try a blank editor'),'text','lab')+
 (flag('sig.retry')?btn('leaveSignalRetry','Back to debrief · keep draft','quiet','back'):'')
}
function explanationRecap(){
 const review=state.reviews.signalExplain
 const due=review?.due<=Date.now()?' Your explanation review is due.':''
 const status=!review?'':review.miss?'You asked for more practice.'+due:'You marked both points explained.'
 const retry=flag('sig.retry')?btn('resumeSignalRetry','Resume my explanation','quiet','mic'):
  review?.miss?btn('reviewSkill:signalExplain','Retry my explanation','quiet','reset'):''
 const prior=val('sig.prior')
 return (status?line('<p>'+status+'</p>',retry):'')+(prior.trim()?more('Earlier route explanation',codeBlock(prior)):'')
}
function startSignalExplanationRetry(){
 const path=val('sig.won4'),ready=isPath(path)&&routeWon(4,path),completed=completedFlights().length===3
 rotateAnswer('sig.explain','sig.prior','Signal Run · earlier route explanation',()=>{
  set('sig.step',ready?5:4);newPath(ready?path:'A')
  drop('sig.explain','sig.compare','sig.hint','sig.heap','sig.heapHelp','sig.retry')
  if(completed)set('sig.retry',1)
  go('play:signal')
 })
}
actions.leaveSignalRetry=()=>{
 if(signalStep()!==5||!flag('sig.retry'))return
 drop('sig.compare');set('sig.step',6);render(true)
}
actions.resumeSignalRetry=()=>{
 if(signalStep()!==6||!flag('sig.retry'))return
 set('sig.step',5);render(true)
}
// Only a full flight earns a comparison. Earlier imports may lack the three
// winning paths, and the lab can be opened before this mission is attempted.
function completedFlights(){
 if(signalStep()!==6&&!(signalStep()===5&&flag('sig.retry')))return []
 const routes=[]
 for(const [step,name,check] of [[0,'Fewest hops',''],[1,'First delays','three hops beat two'],[4,'Changed delays','new costs']]){
  const path=val('sig.won'+step)
  if(!isPath(path)||!routeWon(step,path))return []
  routes.push({path,name,check,objective:step===0?'hops':'delay',ms:cost(path,step===4?stormDelay:firstDelay)})
 }
 return routes
}
function flightRecap(){
 const routes=completedFlights()
 if(!routes.length)return ''
 const metric=(value,primary)=>primary?'<b>'+value+'</b>':'<span>'+value+'</span>'
 return `<section class="flight-recap" aria-label="Your three routes">${eyebrow('Your flights','orbit')}${routes.map(({path,name,ms,check,objective})=>
  `<div class="flight-line"><div><strong>${spaced(path)}</strong><small>${name}${check?' · Test “'+esc(check)+'”':''}</small></div>${metric(hops(cost(path)),objective==='hops')}${metric(ms+' ms',objective==='delay')}</div>`
 ).join('')}</section>`
}
function flightResults(report){
 return completedFlights().filter(route=>route.check).map(({path,ms,check})=>{
  const result=report.checks.find(c=>checkLabel('signal',c.label)===check)
  return result?`<p class="${result.ok?'yes':'warn'}">${result.ok?'Passed':'Failed'} · ${esc(check)}<br>${spaced(path)} · ${ms} ms</p>`:''
 }).join('')
}
function signalBoard(){
 const s=signalStep(),f=s===2?frontier():null,delay=f?f.weighted?firstDelay:null:delayFor(s)
 const p=f?(f.current.path||'A'):s===3?'ACDF':pathNow()
 if(s===6)return panel(eyebrow('Signal Run · debrief','check'),'<h2>Same network, different objective</h2>',flightRecap(),
  '<p>BFS minimizes hops with a queue. Dijkstra minimizes total delay with a min-heap. When delays change, the fastest route can change too.</p>',
  explanationRecap(),
  line(link('lab:signal',codeRouteLabel('Code it from scratch'),'primary','lab'),link('lab:09','Try the BFS lab'),link('day:9','Day 9'),btn('restartMission','Play again','','reset')))
 const side=s===2?frontierPanel(f):s===3?heapPanel():s===5?defendPanel(p):routePanel(s,p,delay)
 return `<div class="console ${expanded?'expanded':''}">${mapHTML(s,p,delay,f?.current)}<section class="brief" aria-label="Signal Run controls">${side}${linkDelays(p,delay)}</section></div>`
}
function stopAnimation(){clearInterval(frontierTimer);frontierTimer=0}
function pausePlayback(){
 if(!frontierTimer)return
 stopAnimation()
 const button=document.querySelector('.brief [data-do="animate"]')
 if(button)button.innerHTML=icon('play',18)+(frontier().index?'Resume':'Animate')
 announce('Frontier paused.')
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pausePlayback()})
window.addEventListener('pagehide',pausePlayback)
matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',pausePlayback)
function newPath(p='A'){set('sig.path',p);drop('sig.feedback')}
function showFlightResult(won=false,saveMode=true){
 // A solved map is static. Other outcomes keep the satellite and the
 // correction together when they both fit above the navigation tray.
 render(false,saveMode,{focus:!won})
 showPracticeResult($('flight-result'),won)
}
actions.fly=n=>{
 const s=signalStep(),p=pathNow(),cur=p.at(-1)
 if(![0,1,4].includes(s)||routeWon(s,p))return
 if(cur==='F')return showFlightResult(false,'refresh')
 if(!choices(cur).includes(n)){
  set('sig.feedback',n===cur?'You’re at '+cur+'. Choose '+choices(cur).join(' or ')+'.':'No arrow goes from '+cur+' to '+n+'. From '+cur+', try '+choices(cur).join(' or ')+'.')
  return showFlightResult()
 }
 const next=p+n,d=delayFor(s),t=cost(next,d)
 newPath(next);flying=cur+n
 if(n==='F'){
  const win=routeWon(s,next)
  if(!win){
   const why=s===0?'You used '+hops(t)+'. A can reach F in two hops via one relay.':t+' ms is over budget. The slowest leg alone took '+Math.max(...[...next.slice(1)].map((to,i)=>d[edges.indexOf(next[i]+to)]))+' ms.'
   set('sig.feedback',why)
  }
  grade('signal'+s,flag('sig.hint')?'assisted':'independent',win,spaced(next)+' · '+(d?t+' ms':hops(t)))
  if(win)set('sig.won'+s,next)
  return showFlightResult(win)
 }
 render(false,'mission')
 announce([spaced(next),d?t+' ms':hops(t),'Next. '+choices(n).join(' or ')].join('. '))
}
actions.undo=()=>{
 newPath(pathNow().slice(0,-1)||'A')
 missionMove('[data-do="fly:'+pathNow().at(-1)+'"]','mission')
}
actions.routeReset=()=>{newPath();render();announce('Reset to A')}
actions.sigHint=()=>{set('sig.hint',1);missionMove('#flight-hint')}
actions.sigNext=()=>{
 const s=signalStep()
 if([0,1,4].includes(s)&&!routeWon(s,pathNow()))return
 if(s===2&&!(flag('sig.seen0')&&flag('sig.seen1'))||s===3&&val('sig.heap')!=='1')return
 stopAnimation();set('sig.step',s+1);drop('sig.hint','sig.feedback')
 if([0,3].includes(s))newPath()
 render(true);if(s===1)frameViewport();announce(routeNames[s+1])
}
// A control that scrolls into view can push the graph off a phone. Reframe
// the graph and its controls together when a user manually changes the search.
function frameViewport(){
 if(expanded)return
 const map=document.querySelector('.console .map')
 const controls=document.querySelector('.frontier + .row')
 if(!map||!controls)return
 const nav=document.querySelector('nav')
 const ceiling=parseFloat(getComputedStyle($('bar')).paddingTop)||0
 const floor=getComputedStyle(nav).position==='fixed'?nav.getBoundingClientRect().top:innerHeight-12
 const diagram=map.getBoundingClientRect(),buttons=controls.getBoundingClientRect()
 const top=Math.min(diagram.top,buttons.top),bottom=Math.max(diagram.bottom,buttons.bottom)
 if(top>=ceiling+6&&bottom<=floor-6)return
 const space=floor-ceiling-(bottom-top)
 const target=ceiling+Math.min(45,Math.max(5,space/2))
 if(space>=0)scrollBy({top:top-target,behavior:'instant'})
}
actions.algorithm=id=>{
 const {weighted,index}=frontier()
 stopAnimation()
 if(Number(weighted)===+id){render(false,'refresh');return}
 if(val('sig.frame')!=='')saveFrame(weighted,index)
 set('sig.weighted',id)
 render();frameViewport()
}
function frameBy(d){
 const {weighted,frames,index}=frontier()
 let next=Math.min(frames.length-1,Math.max(0,index+d))
 if(next===frames.length-1){stopAnimation();set('sig.seen'+Number(weighted),1)}
 saveFrame(weighted,next)
 render();announce(frames[next].tip)
}
actions.frame=d=>{stopAnimation();frameBy(Number(d));frameViewport()}
actions.animate=()=>{
 if(frontierTimer)return pausePlayback()
 const {weighted,index,frames}=frontier(),replay=index===frames.length-1
 if(replay)saveFrame(weighted,0)
 frontierTimer=setInterval(()=>document.hidden||$('modal').open?pausePlayback():frameBy(1),1700)
 render(false,replay?true:'refresh');frameViewport()
}
actions.heap=id=>{
 if(signalStep()!==3||val('sig.heap')==='1')return
 gradeChoice('heap','sig.heapHelp',id==='1',heapOptions[id],!!val('sig.heap'))
 set('sig.heap',id)
 if(id==='1')missionMove('.brief .notice')
 else showCorrection()
}
inputs.push((el,k)=>{
 if(k!=='sig.explain'||!flag('sig.compare'))return
 drop('sig.compare')
 const review=$('signalReview')
 if(review)review.innerHTML=signalReview()
})
actions.compareSignal=()=>{
 if(!val('sig.explain').trim())return fieldError('sig.explain','Capture a short explanation first.')
 set('sig.compare',1);missionMove('#signalReview .notice')
}
actions.defend=choice=>{
 if(signalStep()!==5||!signalCompared())return
 grade('signalExplain','explained',choice==='yes',val('sig.explain'),'answer')
 drop('sig.compare','sig.retry');set('sig.step',6);render(true)
}
actions.fullscreen=()=>{expanded=!expanded;missionMove('[data-do="fullscreen"]','refresh')}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&expanded&&!$('modal').open)actions.fullscreen()
})
navHooks.push(()=>{stopAnimation();expanded=false})


// --- start.js ---
// Navigation is hash-based. The current hash is optional on relaunch.
const navNames=['Play','Course','Lab','Notebook','Mocks','Readiness']
const sections={day:'course',book:'course',clinic:'course',place:'course',quick:'course',exam:'mocks',history:'mocks',phone:'mocks',notes:'notebook',session:'course'}
function routeTarget(id){
 if(id==='play')return 'play:'+(here()==='play'&&view()[1]?currentMission():pick('mission',Object.keys(missions)))
 return id
}
let renderedSection='',renderedMission=''
function toolbar(){
 const bar=$('bar'),section=sections[here()]||here(),play=routeTarget('play')
 if(!bar.firstElementChild){
  bar.innerHTML=`<div class="wrap mast"><a class="brand">${asset('mark.svg','logo')}Beat Byte</a>
  <nav aria-label="Primary">${suits.map((key,i)=>`<a href="#${key}" data-go="${key}">${icon(key,19)}${navNames[i]}</a>`).join('')}</nav>
  <div class="utilities">${ib('reference','Search reference','search')}${ib('settings','Settings and backup','settings')}</div></div>`
 }
 if(renderedMission!==play){
  for(const link of bar.querySelectorAll('.brand,nav a:first-child')){
   link.dataset.go=play
   link.setAttribute('href','#'+play)
  }
  renderedMission=play
 }
 if(renderedSection!==section){
  const links=bar.querySelectorAll('nav a')
  links[suits.indexOf(renderedSection)]?.removeAttribute('aria-current')
  links[suits.indexOf(section)]?.setAttribute('aria-current','page')
  renderedSection=section
 }
}
function theme(){
 const light=val('theme')==='light'||(val('theme')==='system'&&matchMedia('(prefers-color-scheme:light)').matches)
 document.documentElement.dataset.theme=light?'light':'dark'
 document.documentElement.dataset.motion=flag('quiet')?'reduce':'system'
 document.querySelector('meta[name=theme-color]').content=light?'#f2f6fb':'#080e1c'
}
const prefersReduced=()=>flag('quiet')||matchMedia('(prefers-reduced-motion:reduce)').matches
// Keep transient UI state in this tab. Only an opaque entry ID goes into history.
const pagePositions=new Map()
let entrySequence=0,entryID
const entryName=()=>performance.timeOrigin+'-'+(++entrySequence)
const controls='[data-do],[data-go],[data-field],select[data-jump],summary,[data-focus-next]'
function controlKey(el){
 if(!el)return ''
 for(const name of ['do','go','field','jump'])if(el.dataset[name]){
  return name+'='+el.dataset[name]+(el.type==='radio'?':'+el.value:'')
 }
 if(el.localName==='summary')return 'summary='+el.textContent
 return el.id?'id='+el.id:''
}
// The Resume tile and its original catalog item may share a destination.
function linkName(el){
 return el?.dataset.go?(el.querySelector('strong')||el).textContent:''
}
function controlWithin(root,key,label=''){
 if(!key)return
 let first
 for(const el of root.querySelectorAll(controls)){
  if(controlKey(el)!==key||el.disabled||!el.getClientRects().length)continue
  if(!label||linkName(el)===label)return el
  first??=el
 }
 return first
}
function folds(){
 return [...$('main').querySelectorAll('details')].map(el=>[el.querySelector('summary')?.textContent,el])
}
function openFolds(){
 return folds().filter(([,el])=>el.open).map(([label])=>label)
}
function reopenFolds(labels){
 if(!labels?.length)return
 for(const [label,el] of folds())if(labels.includes(label))el.open=true
}
function forgetPositions(route=state.route){
 for(const [id,position] of pagePositions)if(position.route===route)pagePositions.delete(id)
}
function savePosition(active=document.activeElement){
 if(!entryID)return
 const search=searchPosition(active)
 const origin=$('modal').open?dialogLauncher:active
 const position={route:state.route,y:scrollY,open:openFolds(),search,key:controlKey(origin),bar:$('bar').contains(origin)}
 if(origin?.dataset.go&&$('main').contains(origin)){
  position.link=linkName(origin)
  const top=origin.getBoundingClientRect().top
  if(top>=0&&top<innerHeight)position.top=top
 }
 if(origin?.matches('main textarea[data-field]'))position.selection=$('modal').open?launcherSelection():textSelection(origin)
 if(here()==='exam')position.attempt=state.timer
 if(here()==='day'){
  position.phase=stage(dn())
  if(position.phase===3)position.fresh=val(dk('fresh'),'0')
 }
 if(here()==='course')position.filter=val('course.filter','all')
 pagePositions.set(entryID,position)
 if(pagePositions.size>40)pagePositions.delete(pagePositions.keys().next().value)
}
function focusInView(el){
 if(!el)return
 el.focus({preventScroll:true})
 const bounds=el.getBoundingClientRect(),style=getComputedStyle(document.documentElement)
 if(bounds.top<parseFloat(style.scrollPaddingTop)||bounds.bottom>innerHeight-parseFloat(style.scrollPaddingBottom)){
  el.scrollIntoView({block:'nearest',inline:'nearest'})
 }
}
function restorePosition(position){
 reopenFolds(position.open)
 scrollTo(0,position.y)
 const origin=controlWithin($(position.bar?'bar':'main'),position.key,position.link)
 if(origin&&position.top!=null)scrollBy(0,origin.getBoundingClientRect().top-position.top)
 const changed=position.selection&&position.selection.text!==origin?.value
 if(origin&&position.selection&&!changed)restoreSelection(origin,position.selection)
 focusInView(!changed&&origin||$('main').querySelector('h1'))
 if(position.search)openReference(position.search)
}
function previousControls(el){
 if(!el.closest('main'))return []
 const scope=el.closest('.exercise,.active-lesson,.brief,.panel,.editor-box,main')
 if(!scope)return []
 const group=[...scope.querySelectorAll(controls)]
 const i=group.indexOf(el)
 return i===-1?[]:[...group.slice(i+1),...group.slice(0,i).reverse()].filter(c=>!c.disabled&&c.getClientRects().length).map(controlKey)
}
function captureRedraw(active){
 const inputs=new Map()
 for(const el of $('main').querySelectorAll('textarea[data-field]')){
  inputs.set(el.dataset.field,textSelection(el))
 }
 const jump=$('main').querySelector('select[data-jump]')?.value
 return {inputs,jump,route:state.route,open:openFolds(),key:controlKey(active),bar:$('bar').contains(active),alternatives:previousControls(active),next:$('main').querySelector('[data-focus-next]')?.id}
}
function restoreRedraw(before,active,focus){
 reopenFolds(before.open)
 const select=$('main').querySelector('select[data-jump]')
 if(select&&state.route===before.route&&before.jump&&[...select.options].some(o=>o.value===before.jump)){
  select.value=before.jump
  updateJump(select)
 }
 for(const el of $('main').querySelectorAll('textarea[data-field]')){
  const prior=before.inputs.get(el.dataset.field)
  if(prior&&prior.text===el.value)restoreSelection(el,prior)
 }
 if(!focus||active.isConnected||$('modal').open)return
 const next=$('main').querySelector('[data-focus-next]')
 if(next&&next.id!==before.next)return focusInView(next)
 const target=controlWithin($(before.bar?'bar':'main'),before.key)
 if(target)return focusInView(target)
 for(const key of before.alternatives){
  const neighbor=controlWithin($('main'),key)
  if(neighbor)return focusInView(neighbor)
 }
 focusInView(next||$('main').querySelector('h1'))
}
const jumpName=option=>(option.value.startsWith('book:')?'section ':'')+option.textContent
// Test the widest option, not just today's selection. Keep the button and
// the following fields at the same height as the learner browses choices.
function measureJump(box){
 if(!box?.isConnected||!box.clientWidth)return
 const select=box.querySelector('select'),button=box.querySelector('button')
 const sample=document.createElement('span')
 sample.className='jump-measure'
 sample.setAttribute('aria-hidden','true')
 for(const option of select.options){
  const span=document.createElement('span')
  span.textContent=option.textContent
  sample.append(span)
 }
 box.classList.remove('long')
 box.append(sample)
 const long=sample.offsetWidth+52>select.clientWidth
 box.classList.toggle('long',long)
 if(getComputedStyle(button.querySelector('.jump-target')).display!=='none'){
  sample.classList.add('wrapped')
  ;[...sample.children].forEach((el,i)=>el.textContent='Open '+jumpName(select.options[i]))
  button.append(sample)
  button.style.minHeight=Math.max(49,Math.ceil(sample.getBoundingClientRect().height)+22)+'px'
 }else button.style.removeProperty('min-height')
 sample.remove()
}
const jumpObserver=window.ResizeObserver&&new ResizeObserver(entries=>{
 for(const {target} of entries)measureJump(target)
})
function measurePicker(){measureJump($('main').querySelector('.jump-control'))}
document.fonts?.addEventListener('loadingdone',measurePicker)
if(!jumpObserver)window.addEventListener('resize',measurePicker)
function setupJumps(){
 jumpObserver?.disconnect()
 for(const select of $('main').querySelectorAll('select[data-jump]')){
  const label=select.closest('label')
  const box=document.createElement('div')
  box.className='jump-control'
  label.replaceWith(box)
  box.append(label)
  box.insertAdjacentHTML('beforeend',`<button type="button" class="quiet" data-do="openPage">${icon('arrow',18)}<span>Open<span class="jump-target"></span></span></button>`)
  updateJump(select)
  measureJump(box)
  jumpObserver?.observe(box)
 }
}
function updateJump(select){
 const button=select.closest('.jump-control').querySelector('button')
 const destination=jumpName(select.selectedOptions[0])
 button.querySelector('.jump-target').textContent=' '+destination
 button.setAttribute('aria-label','Open '+destination)
 if(document.activeElement?.matches('textarea[data-field]'))requestAnimationFrame(measurePicker)
}
actions.openPage=()=>{
 const select=$('main').querySelector('select[data-jump]')
 if(select)go(select.value)
}
function render(top=false,saveNow=true,{focus=true,reset=false}={}){
 const active=document.activeElement
 const before=!top&&!reset&&$('main').firstElementChild?captureRedraw(active):null
 theme();toolbar()
 const [page,...args]=view()
 $('main').className='wrap view-'+page
 $('main').innerHTML=screens[page](...args)
 setupJumps()
 writingPolicy()
 updateFieldLimits($('main'))
 const h=$('main').querySelector('h1')
 const section=page==='book'?DATA.books[args[0]].sections[+args[1]][0]:''
 document.title=(h?.textContent||'Practice')+(section?' · '+section:'')+' · Beat Byte'
 for(const hook of hooks)hook()
 refreshTimers()
 if(top){
  scrollTo(0,0)
  if(focus&&!$('modal').open){
   const target=h||$('main')
   target.focus({preventScroll:true})
   // Two running timers can put the first heading behind the mobile tray.
   if($('mock-pace')||$('focus-pace')){
    const rect=target.getBoundingClientRect(),root=getComputedStyle(document.documentElement)
    const delta=rect.bottom+parseFloat(root.scrollPaddingBottom)-innerHeight
    if(delta>0)scrollBy(0,Math.max(0,Math.min(rect.top-parseFloat(root.scrollPaddingTop),delta)))
   }
  }
 }else if(before)restoreRedraw(before,active,focus)
 if(saveNow)saveRender(saveNow)
}
// Browser history holds only an opaque identifier. Bind a book shorthand
// once so later changes to its reading position cannot rewrite this entry.
function resolveRoute(route){
 if(route==='play')return routeTarget('play')
 const [page,id,section]=route.split(':')
 if(page==='book')return sectionRoute(id,section===undefined?num('pos.'+id,DATA.books[id].sections.length-1):+section)
 return route
}
function go(route,historyMode='push',origin=actionOrigin,options={}){
 if(!validRoute(route))return toast('This location is unavailable. Choose another activity.')
 route=resolveRoute(route)
 const viaSearch=!!origin?.closest('#matches'),back=historyMode==='back'
 const phase=route.startsWith('day:')&&integer(options.phase,4)
 const sameBook=here()==='book'&&route.startsWith('book:'+view()[1]+':')
 const reading=sameBook&&!back&&!viaSearch&&route!==state.route
 const push=!back&&(location.hash!=='#'+route||viaSearch||phase||options.collection)
 const nextID=back?(history.state?.entryID||entryName()):push?entryName():entryID
 if(push||back)savePosition(origin)
 clearFeedback();closeModal()
 navHooks.forEach(h=>h(route,{viaSearch,back,from:entryID,to:nextID,origin}))
 readerPreview=null
 state.route=route;resuming=false;entryID=nextID
 if(push)history.pushState({entryID},'','#'+route)
 else if(back&&(!history.state?.entryID||location.hash!=='#'+route))history.replaceState({entryID},'','#'+route)
 const prior=back&&pagePositions.get(entryID)
 const position=prior?.route===route&&(here()!=='exam'||prior.attempt===state.timer)?prior:null
 if(position?.filter&&route==='course')set('course.filter',position.filter)
 if(here()==='day'&&(phase||position))enterStep(phase?options:position)
 render(true,true,{focus:options.focus!==false&&!reading&&!options.collection&&!position})
 if(position)restorePosition(position)
 else if(viaSearch&&origin.dataset.principle)focusPrinciple(origin.dataset.principle)
 else if(reading)focusInView($('reader-section'))
 else if(options.collection&&$('changed-rules')){
  $('changed-rules').open=true
  focusInView($('changed-rules').querySelector('summary'))
 }
}
function fragment(hash=location.hash.slice(1)){
 if(!hash||hash==='main')return {skip:hash==='main'}
 const [page,n,step,extra]=hash.split(':')
 if(page==='day'&&isDay(n)&&extra===undefined&&Object.hasOwn(dayDestinations,step)){
  return {route:'day:'+n,...dayDestinations[step]}
 }
 if(validRoute(hash))return {route:hash}
 return {missing:hash.startsWith('history:')?'attempt':'link'}
}
function unavailable(missing,launch=false,saved=false){
 $('unavailable')?.remove()
 const what=missing==='attempt'?'This attempt isn’t in this browser’s history. Open Mocks to see available attempts.':'This link is unavailable.'
 const result=!launch?'':saved?' We reopened your last activity.':' Opening Signal Run.'
 $('main').insertAdjacentHTML('afterbegin',`<div id="unavailable" role="alert" class="notice warn row"><span>${what+result}</span>${missing==='attempt'?link('mocks','Open Mocks','text','mocks'):''}</div>`)
}
window.addEventListener('popstate',()=>{
 const {route,missing,skip,phase,fresh}=fragment()
 if(route){
  // A Back or Forward step across a repaired hash stays in this exercise.
  if(route===state.route&&phase===undefined&&history.state?.entryID===entryID){
   $('unavailable')?.remove()
   return
  }
  return go(route,'back',undefined,{phase,fresh})
 }
 // A mistyped hash is not a request to leave an active exercise or exam.
 history.replaceState({entryID},'','#'+state.route)
 if(missing)unavailable(missing)
 else if(skip)$('main').focus()
})
actions.set=(k,n)=>{set(k,n);render()}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-do],[data-go]')
 if(!el||el.disabled||el.getAttribute('aria-disabled')==='true'||e.defaultPrevented)return
 resuming=false
 if(el.dataset.go){
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return
  e.preventDefault()
  go(el.dataset.go,'push',el,{phase:+el.dataset.phase,fresh:el.dataset.fresh,collection:el.dataset.collection})
  return
 }
 const [cmd,...args]=el.dataset.do.split(':')
 if(Object.hasOwn(actions,cmd)){
  clearFeedback()
  actionOrigin=el
  try{actions[cmd](...args)}finally{actionOrigin=null}
 }
})
document.addEventListener('input',e=>{if(e.target.dataset.field)clearFeedback()},true)
document.addEventListener('input',e=>{
 const el=e.target,k=el.dataset.field
 if(!k)return
 set(k,el.type==='checkbox'?(el.checked?1:0):el.value)
 inputs.forEach(h=>h(el,k))
 saveFields()
})
document.addEventListener('change',e=>{
 const el=e.target
 if(el.dataset.jump)updateJump(el)
 if(el.dataset.refresh)render(false,'refresh')
})
document.querySelector('.skip').addEventListener('click',e=>{
 e.preventDefault()
 $('main').focus()
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&e.target.matches('select[data-jump]')){
  e.preventDefault()
  const select=e.target
  select.selectedIndex=Array.from(select.options).findIndex(o=>o.defaultSelected)
  updateJump(select)
  return
 }
 if(e.key==='Escape'&&$('modal').open){
  e.preventDefault()
  closeModal()
  return
 }
 if((e.ctrlKey||e.metaKey)&&e.key==='k'){
  e.preventDefault();actions.reference()
 }
})
$('modal').addEventListener('click',e=>{
 const box=$('modal').getBoundingClientRect()
 if(e.target===$('modal')&&(e.clientX<box.x||e.clientY<box.y||e.clientX>box.right||e.clientY>box.bottom))closeModal()
})
for(const screenRule of ['(max-width:600px)',shortMapRule])matchMedia(screenRule).addEventListener('change',()=>{
 if(here()==='play'&&currentMission()==='signal'&&signalStep()<6){
  const map=document.querySelector('.map')
  if(map){
   const focused=map.contains(document.activeElement)?document.activeElement.dataset.do:''
   const holder=document.createElement('div')
   holder.innerHTML=signalBoard()
   map.replaceWith(holder.querySelector('.map'))
   watchNetwork()
   if(focused)focusFirst('[data-do="'+CSS.escape(focused)+'"]')
  }
 }
})
matchMedia('(prefers-color-scheme: light)').addEventListener('change',theme)
function resetNavigation(){
 readerPreview=null
 pagePositions.clear();forgetEditorHistory()
 state.route=resolveRoute(state.route)
 entryID=entryName()
 history.replaceState({entryID},'','#'+state.route)
}
history.scrollRestoration='manual'
if($('starting'))$('starting').dataset.started='1'
startStorage(()=>{
 load()
 const {route,missing,skip,phase,fresh}=fragment(),saved=resuming
 // Record the interruption on the original attempt before a bookmarked
 // reference can change this tab's route. A passive visit is read-only.
 if(!passive&&state.timer&&!state.timer.closed&&!state.timer.interrupted){
  state.timer.interrupted=true
  save()
 }
 const [page,id,section]=(route||'').split(':')
 const prior=page==='book'&&state.timer?state.route:null
 const bookmark=page==='book'&&section!==undefined&&
  (resolveRoute(route)!==state.route||val('pos.'+id)!==String(+section))
 if(route&&route!==state.route){state.route=route;resuming=false}
 if(phase!==undefined){enterStep({phase,fresh});resuming=false}
 resetNavigation()
 if(prior)readerPreview={owner:state,route:state.route,prior}
 render(false,false)
 if((bookmark||phase!==undefined)&&!state.timer&&canPersist())save()
 if(missing)unavailable(missing,true,saved)
 if(skip)$('main').focus()
}).catch(error=>{
 launchFailed()
 throw error
})

})();
