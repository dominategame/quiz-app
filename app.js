// ——— Data (start with inline; we’ll switch to JSON later) ———
const QUESTIONS = [
  // --- Exam 1 ---
  {
    question: "What are two responsibilities that you will have as a British citizen or permanent resident of the UK?",
    options: [
      "To look after the area in which you live and the environment, and to look after yourself and your family",
      "To pay for local services and provide free housing",
      "To serve in the army and work for the government",
      "To travel abroad every year and study British history"
    ],
    answerIndex: 0
  },
  {
    question: "Where is Big Ben located?",
    options: ["The Houses of Parliament", "Buckingham Palace", "Tower of London", "St Paul’s Cathedral"],
    answerIndex: 0
  },
  {
    question: "When were men and women given the right to vote at the age of 21?",
    options: ["1928", "1918", "1945", "1965"],
    answerIndex: 0
  },
  {
    question: "Where is the UK geographically located?",
    options: ["North west of Europe", "South east of Europe", "Central Europe", "Northern Africa"],
    answerIndex: 0
  },
  {
    question: "Who is the patron saint of Scotland?",
    options: ["St Andrew", "St George", "St David", "St Patrick"],
    answerIndex: 0
  },
  {
    question: "Which two houses fought in the Wars of the Roses?",
    options: [
      "The House of York and The House of Lancaster",
      "The House of Tudor and The House of Stuart",
      "The House of Windsor and The House of Hanover",
      "The House of Plantagenet and The House of Tudor"
    ],
    answerIndex: 0
  },
  {
    question: "The Bill of Rights of 1689 confirmed the right to vote for all adult men.",
    options: ["False", "True"],
    answerIndex: 0
  },
  {
    question: "What is the Cenotaph?",
    options: ["A war memorial", "A cathedral", "A royal palace", "A university"],
    answerIndex: 0
  },
  {
    question: "Who was the first female Prime Minister of the UK?",
    options: ["Margaret Thatcher", "Theresa May", "Barbara Castle", "Elizabeth II"],
    answerIndex: 0
  },
  {
    question: "Who chairs the debates at the House of Commons?",
    options: ["The Speaker", "The Prime Minister", "The Chancellor", "The Lord Chancellor"],
    answerIndex: 0
  },
  {
    question: "Who was the captain of the English football team that won the World Cup in 1966?",
    options: ["Bobby Moore", "Gary Lineker", "David Beckham", "Wayne Rooney"],
    answerIndex: 0
  },
  {
    question: "When did the English defeat the Spanish Armada?",
    options: ["1588", "1603", "1649", "1707"],
    answerIndex: 0
  },
  {
    question: "Anyone can make a complaint about the police by writing to the Chief Constable of the police force involved.",
    options: ["True", "False"],
    answerIndex: 0
  },

  // --- Exam 2 ---
  {
    question: "What is the Home Secretary responsible for?",
    options: ["Policing", "Foreign Affairs", "Education", "Health Service"],
    answerIndex: 0
  },
  {
    question: "St Helena is a British overseas territory and it is part of the United Kingdom.",
    options: ["False", "True"],
    answerIndex: 0
  },
  {
    question: "Several Church of England bishops sit in the House of Lords.",
    options: ["True", "False"],
    answerIndex: 0
  },
  {
    question: "Women over the age of 30 were given the right to vote as a result of their contribution towards which war?",
    options: ["The First World War", "The Second World War", "The Crimean War", "The Boer War"],
    answerIndex: 0
  },
  {
    question: "When did Ireland become a republic?",
    options: ["1949", "1922", "1939", "1965"],
    answerIndex: 0
  },
  {
    question: "Where did the first farmers come from?",
    options: ["South-east Europe", "Northern Africa", "Central Asia", "Scandinavia"],
    answerIndex: 0
  },
  {
    question: "The National Anthem ‘God Save the Queen’ can only be played in the presence of the Queen.",
    options: ["False", "True"],
    answerIndex: 0
  },
  {
    question: "Who became Prime Minister and was an inspirational leader to the British people during WWII?",
    options: ["Winston Churchill", "Neville Chamberlain", "Clement Attlee", "Anthony Eden"],
    answerIndex: 0
  },

  // --- Exam 3 ---
  {
    question: "Which of the following is a fundamental principle of British life?",
    options: ["Individual liberty", "Collective farming", "Absolute monarchy", "Military rule"],
    answerIndex: 0
  },
  {
    question: "Wales has its own established church.",
    options: ["False", "True"],
    answerIndex: 0
  },
  {
    question: "How is New Year’s Eve called in Scotland?",
    options: ["Hogmanay", "Boxing Day", "Burns Night", "Guy Fawkes Night"],
    answerIndex: 0
  },
  {
    question: "Why did Henry VIII establish the Church of England?",
    options: ["To divorce his first wife, Catherine of Aragon", "To raise taxes", "To break with Parliament", "To ally with France"],
    answerIndex: 0
  },
  {
    question: "What is the name of the long war that English kings fought with France in the Middle Ages?",
    options: ["The Hundred Years War", "The War of the Roses", "The Napoleonic Wars", "The Seven Years War"],
    answerIndex: 0
  },
  {
    question: "Who was supported by clansmen from the Scottish Highlands and raised an army in 1745?",
    options: ["Bonnie Prince Charlie", "Robert the Bruce", "William Wallace", "Oliver Cromwell"],
    answerIndex: 0
  },

  // --- Exam 4 ---
  {
    question: "What was the last battle between Great Britain and France?",
    options: ["The Battle of Waterloo", "The Battle of Trafalgar", "The Battle of Agincourt", "The Battle of Hastings"],
    answerIndex: 0
  },
  {
    question: "Which flower is associated with Wales?",
    options: ["Daffodil", "Rose", "Shamrock", "Thistle"],
    answerIndex: 0
  },
  {
    question: "During the reign of Charles II parts of London were destroyed, what was the cause of this destruction?",
    options: ["A fire", "A flood", "A plague", "An invasion"],
    answerIndex: 0
  },
  {
    question: "How often are general elections held in the UK?",
    options: ["Every 5 years", "Every 3 years", "Every 7 years", "Every 10 years"],
    answerIndex: 0
  },
  {
    question: "Scotland has its own banknotes, which are valid everywhere in the UK.",
    options: ["True", "False"],
    answerIndex: 0
  },
  {
    question: "What charity works to preserve important buildings, coastline and countryside in the UK?",
    options: ["The National Trust", "Oxfam", "British Red Cross", "English Heritage"],
    answerIndex: 0
  },
  {
    question: "Great Britain refers only to England, Wales and Scotland.",
    options: ["True", "False"],
    answerIndex: 0
  },
  {
    question: "Who was the tribal leader who fought against the Romans?",
    options: ["Boudicca", "Bonnie Prince Charlie", "William Wallace", "Robert the Bruce"],
    answerIndex: 0
  },
  {
    question: "Who was voted the greatest Briton of all time in 2002?",
    options: ["Winston Churchill", "William Shakespeare", "Charles Darwin", "Princess Diana"],
    answerIndex: 0
  },
  {
    question: "Which two houses form the UK Parliament?",
    options: ["The House of Lords and The House of Commons", "The Lords and The Clergy", "The Senate and The Assembly", "The Privy Council and The Cabinet"],
    answerIndex: 0
  },
  {
    question: "When did women get the right to vote at the same age (21) as men?",
    options: ["1928", "1918", "1945", "1965"],
    answerIndex: 0
  },
  {
    question: "Who is the head of the Church of England?",
    options: ["The monarch", "The Pope", "The Prime Minister", "The Archbishop of Canterbury"],
    answerIndex: 0
  },

  // --- Exam 5 ---
  {
    question: "When does Easter take place?",
    options: ["March or April", "December", "January", "June"],
    answerIndex: 0
  },
  {
    question: "Which of the following is not a valid UK coin?",
    options: ["25p", "50p", "20p", "£1"],
    answerIndex: 0
  },
  {
    question: "Where is the Eden Project located?",
    options: ["Cornwall", "London", "Manchester", "Liverpool"],
    answerIndex: 0
  },
  {
    question: "St Helena and the Falkland Islands are part of Great Britain.",
    options: ["False", "True"],
    answerIndex: 0
  },
  {
    question: "Which two of the following are fundamental principles of British life?",
    options: ["The rule of law and Democracy", "Monarchy and Dictatorship", "Socialism and Communism", "Anarchy and Tribal rule"],
    answerIndex: 0
  },
  {
    question: "Where should you register if you want to become part of a jury?",
    options: ["The electoral register", "The census", "The tax office", "The local council"],
    answerIndex: 0
  },
  {
    question: "What sort of church is the Church of Scotland?",
    options: ["Presbyterian", "Catholic", "Anglican", "Baptist"],
    answerIndex: 0
  },
  {
    question: "Where does golf come from?",
    options: ["Scotland", "England", "Ireland", "Wales"],
    answerIndex: 0
  },
  {
    question: "When do the television and newspapers have stories that are jokes until midday?",
    options: ["April Fool’s Day", "Christmas Day", "New Year’s Eve", "Boxing Day"],
    answerIndex: 0
  },
  {
    question: "What king was defeated by Oliver Cromwell during the Civil War and hid in an oak tree before escaping to Europe?",
    options: ["Charles II", "Charles I", "James I", "James II"],
    answerIndex: 0
  },
  {
    question: "Who was the father of Queen Elizabeth I?",
    options: ["Henry VIII", "Edward VI", "James I", "Charles I"],
    answerIndex: 0
  },

  // --- Exam 6 ---
  {
    question: "As a British citizen what are your responsibilities?",
    options: [
      "To respect and obey the law and to look after yourself and your family",
      "To serve in the army and work for the government",
      "To travel abroad every year",
      "To join a political party"
    ],
    answerIndex: 0
  },
  {
    question: "Who made the first coins to be minted in Britain?",
    options: ["The people of the Iron Age", "The Romans", "The Normans", "The Saxons"],
    answerIndex: 0
  },
  {
    question: "Who built the Tower of London?",
    options: ["William the Conqueror", "Henry VIII", "Edward I", "Richard III"],
    answerIndex: 0
  },
  {
    question: "There are 15 national parks in England, Wales and Scotland. What are national parks?",
    options: ["Areas of protected countryside", "Private estates", "Hunting grounds", "Royal gardens"],
    answerIndex: 0
  },
  {
    question: "Northern Ireland has its own established church.",
    options: ["False", "True"],
    answerIndex: 0
  },
  {
    question: "Which three territories form Great Britain?",
    options: ["Wales, England and Scotland", "England, Wales and Northern Ireland", "England, Scotland and Ireland", "Scotland, Wales and Northern Ireland"],
    answerIndex: 0
  },
  {
    question: "How often are ‘Prime Minister’s Questions’ held in the parliament?",
    options: ["Every week", "Every month", "Every year", "Every day"],
    answerIndex: 0
  },
  {
    question: "Which king was executed in 1649?",
    options: ["Charles I", "Charles II", "James I", "Richard II"],
    answerIndex: 0
  },
  {
    question: "Where was William Shakespeare born?",
    options: ["Stratford-upon-Avon", "London", "Oxford", "Cambridge"],
    answerIndex: 0
  },

  // --- Exam 7 ---
  {
    question: "Who supported King Charles I during the Civil War?",
    options: ["Cavaliers", "Roundheads", "Jacobites", "Normans"],
    answerIndex: 0
  },
  {
    question: "What battle is commemorated in the Bayeux Tapestry?",
    options: ["The Battle of Hastings", "The Battle of Agincourt", "The Battle of Trafalgar", "The Battle of Bosworth"],
    answerIndex: 0
  },
  {
    question: "Where was Anne Boleyn, the wife of Henry VIII, executed?",
    options: ["Tower of London", "Westminster Abbey", "Windsor Castle", "St Paul’s Cathedral"],
    answerIndex: 0
  },
  {
    question: "Racial crime and smoking in public places are examples of:",
    options: ["Criminal offences", "Civil offences", "Religious offences", "Minor disputes"],
    answerIndex: 0
  },
  {
    question: "What type of character was played by Charlie Chaplin?",
    options: ["A tramp", "A king", "A soldier", "A teacher"],
    answerIndex: 0
  },
  {
    question: "You have to be at least 21 years old to stand as MP.",
    options: ["False", "True"],
    answerIndex: 0
  },
  {
    question: "Who developed the radar?",
    options: ["Sir Robert Watson-Watt", "Alexander Fleming", "Alan Turing", "Isaac Newton"],
    answerIndex: 0
  },
  {
    question: "Where is the official home of the Prime Minister?",
    options: ["10 Downing Street", "Windsor Castle", "Buckingham Palace", "The House of Commons"],
    answerIndex: 0
  },

  // --- Exam 8 ---
  {
    question: "When did the first farmers come to Britain?",
    options: ["6,000 years ago", "2,000 years ago", "10,000 years ago", "500 years ago"],
    answerIndex: 0
  },
  {
    question: "When did the First World War end?",
    options: ["At 11.00 am on 11th November 1918", "1939", "1914", "1925"],
    answerIndex: 0
  },
  {
    question: "Can court orders be obtained to protect a person from being forced into a marriage?",
    options: ["Yes", "No"],
    answerIndex: 0
  },
  {
    question: "What medal did Mary Peters win in the 1972 Olympics?",
    options: ["Gold", "Silver", "Bronze", "None"],
    answerIndex: 0
  },
  {
    question: "In England, Wales and Northern Ireland Youth Court cases are normally heard by?",
    options: ["Up to 3 specially trained magistrates or a District Judge", "The House of Lords", "The Prime Minister", "A Jury of 12"],
    answerIndex: 0
  },
  {
    question: "What was invented by Alan Turing in the 1930s?",
    options: ["The Turing machine", "The telephone", "The radio", "The printing press"],
    answerIndex: 0
  },
  {
    question: "Which of the following tells us about how people lived in England just after the Norman Conquest?",
    options: ["The Domesday Book", "The Magna Carta", "The Bill of Rights", "The Petition of Right"],
    answerIndex: 0
  },
  {
    question: "Who led a team of scientists to ‘split the atom’ for the first time?",
    options: ["Ernest Rutherford", "Isaac Newton", "Charles Darwin", "Robert Oppenheimer"],
    answerIndex: 0
  },
  {
    question: "What song is sung by people in the UK and other countries when they are celebrating the New Year?",
    options: ["Auld Lang Syne", "God Save the King", "Rule Britannia", "Jerusalem"],
    answerIndex: 0
  },
  {
    question: "Who fought in the English Civil War of 1642?",
    options: ["The Cavaliers and the Roundheads", "The Saxons and the Normans", "The Tudors and the Stuarts", "The Protestants and the Catholics"],
    answerIndex: 0
  },
  {
    question: "Which two of these forts were part of Hadrian’s Wall?",
    options: ["Vindolanda and Housesteads", "Tower of London and Dover Castle", "Warwick Castle and Windsor Castle", "Edinburgh Castle and Cardiff Castle"],
    answerIndex: 0
  },
    // --- Exam 9 ---
  {
    question: "Which flower is associated with Northern Ireland?",
    options: ["Shamrock", "Rose", "Thistle", "Daffodil"],
    answerIndex: 0
  },
  {
    question: "Who was the first person to be called Prime Minister?",
    options: ["Sir Robert Walpole", "William Pitt the Younger", "Benjamin Disraeli", "Winston Churchill"],
    answerIndex: 0
  },
  {
    question: "The Wars of the Roses were between which two houses?",
    options: ["House of Lancaster and House of York", "House of Tudor and House of Stuart", "House of Windsor and House of Hanover", "House of Plantagenet and House of Tudor"],
    answerIndex: 0
  },
  {
    question: "Who wrote 'Canterbury Tales'?",
    options: ["Geoffrey Chaucer", "William Shakespeare", "John Milton", "Christopher Marlowe"],
    answerIndex: 0
  },
  {
    question: "What was built as a part of the defense system against tribal raids from Scotland?",
    options: ["Hadrian’s Wall", "Stonehenge", "The Tower of London", "Offa’s Dyke"],
    answerIndex: 0
  },
  {
    question: "When is St George’s Day?",
    options: ["23 April", "1 March", "17 March", "30 November"],
    answerIndex: 0
  },

  // --- Exam 10 ---
  {
    question: "Which of the following is not a constitutional institution?",
    options: ["The Police", "The Monarchy", "The Parliament", "The Government"],
    answerIndex: 0
  },
  {
    question: "Which of the following is a responsibility of the government?",
    options: ["Running the armed forces", "Making laws in church", "Choosing the Archbishop", "Running the monarchy"],
    answerIndex: 0
  },
  {
    question: "When did the UK join the European Economic Community (EEC), now the European Union (EU)?",
    options: ["1973", "1957", "1989", "2001"],
    answerIndex: 0
  },
  {
    question: "What is the system of government in the UK?",
    options: ["Parliamentary democracy", "Presidential system", "Absolute monarchy", "Federal republic"],
    answerIndex: 0
  },
  {
    question: "Who was the leader of the suffragettes?",
    options: ["Emmeline Pankhurst", "Millicent Fawcett", "Florence Nightingale", "Mary Wollstonecraft"],
    answerIndex: 0
  },

  // --- Exam 11 ---
  {
    question: "What was the purpose of the Emancipation Act of 1833?",
    options: ["To abolish slavery in the British Empire", "To allow women to vote", "To give Catholics the right to sit in Parliament", "To reduce working hours in factories"],
    answerIndex: 0
  },
  {
    question: "Who developed the jet engine?",
    options: ["Frank Whittle", "Isambard Kingdom Brunel", "Alan Turing", "Alexander Graham Bell"],
    answerIndex: 0
  },
  {
    question: "What happened in 1666?",
    options: ["The Great Fire of London", "The Plague", "The Gunpowder Plot", "The English Civil War"],
    answerIndex: 0
  },
  {
    question: "Who was the British Prime Minister during the First World War?",
    options: ["David Lloyd George", "Winston Churchill", "Neville Chamberlain", "Herbert Asquith"],
    answerIndex: 0
  },
  {
    question: "Which is the largest country in the UK?",
    options: ["England", "Scotland", "Wales", "Northern Ireland"],
    answerIndex: 0
  },

  // --- Exam 12 ---
  {
    question: "Who was the first man in the world to run one mile in under four minutes?",
    options: ["Roger Bannister", "Mo Farah", "Sebastian Coe", "Steve Ovett"],
    answerIndex: 0
  },
  {
    question: "When did the English defeat the Spanish Armada?",
    options: ["1588", "1603", "1649", "1707"],
    answerIndex: 0
  },
  {
    question: "Who was the first Briton to win a gold medal at the Olympic Games?",
    options: ["Charlotte Cooper", "Mary Peters", "Chris Hoy", "Sebastian Coe"],
    answerIndex: 0
  },
  {
    question: "What type of character was played by Charlie Chaplin?",
    options: ["A tramp", "A soldier", "A king", "A teacher"],
    answerIndex: 0
  },
  {
    question: "Who was the first British Prime Minister?",
    options: ["Sir Robert Walpole", "William Pitt the Younger", "Benjamin Disraeli", "Winston Churchill"],
    answerIndex: 0
  },

  // --- Exam 13 ---
  {
    question: "Which battle was fought in 1066?",
    options: ["The Battle of Hastings", "The Battle of Bannockburn", "The Battle of Bosworth", "The Battle of Agincourt"],
    answerIndex: 0
  },
  {
    question: "What are the two houses of Parliament?",
    options: ["The House of Commons and The House of Lords", "The Lords and The Clergy", "The Senate and The Assembly", "The Privy Council and The Cabinet"],
    answerIndex: 0
  },
  {
    question: "Which king established the Church of England?",
    options: ["Henry VIII", "Edward VI", "James I", "Charles I"],
    answerIndex: 0
  },
  {
    question: "What is the official home of the Prime Minister?",
    options: ["10 Downing Street", "Buckingham Palace", "Windsor Castle", "St James’s Palace"],
    answerIndex: 0
  },
  {
    question: "When did women over 30 get the vote?",
    options: ["1918", "1928", "1945", "1965"],
    answerIndex: 0
  },

  // --- Exam 14 ---
  {
    question: "Which document signed in 1215 restricted the king’s power?",
    options: ["The Magna Carta", "The Bill of Rights", "The Petition of Right", "The Act of Settlement"],
    answerIndex: 0
  },
  {
    question: "Who was the first man to sail single-handed nonstop around the world?",
    options: ["Robin Knox-Johnston", "Francis Drake", "Francis Chichester", "James Cook"],
    answerIndex: 0
  },
  {
    question: "Who wrote 'Hamlet'?",
    options: ["William Shakespeare", "Christopher Marlowe", "John Milton", "Ben Jonson"],
    answerIndex: 0
  },
  {
    question: "What happened in 1348?",
    options: ["The Black Death", "The Great Fire of London", "The Civil War began", "The Gunpowder Plot"],
    answerIndex: 0
  },
  {
    question: "Who was Prime Minister during most of the Second World War?",
    options: ["Winston Churchill", "Neville Chamberlain", "Clement Attlee", "Anthony Eden"],
    answerIndex: 0
  },

  // --- Exam 15 ---
  {
    question: "When did the First World War end?",
    options: ["1918", "1914", "1920", "1939"],
    answerIndex: 0
  },
  {
    question: "Who was Florence Nightingale?",
    options: ["A nurse who improved hospital care", "A suffragette", "A queen", "A scientist"],
    answerIndex: 0
  },
  {
    question: "Who built the Tower of London?",
    options: ["William the Conqueror", "Henry VIII", "Edward I", "Richard III"],
    answerIndex: 0
  },
  {
    question: "Which patron saint’s day is celebrated on 17 March?",
    options: ["St Patrick’s Day", "St Andrew’s Day", "St David’s Day", "St George’s Day"],
    answerIndex: 0
  },
  {
    question: "Who became queen in 1837?",
    options: ["Queen Victoria", "Queen Elizabeth I", "Queen Mary I", "Queen Anne"],
    answerIndex: 0
  },

  // --- Exam 16 ---
  {
    question: "When did women get the right to vote at the same age as men?",
    options: ["1928", "1918", "1945", "1965"],
    answerIndex: 0
  },
  {
    question: "Which war took place between 1914 and 1918?",
    options: ["The First World War", "The Second World War", "The Crimean War", "The Boer War"],
    answerIndex: 0
  },
  {
    question: "Who discovered penicillin?",
    options: ["Alexander Fleming", "Edward Jenner", "Louis Pasteur", "Joseph Lister"],
    answerIndex: 0
  },
  {
    question: "Which flower is associated with England?",
    options: ["Rose", "Daffodil", "Shamrock", "Thistle"],
    answerIndex: 0
  },
  {
    question: "What is the name of the UK’s national anthem?",
    options: ["God Save the King/Queen", "Rule Britannia", "Jerusalem", "Land of Hope and Glory"],
    answerIndex: 0
  },

  // --- Exam 17 ---
  {
    question: "Which of the following is not a constitutional institution?",
    options: ["The Police", "The Monarchy", "The Parliament", "The Government"],
    answerIndex: 0
  },
  {
    question: "What is the highest mountain in the UK?",
    options: ["Ben Nevis", "Snowdon", "Scafell Pike", "Slieve Donard"],
    answerIndex: 0
  },
  {
    question: "Who won the Battle of Hastings in 1066?",
    options: ["William, Duke of Normandy", "Harold Godwinson", "Edward the Confessor", "Richard the Lionheart"],
    answerIndex: 0
  },
  {
    question: "Who was the first man to be called Prime Minister?",
    options: ["Sir Robert Walpole", "William Pitt the Younger", "Benjamin Disraeli", "Winston Churchill"],
    answerIndex: 0
  },
  {
    question: "When is St David’s Day?",
    options: ["1 March", "17 March", "23 April", "30 November"],
    answerIndex: 0
  }

];


// ——— State ———
let questions = [];   // will hold shuffled copy
let current = 0;
let score = 0;
let hasAnswered = false;


// ——— DOM ———
const qEl = document.getElementById("question");
const optsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");
const scoreText = document.getElementById("scoreText");
const srFeedback = document.getElementById("srFeedback");

// ——— Utils ———
const rand = (n) => Math.floor(Math.random() * n);
const shuffled = (arr) => arr.map(v=>({v, r:Math.random()})).sort((a,b)=>a.r-b.r).map(({v})=>v);
const clamp = (n,min,max)=>Math.max(min,Math.min(max,n));

function initQuiz() {
  // Shuffle questions
  questions = shuffled(QUESTIONS).map(q => {
    // Save the correct answer text before shuffling options
    const correctAnswer = q.options[q.answerIndex];
    
    // Shuffle the options
    const newOptions = shuffled(q.options);
    
    // Find the new index of the correct answer
    const newAnswerIndex = newOptions.indexOf(correctAnswer);

    return {
      ...q,
      options: newOptions,
      answerIndex: newAnswerIndex
    };
  });

  current = 0;
  score = 0;
  hasAnswered = false;

  nextBtn.disabled = true;
  restartBtn.hidden = true;
  updateScore();
  renderQuestion();
}


function renderQuestion() {
  const total = questions.length;
  const { question, options } = questions[current];

  qEl.textContent = question;
  optsEl.innerHTML = "";

  options.forEach((optText, idx) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.dataset.index = String(idx);
    btn.textContent = optText;
    btn.addEventListener("click", onSelect);
    li.appendChild(btn);
    optsEl.appendChild(li);
  });

  progressText.textContent = `Question ${current + 1} of ${total}`;
  const pct = ((current) / total) * 100;
  progressBar.style.width = `${pct}%`;
  nextBtn.textContent = current < total - 1 ? "Next" : "Finish";
  nextBtn.disabled = true;
  hasAnswered = false;
  srFeedback.textContent = ""; // clear SR feedback
}

function onSelect(e) {
  if (hasAnswered) return;
  const btn = e.currentTarget;
  const selected = Number(btn.dataset.index);
  btn.classList.add("is-selected");
  lockOptions(selected);
  hasAnswered = true;
}

function lockOptions(selectedIdx) {
  const { answerIndex } = questions[current];
  const buttons = [...optsEl.querySelectorAll(".option")];

  buttons.forEach((b, idx) => {
    b.disabled = true;
    if (idx === answerIndex) b.classList.add("is-correct");
    if (idx === selectedIdx && idx !== answerIndex) b.classList.add("is-wrong");
  });

  const correct = selectedIdx === answerIndex;
  if (correct) score++;
  updateScore();

  srFeedback.textContent = correct ? "Correct." : "Wrong.";
  nextBtn.disabled = false;
}

function updateScore(){
  scoreText.textContent = `Score: ${score}`;
}

function nextQuestion(){
  const lastIndex = questions.length - 1;
  if (current < lastIndex){
    current++;
    renderQuestion();
  } else {
    showResults();
  }
}

function showResults(){
  const total = questions.length;
  qEl.textContent = "All done!";
  optsEl.innerHTML = `
    <li>🎉 You scored <strong>${score}</strong> out of <strong>${total}</strong>.</li>
  `;
  progressBar.style.width = "100%";
  progressText.textContent = "Quiz complete";
  nextBtn.disabled = true;
  nextBtn.textContent = "Next";
  restartBtn.hidden = false;

  // save high score
  const best = Number(localStorage.getItem("bestScore") || 0);
  if (score > best) {
    localStorage.setItem("bestScore", String(score));
    const li = document.createElement("li");
    li.textContent = "🏆 New high score!";
    optsEl.appendChild(li);
  } else {
    const li = document.createElement("li");
    li.textContent = `Best score: ${best}`;
    optsEl.appendChild(li);
  }
}

nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", initQuiz);

// keyboard nicety: Enter triggers Next when available
document.addEventListener("keydown", (e)=>{
  if (e.key === "Enter" && !nextBtn.disabled) {
    nextQuestion();
  }
});

// boot
initQuiz();
