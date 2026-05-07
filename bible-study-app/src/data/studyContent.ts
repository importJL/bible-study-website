export type FormatType = 'highlight' | 'bold' | 'italic' | 'underline' | null;

export interface Verse {
  verseNum: string;
  text: string;
}

export interface StudyNote {
  id: string;
  content: string;
}

export interface StudyQuestion {
  id: string;
  question: string;
  answer: string;
}

export interface ReferenceVerse {
  reference: string;
  verse: string;
}

export interface PassageSection {
  id: string;
  title: string;
  subtitle: string;
  verses: Verse[];
  notes: StudyNote[];
  questions: StudyQuestion[];
  referenceVerses: ReferenceVerse[];
}

export const backgroundInfo = {
  sadducees: [
    "Wealthy merchants, aristocratic Jews and high priests",
    "Close ties with Roman empire to protect own power and temple interests",
    "Strict adherence to literal interpretation of the Torah (first 5 books of Old Testament)",
    "Rejected oral traditions that Pharisees believed in along with scripture",
    "Disbelief in afterlife/resurrection of the dead and existence of angels and spirits",
    "E.g. 'who say there is no resurrection' – Mark 12:18"
  ],
  pharisees: [
    "Middle class leaders (scribes, synagogue leaders) who were committed to purity and adherence to religious laws",
    "'teachers of the law' – Mark 12:28",
    "Disliked Sadducees and saw them as antagonists",
    "Believed in Old Testament, resurrection of the dead, existence of angels, and divine providence",
    "Prioritized traditions and laws declared by God over Jesus teachings that satisfy and supersede it"
  ]
};

export const studyContent: PassageSection[] = [
  {
    id: "resurrection",
    title: "Marriage at the Resurrection",
    subtitle: "Sadducees Question Jesus – Matthew 22:23-33",
    verses: [
      { verseNum: "23", text: "That same day the Sadducees, who say there is no resurrection, came to him with a question." },
      { verseNum: "24", text: "\"Teacher,\" they said, \"Moses told us that if a man dies without having children, his brother must marry the widow and raise up offspring for him." },
      { verseNum: "25", text: "Now there were seven brothers among us. The first one married and died, and since he had no children, he left his wife to his brother." },
      { verseNum: "26", text: "The same thing happened to the second and third brother, right on down to the seventh." },
      { verseNum: "27", text: "Finally, the woman died." },
      { verseNum: "28", text: "Now then, at the resurrection, whose wife will she be of the seven, since all of them were married to her?\"" },
      { verseNum: "29", text: "Jesus replied, \"You are in error because you do not know the Scriptures or the power of God." },
      { verseNum: "30", text: "At the resurrection people will neither marry nor be given in marriage; they will be like the angels in heaven." },
      { verseNum: "31", text: "But about the resurrection of the dead – have you not read what God said to you," },
      { verseNum: "32", text: "'I am the God of Abraham, the God of Isaac, and the God of Jacob'<sup class='superscript-ref' data-ref='exodus'>1</sup>? He is not the God of the dead but of the living." },
      { verseNum: "33", text: "When the crowds heard this, they were astonished at his teaching." }
    ],
    notes: [
      { id: "n1", content: "Calling of Jesus as 'teacher' in attempt to mask Sadducees hostile intent" },
      { id: "n2", content: "Sadducees used the basis of 'levirite law' in Deut 25:5-6 as a disguise to ploy Jesus through absurd circular and unlikely logic – their use of 'resurrection' was in the same roots as 'raise up' but from a sense of hereditary extension of bloodline (not the actual raising up of dead) with a radical scenario of all 7 brothers happening to marry the same woman" },
      { id: "n3", content: "To then try to manipulate Jesus' intention to be unable to answer such question as to choosing any given brother once 'resurrected' into their original state (as to what Sadducees had thought what resurrection would be), invalidating Him in His answers" },
      { id: "n4", content: "'you are in error' – deceived in Sadducees thinking of scriptures or God's power in such resurrection their hearts and minds was already not aligned to what scriptures and God was already presented (i.e. via Jesus' miracles and teachings)" },
      { id: "n5", content: "v30: marriage not needed in heaven (e.g. as people will be like angels) so no death and thus no need to perpetuate human race – marriage is something God created on earth for humans to multiply (Gen 1:28) and for need for human companionship (1 Peter 3:7)" },
      { id: "n6", content: "v31-32: 'I am the God of … not the God of the dead but of the living' – God still is the God of those three; their bodies have ceased but they essentially are still existing before God" }
    ],
    questions: [
      { id: "q1", question: "What was the Sadducees' main theological stance that made them unique among Jewish groups?", answer: "They did not believe in the resurrection of the dead, the existence of angels, or spirits." },
      { id: "q2", question: "According to Jesus, what will relationships be like at the resurrection?", answer: "People will neither marry nor be given in marriage; they will be like the angels in heaven." },
      { id: "q3", question: "How does Jesus use Exodus 3:6 to prove the resurrection?", answer: "God calls Himself 'the God of Abraham, the God of Isaac, and the God of Jacob.' Since God is the God of the living (not the dead), Abraham, Isaac, and Jacob must still be alive in some form." },
      { id: "q4", question: "What two things does Jesus say the Sadducees were lacking?", answer: "They did not know the Scriptures or the power of God." },
      { id: "q5", question: "What is the levirite law that the Sadducees referenced?", answer: "From Deuteronomy 25:5-6, if a man dies without children, his brother must marry the widow and raise up offspring for him to continue the family line." }
    ],
    referenceVerses: [
      { reference: "Exodus 3:6", verse: "Then he said, \"I am the God of your father, the God of Abraham, the God of Isaac and the God of Jacob.\" At this, Moses hid his face, because he was afraid to look at God." },
      { reference: "Deuteronomy 25:5-6", verse: "5If brothers are living together and one of them dies without a son, his widow must not marry outside the family. Her husband's brother shall take her and marry her and fulfill the duty of a brother-in-law to her. 6The first son she bears shall carry on the name of the dead brother so that his name will not be blotted out from Israel." },
      { reference: "1 Peter 3:7", verse: "Husbands, in the same way be considerate as you live with your wives, and treat them with respect as the weaker partner and as heirs with you of the gracious gift of life, so that nothing will hinder your prayers." },
      { reference: "Genesis 1:28", verse: "God blessed them and said to them, \"Be fruitful and increase in number; fill the earth and subdue it. Rule over the fish in the sea and the birds in the sky and over every living creature that moves on the ground.\"" }
    ]
  },
  {
    id: "commandment",
    title: "The Greatest Commandment",
    subtitle: "Pharisees Question Jesus – Matthew 22:34-40",
    verses: [
      { verseNum: "34", text: "Hearing that Jesus had silenced the Sadducees, the Pharisees got together." },
      { verseNum: "35", text: "One of them, an expert in the law, tested him with this question:" },
      { verseNum: "36", text: "\"Teacher, which is the greatest commandment in the Law?\"" },
      { verseNum: "37", text: "Jesus replied: \"'Love the Lord your God with all your heart and with all your soul and with all your mind.'" },
      { verseNum: "38", text: "This is the first and greatest commandment." },
      { verseNum: "39", text: "And the second is like it: 'Love your neighbor as yourself.'" },
      { verseNum: "40", text: "All the Law and the Prophets hang on these two commandments\"" }
    ],
    notes: [
      { id: "n1", content: "More than 600 laws in the book of Moses to which had relative weight in importance to do and not do – of which not even the Pharisees could figure a systematic way to rank them" },
      { id: "n2", content: "Thus, tactic for the law expert in challenging Jesus was to ensnare Him into boosting one and downplaying another that may not coincide with the totality of the law of Moses and accuse Him of heresy (or deviation from the law)" },
      { id: "n3", content: "'the Lord your God' – Yahweh (former; Hebrew for the God of Abraham, Isaac, and Jacob and of who redeemed Israel out of slavery in Egypt); Elohim (latter; Hebrew for God of the heavens and earth and all creation)" },
      { id: "n4", content: "1st and greatest commandment is the one that fulfills the rest of all commands that follow after (hence, legal system to which weighs incongruously between each law is inherently flawed at the revelation of this commandment)" },
      { id: "n5", content: "'heart' – inward self or desire, words, deeds, affections from where it originates" },
      { id: "n6", content: "'soul' – life, being" },
      { id: "n7", content: "'mind' – intellect, decisions, understanding, includes physical strength from Deut 6:5" },
      { id: "n8", content: "2nd commandment links to the 1st (hence, 'the second is like it')" },
      { id: "n9", content: "You cannot love your neighbor if you can't love God first – 1 John 4:7, 10-11; 5:2;" },
      { id: "n10", content: "You cannot truly love God if you don't love your neighbor – 1 John 4:20" },
      { id: "n11", content: "Law and Prophets based upon the 2 commandments via its fulfillment by the love of God and by that, loving your neighbors in completing the purpose of human reconciliation with God – Romans 13:8-10" },
      { id: "n12", content: "In Mark 12:32-34, continuation of response by the Pharisee acknowledges Jesus' response to the two greatest commandments yet Jesus' response still leads Pharisee to not hit the mark yet – i.e. misses 'with all your soul'" }
    ],
    questions: [
      { id: "q1", question: "What did the expert in the law hope to achieve by asking about the greatest commandment?", answer: "He hoped to ensnare Jesus into ranking one command above others, which could be used to accuse Him of heresy or downplaying other parts of the law." },
      { id: "q2", question: "What are the three components of loving God with all your heart, soul, and mind?", answer: "Heart: inward self, desires, words, deeds, and affections; Soul: life and being; Mind: intellect, decisions, understanding, and physical strength." },
      { id: "q3", question: "How does Jesus say the second commandment relates to the first?", answer: "The second is like the first – you cannot truly love God without loving your neighbor, and you cannot love your neighbor without first loving God." },
      { id: "q4", question: "What did Jesus mean when He said 'all the Law and the Prophets hang on these two commandments'?", answer: "The entire Old Testament law and prophetic writings are based on and fulfilled through loving God and loving others. These two commands are the foundation of all other laws." },
      { id: "q5", question: "Why was this question particularly challenging for the Pharisees?", answer: "There were over 600 laws in the Torah, and the Pharisees had never been able to establish a systematic way to rank them in importance." }
    ],
    referenceVerses: [
      { reference: "Deuteronomy 6:5", verse: "Love the LORD your God with all your heart and with all your soul and with all your strength." },
      { reference: "1 John 4:7", verse: "Dear friends, let us love one another, for love comes from God. Everyone who loves has been born of God and knows God." },
      { reference: "1 John 4:10-11", verse: "This is love: not that we loved God, but that he loved us and sent his Son as an atoning sacrifice for our sins. Dear friends, since God so loved us, we also ought to love one another." },
      { reference: "1 John 4:20", verse: "Whoever claims to love God yet hates a brother or sister is a liar. For whoever does not love their brother and sister, whom they have seen, cannot love God, whom they have not seen." },
      { reference: "Romans 13:8-10", verse: "Let no debt remain outstanding, except the continuing debt to love one another, for whoever loves others has fulfilled the law. The commandments, \"You shall not commit adultery,\" \"You shall not murder,\" \"You shall not steal,\" \"You shall not covet,\" and whatever other command there may be, are summed up in this one command: \"Love your neighbor as yourself.\" Love does no harm to a neighbor. Therefore love is the fulfillment of the law." },
      { reference: "Mark 12:32-34", verse: "\"Well said, teacher,\" the man replied. \"You are right in saying that God is one and there is no other but him. To love him with all your heart, with all your understanding and with all your strength, and to love your neighbor as yourself is more important than all burnt offerings and sacrifices.\" When Jesus saw that he had answered wisely, he said to him, \"You are not far from the kingdom of God.\" And from then on no one dared ask him any more questions." }
    ]
  },
  {
    id: "messiah",
    title: "Whose Son is the Messiah?",
    subtitle: "Jesus Questions the Pharisees – Matthew 22:41-46",
    verses: [
      { verseNum: "41", text: "While the Pharisees were gathered together, Jesus asked them," },
      { verseNum: "42", text: "\"What do you think about the Messiah? Whose son is he?\" \"The son of David,\" they replied." },
      { verseNum: "43", text: "He said to them, \"How is it then that David, speaking by the Spirit, calls him 'Lord'? For he says," },
      { verseNum: "44", text: "'The LORD said to my Lord: \"Sit at my right hand until I put your enemies under your feet.\"<sup class='superscript-ref' data-ref='psalm110'>1</sup>" },
      { verseNum: "45", text: "If then David calls him ‘Lord,’ how can he be his son?”" },
      { verseNum: "46", text: "No one could say a word in reply, and from that day on no one dared to ask him any more questions."},
    ],
    notes: [
      { id: "n1", content: "'Son' – meaning can be of hereditary or genealogical origin but Pharisees sees it as the former because of their strict abidance to scripture while Jesus means it for the latter (though doesn't deny it to be wrong – i.e. 2 Sam 7:12-13)" },
      { id: "n2", content: "'speaking by the Spirit' – more of divine proclamation of prophecy rather than creative declaration of God's character; message from God Himself" },
      { id: "n3", content: "'LORD' vs 'Lord' – former known in Hebrew as Yahweh (most sacred name of God) while latter is Adonai in Hebrew or 'master' or 'Lord'" },
      { id: "n4", content: "Pharisees know 'Lord' is being known as the Messiah to which King David which at the time was greatest of all the kings references Him (Jesus) as being greater than himself and that 'Lord' be able to sit at the same level as God" },
      { id: "n5", content: "Expectation of Pharisees be that the Messiah be another king from the lineage of David and be powerful like him but in their current day" },
      { id: "n6", content: "David, in the Spirit to which he was saying this, referred to 'Lord' as Jesus Himself who David has also inferred to Messiah as Jesus as the Son of God in Psalm 2:7 (i.e. The LORD has said to Me, 'You are My Son, Today I have begotten You')" },
      { id: "n7", content: "Isaiah 9:6-7 reinforces with the attributes of the Messiah under the lineage of David having divine characteristics and power only attributable to God (i.e. Mighty God, Everlasting Father)" },
      { id: "n8", content: "As the Son of David, Jesus is human; as the Son of God, Jesus is divine" }
    ],
    questions: [
      { id: "q1", question: "According to the Pharisees, whose son was the Messiah?", answer: "The Son of David – they expected a human descendant of King David who would be a political/kingly Messiah." },
      { id: "q2", question: "What Psalm did Jesus quote to challenge the Pharisees?", answer: "Psalm 110:1 – 'The LORD said to my Lord: Sit at my right hand until I put your enemies under your feet.'" },
      { id: "q3", question: "How does Jesus use David's own words to prove His point?", answer: "If David calls the Messiah 'Lord' (his superior), how can the Messiah merely be his 'son' (descendant)? The Messiah must be greater than just a human son of David." },
      { id: "q4", question: "What was the result of Jesus' question to the Pharisees?", answer: "No one could answer, and from that day forward, no one dared to ask Him any more questions." },
      { id: "q5", question: "How does Jesus show the dual nature of the Messiah?", answer: "As the Son of David, He is human; as the Son of God (Lord), He is divine. The Messiah is both human descendant of David and divine Lord." }
    ],
    referenceVerses: [
      { reference: "Psalm 110:1", verse: "The LORD says to my lord: “Sit at my right hand until I make your enemies a footstool for your feet." },
      { reference: "2 Samuel 7:12-13", verse: "When your days are over and you rest with your ancestors, I will raise up your offspring to succeed you, your own flesh and blood, and I will establish his kingdom. He is the one who will build a house for my Name, and I will establish the throne of his kingdom forever." },
      { reference: "Psalm 2:7", verse: "I will proclaim the LORD's decree: He said to me, \"You are my son; today I have become your father." },
      { reference: "Isaiah 9:6-7", verse: "For to us a child is born, to us a son is given, and the government will be on his shoulders. And he will be called Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace. Of the greatness of his government and peace there will be no end. He will reign on David's throne and over his kingdom, establishing and upholding it with justice and righteousness from that time on and forever. The zeal of the Lord Almighty will accomplish this." }
    ]
  }
];

export const tableOfContents = [
  { id: "background", label: "Background", verses: "" },
  { id: "resurrection", label: "Marriage at Resurrection", verses: "22:23-33" },
  { id: "commandment", label: "Greatest Commandment", verses: "22:34-40" },
  { id: "messiah", label: "Whose Son is the Messiah?", verses: "22:41-46" }
];