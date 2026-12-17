// The Injustice explained pages (except Al-Aqsa, which has its own page at app/learn/al-aqsa).
// Each page: a short intro, three key figures, a few sections of points, ways to get involved and sources.
// - A point that starts with a year and a colon ("2021: ...") shows the year as a tag.
// - "See Gaza." (or any other page title) at the end of a sentence becomes a link to that page.
// - The page title, sub-menu label, header line and tile text are in content/pages.ts.

export type Issue = {
  id: string;
  slug: string;
  title: string;
  lede: string;
  stats: { figure: string; label: string; live?: boolean }[];
  sections: { heading: string; paragraphs: string[]; points: string[] }[];
  links: { label: string; url: string }[];
  sources: { label: string; url: string }[];
};

export const ISSUES: Issue[] = [
  {
    id: "learn-jerusalem",
    slug: "jerusalem",
    title: "Jerusalem",
    lede: "Jerusalem is holy to Muslims, Christians and Jews. Its eastern half, home to hundreds of thousands of Palestinians, has been under Israeli occupation since 1967.",
    stats: [
      {
        figure: "1967",
        label: "East Jerusalem occupied and annexed; annexation made law in 1980",
      },
      {
        figure: "233,600",
        label: "Israeli settlers living in East Jerusalem (2024)",
      },
      {
        figure: "14,808",
        label: "Palestinian Jerusalemites stripped of the right to live in their city, 1967–2022",
      },
    ],
    sections: [
      {
        heading: "Taken by force",
        paragraphs: [],
        points: [
          "1948: Zionist forces drove Palestinians out of West Jerusalem and the villages around it. At Deir Yassin, on the city's edge, around 100 villagers were killed.",
          "1967: Israel occupied East Jerusalem, including the Old City, Al-Aqsa and the Church of the Holy Sepulchre.",
          "1980: Israel declared the whole city its capital. The UN Security Council (Resolution 478) declared that law null and void.",
          "2024: the International Court of Justice found, in an advisory opinion, that Israel's occupation, including of East Jerusalem, is unlawful and must end as quickly as possible.",
        ],
      },
      {
        heading: "Pushed out of their homes",
        paragraphs: [],
        points: [
          "Palestinians rarely get building permits: last year fewer than 700 were approved for them, against nearly 9,000 for Jewish residents. So families build anyway and live under demolition orders. Between 2004 and 2020 alone, demolitions in East Jerusalem left 3,579 Palestinians homeless, 1,899 of them children.",
          "Demolitions are rising: more than 260 homes and other buildings were destroyed in East Jerusalem in 2025.",
          "In al-Bustan, in Silwan, right below Al-Aqsa, around 1,500 Palestinians could lose their homes to make way for a tourist park. Seventeen homes there were razed in the first four months of 2026 alone.",
          "Israel can cancel a Palestinian Jerusalemite's right to live in the city. It did so 14,808 times between 1967 and 2022.",
          "Palestinian neighbourhoods get far less from the city. In 2019 only 44% of East Jerusalem residents were properly connected to the water network, and 72% of Palestinian families lived below the poverty line, against 26% of Jewish families. Its schools were short of about 2,000 classrooms in 2017, and about 30 km of sewage pipes were missing in 2015.",
        ],
      },
      {
        heading: "Settlements and holy sites",
        paragraphs: [],
        points: [
          "233,600 Israeli settlers live in East Jerusalem, in settlements that are illegal under international law.",
          "Between 2023 and 2025, Israeli authorities pushed forward plans for 33,519 more settler homes in East Jerusalem. In August 2025 Israel also approved E1, 3,401 settler homes on West Bank land just east of the city.",
          "Palestinians from the West Bank need Israeli permits to pray at Al-Aqsa or the Church of the Holy Sepulchre, and people in Gaza are shut out. At Easter 2025 only about 6,000 permits were given to West Bank Christians.",
        ],
      },
    ],
    links: [
      {
        label: "FOA campaigns",
        url: "https://www.foa.org.uk/campaigns",
      },
      {
        label: "PalQuest: Jerusalem",
        url: "https://www.palquest.org/en",
      },
    ],
    sources: [
      {
        label: "PalQuest: Deir Yassin",
        url: "https://palquest.org/en/node/21194",
      },
      {
        label: "UN Security Council Res. 478 (1980)",
        url: "https://www.un.org/unispal/document/auto-insert-187506",
      },
      {
        label: "ICJ (2024)",
        url: "https://www.un.org/unispal/wp-content/uploads/2024/07/186-20240719-sum-01-00-en.pdf",
      },
      {
        label: "B'Tselem: East Jerusalem demolitions",
        url: "https://www.btselem.org/planning_and_building/east_jerusalem_statistics",
      },
      {
        label: "Wikipedia (B'Tselem figures, 2004–2020)",
        url: "https://en.wikipedia.org/wiki/Israeli_demolition_of_Palestinian_property",
      },
      {
        label: "Al Jazeera: settlements map (2026)",
        url: "https://www.aljazeera.com/news/2026/9/14/animated-map-shows-spread-of-illegal-israeli-settlements-across-palestine",
      },
      {
        label: "NRC: East Jerusalem legal FAQ",
        url: "https://www.nrc.no/globalassets/pdf/legal-opinions/faqs_ej_memo.pdf",
      },
      {
        label: "Peace Now: E1",
        url: "https://peacenow.org.il/en/hearing-on-final-approval-to-the-e1-plan-and-advancing-a-total-of-3753-housing-units-in-the-west-bank",
      },
      {
        label: "AP (June 2026)",
        url: "https://www.columbian.com/news/2026/jun/10/israel-is-tightening-its-grip-on-east-jerusalem-with-evictions-and-demolitions/",
      },
      {
        label: "AFP: al-Bustan (April 2026)",
        url: "https://www.al-monitor.com/index%2ephp/originals/2026/04/east-jerusalem-residents-anguished-homes-demolished-make-way-biblical-park",
      },
      {
        label: "HaMoked: residency revocations",
        url: "https://hamoked.org/files/2023/1666113_eng.pdf",
      },
      {
        label: "ACRI: East Jerusalem 2019",
        url: "https://english.acri.org.il/east-jerusalem-2019",
      },
      {
        label: "ACRI: Facts and figures 2017",
        url: "https://law.acri.org.il/en/wp-content/uploads/2017/05/2017-EJ-selected-facts-EN-with-design.pdf",
      },
      {
        label: "ACRI: Facts and figures 2015",
        url: "https://law.acri.org.il/en/wp-content/uploads/2015/05/EJ-Facts-and-Figures-2015.pdf",
      },
      {
        label: "Peace Now: Jerusalem 2023-2025",
        url: "https://peacenow.org.il/en/settlements-in-jerusalem-2023-2025",
      },
      {
        label: "Arab News: Easter permits (2025)",
        url: "https://www.arabnews.com/node/2596862/middle-east",
      },
    ],
  },
  {
    id: "learn-checkpoints",
    slug: "checkpoints",
    title: "Checkpoints",
    lede: "Checkpoints, gates and roadblocks are how Israel controls where Palestinians in the occupied West Bank can go, and when.",
    stats: [
      {
        figure: "925",
        label: "checkpoints, gates and other barriers in the West Bank (UN, end of 2025)",
      },
      {
        figure: "3.4 million",
        label: "Palestinians whose movement they control",
      },
      {
        figure: "26,000",
        label: "people a day through Qalandiya, the busiest checkpoint (2017)",
      },
    ],
    sections: [
      {
        heading: "What they are",
        paragraphs: [],
        points: [
          "Some are permanent terminals with soldiers on duty around the clock. Others are road gates, earth mounds or concrete blocks at the entrances to towns and villages. Israeli forces also set up about 15 surprise 'flying' checkpoints a week.",
          "The UN counted 925 by the end of 2025, 43% above the yearly average of the previous 20 years. More than 120 new road gates went up in 2025 alone.",
          "At least half of them block or slow the way between Palestinian towns and the main roads.",
          "Israeli settlers drive freely on roads built for them, while Palestinians are stopped, searched or turned back.",
        ],
      },
      {
        heading: "Life in between",
        paragraphs: [],
        points: [
          "A trip of a few kilometres can take hours. Seeing family, getting to work, school, hospital or the shops depends on whether a gate is open and a soldier lets you through.",
          "To enter East Jerusalem or cross the wall, Palestinians need an Israeli permit, and many are refused.",
          "Pregnant women fear not reaching hospital in time. Between 2000 and 2006, 69 Palestinian women gave birth at checkpoints and 35 of the babies died. Many women chose to give birth at home instead.",
          "At Qalandiya, people queue through metal cages and turnstiles while orders are shouted over loudspeakers. “It's like we're in a prison,” one worker told AFP in 2017.",
        ],
      },
      {
        heading: "Bethlehem",
        paragraphs: [],
        points: [
          "Bethlehem, the birthplace of Jesus, is hemmed in by the wall, settlements and dozens of checkpoints and gates.",
          "Visitors fell from about 2 million in 2019 to under 100,000 in 2024. In the first half of 2026 its hotels had about 12,000 guests, against more than 221,000 in the same months of 2023.",
        ],
      },
    ],
    links: [
      {
        label: "FOA campaigns",
        url: "https://www.foa.org.uk/campaigns",
      },
      {
        label: "OCHA: movement and access",
        url: "https://www.ochaopt.org/content/movement-and-access-west-bank-april-2026",
      },
    ],
    sources: [
      {
        label: "OCHA: Movement and access, April 2026",
        url: "https://www.ochaopt.org/content/movement-and-access-west-bank-april-2026",
      },
      {
        label: "OCHA fact sheet (PDF)",
        url: "https://www.ochaopt.org/sites/default/files/Factsheet_Movement_and_Access_April_2026_1.pdf",
      },
      {
        label: "OCHA report, 23 April 2026",
        url: "https://www.un.org/unispal/document/ocha-humanitarian-situation-report-23-april-2026/",
      },
      {
        label: "PalInfo (OCHA figures)",
        url: "https://english.palinfo.com/reports/2026/11/14/373718/",
      },
      {
        label: "B'Tselem: restrictions on movement",
        url: "https://www.btselem.org/node/210478",
      },
      {
        label: "Khaleej Times / AFP: Qalandiya (2017)",
        url: "https://www.khaleejtimes.com/world/mena/palestine-has-its-own-version-of-checkpoint-charlie",
      },
      {
        label: "NBC News: Qalandiya",
        url: "https://www.nbcnews.com/id/wbna35505095",
      },
      {
        label: "UN OHCHR: births at checkpoints",
        url: "https://www.un.org/unispal/document/auto-insert-189429",
      },
      {
        label: "Mondoweiss: Qalandiya",
        url: "https://mondoweiss.net/2019/01/palestinians-experience-photographs",
      },
      {
        label: "Middle East Eye: Bethlehem",
        url: "https://www.middleeasteye.net/news/christmas-christians-bethlehem-existential-threat-israel-occupation",
      },
      {
        label: "AP: Bethlehem visitors",
        url: "https://jamaica-gleaner.com/article/world-news/20241224/bethlehem-marks-second-subdued-christmas-eve-during-war-gaza",
      },
      {
        label: "AFP: Bethlehem hotels (Dec 2026)",
        url: "https://www.onmanorama.com/travel/outside-kerala/2026/12/08/bethlehem-tourism-affected-christmas.html",
      },
    ],
  },
  {
    id: "learn-apartheid",
    slug: "apartheid",
    title: "Apartheid policies",
    lede: "Apartheid is a crime under international law: a system in which one racial group dominates and oppresses another, and means to keep it that way. Leading human rights groups say Israel imposes it on Palestinians.",
    stats: [
      {
        figure: "2021",
        label: "B'Tselem and Human Rights Watch call it apartheid",
      },
      {
        figure: "2022",
        label: "Amnesty International reaches the same finding",
      },
      {
        figure: "2024",
        label: "World Court finds Israel breaches the ban on racial segregation and apartheid",
      },
    ],
    sections: [
      {
        heading: "Who says so",
        paragraphs: [],
        points: [
          "Palestinians have said it for decades. Palestinian scholars first compared Zionism to apartheid in 1965, and in 2022 a coalition of Palestinian rights groups led by Al-Haq set out the case in full.",
          "2021: Israeli rights group B'Tselem called Israel's rule “a regime of Jewish supremacy from the Jordan River to the Mediterranean Sea”, and Human Rights Watch found that Israeli authorities are committing the crimes against humanity of apartheid and persecution.",
          "2022: Amnesty International agreed. Its Secretary General, Agnès Callamard, said Palestinians are treated “as an inferior racial group” and that Israel's “cruel policies of segregation, dispossession and exclusion” clearly amount to apartheid.",
          "2024: the International Court of Justice found that Israel's laws and measures in the West Bank and East Jerusalem breach Article 3 of the UN convention against racial discrimination, which bans racial segregation and apartheid.",
          "Israel rejects the label and calls these reports biased.",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [],
        points: [
          "Two legal systems: in the West Bank, Palestinians are tried in Israeli military courts, while settlers living next to them are covered by Israeli civilian law.",
          "Return for some, not others: the 1950 Law of Return lets any Jewish person in the world settle in Israel, while Palestinian refugees cannot go back to the homes their families were forced from.",
          "The 2018 Nation-State Law says the right to national self-determination in Israel is “unique to the Jewish people”. Palestinian citizens of Israel, about a fifth of the population, and Palestinians under occupation face about 100 Israeli laws that the legal centre Adalah says discriminate against them.",
          "Roads: Palestinians are banned outright from about 40 km of West Bank roads and partly banned from another 20 km (B'Tselem, 2017).",
          "Health: settlers are covered by Israel's health system; Palestinians living next to them are not. In 2021 Israel vaccinated its citizens, settlers included, against COVID-19 but not Palestinians in the West Bank and Gaza. A Palestinian woman was around five times more likely to die in pregnancy or childbirth than a woman in Israel (2017).",
        ],
      },
    ],
    links: [
      {
        label: "FOA campaigns",
        url: "https://www.foa.org.uk/campaigns",
      },
      {
        label: "Amnesty: Israel's apartheid",
        url: "https://www.amnesty.org/en/latest/news/2022/02/israels-apartheid-against-palestinians-a-cruel-system-of-domination-and-a-crime-against-humanity/",
      },
    ],
    sources: [
      {
        label: "Amnesty (2022)",
        url: "https://www.amnesty.org/en/latest/news/2022/02/israels-apartheid-against-palestinians/",
      },
      {
        label: "Al-Haq (2022)",
        url: "https://www.alhaq.org/advocacy/20931.html",
      },
      {
        label: "B'Tselem: This is apartheid (2021)",
        url: "https://www.btselem.org/sites/default/files/publications/202101_this_is_apartheid_eng.pdf",
      },
      {
        label: "HRW: A Threshold Crossed (2021)",
        url: "https://hrw.org/news/2021/04/27/abusive-israeli-policies-constitute-crimes-apartheid-persecution",
      },
      {
        label: "Adalah: discriminatory laws (2025)",
        url: "https://www.adalah.org/uploads/uploads/Discriminatory%20Laws%20Report%2024.11.25%20Final.pdf",
      },
      {
        label: "B'Tselem: forbidden roads",
        url: "https://www.btselem.org/node/210478",
      },
      {
        label: "Health and Human Rights Journal: vaccines (2022)",
        url: "https://www.hhrjournal.org/wp-content/uploads/sites/2//2022/12/schneider.pdf",
      },
      {
        label: "Israel MFA: response to Amnesty",
        url: "https://embassies.gov.il/pretoria/NewsAndEvents/Pages/MFA-Press-release-Amnesty-UK-expected-to-publish-a-false,-biased,-and-antisemitic-report-.aspx",
      },
      {
        label: "Al-Haq information sheet",
        url: "https://www.alhaq.org/cached_uploads/download/2022/11/29/apartheidreport-informationsheet-1-1669739850.pdf",
      },
      {
        label: "Dawn / AFP (2022)",
        url: "https://www.dawn.com/news/amp/1672725",
      },
      {
        label: "HRW: World Court findings",
        url: "https://www.hrw.org/news/2024/09/19/world-court-findings-israeli-apartheid-wake-call",
      },
      {
        label: "DCI-Palestine: military courts",
        url: "https://www.dci-palestine.org/military_detention",
      },
      {
        label: "Adalah: Nation-State Law",
        url: "https://www.adalah.org/en/law/view/623",
      },
      {
        label: "Adalah: discriminatory laws",
        url: "https://www.adalah.org/en/content/view/7771",
      },
      {
        label: "Jakarta Post / AFP: Palestinian citizens",
        url: "https://www.thejakartapost.com/world/2022/02/02/amnesty-joins-other-rights-group-in-condemning-israeli-apartheid-",
      },
      {
        label: "B'Tselem: forbidden roads",
        url: "https://www.btselem.org/node/210478",
      },
      {
        label: "Conflict and Health (World Bank data)",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6686248/table/Tab2",
      },
    ],
  },
  {
    id: "learn-detention",
    slug: "detention",
    title: "Administrative detention",
    lede: "Administrative detention lets Israel jail Palestinians with no charge and no trial, on evidence that neither they nor their lawyers are allowed to see.",
    stats: [
      {
        figure: "3,101",
        label: "Palestinians held without charge or trial (October 2026)",
      },
      {
        figure: "6 months",
        label: "per order, and orders can be renewed again and again",
      },
      {
        figure: "94",
        label: "Palestinians who died in Israeli detention since October 2023 (UN)",
      },
    ],
    sections: [
      {
        heading: "How it works",
        paragraphs: [],
        points: [
          "An Israeli military order can hold a Palestinian for up to six months, and it can be renewed indefinitely, so people are held for months or years.",
          "The case against them is secret. They cannot challenge evidence they are not allowed to see.",
          "International law allows detention like this only in rare, exceptional cases. Israel uses it all the time: since March 2002 there has not been a single month without at least 100 Palestinians held this way.",
          "Before October 2023 about 1,320 Palestinians were held under these orders. By October 2026 it was 3,101, and by the end of 2025, 180 children had been held this way.",
        ],
      },
      {
        heading: "Who is held",
        paragraphs: [],
        points: [
          "Students, journalists, lawyers, academics, human rights defenders, elected politicians and children, many of them because they oppose the occupation.",
          "Amnesty International calls it a “cruel, unjust practice which helps maintain Israel's system of apartheid”.",
          "Detainees report beatings, solitary confinement, cuts to family visits and medical neglect. The UN recorded at least 94 Palestinians who died in Israeli detention between October 2023 and December 2026.",
        ],
      },
      {
        heading: "Fighting back with hunger",
        paragraphs: [],
        points: [
          "With no other way to challenge their detention, Palestinians have used hunger strikes to make the world look.",
          "2022: Khalil Awawdeh went 172 days without food before Israel agreed to free him. In September 30 detainees began a collective hunger strike, 20 more joined in October, and it lasted 19 days.",
          "2023: Khader Adnan died in an Israeli prison on 2 May after 87 days on hunger strike. He had spent about six years in detention without charge or trial.",
        ],
      },
    ],
    links: [
      {
        label: "FOA campaigns",
        url: "https://www.foa.org.uk/campaigns",
      },
      {
        label: "Addameer",
        url: "https://addameer.ps/statistics",
      },
    ],
    sources: [
      {
        label: "Addameer: statistics",
        url: "https://addameer.ps/statistics",
      },
      {
        label: "WAFA: prisoner figures (April 2026)",
        url: "https://english.wafa.ps/Pages/Details/169524",
      },
      {
        label: "Amnesty UK: administrative detention",
        url: "https://www.amnesty.org.uk/latest/israelopt-surge-arbitrary-detention-west-bank-palestinians-torture-rife/",
      },
      {
        label: "B'Tselem: administrative detention",
        url: "https://www.btselem.org/node/210633",
      },
      {
        label: "Amnesty (2022)",
        url: "https://www.amnesty.org/en/latest/news/2022/04/israel-opt-palestinian-administrative-detainees-complete-100-days-of-boycotting-israeli-courts/",
      },
      {
        label: "Amnesty (2023): treatment of detainees",
        url: "https://amnesty.org/en/latest/news/2023/11/israel-opt-horrifying-cases-of-torture-and-degrading-treatment-of-palestinian-detainees-amid-spike-in-arbitrary-arrests/",
      },
      {
        label: "OCHA (OHCHR figures), Dec 2026",
        url: "https://www.ochaopt.org/content/humanitarian-situation-report-10-december-2026",
      },
      {
        label: "Al Jazeera: Khalil Awawdeh",
        url: "https://www.aljazeera.com/news/2022/9/29/israel-extends-detention-of-palestinian-prisoner-awawdeh",
      },
      {
        label: "Amnesty: Khader Adnan",
        url: "https://www.amnesty.org/en/latest/news/2023/05/israel-opt-death-of-khader-adnan-highlights-israels-cruel-treatment-of-palestinian-prisoners/",
      },
    ],
  },
  {
    id: "learn-children",
    slug: "children",
    title: "Children in Palestine",
    lede: "Palestinian children grow up under occupation: killed and injured in Gaza and the West Bank, arrested in night raids, and tried in military courts.",
    stats: [
      {
        figure: "21,976",
        label: "children among the identified dead in Gaza (MoH, Oct 2026)",
      },
      {
        figure: "350",
        label: "Palestinian children in Israeli prisons (Oct 2026)",
      },
      {
        figure: "500–700",
        label: "children prosecuted in Israeli military courts every year",
      },
    ],
    sections: [
      {
        heading: "Killed and maimed",
        paragraphs: [],
        points: [
          "Gaza's Ministry of Health had identified 21,976 children among the dead by 7 October 2026. More than 64,000 children were killed or injured in the first two years of the war (UN).",
          "The killing did not stop with the ceasefire: UNICEF counted more than 350 children killed in the year after it was announced in October 2025.",
          "It did not start in 2023 either. Israeli attacks killed 551 children in Gaza in 2014 and 66 in May 2021.",
          "In the West Bank, children are shot during army raids, although international standards allow lethal force only against an imminent threat to life. They are also attacked by settlers, including on the way to school.",
        ],
      },
      {
        heading: "Growing up under siege",
        paragraphs: [],
        points: [
          "Even before this war, half of Gaza's children needed mental health support (UNICEF), and four in five said they lived with depression, grief and fear, and more than half had thought about suicide (Save the Children, 2022). UNICEF now says every child in Gaza needs that support.",
          "Around 800,000 children in Gaza were still displaced in mid-2026, living in about 1,600 camps and shelters.",
          "Sick children need Israeli permission to leave Gaza for treatment. Gaza's Health Ministry says at least 300 children have died waiting.",
          "In Gaza, schools have been all but destroyed. In the West Bank, many children must pass a checkpoint to reach class. See Education.",
        ],
      },
      {
        heading: "Children in Israeli prisons",
        paragraphs: [],
        points: [
          "Israel is the only country that automatically and systematically tries children in military courts: 500 to 700 West Bank children a year, some only 12. Israeli children living in nearby settlements go through civilian courts.",
          "Many are taken in night raids, blindfolded and tied, and questioned without a lawyer or a parent. About half sign papers in Hebrew, a language most of them do not understand (DCI-Palestine).",
          "Of children held, 86% said they were beaten, 70% were threatened, 69% were strip-searched and 60% were put in solitary confinement, for up to 48 days (Save the Children, 2023).",
          "Rights groups say some of this treatment amounts to torture. The UN Convention on the Rights of the Child bans torture and cruel treatment of children, and says they should be detained only as a last resort.",
          "About 350 children were in Israeli prisons in October 2026.",
        ],
      },
    ],
    links: [
      {
        label: "FOA campaigns",
        url: "https://www.foa.org.uk/campaigns",
      },
      {
        label: "DCI-Palestine",
        url: "https://www.dci-palestine.org/military_detention",
      },
    ],
    sources: [
      {
        label: "OCHA snapshot (MoH), Oct 2026",
        url: "https://www.ochaopt.org/sites/default/files/Gaza_Reported_Impact_Snapshot_28_October_2026.pdf",
      },
      {
        label: "UNICEF statement, 22 Oct 2026",
        url: "https://www.unicef.org/press-releases/statement-unicef-regional-director-middle-east-and-north-africa-edouard-beigbeder-7",
      },
      {
        label: "UNICEF USA: 64,000 children",
        url: "https://www.unicefusa.org/stories/more-50000-children-killed-or-injured-gaza",
      },
      {
        label: "OCHA: 2014 figures",
        url: "https://www.ochaopt.org/content/key-figures-2014-hostilities",
      },
      {
        label: "HRW: May 2021",
        url: "https://www.hrw.org/news/2021/07/27/gaza-apparent-war-crimes-during-may-fighting",
      },
      {
        label: "Save the Children: Trapped (2022)",
        url: "https://www.savethechildren.net/node/2033",
      },
      {
        label: "Save the Children: blockade (2022)",
        url: "https://www.savethechildren.org.uk/news/media-centre/press-releases/fifteen-years-of-blockade-for-children-in-gaza",
      },
      {
        label: "UNICEF: mental health in Gaza",
        url: "https://www.unicef.org/sop/stories/we-close-our-eyes-and-imagine-what-we-want-become",
      },
      {
        label: "DCI-Palestine: child detainees",
        url: "https://www.dci-palestine.org/content/child-detainees",
      },
      {
        label: "UN Convention on the Rights of the Child",
        url: "https://www.ohchr.org/en/instruments-mechanisms/instruments/convention-rights-child",
      },
      {
        label: "UN Basic Principles on the Use of Force",
        url: "https://www.ohchr.org/en/instruments-mechanisms/instruments/basic-principles-use-force-and-firearms-law-enforcement-officials",
      },
      {
        label: "UNICEF sitrep, June 2026",
        url: "https://www.unicef.org/sop/media/6791/file/UNICEF%20State%20of%20Palestine%20%20Humanitarian%20Situation%20Report%20No.%2048%20-%2030%20June%202026.pdf.pdf",
      },
      {
        label: "Clarion India (MoH, Nov 2026)",
        url: "https://clarionindia.net/at-least-300-palestinian-children-died-awaiting-for-israeli-permission-for-medical-evacuation-health-ministry/",
      },
      {
        label: "DCI-Palestine: military detention",
        url: "https://www.dci-palestine.org/military_detention",
      },
      {
        label: "Save the Children (2020)",
        url: "https://www.savethechildren.net/node/978",
      },
      {
        label: "Save the Children (2023)",
        url: "https://www.savethechildren.org.uk/news/media-centre/press-releases/new-research-reveals-ongoing-violence-on-palestinian-children--",
      },
      {
        label: "Addameer: statistics",
        url: "https://addameer.ps/statistics",
      },
    ],
  },
  {
    id: "learn-education",
    slug: "education",
    title: "Education",
    lede: "Before this war, Gaza had some of the highest literacy rates in the world. The occupation makes getting an education dangerous, and in Gaza almost impossible.",
    stats: [
      {
        figure: "98%",
        label: "of Gaza's school buildings damaged by April 2026",
      },
      {
        figure: "19,200",
        label: "school-age children killed in Gaza (October 2026)",
      },
      {
        figure: "88%",
        label: "of children in Hebron's closed-off H2 area crossed a checkpoint to get to school (2018)",
      },
    ],
    sections: [
      {
        heading: "Gaza: schools destroyed",
        paragraphs: [],
        points: [
          "About 98% of Gaza's school buildings were damaged by April 2026, and more than 93% need major repairs or rebuilding. Of 38 university campuses, 22 were completely destroyed.",
          "By October 2026, 19,200 school-age children, 1,390 university students and about 1,100 teachers and university staff had been killed.",
          "Schools became shelters for families whose homes were destroyed, and many were then struck. Israeli rights group B'Tselem calls the destruction of Gaza's education system a central part of genocide.",
          "Even before the war, 63% of Gaza's schools shared buildings and taught in double shifts, and power cuts at times left only a few hours of electricity a day. In May 2021 alone, Israeli strikes damaged about a quarter of Gaza's schools.",
        ],
      },
      {
        heading: "West Bank: the road to school",
        paragraphs: [],
        points: [
          "In Hebron's Israeli-controlled H2 area, OCHA found in 2018 that 88% of children had to cross a checkpoint to reach school; in 2017 the UN said more than 4,200 pupils crossed one every day.",
          "Settlers and soldiers harass children on the way to school. In April 2026 Israeli troops fired tear gas at children in Umm al-Khair holding a sit-in after the road to their school was closed with barbed wire.",
          "In Masafer Yatta, where more than 1,000 Palestinians are under pressure to leave an area Israel declared a firing zone, local officials say all seven schools are threatened with demolition. Part of the Sha'ab al-Butum school has already been knocked down, and teachers face harassment and threats of arrest.",
          "Nearly a quarter of 15-year-old boys are out of school (UNICEF, 2018).",
        ],
      },
    ],
    links: [
      {
        label: "FOA campaigns",
        url: "https://www.foa.org.uk/campaigns",
      },
      {
        label: "UNICEF State of Palestine",
        url: "https://www.unicef.org/sop/",
      },
    ],
    sources: [
      {
        label: "B'Tselem report (via PalInfo, Dec 2026)",
        url: "https://english.palinfo.com/news/2026/12/01/374722/",
      },
      {
        label: "Archyde: B'Tselem figures",
        url: "https://www.archyde.com/btselem-nearly-98-of-gaza-school-buildings-damaged-by-april-2026/",
      },
      {
        label: "Clarion India: Lessons in Genocide",
        url: "https://clarionindia.net/how-israels-destruction-of-gazas-schools-is-robbing-palestinian-children-of-their-future/",
      },
      {
        label: "UN (Aug 2022): electricity",
        url: "https://www.un.org/unispal/?p=279609",
      },
      {
        label: "NRC (OCHA survey): Hebron",
        url: "https://www.nrc.no/perspectives/2019/the-children-who-cross-the-checkpoints",
      },
      {
        label: "UNSCO (2017): H2",
        url: "https://www.un.org/unispal/?p=123747",
      },
      {
        label: "Dawn / AFP: Umm al-Khair",
        url: "https://www.dawn.com/news/1991467",
      },
      {
        label: "Al Jazeera: Masafer Yatta schools",
        url: "https://www.aljazeera.com/features/2026/8/27/palestinian-children-return-to-school-under-threat-of-israel-demolition",
      },
      {
        label: "Al Jazeera: Sha'ab al-Butum",
        url: "https://aljazeera.com/features/2026/9/11/israeli-demolitions-threaten-schools-and-homes-in-masafer-yatta",
      },
      {
        label: "UN News (Aug 2026)",
        url: "https://news.un.org/en/story/2026/08/1168077",
      },
      {
        label: "Anadolu: Masafer Yatta teachers",
        url: "https://anews.com.tr/middle-east/2026/04/19/israeli-forces-quell-west-bank-student-protest-over-denial-of-access-to-education",
      },
      {
        label: "UNICEF (2018)",
        url: "https://www.unicef.org/stories/finding-way-school-state-palestine",
      },
      {
        label: "NRC: children crossing checkpoints (2019)",
        url: "https://www.nrc.no/perspectives/2019/the-children-who-cross-the-checkpoints",
      },
      {
        label: "UN: Hebron pupils (2017)",
        url: "https://www.un.org/unispal/?p=123747",
      },
      {
        label: "Education Cluster: school damage (Apr 2024)",
        url: "https://gazaeducationsector.palestine-studies.org/sites/default/files/pdf/public_records/Preliminary%20school%20damage%20assessment_April2024_Final.pdf",
      },
      {
        label: "Education Cluster: attacks on education (2022)",
        url: "https://www.un.org/unispal/wp-content/uploads/2022/04/EDCLUSTERRPT_180422.pdf",
      },
      {
        label: "L'Orient Today: literacy",
        url: "https://today.lorientlejour.com/article/1492934/un-push-to-get-hundreds-of-thousands-of-gaza-children-back-to-school.html",
      },
    ],
  },
  {
    id: "learn-water",
    slug: "water",
    title: "Denying water",
    lede: "Israel controls most of the water Palestinians depend on. Settlers get plenty, Palestinians get rationed, and in Gaza water has been used as a weapon.",
    stats: [
      {
        figure: "~80%",
        label: "of West Bank water reserves controlled by Israel",
      },
      {
        figure: "73 vs 300",
        label: "litres a day: an average Palestinian against an average Israeli (Amnesty, 2017)",
      },
      {
        figure: "~90%",
        label: "of Gaza's water and sanitation system damaged or destroyed (MSF, April 2026)",
      },
    ],
    sections: [
      {
        heading: "West Bank: water taken",
        paragraphs: [],
        points: [
          "Soon after the occupation began, Israeli Military Order 158 (1967) banned Palestinians from building any new water installation without an army permit.",
          "Under the 1995 Oslo II agreement, Israel controls about 80% of the West Bank's water reserves.",
          "Israel's state water company, Mekorot, pumps water from the West Bank and sells some back to Palestinian utilities, in amounts Israel decides.",
          "Palestinians use about 73 litres per person a day (Amnesty, 2017), below the World Health Organization's minimum of 100. Israelis use about 300, and in some herding communities Palestinians get by on 20.",
          "Settlements are connected to running water. The Israeli army destroys Palestinian rainwater cisterns and wells built without permits.",
          "Settlements let raw sewage run into West Bank streams and valleys: 5.5 million cubic metres a year in 2007, often onto Palestinian farmland below.",
        ],
      },
      {
        heading: "Gaza: water as a weapon",
        paragraphs: [],
        points: [
          "Before the war, 96 to 97% of the water from Gaza's only aquifer was unfit to drink. The blockade held up the pipes, fuel and equipment needed to fix it.",
          "Polluted water caused more than a quarter of all illness in Gaza, and about 12% of deaths of young children were linked to stomach infections from dirty water (RAND, 2018).",
          "On 9 October 2023 Israel declared a “complete siege” of Gaza. It had already cut off the water and electricity it supplied, and it blocked fuel and food.",
          "MSF said in April 2026 that nearly 90% of Gaza's water and sanitation system had been damaged or destroyed, and in August 2026 UNICEF said 63% of people could not get even six litres of drinking water a day.",
          "Human Rights Watch says deliberately depriving Gaza of water amounts to extermination and acts of genocide. Doctors Without Borders calls it “water as a weapon”.",
        ],
      },
    ],
    links: [
      {
        label: "FOA campaigns",
        url: "https://www.foa.org.uk/campaigns",
      },
      {
        label: "Al-Haq: water",
        url: "https://www.alhaq.org/cached_uploads/download/alhaq_files/images/stories/PDF/2012/Factsheet_no_3_Israels-Policies-to-Maintain-Hegemony.pdf",
      },
    ],
    sources: [
      {
        label: "Amnesty: The Occupation of Water",
        url: "https://amnesty.org/en/latest/campaigns/2017/11/the-occupation-of-water",
      },
      {
        label: "Amnesty Canada: Military Order 158",
        url: "https://amnesty.ca/blog/blog-occupation-water",
      },
      {
        label: "European Parliament (2016)",
        url: "https://www.europarl.europa.eu/thinktank/en/document/EPRS_BRI(2016)573916",
      },
      {
        label: "Al-Haq fact sheet",
        url: "https://www.alhaq.org/cached_uploads/download/alhaq_files/images/stories/PDF/2012/Factsheet_no_3_Israels-Policies-to-Maintain-Hegemony.pdf",
      },
      {
        label: "Amnesty UK (2009): cisterns",
        url: "https://www.amnesty.org.uk/press-releases/israel-occupied-palestinian-territories-new-report-accuses-israel-denying-water",
      },
      {
        label: "B'Tselem: Foul Play (2009)",
        url: "https://www.btselem.org/download/200906_foul_play_eng.pdf",
      },
      {
        label: "UNICEF: WASH",
        url: "https://www.unicef.org/sop/what-we-do/wash-water-sanitation-and-hygiene",
      },
      {
        label: "Al Mezan (2025)",
        url: "https://mezan.org/uploads/files/2025/4/1746010680Escalating%20Water%20Crisis%20in%20Gaza%20Amid%20the%20Ongoing%20Israeli%20Genocide.pdf",
      },
      {
        label: "RAND (2018)",
        url: "https://www.rand.org/pubs/research_reports/RR2515.html",
      },
      {
        label: "OCHA flash update 5 (Oct 2023)",
        url: "https://www.un.org/unispal/wp-content/uploads/2023/10/hostilities-gaza-strip-and-israel-OCHA-flash-update-5.pdf",
      },
      {
        label: "News24: MSF Water as a Weapon",
        url: "https://www.news24.com/world/israel-using-water-as-a-weapon-in-gaza-90-of-infrastructure-damaged-or-destroyed-msf-20260428-0480",
      },
      {
        label: "MSF: water as a weapon",
        url: "https://www.msf.org/israel-uses-water-weapon-collective-punishment-against-palestinians-gaza",
      },
      {
        label: "OCHA flash update 5 (Oct 2023)",
        url: "https://www.un.org/unispal/wp-content/uploads/2023/10/hostilities-gaza-strip-and-israel-OCHA-flash-update-5.pdf",
      },
      {
        label: "UNICEF (Aug 2026)",
        url: "https://www.unicef.org/press-releases/four-children-killed-separate-attacks-destroy-humanitarian-supplies-and-damage",
      },
      {
        label: "Human Rights Watch (2024)",
        url: "https://www.ecoi.net/en/file/local/2119339/gaza1224web.pdf",
      },
    ],
  },
  {
    id: "learn-healthcare",
    slug: "healthcare",
    title: "Healthcare",
    lede: "Israel decides whether Palestinians can reach a doctor. In Gaza, the health system itself has been destroyed.",
    stats: [
      {
        figure: "1,725",
        label: "health workers killed in Gaza (MoH, November 2026)",
      },
      {
        figure: "17 of 37",
        label: "Gaza hospitals out of service",
      },
      {
        figure: "2,027",
        label:
          "patients who died waiting to leave Gaza for treatment since the Rafah crossing closed in May 2024",
      },
    ],
    sections: [
      {
        heading: "Gaza: hospitals under attack",
        paragraphs: [],
        points: [
          "Gaza's Health Ministry says Israel has carried out 793 attacks on its health services since October 2023, and 1,725 health workers have been killed. Of 37 hospitals, 20 partly work and 17 are out of service.",
          "Al-Shifa, Gaza's largest hospital, was left in ruins after a two-week Israeli raid in March and April 2024. Strikes on hospitals continue: in November 2026 a strike on the surgical department of Nasser hospital killed at least six people, among them Dr Rizq Abu Shuaira.",
          "A UN Commission of Inquiry found in October 2024 that Israel had a “concerted policy to destroy Gaza's health-care system”, amounting to war crimes and the crime against humanity of extermination.",
        ],
      },
      {
        heading: "Trapped without treatment",
        paragraphs: [],
        points: [
          "Patients in Gaza need Israeli permission to get treatment outside. Between 2008 and 2022 about 30% of requests were refused or delayed, and in 2021, 32% of requests for sick children were refused or held up (Physicians for Human Rights).",
          "Inside Gaza, Israel blocks medical equipment it calls “dual use”. In 2026 the WHO said X-ray machines, sterilisation equipment and CT scanner parts were regularly rejected, and oxygen concentrators and lab equipment were held up for months.",
          "Now about 21,000 patients are waiting to leave. Gaza's Health Ministry says 2,027 have died waiting since the Rafah crossing closed in May 2024, at least 300 of them children.",
        ],
      },
      {
        heading: "West Bank",
        paragraphs: [],
        points: [
          "Checkpoints and the wall stand between patients and hospitals, and ambulances are held up on the way. See Checkpoints.",
          "Israeli forces have raided hospitals. In January 2024 undercover soldiers disguised as medical staff shot dead three Palestinians inside Ibn Sina hospital in Jenin.",
          "Care depends on who you are: settlers use Israel's health system, while Palestinians rely on a Palestinian one that Israel has starved of funds by withholding at least $2.5 billion in tax revenue.",
          "Before this war, a Palestinian woman was around five times more likely to die in pregnancy or childbirth than a woman in Israel (2017 figures).",
        ],
      },
    ],
    links: [
      {
        label: "FOA campaigns",
        url: "https://www.foa.org.uk/campaigns",
      },
      {
        label: "Medical Aid for Palestinians",
        url: "https://www.map.org.uk/",
      },
    ],
    sources: [
      {
        label: "teleSUR (MoH figures)",
        url: "https://www.telesurenglish.net/793-attacks-gaza-hospitals-kill-1725/",
      },
      {
        label: "Middle East Eye (PHR figures, 2021)",
        url: "https://acquiaprod.middleeasteye.net/node/259256",
      },
      {
        label: "Al Jazeera: WHO on blocked supplies (Oct 2026)",
        url: "https://www.aljazeera.com/news/2026/10/3/who-warns-of-devastating-consequences-due-to-delayed-aid-entry-into-gaza",
      },
      {
        label: "UN News: blocked equipment (May 2026)",
        url: "https://news.un.org/en/story/2026/05/1167572",
      },
      {
        label: "PBS: West Bank health system",
        url: "https://pbs.org/newshour/world/rights-group-warns-israels-policies-are-pushing-the-west-bank-healthcare-system-to-collapse",
      },
      {
        label: "Al Jazeera: Nasser hospital (Nov 2026)",
        url: "https://www.aljazeera.com/news/2026/11/12/horrific-crime-gaza-doctor-killed-as-israel-expands-war-on-healthcare",
      },
      {
        label: "Al Jazeera (Nov 2026)",
        url: "https://www.aljazeera.com/news/2026/11/12/horrific-crime-gaza-doctor-killed-as-israel-expands-war-on-healthcare",
      },
      {
        label: "RNZ / Reuters: Al-Shifa",
        url: "https://www.rnz.co.nz/news/world/530450/un-inquiry-accuses-israel-of-crime-of-extermination-in-gaza",
      },
      {
        label: "MAP: UN inquiry (2024)",
        url: "https://www.map.org.uk/latest/news/1646-un-inquiry-finds-israelas-targeting-of-gaza-healthcare-constitutes-war-crimes-and-extermination/",
      },
      {
        label: "Middle East Eye (WHO, PHRI)",
        url: "https://acquiaprod.middleeasteye.net/node/259256",
      },
      {
        label: "PalInfo (MoH, Oct 2026)",
        url: "https://english.palinfo.com/reports/2026/10/04/371342/",
      },
      {
        label: "Clarion India (MoH, Nov 2026)",
        url: "https://clarionindia.net/at-least-300-palestinian-children-died-awaiting-for-israeli-permission-for-medical-evacuation-health-ministry/",
      },
      {
        label: "NPR: Ibn Sina hospital",
        url: "https://www.npr.org/2024/01/30/1227832688/israeli-forces-raid-west-bank-hospital-jenin",
      },
      {
        label: "Conflict and Health (World Bank data)",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6686248/table/Tab2",
      },
    ],
  },
  {
    id: "learn-christians",
    slug: "christians",
    title: "Christians in Palestine",
    lede: "Palestinian Christians are one of the oldest Christian communities in the world, living where Christians believe Jesus was born, preached, was crucified and rose again. Today many cannot reach their own holy places.",
    stats: [
      {
        figure: "<50,000",
        label: "Christians left in the West Bank, East Jerusalem and Gaza",
      },
      {
        figure: "~600",
        label: "Christians left in Gaza, down from about 1,000",
      },
      {
        figure: "6,000",
        label: "Easter permits issued to West Bank Christians in 2025",
      },
    ],
    sections: [
      {
        heading: "A shrinking community",
        paragraphs: [],
        points: [
          "Christians were about 6% of the West Bank's people in 1967. Today they are just over 1%, and fewer than 50,000 remain across the West Bank, East Jerusalem and Gaza.",
          "Before the pandemic, Bethlehem drew about 2 million visitors a year (2019). Its Christian families depend on that trade, and since 2023 it has almost vanished. See Checkpoints.",
        ],
      },
      {
        heading: "Kept from their holy places",
        paragraphs: [],
        points: [
          "The Church of the Holy Sepulchre in Jerusalem, built where Christians believe Jesus was crucified and rose again, holds the Tomb of Christ and is the holiest site in Christianity. Most Palestinian Christians need an Israeli permit to reach it.",
          "Bethlehem is only about 10 km from Jerusalem, but the wall and checkpoints stand between them. At Easter 2025, only about 6,000 permits were issued to West Bank Christians, often to only some members of a family, and Israeli police blocked many people from the Holy Fire ceremony.",
          "For Christians in Gaza, under siege since 2007, reaching Jerusalem or Bethlehem is close to impossible.",
        ],
      },
      {
        heading: "Under attack",
        paragraphs: [],
        points: [
          "19 October 2023: an Israeli strike hit the compound of the Church of Saint Porphyrius, Gaza's oldest church still in use, killing at least 18 people sheltering there.",
          "17 July 2025: Israel struck the Holy Family Church, Gaza's only Catholic church, killing three people.",
          "In the West Bank, Israeli settlers have attacked churches. On 1 December 2026 they carried out arson attacks on two churches and a monastery, burning the inside of the church in Taybeh, and left graffiti reading “Christians, get out of our land”.",
          "Sealing Gaza off punishes Christians and Muslims alike. Collective punishment is banned by Article 33 of the Fourth Geneva Convention. See Collective punishment.",
        ],
      },
    ],
    links: [
      {
        label: "FOA campaigns",
        url: "https://www.foa.org.uk/campaigns",
      },
      {
        label: "Kairos Palestine",
        url: "https://www.kairospalestine.ps/",
      },
    ],
    sources: [
      {
        label: "IBTimes / AFP: West Bank Christians (Dec 2026)",
        url: "https://www.ibtimes.co.uk/israeli-settlers-attack-churches-west-bank-1835950",
      },
      {
        label: "Al Jazeera: Christmas under occupation (2025)",
        url: "https://aljazeera.com/news/2025/12/25/christmas-under-occupation-israeli-attacks-against-palestinian-christians",
      },
      {
        label: "Jerusalem Post: Gaza's Christians",
        url: "https://www.jpost.com/christianworld/article-882239",
      },
      {
        label: "AP: Bethlehem visitors",
        url: "https://jamaica-gleaner.com/article/world-news/20241224/bethlehem-marks-second-subdued-christmas-eve-during-war-gaza",
      },
      {
        label: "Arab News: Easter permits (2025)",
        url: "https://www.arabnews.com/node/2596862/middle-east",
      },
      {
        label: "Wikipedia: Bethlehem",
        url: "https://en.wikipedia.org/wiki/Bethlehem",
      },
      {
        label: "Anadolu: Holy Saturday (2025)",
        url: "https://aa.com.tr/en/middle-east/israel-restricts-christians-access-to-holy-saturday-celebrations-in-jerusalem/3543199",
      },
      {
        label: "Middle East Monitor: Holy Saturday (2025)",
        url: "https://www.middleeastmonitor.com/20250419-israel-restricts-christians-access-to-holy-saturday-celebrations-in-jerusalem/",
      },
      {
        label: "IBTimes (AFP): church attacks (Dec 2026)",
        url: "https://www.ibtimes.co.uk/israeli-settlers-attack-churches-west-bank-1835950",
      },
      {
        label: "Middle East Eye: split family permits",
        url: "https://www.middleeasteye.net/news/israel-palestine-gaza-christians-christmas-celebration-permits-denied",
      },
      {
        label: "Al Jazeera: Holy Family Church (2025)",
        url: "https://www.aljazeera.com/news/2025/7/17/israel-bombs-gazas-only-catholic-church-sheltering-elderly-and-children",
      },
      {
        label: "OCHA, 3 December 2026",
        url: "https://www.ochaopt.org/content/humanitarian-situation-report-3-december-2026",
      },
    ],
  },
  {
    id: "learn-collective-punishment",
    slug: "collective-punishment",
    title: "Collective punishment",
    lede: "Collective punishment means punishing a whole group of people for something an individual is accused of. It is illegal under international law, and Israel imposes it on Palestinians every day.",
    stats: [
      {
        figure: "Art. 33",
        label: "of the Fourth Geneva Convention forbids it",
      },
      {
        figure: "100,000+",
        label: "Palestinian homes demolished since 1948 (ICAHD estimate)",
      },
      {
        figure: "26,000+",
        label: "arrests in the West Bank and Jerusalem since October 2023",
      },
    ],
    sections: [
      {
        heading: "What the law says",
        paragraphs: [],
        points: [
          "1907: the Hague Regulations ban any general penalty on a population for the acts of individuals.",
          "1949: Article 33 of the Fourth Geneva Convention says no one may be punished for an offence they did not personally commit, and that “collective penalties” are prohibited.",
          "The International Committee of the Red Cross says the ban binds every state and armed group, in every conflict. International courts have treated collective punishment as a war crime.",
        ],
      },
      {
        heading: "How Israel uses it",
        paragraphs: [],
        points: [
          "Siege: Gaza has been under blockade since 2007. In October 2023 Israel cut off water, food, fuel and electricity. UN Secretary-General António Guterres said the attacks of 7 October “cannot justify the collective punishment of the Palestinian people”.",
          "Home demolitions: Israel blows up the family homes of people accused of attacks, whoever else lives there, and demolishes thousands more for lacking permits it rarely grants. The Israeli Committee Against House Demolitions estimates more than 100,000 Palestinian homes have been destroyed since 1948.",
          "Closures and curfews: whole towns and villages are sealed off with gates and earth mounds, cutting people off from work, school and hospitals. See Checkpoints.",
          "Mass arrests: Israeli forces have made more than 26,000 arrests in the West Bank and Jerusalem since October 2023, not counting thousands detained in Gaza.",
          "Raids: in January 2025 Israel's “Iron Wall” operation emptied the Jenin, Tulkarm and Nur Shams refugee camps, displacing about 32,000 residents. Human Rights Watch calls it the largest displacement in the West Bank in a single operation since 1967. Raids like these kill and injure people and destroy homes.",
        ],
      },
    ],
    links: [
      {
        label: "FOA campaigns",
        url: "https://www.foa.org.uk/campaigns",
      },
      {
        label: "ICRC: collective punishments",
        url: "https://casebook.icrc.org/glossary/collective-punishments",
      },
    ],
    sources: [
      {
        label: "Opinio Juris (2023)",
        url: "https://opiniojuris.org/2023/10/24/a-short-history-of-the-war-crime-of-collective-punishment/",
      },
      {
        label: "ICRC casebook",
        url: "https://casebook.icrc.org/glossary/collective-punishments",
      },
      {
        label: "UN Security Council (Oct 2023)",
        url: "https://press.un.org/2023/sc15462.doc.htm",
      },
      {
        label: "Al Jazeera (Oct 2023)",
        url: "https://www.aljazeera.com/news/2023/10/24/un-chief-says-clear-violations-of-international-humanitarian-law-in-gaza",
      },
      {
        label: "OCHA flash update 5 (Oct 2023)",
        url: "https://www.un.org/unispal/wp-content/uploads/2023/10/hostilities-gaza-strip-and-israel-OCHA-flash-update-5.pdf",
      },
      {
        label: "ICAHD fact sheet (2023, reprint)",
        url: "https://www.armwoodlaw.com/2023/10/israels-demolition-of-palestinian-homes.html",
      },
      {
        label: "HRW: Iron Wall displacement (2025)",
        url: "https://www.hrw.org/report/2025/11/20/all-my-dreams-have-been-erased/israels-forced-displacement-of-palestinians-in-the",
      },
      {
        label: "OCHA: movement and access",
        url: "https://www.ochaopt.org/content/movement-and-access-west-bank-april-2026",
      },
      {
        label: "Addameer: statistics",
        url: "https://addameer.ps/statistics",
      },
      {
        label: "Human Rights Watch: Iron Wall",
        url: "https://www.hrw.org/report/2025/11/20/all-my-dreams-have-been-erased/israels-forced-displacement-of-palestinians-in-the",
      },
      {
        label: "UNRWA (Feb 2025)",
        url: "https://www.un.org/unispal/document/unrwa-large-scale-forced-displacement-unrwa-press-release-10feb25",
      },
    ],
  },
  {
    id: "learn-gaza",
    slug: "gaza",
    title: "Gaza",
    lede: "Gaza is a strip of land 41 km long, home to about 2.1 million Palestinians, most of them refugees. Israel has kept it under siege since 2007, and since October 2023 it has been devastated.",
    stats: [
      {
        figure: "74,906",
        label: "Palestinians killed since October 2023 (MoH, 16 Dec 2026)",
        live: true,
      },
      {
        figure: "~2 million",
        label: "people forced from their homes",
      },
      {
        figure: "2007",
        label: "the year the Israeli siege began",
      },
    ],
    sections: [
      {
        heading: "Under siege since 2007",
        paragraphs: [],
        points: [
          "A siege cuts a place off from the world. Israel controls what and who goes in and out of Gaza by land, sea and air. Food, medicine, fuel and building materials have all been restricted.",
          "Even before this war, 80% of people depended on aid, about two-thirds were short of food, electricity was rationed, at times to just a few hours a day, and half of all children needed mental health support.",
        ],
      },
      {
        heading: "Attack after attack",
        paragraphs: [],
        points: [
          "2008–09: about 1,400 Palestinians killed in 22 days.",
          "2012: 174 killed in eight days. A single airstrike on the al-Dalu family home killed ten of the family, five of them children, and two neighbours.",
          "2014: 2,251 killed in 51 days, 551 of them children. More than 11,000 were injured, and up to 1,000 children were left with lifelong disabilities.",
          "2018–19: at the Great March of Return protests at the fence, Israeli forces killed 214 civilians, 46 of them children.",
          "2021: more than 250 killed in 11 days, 66 of them children. Strikes on al-Wahda Street flattened the homes of the Abu al-Ouf and al-Kolaq families and their neighbours, killing 44 civilians, 18 of them children. Amnesty called for the attacks to be investigated as war crimes.",
        ],
      },
      {
        heading: "Since October 2023",
        paragraphs: [],
        points: [
          "After the Hamas-led attack of 7 October 2023, which killed about 1,200 people in Israel, Israel declared a total siege of Gaza and launched its deadliest war on the Strip.",
          "Gaza's Health Ministry counts 74,906 Palestinians killed and more than 176,000 injured by 16 December 2026. Of the dead identified by 7 October 2026, 21,976 were children. A study in The Lancet found deaths were undercounted by about 41% in the first nine months.",
          "About two million people have been forced from their homes, and more than 70% of homes have been damaged or destroyed.",
          "In August 2025 famine was confirmed in Gaza Governorate, the first ever confirmed in the Middle East.",
          "In September 2025 a UN Commission of Inquiry found that Israel has committed genocide in Gaza. South Africa's genocide case against Israel is still before the International Court of Justice.",
          "A ceasefire began on 10 October 2025, but more than 1,780 more Palestinians have been killed since.",
        ],
      },
    ],
    links: [
      {
        label: "FOA campaigns",
        url: "https://www.foa.org.uk/campaigns",
      },
      {
        label: "Medical Aid for Palestinians",
        url: "https://www.map.org.uk/",
      },
    ],
    sources: [
      {
        label: "Sana / MoH (Dec 2026)",
        url: "https://sana.sy/en/international/2367953/",
      },
      {
        label: "PalInfo / MoH (16 Dec 2026)",
        url: "https://english.palinfo.com/news/2026/12/16/375554/",
      },
      {
        label: "PCBS (May 2026)",
        url: "https://www.pcbs.gov.ps/en/post-details/?postId=25974",
      },
      {
        label: "ALNAP (UNCTAD figures)",
        url: "https://alnap.org/help-library/resources/palestine-country-report-sohs-2026/2-gazas-crisis-context-and-structural-drivers/",
      },
      {
        label: "ESCWA (2023)",
        url: "https://www.un.org/unispal/wp-content/uploads/2024/01/war-gaza-weaponizing-access-water-energy-food-land-english.pdf",
      },
      {
        label: "UN (Aug 2022): electricity",
        url: "https://www.un.org/unispal/?p=279609",
      },
      {
        label: "Amnesty: Cast Lead (2009)",
        url: "https://www.amnesty.org/en/documents/mde15/015/2009/en/",
      },
      {
        label: "Al Jazeera: 2012",
        url: "https://www.aljazeera.com/indepth/features/2013/11/gaza-marks-anniversary-israel-attack-20131115426805506.html",
      },
      {
        label: "UN report on 2012",
        url: "https://www.un.org/unispal/?p=187609",
      },
      {
        label: "OCHA: 2014",
        url: "https://www.ochaopt.org/content/key-figures-2014-hostilities",
      },
      {
        label: "OCHA: 2014 disabilities",
        url: "https://www.un.org/unispal/?p=204696",
      },
      {
        label: "Amnesty: 2018–19",
        url: "https://www.amnesty.org/en/?p=147091",
      },
      {
        label: "Amnesty (2021)",
        url: "https://www.amnesty.org/en/latest/news/2021/05/israelopt-pattern-of-israeli-attacks-on-residential-homes-in-gaza-must-be-investigated-as-war-crimes-2/",
      },
      {
        label: "HRW: May 2021 strikes",
        url: "https://www.hrw.org/news/2021/07/27/gaza-apparent-war-crimes-during-may-fighting",
      },
      {
        label: "NPR: revised 7 October toll",
        url: "https://www.npr.org/2023/11/11/1212458974/israel-revises-down-death-toll-hamas-attacks-oct-7",
      },
      {
        label: "OCHA snapshot, Nov 2026",
        url: "https://www.ochaopt.org/sites/default/files/Gaza_Reported_Impact_Snapshot_18_November_2026.pdf",
      },
      {
        label: "The Lancet (2025)",
        url: "https://researchonline.lshtm.ac.uk/4674812",
      },
      {
        label: "UN: famine confirmed",
        url: "https://www.un.org/unispal/?p=310526",
      },
      {
        label: "UN Commission of Inquiry (2025)",
        url: "https://www.un.org/unispal/document/israel-has-committed-genocide-in-the-gaza-strip-un-commission-finds-16sep25/",
      },
      {
        label: "Mail & Guardian: ICJ case",
        url: "https://mg.co.za/politics/2026-06-03-icj-sets-next-phase-of-south-africa-s-gaza-genocide-case/",
      },
    ],
  },
  {
    id: "learn-return",
    slug: "return",
    title: "Right of return",
    lede: "Everyone has the right to return to their own country. Israel denies it to the Palestinians it forced out, while letting any Jewish person in the world settle on their land.",
    stats: [
      {
        figure: "~6 million",
        label: "Palestinian refugees registered with the UN",
      },
      {
        figure: "8.1 million",
        label: "Palestinians living outside historic Palestine (7.4 million inside)",
      },
      {
        figure: "194",
        label: "the UN resolution that affirmed their right to return, in 1948",
      },
    ],
    sections: [
      {
        heading: "Who the refugees are",
        paragraphs: [],
        points: [
          "At least 750,000 Palestinians were expelled or fled in the Nakba of 1948, and about 300,000 were displaced when Israel occupied the West Bank and Gaza in 1967, nearly half of them made refugees for a second time. See The Nakba.",
          "They and their descendants now number about 6 million registered refugees, including more than 900,000 in the West Bank. Counting those who are not registered, the total is far higher.",
          "More Palestinians now live outside historic Palestine than inside it.",
          "In 2006 the UN refugee agency called it by far the most protracted refugee problem in the world.",
        ],
      },
      {
        heading: "What the law says",
        paragraphs: [],
        points: [
          "1948: UN General Assembly Resolution 194 says refugees wishing to return to their homes and live at peace with their neighbours should be allowed to, and that those who choose not to should be compensated.",
          "1948: the Universal Declaration of Human Rights says everyone has the right to return to their country.",
          "1949: the Fourth Geneva Convention says people evacuated in an occupied territory must be brought back home as soon as the fighting there ends.",
          "1966: the International Covenant on Civil and Political Rights says no one may be arbitrarily deprived of the right to enter their own country.",
          "1974: the UN General Assembly called the right of return “inalienable”.",
        ],
      },
      {
        heading: "Denied",
        paragraphs: [],
        points: [
          "Israel refuses to let the refugees return. Its 1950 Law of Return gives every Jewish person in the world the right to move to Israel and become a citizen, and its 1950 Absentees' Property Law took the homes and land of those who were forced out.",
          "Many families still keep the keys to the homes they left in 1948. The key has become the symbol of return. A giant key stands over the entrance to Aida refugee camp in Bethlehem.",
        ],
      },
    ],
    links: [
      {
        label: "FOA campaigns",
        url: "https://www.foa.org.uk/campaigns",
      },
      {
        label: "BADIL",
        url: "https://www.badil.org/",
      },
    ],
    sources: [
      {
        label: "Al Jazeera: Nakba",
        url: "https://www.aljazeera.com/features/2023/5/15/nakba-mapping-palestinian-villages-destroyed-by-israel-in-1948",
      },
      {
        label: "Naksa (1967)",
        url: "https://en.wikipedia.org/wiki/Naksa",
      },
      {
        label: "PCBS: World Refugee Day 2026",
        url: "https://pcbs.gov.ps/media/l32ajxsb/worldrefugeedayinfograph2026e.pdf",
      },
      {
        label: "Arab Center DC (UNRWA figures)",
        url: "https://arabcenterdc.org/where-do-palestinian-refugees-live-and-how-many-palestinians-are-there-in-the-world-today/",
      },
      {
        label: "PCBS (May 2026)",
        url: "https://www.pcbs.gov.ps/en/post-details/?postId=25974",
      },
      {
        label: "UNHCR (2006)",
        url: "https://www.un.org/unispal/?p=204463",
      },
      {
        label: "Amnesty: Resolution 194",
        url: "https://nakba.amnesty.org/en/about/",
      },
      {
        label: "Universal Declaration of Human Rights",
        url: "https://www.un.org/en/about-us/universal-declaration-of-human-rights",
      },
      {
        label: "Fourth Geneva Convention, Art. 49",
        url: "https://ihl-databases.icrc.org/en/ihl-treaties/gciv-1949/article-49",
      },
      {
        label: "ICCPR",
        url: "https://www.ohchr.org/en/instruments-mechanisms/instruments/international-covenant-civil-and-political-rights",
      },
      {
        label: "Wikipedia: Palestinian right of return",
        url: "https://en.wikipedia.org/wiki/Palestinian_right_of_return",
      },
      {
        label: "Al Jazeera: discriminatory laws",
        url: "https://www.aljazeera.com/news/2018/7/19/five-ways-israeli-law-discriminates-against-palestinians",
      },
      {
        label: "Wikipedia: Palestinian key",
        url: "https://en.wikipedia.org/wiki/Palestinian_key",
      },
      {
        label: "Wikipedia: Aida camp",
        url: "https://en.wikipedia.org/wiki/Aida_Camp",
      },
    ],
  },
  {
    id: "learn-nakba",
    slug: "nakba",
    title: "The Nakba",
    lede: "Nakba is Arabic for “catastrophe”. It is the name Palestinians give to the ethnic cleansing of Palestine in 1948, when Zionist forces drove most Palestinians from their homes to create the state of Israel.",
    stats: [
      {
        figure: "750,000+",
        label: "Palestinians expelled or forced to flee",
      },
      {
        figure: "531",
        label: "Palestinian towns and villages destroyed",
      },
      {
        figure: "78%",
        label: "of historic Palestine taken",
      },
    ],
    sections: [
      {
        heading: "What happened",
        paragraphs: [],
        points: [
          "Ethnic cleansing is the forced removal of an ethnic or religious group from an area. In 1947–49, at least 750,000 Palestinians were expelled or fled, more than half the Palestinian population.",
          "Only about 150,000 Palestinians remained in what became Israel, and they lived under military rule until 1966.",
          "531 Palestinian towns and villages were destroyed. Zionist forces carried out dozens of massacres (the Palestinian Central Bureau of Statistics counts more than 70), and about 15,000 Palestinians were killed.",
          "Israel ended up with 78% of historic Palestine, far more than the 55% the UN partition plan of 1947 had proposed.",
        ],
      },
      {
        heading: "Massacres",
        paragraphs: [],
        points: [
          "Deir Yassin, 9 April 1948: Irgun and Lehi fighters killed at least 107 villagers, including women and children, just outside Jerusalem. Prisoners were paraded through West Jerusalem and then shot, and there are accounts of mutilation and rape.",
          "Tantura, 22–23 May 1948: survivors say that after the coastal village surrendered, the men were separated out and shot. Estimates of the dead range from dozens to more than 200, and in 2023 Forensic Architecture identified likely mass graves under what is now a beach car park.",
        ],
      },
      {
        heading: "The Nakba continues",
        paragraphs: [],
        points: [
          "1967: when Israel occupied the West Bank and Gaza, about 300,000 Palestinians were displaced, nearly half of them for a second time. Palestinians call this the Naksa, Arabic for “setback”.",
          "Today about 6 million Palestinian refugees are registered with the UN, and Israel still refuses their right to return. See Right of return.",
          "Palestinians mark Nakba Day every year on 15 May. They say the Nakba never stopped: it goes on in home demolitions, land seizures, expulsions and the destruction of Gaza.",
        ],
      },
    ],
    links: [
      {
        label: "FOA campaigns",
        url: "https://www.foa.org.uk/campaigns",
      },
      {
        label: "Zochrot: destroyed villages",
        url: "https://www.zochrot.org/",
      },
    ],
    sources: [
      {
        label: "Al Jazeera: Nakba",
        url: "https://www.aljazeera.com/features/2023/5/15/nakba-mapping-palestinian-villages-destroyed-by-israel-in-1948",
      },
      {
        label: "PCBS: Nakba figures",
        url: "https://www.pcbs.gov.ps/en/post-details/?postId=20302",
      },
      {
        label: "IMEU: Nakba by the numbers",
        url: "https://imeu.org/article/quick-facts-the-palestinian-nakba",
      },
      {
        label: "Middle East Eye: Nakba explained",
        url: "https://www.middleeasteye.net/news/nakba-palestine-catastrophe-explained",
      },
      {
        label: "IMEU: Deir Yassin",
        url: "https://imeu.org/article/explainer-the-deir-yassin-massacre",
      },
      {
        label: "Wikipedia: Deir Yassin",
        url: "https://en.wikipedia.org/wiki/Deir_Yassin_massacre",
      },
      {
        label: "NPR: Tantura (2023)",
        url: "https://www.npr.org/2023/01/27/1152140555/an-israeli-documentary-challenges-a-narrative-of-what-happened-in-one-palestinia",
      },
      {
        label: "Forensic Architecture (2023)",
        url: "https://content.forensic-architecture.org/wp-content/uploads/2023/05/Tantura-report_v7.0.pdf",
      },
      {
        label: "Wikipedia: Naksa",
        url: "https://en.wikipedia.org/wiki/Naksa",
      },
      {
        label: "PCBS: World Refugee Day 2026",
        url: "https://pcbs.gov.ps/media/l32ajxsb/worldrefugeedayinfograph2026e.pdf",
      },
    ],
  },
  {
    id: "learn-war-crimes",
    slug: "war-crimes",
    title: "War crimes",
    lede: "War crimes are the most serious breaches of the laws of war, the rules that protect civilians and others not fighting, set out most fully in the Geneva Conventions of 1949. There is no time limit on prosecuting them.",
    stats: [
      {
        figure: "2024",
        label: "ICC arrest warrants for Netanyahu and Gallant",
      },
      {
        figure: "2025",
        label: "UN inquiry finds Israel has committed genocide in Gaza",
      },
      {
        figure: "602",
        label: "aid workers killed in Gaza since October 2023",
      },
    ],
    sections: [
      {
        heading: "What counts as a war crime",
        paragraphs: [
          "The Geneva Conventions of 1949 and the Rome Statute of the International Criminal Court list them. They include wilfully killing civilians, deliberately attacking civilians or hospitals, torture, destroying property far beyond military need, starving civilians, and moving your own people into land you occupy.",
        ],
        points: [],
      },
      {
        heading: "What has been documented",
        paragraphs: ["This list is not complete. Each finding is by the body named."],
        points: [
          "Massacres: dozens during the Nakba of 1948 (more than 70 by the Palestinian statistics bureau's count), including Deir Yassin. In 1956 Israeli border police shot dead 48 Palestinian villagers in Kafr Qasim as they came home from work, unaware of a curfew imposed that day. See The Nakba.",
          "Sabra and Shatila, 1982: a Lebanese militia allied to Israel killed hundreds, possibly thousands, of Palestinian and Lebanese civilians in camps surrounded by Israeli forces. Israel's own inquiry found Defence Minister Ariel Sharon bore personal responsibility for failing to prevent it.",
          "Attacks on homes and civilians in Gaza: in 2012, 2014 and 2021 Human Rights Watch, Amnesty and the UN documented strikes on family homes that killed whole families, such as the Abu al-Ouf and al-Kolaq families in May 2021, and said some could amount to war crimes. See Gaza.",
          "Starvation: in November 2024 the International Criminal Court issued arrest warrants for Benjamin Netanyahu and Yoav Gallant for the war crime of starvation as a method of warfare and the crimes against humanity of murder, persecution and other inhumane acts. Famine was confirmed in Gaza City in August 2025.",
          "Genocide: in September 2025 a UN Commission of Inquiry found that Israel has committed genocide in Gaza, carrying out four of the five acts listed in the Genocide Convention. Amnesty reached the same conclusion in December 2024. South Africa's case at the International Court of Justice is still going.",
          "Destroying the health system: the UN Commission found a “concerted policy” to destroy Gaza's health care, amounting to war crimes and extermination. See Healthcare.",
          "Torture and human shields: the same Commission found Palestinian detainees were tortured, and that Israeli forces used detainees as human shields in Gaza and the West Bank, both war crimes.",
          "Killing aid workers and medics: at least 602 aid workers have been killed in Gaza. On 23 March 2025 Israeli forces killed 15 medics, rescue workers and a UN staff member in Rafah and buried them, with their crushed vehicles, in a mass grave.",
          "Killing people seeking food: the UN recorded more than 2,000 Palestinians killed near aid sites and convoy routes between late May and early September 2025, most of them by the Israeli army.",
          "Collective punishment, banned by the Geneva Conventions: in 2010 the Red Cross said the closure of Gaza was collective punishment, and Human Rights Watch calls the demolition of attackers' family homes collective punishment, a war crime. See Collective punishment.",
          "Settlements: moving your own population into occupied land is a war crime under the Rome Statute. In a 2024 advisory opinion the International Court of Justice found the settlements break international law and said Israel must evacuate all settlers.",
        ],
      },
      {
        heading: "Accountability",
        paragraphs: [],
        points: [
          "For decades the UN has condemned Israel, and Amnesty International and Human Rights Watch have called for investigations, but no Israeli leader has been tried for war crimes.",
          "Israel denies committing war crimes or genocide, says it targets armed groups that hide among civilians, and rejects the International Criminal Court's authority.",
        ],
      },
    ],
    links: [
      {
        label: "FOA campaigns",
        url: "https://www.foa.org.uk/campaigns",
      },
      {
        label: "Al-Haq",
        url: "https://www.alhaq.org/",
      },
    ],
    sources: [
      {
        label: "Rome Statute (ICC)",
        url: "https://www.icc-cpi.int/sites/default/files/RS-Eng.pdf",
      },
      {
        label: "PCBS: Nakba figures",
        url: "https://www.pcbs.gov.ps/en/post-details/?postId=20302",
      },
      {
        label: "Wikipedia: Kafr Qasim",
        url: "https://en.wikipedia.org/wiki/Kafr_Qasim_massacre",
      },
      {
        label: "Wikipedia: Kahan Commission",
        url: "https://en.wikipedia.org/wiki/Kahan_Commission",
      },
      {
        label: "HRW (2012)",
        url: "https://www.hrw.org/news/2012/12/07/israelgaza-israeli-airstrike-home-unlawful",
      },
      {
        label: "Amnesty (2021)",
        url: "https://www.amnesty.org/en/latest/pressrelease/2021/05/israelopt-pattern-of-israeli-attacks-on-residential-homes-in-gaza-must-be-investigated-as-war-crimes/",
      },
      {
        label: "ICC (Nov 2024)",
        url: "https://www.icc-cpi.int/news/situation-state-palestine-icc-pre-trial-chamber-i-rejects-state-israels-challenges",
      },
      {
        label: "OHCHR: aid-seekers killed (2025)",
        url: "https://www.un.org/unispal/document/ohchr-killings-of-palestinians-seeking-food-in-gaza-continue-as-starvation-deepens-press-release",
      },
      {
        label: "UN News: Rafah medics (2025)",
        url: "https://news.un.org/en/story/2025/03/1161721",
      },
      {
        label: "ICRC: Gaza closure (2010)",
        url: "https://icrc.org/eng/resources/documents/update/palestine-update-140610.htm",
      },
      {
        label: "HRW: punitive demolitions (2014)",
        url: "https://www.hrw.org/news/2014/11/21/israel-stop-punitive-home-demolitions",
      },
      {
        label: "Amnesty: family homes (2014)",
        url: "https://www.amnesty.org/en/latest/news/2014/11/israeli-forces-displayed-callous-indifference-deadly-attacks-family-homes-gaza/",
      },
      {
        label: "ICJ advisory opinion summary (2024)",
        url: "https://www.un.org/unispal/wp-content/uploads/2024/07/186-20240719-sum-01-00-en.pdf",
      },
      {
        label: "UN: famine confirmed",
        url: "https://www.un.org/unispal/?p=310526",
      },
      {
        label: "UN Commission of Inquiry (2025)",
        url: "https://www.un.org/unispal/document/israel-has-committed-genocide-in-the-gaza-strip-un-commission-finds-16sep25/",
      },
      {
        label: "PBS / AP: Amnesty genocide report",
        url: "https://www.pbs.org/newshour/world/amnesty-international-says-israel-is-committing-genocide-in-gaza-israel-rejects-the-allegations",
      },
      {
        label: "MAP: UN inquiry (2024)",
        url: "https://www.map.org.uk/latest/news/1646-un-inquiry-finds-israelas-targeting-of-gaza-healthcare-constitutes-war-crimes-and-extermination/",
      },
      {
        label: "Daily Sabah: human shields finding",
        url: "https://www.dailysabah.com/world/mid-east/un-report-exposes-israeli-policy-of-destroying-gaza-health-system/amp",
      },
      {
        label: "OCHA, 3 December 2026",
        url: "https://www.ochaopt.org/content/humanitarian-situation-report-3-december-2026",
      },
      {
        label: "UN Geneva: Rafah medics",
        url: "https://ungeneva.org/en/news-media/news/2025/04/105101/gaza-paramedic-still-missing-after-aid-worker-killings-palestinian",
      },
      {
        label: "UN (Sept 2025): aid seekers",
        url: "https://www.un.org/unispal/?p=311351",
      },
      {
        label: "ICJ (2024)",
        url: "https://www.un.org/unispal/wp-content/uploads/2024/07/186-20240719-sum-01-00-en.pdf",
      },
    ],
  },
];
