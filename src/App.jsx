import { useState } from 'react';

const difficulties = ['Easy', 'Medium', 'Hard', 'Very Hard', 'Expert'];

const createCards = (category, questions) =>
  questions.map((q, index) => ({
    id: `${category}-${index + 1}`,
    category,
    difficulty: difficulties[index % difficulties.length],
    statement: q.statement,
    correct: q.correct,
    explanation: q.explanation,
    deepDive: q.deepDive,
  }));

const psychologyQuestions = [
  {
    statement: 'People remember negative experiences more strongly than positive ones.',
    correct: true,
    explanation: 'Negative experiences often create stronger emotional responses, making them easier to remember than positive experiences.',
    deepDive: 'This phenomenon is known as Negativity Bias. From an evolutionary perspective, remembering dangers and threats increased survival chances, so the brain naturally prioritizes negative information over positive information.',
  },
  {
    statement: 'Multitasking reduces productivity.',
    correct: true,
    explanation: 'Switching between multiple tasks frequently reduces concentration and efficiency.',
    deepDive: 'The brain does not truly multitask. Instead, it rapidly switches attention between tasks, creating cognitive costs that reduce performance, increase mistakes, and consume more mental energy.',
  },
  {
    statement: 'Human memory works exactly like a video recording.',
    correct: false,
    explanation: 'Memory is reconstructive and can change each time it is recalled.',
    deepDive: 'Research has shown that memories are not stored as perfect recordings. Each recall involves rebuilding the memory using stored fragments, making memories vulnerable to distortion and influence from new information.',
  },
  {
    statement: 'Sleep deprivation affects emotional control.',
    correct: true,
    explanation: 'Lack of sleep reduces the brain’s ability to regulate emotions effectively.',
    deepDive: 'Sleep deprivation weakens the prefrontal cortex, which helps control emotional reactions. As a result, people become more impulsive, irritable, and emotionally reactive when sleep-deprived.',
  },
  {
    statement: 'Confidence always equals competence.',
    correct: false,
    explanation: 'Confident people are not necessarily more knowledgeable or skilled.',
    deepDive: 'The Dunning-Kruger Effect demonstrates that people with limited knowledge sometimes overestimate their abilities, while experts may underestimate theirs. Confidence and competence are often unrelated.',
  },
  {
    statement: 'Music can influence mood and emotions.',
    correct: true,
    explanation: 'Music can trigger emotional responses and alter mood.',
    deepDive: 'Listening to music activates multiple brain regions associated with emotion, memory, and reward. Different genres, tempos, and melodies can significantly influence how people feel and behave.',
  },
  {
    statement: 'Humans are completely rational decision-makers.',
    correct: false,
    explanation: 'Human decisions are heavily influenced by emotions, biases, and social factors.',
    deepDive: 'Behavioral psychology and behavioral economics have repeatedly shown that people often make irrational decisions due to cognitive shortcuts, emotional reactions, and environmental influences.',
  },
  {
    statement: 'Dopamine is linked to motivation and reward.',
    correct: true,
    explanation: 'Dopamine plays a major role in motivation, learning, and reward-seeking behavior.',
    deepDive: 'Contrary to popular belief, dopamine is not simply the “pleasure chemical.” It is heavily involved in anticipation, goal pursuit, and reinforcing behaviors that may lead to future rewards.',
  },
  {
    statement: 'Fear can improve short-term memory in some situations.',
    correct: true,
    explanation: 'Emotionally intense experiences are often remembered more clearly.',
    deepDive: 'Fear activates the amygdala, a brain region involved in emotional processing. This activation can strengthen memory formation, helping people remember potentially important survival-related events.',
  },
  {
    statement: 'People are immune to cognitive biases.',
    correct: false,
    explanation: 'Everyone experiences cognitive biases regardless of intelligence or education.',
    deepDive: 'Cognitive biases are mental shortcuts that help the brain process information efficiently. While useful, they often lead to systematic errors in judgment, perception, and decision-making.',
  },
];

const technologyQuestions = [
  {
    statement: 'The first computer mouse was made of wood.',
    correct: true,
    explanation: 'The earliest prototype computer mouse, developed by Douglas Engelbart in the 1960s, was made from wood and had two metal wheels for tracking movement.',
    deepDive: 'Douglas Engelbart created the mouse as part of a broader vision to augment human intelligence through computers. At the time, most people interacted with computers using punch cards and keyboards. The mouse eventually became one of the most important inventions in personal computing.',
  },
  {
    statement: 'WiFi stands for Wireless Fidelity.',
    correct: false,
    explanation: 'WiFi is actually a brand name and does not officially stand for Wireless Fidelity.',
    deepDive: 'The term WiFi was created by a marketing company to make wireless networking more consumer-friendly. Although many people believe it means Wireless Fidelity, the WiFi Alliance has clarified that it is simply a brand name.',
  },
  {
    statement: 'AI can learn patterns from data.',
    correct: true,
    explanation: 'Modern AI systems learn by identifying patterns in large datasets rather than following fixed instructions for every situation.',
    deepDive: 'Machine learning algorithms improve their performance by analyzing examples. For example, an AI can learn to recognize cats by studying thousands of cat images rather than being explicitly programmed with every characteristic of a cat.',
  },
  {
    statement: 'The internet and the World Wide Web are the same thing.',
    correct: false,
    explanation: 'The internet is the infrastructure, while the World Wide Web is just one service running on top of it.',
    deepDive: 'The internet includes servers, routers, cables, and communication protocols. The web is a collection of websites accessed through browsers. Email, online gaming, and video calls all use the internet but are not part of the web itself.',
  },
  {
    statement: 'QR codes were invented in Japan.',
    correct: true,
    explanation: 'QR codes were developed by Denso Wave, a Japanese company, in 1994.',
    deepDive: 'Originally designed for tracking automotive parts during manufacturing, QR codes became globally popular because they can store much more information than traditional barcodes and can be scanned quickly from multiple angles.',
  },
  {
    statement: 'Blockchain existed before the internet.',
    correct: false,
    explanation: 'Blockchain technology emerged decades after the internet was created.',
    deepDive: 'The internet began developing in the late 1960s, while blockchain concepts became prominent after Bitcoin was introduced in 2009. Blockchain relies heavily on internet infrastructure to function globally.',
  },
  {
    statement: 'Cloud computing still uses physical servers.',
    correct: true,
    explanation: 'Cloud services operate on massive networks of physical servers located in data centers.',
    deepDive: 'The word "cloud" often creates the illusion that data exists somewhere intangible. In reality, cloud providers own huge facilities containing thousands of servers that store and process data for users around the world.',
  },
  {
    statement: 'Python was named after a snake species.',
    correct: false,
    explanation: 'Python was named after the British comedy group Monty Python.',
    deepDive: 'Python creator Guido van Rossum wanted a name that was short, unique, and slightly mysterious. He was a fan of the comedy show "Monty Python’s Flying Circus" and chose the name from there.',
  },
  {
    statement: 'The first webcam monitored a coffee machine.',
    correct: true,
    explanation: 'Researchers at Cambridge University created a webcam to check whether coffee was available without walking to the coffee room.',
    deepDive: 'The camera continuously displayed images of the coffee pot to colleagues on the network. This practical solution eventually became one of the earliest examples of webcam technology.',
  },
  {
    statement: 'The first iPhone launched in 2007.',
    correct: true,
    explanation: 'Apple released the first iPhone in June 2007.',
    deepDive: 'The iPhone transformed the smartphone industry by combining a touchscreen interface, internet browsing, music playback, and communication features into a single consumer-friendly device.',
  },
];

const historyQuestions = [
  {
    statement: 'Cleopatra lived closer to the Moon landing than the construction of the Great Pyramid.',
    correct: true,
    explanation: 'Cleopatra lived around 30 BC, while the Great Pyramid was built around 2560 BC.',
    deepDive: 'Many people think of Ancient Egypt as a single period, but Egyptian civilization lasted thousands of years. Cleopatra lived closer in time to modern history than to the earliest Egyptian pyramids.',
  },
  {
    statement: 'Vikings wore horned helmets in battle.',
    correct: false,
    explanation: 'There is no reliable historical evidence showing Vikings used horned helmets in combat.',
    deepDive: 'The image became popular during the 19th century through operas, paintings, and theatrical productions. Real Viking helmets were designed for practicality rather than decoration.',
  },
  {
    statement: 'World War I began in 1914.',
    correct: true,
    explanation: 'The war officially began in 1914 after the assassination of Archduke Franz Ferdinand.',
    deepDive: 'Although the assassination triggered the conflict, underlying causes included nationalism, military alliances, imperial competition, and political tensions that had been building for decades.',
  },
  {
    statement: 'The Roman Empire lasted over 1000 years.',
    correct: true,
    explanation: 'The Roman Empire continued in various forms for more than a millennium.',
    deepDive: 'While the Western Roman Empire fell in 476 AD, the Eastern Roman Empire, also known as the Byzantine Empire, survived until 1453 AD.',
  },
  {
    statement: 'Napoleon was extremely short for his era.',
    correct: false,
    explanation: 'Napoleon was approximately average height for a French man of his time.',
    deepDive: 'The myth originated partly because British propaganda portrayed him as unusually small and because French and British measurement systems differed.',
  },
  {
    statement: 'The Berlin Wall fell in 1989.',
    correct: true,
    explanation: 'The Berlin Wall fell on November 9, 1989.',
    deepDive: 'Its fall became one of the most symbolic events of the end of the Cold War and paved the way for German reunification.',
  },
  {
    statement: 'Ancient Romans spoke only Latin throughout the empire.',
    correct: false,
    explanation: 'Many regions of the Roman Empire used local languages alongside Latin.',
    deepDive: 'Greek was widely spoken in the eastern provinces, while many indigenous languages continued to exist throughout Roman territories.',
  },
  {
    statement: 'Oxford University is older than the Aztec Empire.',
    correct: true,
    explanation: 'Teaching at Oxford began centuries before the Aztec Empire was established.',
    deepDive: 'Oxford was already operating in the 11th century, while the Aztec Empire emerged during the 14th century in present-day Mexico.',
  },
  {
    statement: 'The Cold War mainly involved direct battles between the United States and the Soviet Union.',
    correct: false,
    explanation: 'The two superpowers rarely fought directly.',
    deepDive: 'Most Cold War conflicts occurred through proxy wars, espionage, economic competition, propaganda campaigns, and nuclear deterrence strategies.',
  },
  {
    statement: 'The printing press greatly increased literacy rates.',
    correct: true,
    explanation: 'Printed books became far more affordable and accessible.',
    deepDive: 'Johannes Gutenberg’s printing press revolutionized information sharing, helping spread education, scientific discoveries, and religious ideas throughout Europe and beyond.',
  },
];

const mathematicsQuestions = [
  {
    statement: 'Zero is an even number.',
    correct: true,
    explanation: 'Zero is divisible by 2 without leaving a remainder.',
    deepDive: 'An even number is any integer that can be written as 2 × n. Since 0 = 2 × 0, zero perfectly satisfies the mathematical definition of an even number.',
  },
  {
    statement: 'Pi is a terminating decimal.',
    correct: false,
    explanation: 'Pi continues infinitely without repeating.',
    deepDive: 'Pi is classified as an irrational number, meaning it cannot be expressed as a simple fraction and its decimal representation never ends or repeats.',
  },
  {
    statement: 'A prime number can be even.',
    correct: true,
    explanation: 'The number 2 is the only even prime number.',
    deepDive: 'Every other even number is divisible by 2 and therefore has more than two factors. This makes 2 a unique exception among prime numbers.',
  },
  {
    statement: 'Every fraction is smaller than one.',
    correct: false,
    explanation: 'Some fractions are greater than one.',
    deepDive: 'Fractions such as 5/4 or 9/2 are called improper fractions because the numerator is larger than the denominator, making their value greater than one.',
  },
  {
    statement: 'A triangle’s angles total 180 degrees.',
    correct: true,
    explanation: 'This is true in standard Euclidean geometry.',
    deepDive: 'The 180-degree rule applies on flat surfaces. In non-Euclidean geometries, such as curved surfaces, triangle angle sums can differ.',
  },
  {
    statement: 'Infinity is the largest number.',
    correct: false,
    explanation: 'Infinity is a concept rather than a number.',
    deepDive: 'No matter how large a number becomes, you can always add one more. Infinity represents an unbounded quantity rather than a specific numerical value.',
  },
  {
    statement: 'Negative numbers exist below zero.',
    correct: true,
    explanation: 'Negative numbers represent values less than zero.',
    deepDive: 'Negative numbers are used extensively in mathematics, science, finance, and engineering to represent direction, debt, temperature, and many other concepts.',
  },
  {
    statement: 'Odd numbers are divisible by two.',
    correct: false,
    explanation: 'Odd numbers always leave a remainder when divided by two.',
    deepDive: 'An odd number can be represented mathematically as 2n + 1, guaranteeing that it cannot divide evenly by two.',
  },
  {
    statement: 'A square has four equal sides.',
    correct: true,
    explanation: 'All four sides of a square have identical lengths.',
    deepDive: 'A square is both a rectangle and a rhombus because it has four equal sides and four right angles simultaneously.',
  },
  {
    statement: 'Two right angles can exist inside a triangle.',
    correct: false,
    explanation: 'Two right angles already sum to 180 degrees.',
    deepDive: 'Since a triangle requires three angles that together total 180 degrees, having two right angles would leave no angle remaining for the third corner.',
  },
];

const scienceQuestions = [
  {
    statement: 'Lightning is hotter than the Sun’s surface.',
    correct: true,
    explanation: 'Lightning can reach temperatures significantly hotter than the Sun’s surface.',
    deepDive: 'A lightning bolt may reach temperatures of around 30,000°C, while the Sun’s surface is approximately 5,500°C. This extreme heat causes the rapid expansion of air that produces thunder.',
  },
  {
    statement: 'Sound travels faster than light.',
    correct: false,
    explanation: 'Light travels vastly faster than sound.',
    deepDive: 'Light moves at approximately 300,000 kilometers per second in a vacuum, while sound travels only about 343 meters per second through air.',
  },
  {
    statement: 'Sharks existed before trees.',
    correct: true,
    explanation: 'Ancient sharks appeared millions of years before the first trees.',
    deepDive: 'Sharks have existed for over 400 million years, while the first trees appeared around 350 million years ago, making sharks older than forests.',
  },
  {
    statement: 'Plants convert sunlight into energy.',
    correct: true,
    explanation: 'Plants use photosynthesis to create energy-rich compounds.',
    deepDive: 'Photosynthesis converts sunlight, water, and carbon dioxide into glucose and oxygen, forming the foundation of most ecosystems on Earth.',
  },
  {
    statement: 'Atoms are visible to the naked eye.',
    correct: false,
    explanation: 'Atoms are far too small for human eyes to see directly.',
    deepDive: 'A single atom is roughly one ten-millionth of a millimeter wide. Scientists use advanced instruments such as scanning tunneling microscopes to visualize atomic structures.',
  },
  {
    statement: 'Humans have more than five senses.',
    correct: true,
    explanation: 'Modern science recognizes additional senses beyond the traditional five.',
    deepDive: 'Humans can detect balance, pain, temperature, body position, acceleration, and more, resulting in a much larger sensory system than commonly taught.',
  },
  {
    statement: 'Water always boils at exactly 100°C.',
    correct: false,
    explanation: 'Boiling temperature changes with pressure.',
    deepDive: 'At higher altitudes where atmospheric pressure is lower, water boils at temperatures below 100°C. Pressure cookers increase pressure and raise the boiling point.',
  },
  {
    statement: 'DNA carries genetic information.',
    correct: true,
    explanation: 'DNA stores the biological instructions used by living organisms.',
    deepDive: 'DNA contains genes that determine inherited traits and guide the production of proteins necessary for growth, repair, and cellular function.',
  },
  {
    statement: 'The Earth is the center of the solar system.',
    correct: false,
    explanation: 'The Sun occupies the central position in the solar system.',
    deepDive: 'The heliocentric model proposed by Copernicus replaced the earlier geocentric model and fundamentally changed humanity’s understanding of astronomy.',
  },
  {
    statement: 'Hot water can freeze faster than cold water in some situations.',
    correct: true,
    explanation: 'This phenomenon is known as the Mpemba Effect.',
    deepDive: 'Although not fully understood, several theories suggest that evaporation, convection, and dissolved gases may contribute to hot water freezing faster under specific conditions.',
  },
];

const spaceQuestions = [
  {
    statement: 'A day on Venus is longer than a year on Venus.',
    correct: true,
    explanation: 'Venus rotates so slowly that one rotation takes longer than one orbit around the Sun.',
    deepDive: 'A Venusian day lasts about 243 Earth days, while a Venusian year lasts about 225 Earth days.',
  },
  {
    statement: 'The Sun appears white in space.',
    correct: true,
    explanation: 'The Sun emits light across the visible spectrum.',
    deepDive: 'Earth’s atmosphere scatters sunlight and can make the Sun appear yellow, but astronauts in space generally observe it as white.',
  },
  {
    statement: 'Black holes can bend light.',
    correct: true,
    explanation: 'Extreme gravity bends spacetime itself.',
    deepDive: 'This phenomenon is called gravitational lensing and allows astronomers to observe distant objects whose light is distorted by massive cosmic structures.',
  },
  {
    statement: 'There are no volcanoes outside Earth.',
    correct: false,
    explanation: 'Many planets and moons contain volcanic activity.',
    deepDive: 'Olympus Mons on Mars is the largest volcano in the solar system, while Jupiter’s moon Io contains hundreds of active volcanoes.',
  },
  {
    statement: 'Neutron stars can spin hundreds of times per second.',
    correct: true,
    explanation: 'Some neutron stars rotate at extraordinary speeds.',
    deepDive: 'These rapidly spinning neutron stars are called pulsars and can emit beams of radiation that sweep across space like cosmic lighthouses.',
  },
  {
    statement: 'Mars has the tallest volcano in the solar system.',
    correct: true,
    explanation: 'Olympus Mons on Mars holds this record.',
    deepDive: 'Olympus Mons stands approximately 22 kilometers high, making it nearly three times taller than Mount Everest.',
  },
  {
    statement: 'The Moon produces its own light.',
    correct: false,
    explanation: 'The Moon reflects sunlight.',
    deepDive: 'Moonlight is simply sunlight bouncing off the Moon’s surface and traveling back to Earth.',
  },
  {
    statement: 'Jupiter is the largest planet in the solar system.',
    correct: true,
    explanation: 'Jupiter contains more mass than all other planets combined.',
    deepDive: 'Its enormous size allows it to exert strong gravitational influence throughout the solar system.',
  },
  {
    statement: 'Space is completely silent.',
    correct: true,
    explanation: 'Sound requires a medium such as air or water to travel.',
    deepDive: 'Because space is nearly a vacuum, sound waves cannot propagate between objects, making space effectively silent.',
  },
  {
    statement: 'Pluto is currently classified as a major planet.',
    correct: false,
    explanation: 'Pluto was reclassified as a dwarf planet in 2006.',
    deepDive: 'The International Astronomical Union determined that Pluto does not meet all criteria required to be classified as a full planet.',
  },
];

const businessQuestions = [
  {
    statement: 'Netflix started as a DVD rental company.',
    correct: true,
    explanation: 'Netflix originally mailed DVDs directly to customers before becoming a streaming platform.',
    deepDive: 'Netflix disrupted the traditional video rental industry by eliminating late fees and eventually transformed itself again by pioneering large-scale streaming and original content production.',
  },
  {
    statement: 'Most startups fail because of poor technology.',
    correct: false,
    explanation: 'Many startups fail because there is insufficient market demand for their product.',
    deepDive: 'Research consistently shows that lack of product-market fit is one of the biggest reasons startups fail. Even technically impressive products struggle when customers do not urgently need them.',
  },
  {
    statement: 'Amazon originally sold books online.',
    correct: true,
    explanation: 'Amazon began as an online bookstore in 1994.',
    deepDive: 'Jeff Bezos chose books because they offered a massive catalog that was difficult for physical stores to stock. Amazon later expanded into nearly every retail category imaginable.',
  },
  {
    statement: 'Strong branding affects customer trust.',
    correct: true,
    explanation: 'Customers often associate strong brands with reliability and quality.',
    deepDive: 'Branding goes beyond logos and colors. It includes reputation, customer experience, messaging, and emotional associations that influence purchasing decisions.',
  },
  {
    statement: 'Every unicorn startup becomes profitable quickly.',
    correct: false,
    explanation: 'Many unicorns operate at losses for years while focusing on growth.',
    deepDive: 'Companies such as Uber and others prioritized market expansion and user acquisition before achieving sustainable profitability.',
  },
  {
    statement: 'Customer retention impacts growth.',
    correct: true,
    explanation: 'Retaining existing customers is often more profitable than acquiring new ones.',
    deepDive: 'Businesses that improve retention usually see higher lifetime customer value, stronger word-of-mouth referrals, and lower marketing costs.',
  },
  {
    statement: 'Apple started in a garage.',
    correct: true,
    explanation: 'Apple’s early operations were famously run from a garage.',
    deepDive: 'The garage symbolizes startup culture because it demonstrates how globally influential companies can begin with limited resources and small teams.',
  },
  {
    statement: 'Marketing has no effect on product adoption.',
    correct: false,
    explanation: 'Marketing significantly influences awareness and adoption.',
    deepDive: 'Even exceptional products can fail if customers never learn about them. Distribution and marketing are often just as important as product quality.',
  },
  {
    statement: 'Businesses can scale without adapting to markets.',
    correct: false,
    explanation: 'Markets constantly change, requiring businesses to adapt.',
    deepDive: 'Companies that fail to evolve often lose relevance. Many formerly dominant companies declined because they ignored technological or consumer shifts.',
  },
  {
    statement: 'Product-market fit is important for startups.',
    correct: true,
    explanation: 'Startups need strong demand for sustainable growth.',
    deepDive: 'Product-market fit occurs when customers actively seek, recommend, and repeatedly use a product because it solves a meaningful problem.',
  },
];

const humanBehaviourQuestions = [
  {
    statement: 'People often mirror body language subconsciously.',
    correct: true,
    explanation: 'Humans naturally imitate gestures, expressions, and posture.',
    deepDive: 'Mirroring helps build trust and social connection. It often happens automatically during positive interactions and can strengthen relationships.',
  },
  {
    statement: 'Sleep deprivation affects decision-making.',
    correct: true,
    explanation: 'Lack of sleep reduces judgment and self-control.',
    deepDive: 'Sleep deprivation weakens the brain’s executive functions, increasing impulsive behavior and making risk assessment less accurate.',
  },
  {
    statement: 'Humans never make emotional decisions.',
    correct: false,
    explanation: 'Emotions play a significant role in decision-making.',
    deepDive: 'Research shows that people often rely on emotions first and then use logic to justify their choices afterward.',
  },
  {
    statement: 'Social rejection activates pain-related brain regions.',
    correct: true,
    explanation: 'The brain processes social rejection similarly to physical pain.',
    deepDive: 'Neuroscientific studies have found overlapping brain activity during experiences of both physical pain and social exclusion.',
  },
  {
    statement: 'People naturally compare themselves socially.',
    correct: true,
    explanation: 'Humans frequently evaluate themselves relative to others.',
    deepDive: 'Social comparison helps individuals assess performance, status, and belonging, but excessive comparison can negatively impact self-esteem.',
  },
  {
    statement: 'Decision fatigue can reduce self-control.',
    correct: true,
    explanation: 'Making many decisions can exhaust mental resources.',
    deepDive: 'As decision fatigue increases, people tend to choose easier options, avoid decisions, or make impulsive choices.',
  },
  {
    statement: 'Stress always reduces performance.',
    correct: false,
    explanation: 'Moderate stress can sometimes improve performance.',
    deepDive: 'The Yerkes-Dodson Law suggests that optimal performance often occurs under moderate levels of stress rather than no stress at all.',
  },
  {
    statement: 'Humans enjoy feeling progress and achievement.',
    correct: true,
    explanation: 'Progress activates reward systems in the brain.',
    deepDive: 'Visible progress increases motivation because it provides evidence that effort is producing results.',
  },
  {
    statement: 'Curiosity is linked to dopamine release.',
    correct: true,
    explanation: 'Curiosity activates reward-related brain systems.',
    deepDive: 'When people anticipate learning something new, dopamine pathways become active, increasing motivation to explore and discover.',
  },
  {
    statement: 'People are always objective during arguments.',
    correct: false,
    explanation: 'Biases and emotions often influence arguments.',
    deepDive: 'People frequently seek information that confirms existing beliefs while dismissing contradictory evidence, a phenomenon known as confirmation bias.',
  },
];

const globalNewsQuestions = [
  {
    statement: 'The United Nations has more than 190 member countries.',
    correct: true,
    explanation: 'The UN currently has 193 member states.',
    deepDive: 'The United Nations serves as a global forum where countries collaborate on issues such as peacekeeping, development, health, and international law.',
  },
  {
    statement: 'The European Union is a country.',
    correct: false,
    explanation: 'The EU is a political and economic union of countries.',
    deepDive: 'Member states retain their own governments while cooperating on shared policies, trade, and regulations.',
  },
  {
    statement: 'Japan has one of the world’s oldest populations.',
    correct: true,
    explanation: 'Japan has a very high proportion of elderly citizens.',
    deepDive: 'Low birth rates and long life expectancy have created demographic challenges that affect healthcare, labor markets, and economic planning.',
  },
  {
    statement: 'Climate change affects global economies.',
    correct: true,
    explanation: 'Climate-related events impact industries, infrastructure, and productivity.',
    deepDive: 'Extreme weather, rising sea levels, and environmental changes influence agriculture, insurance costs, supply chains, and migration patterns.',
  },
  {
    statement: 'Every country uses the same currency.',
    correct: false,
    explanation: 'Countries use a variety of currencies.',
    deepDive: 'Currency differences influence trade, exchange rates, inflation, and international investment.',
  },
  {
    statement: 'India landed near the Moon’s south pole.',
    correct: true,
    explanation: 'India’s Chandrayaan-3 mission achieved this milestone in 2023.',
    deepDive: 'The Moon’s south pole is scientifically important because it may contain water ice that could support future lunar missions.',
  },
  {
    statement: 'Population growth affects urban development.',
    correct: true,
    explanation: 'Growing populations require expanded infrastructure and housing.',
    deepDive: 'Rapid urbanization influences transportation systems, public services, housing affordability, and environmental sustainability.',
  },
  {
    statement: 'The internet has no impact on elections.',
    correct: false,
    explanation: 'Digital platforms influence political communication and information sharing.',
    deepDive: 'Social media, online advertising, and digital campaigns can shape public opinion and voter engagement.',
  },
  {
    statement: 'International trade affects food prices globally.',
    correct: true,
    explanation: 'Global supply chains influence availability and pricing.',
    deepDive: 'Weather events, trade restrictions, transportation costs, and geopolitical conflicts can all impact food prices worldwide.',
  },
  {
    statement: 'Every nation is part of NATO.',
    correct: false,
    explanation: 'Only selected countries belong to NATO.',
    deepDive: 'NATO is a military alliance whose membership includes a limited number of nations primarily from Europe and North America.',
  },
];

const generalKnowledgeQuestions = [
  {
    statement: 'Bananas are technically berries.',
    correct: true,
    explanation: 'Botanically, bananas meet the scientific definition of a berry.',
    deepDive: 'Interestingly, strawberries are not technically berries, while bananas, grapes, and tomatoes qualify under botanical classification rules.',
  },
  {
    statement: 'Goldfish only remember things for three seconds.',
    correct: false,
    explanation: 'Goldfish can remember information for much longer periods.',
    deepDive: 'Studies have shown that goldfish can learn routines, recognize patterns, and retain information for months.',
  },
  {
    statement: 'Octopuses have three hearts.',
    correct: true,
    explanation: 'Two hearts pump blood to the gills, while one pumps blood to the body.',
    deepDive: 'When an octopus swims, the heart responsible for circulating blood through the body temporarily stops beating, which is one reason octopuses prefer crawling over swimming.',
  },
  {
    statement: 'Honey can last thousands of years.',
    correct: true,
    explanation: 'Properly stored honey resists spoilage.',
    deepDive: 'Honey’s low moisture content and natural acidity create an environment where most microorganisms cannot survive.',
  },
  {
    statement: 'Humans use only 10% of their brains.',
    correct: false,
    explanation: 'Brain imaging shows activity across many regions.',
    deepDive: 'Different brain areas perform different functions, and over time nearly all regions contribute to behavior, thinking, movement, or sensory processing.',
  },
  {
    statement: 'A group of flamingos is called a flamboyance.',
    correct: true,
    explanation: 'Flamboyance is the official collective noun.',
    deepDive: 'Animal groups often have unusual collective names, such as a murder of crows or a parliament of owls.',
  },
  {
    statement: 'The Great Wall of China is easily visible from space.',
    correct: false,
    explanation: 'It is generally difficult to see with the naked eye from orbit.',
    deepDive: 'Although very long, the wall is relatively narrow and often blends into the surrounding landscape.',
  },
  {
    statement: 'There are more stars than grains of sand on Earth.',
    correct: true,
    explanation: 'Astronomers estimate an enormous number of stars in the observable universe.',
    deepDive: 'The estimated number of stars exceeds the estimated number of grains of sand on all Earth’s beaches and deserts combined.',
  },
  {
    statement: 'Camels store water in their humps.',
    correct: false,
    explanation: 'Camel humps primarily store fat.',
    deepDive: 'The stored fat can be converted into energy and water through metabolism, helping camels survive harsh desert conditions.',
  },
  {
    statement: 'Some turtles can breathe through their rear ends.',
    correct: true,
    explanation: 'Certain turtle species absorb oxygen through specialized tissues.',
    deepDive: 'This adaptation helps some turtles survive underwater for extended periods, especially during winter hibernation.',
  },
];

const psychologyCards = createCards('Psychology', psychologyQuestions);
const technologyCards = createCards('Technology', technologyQuestions);
const historyCards = createCards('History', historyQuestions);
const mathematicsCards = createCards('Mathematics', mathematicsQuestions);
const scienceCards = createCards('Science', scienceQuestions);
const spaceCards = createCards('Space', spaceQuestions);
const businessCards = createCards('Business', businessQuestions);
const humanBehaviourCards = createCards('Human Behaviour', humanBehaviourQuestions);
const globalNewsCards = createCards('Global News & Society', globalNewsQuestions);
const generalKnowledgeCards = createCards('General Knowledge', generalKnowledgeQuestions);

const allCards = [
  ...psychologyCards,
  ...technologyCards,
  ...historyCards,
  ...mathematicsCards,
  ...scienceCards,
  ...spaceCards,
  ...businessCards,
  ...humanBehaviourCards,
  ...globalNewsCards,
  ...generalKnowledgeCards,
];

const interests = [
  'Psychology',
  'Technology',
  'History',
  'Mathematics',
  'Science',
  'Space',
  'Business',
  'Human Behaviour',
  'Global News & Society',
  'General Knowledge',
];

export default function GrowthFeedApp() {
const [selectedInterests, setSelectedInterests] = useState([]);
const [onboardingComplete, setOnboardingComplete] = useState(false);

const [current, setCurrent] = useState(0);
const [selected, setSelected] = useState(null);

const [xp, setXp] = useState(120);

const [showDeep, setShowDeep] = useState(false);

const [masteredCards, setMasteredCards] = useState([]);
const [incorrectCards, setIncorrectCards] = useState([]);

const [reviewMode, setReviewMode] = useState(false);

const [sessionComplete, setSessionComplete] = useState(false);

  const filteredCards =
    selectedInterests.length === 0
      ? allCards
      : allCards.filter((card) =>
          selectedInterests.includes(card.category)
        );

        const learningCards = reviewMode
  ? incorrectCards
  : filteredCards;

const card = learningCards[current] || null;

if (!card) {
  return (
    <div className="min-h-screen bg-[#0B1020] text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold">
          Loading Questions...
        </h1>
      </div>
    </div>
  );
}

const answerQuestion = (answer) => {
  if (selected !== null) return;

  const isCorrect = answer === card.correct;

  setSelected(isCorrect);

  if (isCorrect) {
    setXp((prev) => prev + 10);

    setMasteredCards((prev) => [...prev, card.id]);
  } else {
    setXp((prev) => prev + 2);

    setIncorrectCards((prev) => [...prev, card]);
  }
};

const nextCard = () => {
  const nextIndex = current + 1;

  if (nextIndex >= learningCards.length) {

    if (!reviewMode && incorrectCards.length > 0) {

      setReviewMode(true);

      setCurrent(0);

      setSelected(null);

      return;
    }

    if (
      reviewMode &&
      current >= learningCards.length - 1
    ) {
      setSessionComplete(true);

      return;
    }
  }

  setCurrent(nextIndex);

  setSelected(null);

  setShowDeep(false);
};

  const toggleInterest = (interest) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((item) => item !== interest)
        : [...prev, interest]
    );
  };

  if (sessionComplete) {
  return (
    <div className="min-h-screen bg-[#0B1020] text-white flex items-center justify-center">

      <div className="max-w-xl text-center">

        <h1 className="text-5xl font-bold mb-4">
          🏆 Knowledge Mastered
        </h1>

        <p className="text-xl mb-4">
          You completed all questions from your selected interests.
        </p>

        <p className="text-gray-400 mb-8">
          Time to unlock more interests and continue learning.
        </p>

        <button
          onClick={() => {
            setSelectedInterests([]);
            setOnboardingComplete(false);
            setSessionComplete(false);
            setReviewMode(false);
            setIncorrectCards([]);
            setMasteredCards([]);
            setCurrent(0);
          }}
          className="bg-purple-600 px-6 py-4 rounded-2xl"
        >
          Select More Interests
        </button>

      </div>
    </div>
  );
}
  if (!onboardingComplete) {
    return (
      <div className="min-h-screen bg-[#0B1020] text-white flex items-center justify-center p-6">
        <div className="w-full max-w-xl bg-[#141B2D] border border-white/10 rounded-3xl p-8">
          <h1 className="text-4xl font-bold mb-4">Welcome to MindSwipe</h1>
          <p className="text-gray-400 mb-8">
            Select at least 3 interests to start learning.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            {interests.map((interest) => {
              const active = selectedInterests.includes(interest);

              return (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`rounded-2xl p-4 border transition-all ${
                    active
                      ? 'bg-purple-600 border-purple-400'
                      : 'bg-[#1A2238] border-white/10'
                  }`}
                >
                  {interest}
                </button>
              );
            })}
          </div>

          <button
            disabled={selectedInterests.length < 3}
            onClick={() => setOnboardingComplete(true)}
            className="w-full bg-purple-600 hover:bg-purple-500 py-4 rounded-2xl font-semibold"
          >
            Start Smart Scrolling →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B1020] text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">MindSwipe</h1>
          <div className="bg-[#1A2238] px-4 py-2 rounded-2xl">
            ⚡ XP: {xp}
            <div className="text-sm text-gray-400 mt-2">
  Progress: {current + 1} / {learningCards.length}
</div>
          </div>
        </div>

        <div className="bg-[#141B2D] rounded-3xl p-6 border border-white/10">
          <div className="flex justify-between items-center mb-4">
            <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs">
              {card.category}
            </span>

            <span className="text-gray-400 text-sm">
              {card.difficulty}
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight min-h-[180px] flex items-center">
            {card.statement}
          </h2>

          {selected === null ? (
            <div className="grid grid-cols-2 gap-4 mt-6">
              <button
                onClick={() => answerQuestion(true)}
                className="bg-green-500 rounded-2xl py-4 font-semibold"
              >
                ✅ Correct
              </button>

              <button
                onClick={() => answerQuestion(false)}
                className="bg-red-500 rounded-2xl py-4 font-semibold"
              >
                ❌ Incorrect
              </button>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              <div className="bg-[#1A2238] rounded-2xl p-4 border border-white/10">
                <h3 className="font-bold mb-2">
                  {selected ? '🎉 Correct!' : '🧠 Learning Moment'}
                </h3>

                <p>{card.explanation}</p>
              </div>

              <button
                onClick={() => setShowDeep(!showDeep)}
                className="w-full bg-[#1A2238] py-3 rounded-2xl"
              >
                {showDeep ? 'Hide Insight' : 'Show Deep Insight'}
              </button>

              {showDeep && (
                <div className="bg-[#1A2238] rounded-2xl p-4 border border-white/10">
                  {card.deepDive}
                </div>
              )}

              <button
                onClick={nextCard}
                className="w-full bg-purple-600 py-4 rounded-2xl font-semibold"
              >
                Swipe Next →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
