

const mongoose = require('mongoose');
const Faculty = require('./models/Faculty');
require('dotenv').config();

// Complete faculty data organized by department with direct generated emails
const facultyData = [
  // Applied Mechanics (18 faculty)
  { srNo: 1, name: "Dr. V.B. Patel – Professor & Head of Department", email: "vbpatel@gmail.com", password: "password123", department: "Applied Mechanics", cabinNo: "AM-101", isAvailable: true },
  { srNo: 2, name: "Dr. Komal Dave – Professor", email: "komaldf1@gmail.com", password: "password123", department: "Applied Mechanics", cabinNo: "AM-102", isAvailable: true },
  { srNo: 3, name: "Dr. Ragesh Kapadia – Professor", email: "rageshkapadia@gma@gmail.com", password: "password123", department: "Applied Mechanics", cabinNo: "AM-103" },
  { srNo: 4, name: "Dr. Major Chaitanya Sanghvi – Professor & Head of Department", email: "majorchaitanyasang@gmail.com", password: "password123", department: "Applied Mechanics", cabinNo: "AM-104" },
  { srNo: 5, name: "Dr. Gopal Tank – Professor", email: "gopaltank@gmail.com", password: "password123", department: "Applied Mechanics", cabinNo: "AM-105" },
  { srNo: 6, name: "Mrs. Priti Mehta", email: "pritimehta@gmail.com", password: "password123", department: "Applied Mechanics", cabinNo: "AM-106" },
  { srNo: 7, name: "Mrs. Binita Vyas", email: "binitavyas@gmail.com", password: "password123", department: "Applied Mechanics", cabinNo: "AM-107" },
  { srNo: 8, name: "Dr. Yamini Patel", email: "yaminipatel@gmail.com", password: "password123", department: "Applied Mechanics", cabinNo: "AM-108" },
  { srNo: 9, name: "Mr. Ashwinkumar Hansora", email: "ashwinkumarhansora@gmail.com", password: "password123", department: "Applied Mechanics", cabinNo: "AM-109" },
  { srNo: 10, name: "Mrs. Payal Andharia", email: "payalandharia@gmail.com", password: "password123", department: "Applied Mechanics", cabinNo: "AM-110" },
  { srNo: 11, name: "Dr. Poonam Modi", email: "poonammodi@gmail.com", password: "password123", department: "Applied Mechanics", cabinNo: "AM-111" },
  { srNo: 12, name: "Mr. Chintan Patel", email: "chintanpatel@gmail.com", password: "password123", department: "Applied Mechanics", cabinNo: "AM-112" },
  { srNo: 13, name: "Mr. Bansal Patel", email: "bansalpatel@gmail.com", password: "password123", department: "Applied Mechanics", cabinNo: "AM-113" },
  { srNo: 14, name: "Mrs. Kamini Parmar", email: "kaminiparmar@gmail.com", password: "password123", department: "Applied Mechanics", cabinNo: "AM-114" },
  { srNo: 15, name: "Mrs. Patel Usha", email: "patelusha@gmail.com", password: "password123", department: "Applied Mechanics", cabinNo: "AM-115" },
  { srNo: 16, name: "Miss. Shalini Singh", email: "shalinisingh@gmail.com", password: "password123", department: "Applied Mechanics", cabinNo: "AM-116" },
  { srNo: 17, name: "Mrs. Deepa Raval", email: "deeparaval@gmail.com", password: "password123", department: "Applied Mechanics", cabinNo: "AM-117" },
  { srNo: 18, name: "Dr. Yogesh Chauhan", email: "yogeshchauhan@gmail.com", password: "password123", department: "Applied Mechanics", cabinNo: "AM-118" },

  // Automobile Engineering (8 faculty)
  { srNo: 19, name: "Vimal R. Patel", email: "vimalrpatel@gmail.com", password: "password123", department: "Automobile Engineering", cabinNo: "AU-101", isAvailable: true },
  { srNo: 20, name: "Paresh D. Patel", email: "pareshdpatel@gmail.com", password: "password123", department: "Automobile Engineering", cabinNo: "AU-102" },
  { srNo: 21, name: "Mazar A. Shaikh", email: "mazarashaikh@gmail.com", password: "password123", department: "Automobile Engineering", cabinNo: "AU-103" },
  { srNo: 22, name: "Bhavikkumar H. Kadiya", email: "bhavikkumarhkadiya@gmail.com", password: "password123", department: "Automobile Engineering", cabinNo: "AU-104" },
  { srNo: 23, name: "Sulaykumar N. Patel", email: "sulaykumarnpatel@gmail.com", password: "password123", department: "Automobile Engineering", cabinNo: "AU-105" },
  { srNo: 24, name: "Rituraj J. Choube", email: "riturajjchoube@gmail.com", password: "password123", department: "Automobile Engineering", cabinNo: "AU-106" },
  { srNo: 25, name: "Kalpesh V. Vaghela", email: "kalpeshvvaghela@gmail.com", password: "password123", department: "Automobile Engineering", cabinNo: "AU-107", isAvailable: true },
  { srNo: 26, name: "Jayendra P. Vasani", email: "jayendrapvasani@gmail.com", password: "password123", department: "Automobile Engineering", cabinNo: "AU-108" },

  // Biomedical Engineering (7 faculty)
  { srNo: 27, name: "Mitul B. Patel", email: "mitulbpatel@gmail.com", password: "password123", department: "Biomedical Engineering", cabinNo: "BM-101", isAvailable: true },
  { srNo: 28, name: "Bhaveshkumar H. Parmar", email: "bhaveshkumarhparmar@gmail.com", password: "password123", department: "Biomedical Engineering", cabinNo: "BM-102" },
  { srNo: 29, name: "Utkarsh V. Pancholi", email: "utkarshvpancholi@gmail.com", password: "password123", department: "Biomedical Engineering", cabinNo: "BM-103" },
  { srNo: 30, name: "Yogita M. Parikh", email: "yogitamparikh@gmail.com", password: "password123", department: "Biomedical Engineering", cabinNo: "BM-104" },
  { srNo: 31, name: "Pooja L. Gohel", email: "poojalgohel@gmail.com", password: "password123", department: "Biomedical Engineering", cabinNo: "BM-105" },
  { srNo: 32, name: "Bhavin H. Mehta", email: "bhavinhmehta@gmail.com", password: "password123", department: "Biomedical Engineering", cabinNo: "BM-106" },
  { srNo: 33, name: "Harshal B. Patel", email: "harshalbpatel@gmail.com", password: "password123", department: "Biomedical Engineering", cabinNo: "BM-107" },

  // Chemical Engineering (13 faculty)
  { srNo: 34, name: "Dr. Paresh Rana – Professor & Head of Department", email: "pareshrana@gmail.com", password: "password123", department: "Chemical Engineering", cabinNo: "CH-101", isAvailable: true },
  { srNo: 35, name: "Dr. Dharmendra Mandaliya – Professor", email: "dharmendraman@gmail.com", password: "password123", department: "Chemical Engineering", cabinNo: "CH-102" },
  { srNo: 36, name: "Dr. Anjali Bishnoi", email: "anjalibishnoi@gmail.com", password: "password123", department: "Chemical Engineering", cabinNo: "CH-103" },
  { srNo: 37, name: "Dr. Shital Amin", email: "shitalamin@gmail.com", password: "password123", department: "Chemical Engineering", cabinNo: "CH-104" },
  { srNo: 38, name: "Dr. Ashish Baldania", email: "ashishbaldania@gmail.com", password: "password123", department: "Chemical Engineering", cabinNo: "CH-105" },
  { srNo: 39, name: "Dr. Milap Nayak", email: "milapnayak@gmail.com", password: "password123", department: "Chemical Engineering", cabinNo: "CH-106" },
  { srNo: 40, name: "Dr. T S Rajaraman", email: "tsrajaraman@gmail.com", password: "password123", department: "Chemical Engineering", cabinNo: "CH-107" },
  { srNo: 41, name: "Ronak Patel", email: "ronakpatel@gmail.com", password: "password123", department: "Chemical Engineering", cabinNo: "CH-108" },
  { srNo: 42, name: "Mr. Pratik Patel", email: "pratikpatel@gmail.com", password: "password123", department: "Chemical Engineering", cabinNo: "CH-109" },
  { srNo: 43, name: "Dr. Purvi Shukla", email: "purvishukla@gmail.com", password: "password123", department: "Chemical Engineering", cabinNo: "CH-110" },
  { srNo: 44, name: "Miss. Nikita Ambegaonkar", email: "nikitaambegaonkar@gmail.com", password: "password123", department: "Chemical Engineering", cabinNo: "CH-111" },
  { srNo: 45, name: "Sandip Bhatt", email: "sandipbhatt@gmail.com", password: "password123", department: "Chemical Engineering", cabinNo: "CH-112" },
  { srNo: 46, name: "Mr. Piyush Patel", email: "piyushpatel@gmail.com", password: "password123", department: "Chemical Engineering", cabinNo: "CH-113" },

  // Civil Engineering (17 faculty)
  { srNo: 47, name: "Dr. Rajesh Jain", email: "rajeshjain@gmail.com", password: "password123", department: "Civil Engineering", cabinNo: "CV-101" },
  { srNo: 48, name: "Mr. Haresh Gandhi", email: "hareshgandhi@gmail.com", password: "password123", department: "Civil Engineering", cabinNo: "CV-102" },
  { srNo: 49, name: "Mr. Shailesh Trivedi", email: "shaileshtrivedi@gmail.com", password: "password123", department: "Civil Engineering", cabinNo: "CV-103" },
  { srNo: 50, name: "Dr. Nikhil Raval", email: "nikhilraval@gmail.com", password: "password123", department: "Civil Engineering", cabinNo: "CV-104" },
  { srNo: 51, name: "Prof. (Dr.) Satyam Panchal", email: "satyampanchal@gmail.com", password: "password123", department: "Civil Engineering", cabinNo: "CV-105" },
  { srNo: 52, name: "Dr. Utkarsh Nigam", email: "utkarshnigam@gmail.com", password: "password123", department: "Civil Engineering", cabinNo: "CV-106" },
  { srNo: 53, name: "Dr. Shivendra Jha", email: "shivendrajha@gmail.com", password: "password123", department: "Civil Engineering", cabinNo: "CV-107" },
  { srNo: 54, name: "Mr. Prashant Lalwani", email: "prashantlalwani@gmail.com", password: "password123", department: "Civil Engineering", cabinNo: "CV-108" },
  { srNo: 55, name: "Mr. Sudhanshu Dixit", email: "sudhanshudixit@gmail.com", password: "password123", department: "Civil Engineering", cabinNo: "CV-109" },
  { srNo: 56, name: "Dr. Mahendrasinh Gadhavi", email: "mahendrasinghgadhavi@gmail.com", password: "password123", department: "Civil Engineering", cabinNo: "CV-110" },
  { srNo: 57, name: "Miss Anjum Mirza", email: "anjummirza@gmail.com", password: "password123", department: "Civil Engineering", cabinNo: "CV-111" },
  { srNo: 58, name: "Mrs. Prof. Zarna Chovatiya", email: "zarnachovatiya@gmail.com", password: "password123", department: "Civil Engineering", cabinNo: "CV-112" },
  { srNo: 59, name: "Dr. M. M. Shaikh", email: "mmshaikh@gmail.com", password: "password123", department: "Civil Engineering", cabinNo: "CV-113" },
  { srNo: 60, name: "Mrs. Sahista Kazi", email: "sahistakazi@gmail.com", password: "password123", department: "Civil Engineering", cabinNo: "CV-114" },
  { srNo: 61, name: "Mrs. Prof. Chaitali Bhavsar", email: "chaitalibhavsar@gmail.com", password: "password123", department: "Civil Engineering", cabinNo: "CV-115" },
  { srNo: 62, name: "Dr. Zalakumar Chhaya", email: "zalakumarchhaya@gmail.com", password: "password123", department: "Civil Engineering", cabinNo: "CV-116" },
  { srNo: 63, name: "Mrs. Prof. Jalpa Modi", email: "jalpamodi@gmail.com", password: "password123", department: "Civil Engineering", cabinNo: "CV-117" },

  // Computer Engineering (22 faculty)
  { srNo: 64, name: "Mr. Pragnesh Patel", email: "pragneshpatel@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-101", isAvailable: true },
  { srNo: 65, name: "Mr. Zishan Haider Noorani", email: "zishanhaidernoorani@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-102" },
  { srNo: 66, name: "Dr. Nikunj Domadiya", email: "nikunjdomadiya@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-103" },
  { srNo: 67, name: "Miss Payal Prajapati", email: "payalprajapati@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-104" },
  { srNo: 68, name: "Miss Archana Gondalia", email: "archanagondalia@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-105" },
  { srNo: 69, name: "Miss Prachi Pancholi", email: "prachipancholi@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-106" },
  { srNo: 70, name: "Hitesh Rajput", email: "hiteshrajput@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-107" },
  { srNo: 71, name: "Mrs. Pinal Salot", email: "pinalsalot@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-108" },
  { srNo: 72, name: "Mr. Parth Dave", email: "parthdave@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-109" },
  { srNo: 73, name: "Bhoomi Trivedi", email: "bhoomitrivedi@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-110" },
  { srNo: 74, name: "Dr. Chirag S. Thaker", email: "chiragsthaker@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-111" },
  { srNo: 75, name: "Mr. Tushar Raval", email: "tusharraval@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-112" },
  { srNo: 76, name: "Dr. Tushar Champaneria", email: "tusharchampaneria@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-113" },
  { srNo: 77, name: "Dr. Kaushik Rana", email: "kaushikrana@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-114" },
  { srNo: 78, name: "Miss Hetal Pandya", email: "hetalpandya@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-115" },
  { srNo: 79, name: "Mr. Kalpesh Patel", email: "kalpeshpatel@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-116" },
  { srNo: 80, name: "Miss Hetalben Gevariya", email: "hetalbengevariya@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-117" },
  { srNo: 81, name: "Mr. Bhavesh Oza", email: "bhaveshoza@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-118" },
  { srNo: 82, name: "Mrs. Amita Shah", email: "amitashah@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-119" },
  { srNo: 83, name: "Miss Shraddha Modi", email: "shraddhamodi@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-120" },
  { srNo: 84, name: "Miss Reshma Dayma", email: "reshmadayma@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-121" },
  { srNo: 85, name: "Mr. Maitrik Shah", email: "maitrikshah@gmail.com", password: "password123", department: "Computer Engineering", cabinNo: "CO-122" },

  // Electrical Engineering (30 faculty)
  { srNo: 86, name: "Mrs. Rachana Patel", email: "rachanapatel@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-101", isAvailable: true },
  { srNo: 87, name: "Mr. Priyadarshi Miteshkumar", email: "priyadarshimiteshkumar@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-102" },
  { srNo: 88, name: "Mr. Lalji Katariya", email: "laljikatariya@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-103" },
  { srNo: 89, name: "Mr. Mohammedirfan Siddiqui", email: "mohammedirfansiddiq@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-104" },
  { srNo: 90, name: "Dhaval Patel", email: "dhavalpatel@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-105" },
  { srNo: 91, name: "Mr. Hemantkumar Raval", email: "hemantkumarraval@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-106" },
  { srNo: 92, name: "Dr. Chetan Upadhyay", email: "chetanupadhyay@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-107" },
  { srNo: 93, name: "Mr. Sajid Patel", email: "sajidpatel@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-108" },
  { srNo: 94, name: "Mr. Vihang Dholakiya", email: "vihangdholakiya@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-109" },
  { srNo: 95, name: "Mr. Miteshkumar Sathvara", email: "miteshkumarsathvara@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-110" },
  { srNo: 96, name: "Mr. S N Shivani", email: "snshivani@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-111" },
  { srNo: 97, name: "Mr. Gaurang Buch", email: "gaurangbuch@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-112" },
  { srNo: 98, name: "Mr. Bhavik Chaudhari", email: "bhavikchaudhari@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-113" },
  { srNo: 99, name: "Mr. Tejas Patel", email: "tejaspatel@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-114" },
  { srNo: 100, name: "Mr. Mitul Patel", email: "mitulpatel@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-115" },
  { srNo: 101, name: "Dr. Ketan Badgujar", email: "ketanbadgujar@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-116" },
  { srNo: 102, name: "Dr. Mahipalsinh Chudasama", email: "mahipalsinchchudas@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-117" },
  { srNo: 103, name: "Mr. Maheshwari Dharmesh", email: "maheshwaridharmesh@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-118" },
  { srNo: 104, name: "Dr. Jyoti Iyer", email: "jyotiiyer@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-119" },
  { srNo: 105, name: "Dr. Yogesh Makwana", email: "yogeshmakwana@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-120" },
  { srNo: 106, name: "Mr. Jayeshkumar Patel", email: "jayeshkumarpatel@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-121" },
  { srNo: 107, name: "Mr. Maheshkumar Patel", email: "maheshkumarpatel@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-122" },
  { srNo: 108, name: "Mr. Alpeshkumar Upadhyay", email: "alpeshkumarupadhyay@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-123" },
  { srNo: 109, name: "Dr. V. R. Patel", email: "vrpatel@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-124" },
  { srNo: 110, name: "Mrs. Nupur Sinha", email: "nupursinha@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-125" },
  { srNo: 111, name: "Mr. Fedrik Macwan", email: "fedrikmacwan@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-126" },
  { srNo: 112, name: "Mrs. Zenifar Parekh", email: "zenifarparekh@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-127" },
  { srNo: 113, name: "Dr. Mihir Vasavada", email: "mihirvasavada@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-128" },
  { srNo: 114, name: "Dr. Jiten Chavda", email: "jitenchavda@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-129" },
  { srNo: 115, name: "Mr. Nilesh Rabara", email: "nileshrabara@gmail.com", password: "password123", department: "Electrical Engineering", cabinNo: "EE-130" },

  // Electronics & Communication Engineering (23 faculty)
  { srNo: 116, name: "Abhay Upadhyay", email: "abhayupadhyay@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-101", isAvailable: true },
  { srNo: 117, name: "Sanjay Vaishnav", email: "sanjayvaishnav@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-102" },
  { srNo: 118, name: "Hitesh Desai", email: "hitesh.desai@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-103" },
  { srNo: 119, name: "Avani Vithalani", email: "avanivithalani@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-104" },
  { srNo: 120, name: "Priti Muliya", email: "pritimuliya@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-105" },
  { srNo: 121, name: "Madhusmita Sahoo", email: "madhusmita.sahoo@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-106" },
  { srNo: 122, name: "Vijay Chavda", email: "vijay.chavda@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-107" },
  { srNo: 123, name: "Ghanshyam Sah", email: "ghanshyamsah@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-108" },
  { srNo: 124, name: "Urmi Unagar", email: "urmiunagar@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-109" },
  { srNo: 125, name: "Nirali Kotak", email: "niralikotak@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-110" },
  { srNo: 126, name: "Sima Gonsai", email: "simagonsai@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-111" },
  { srNo: 127, name: "Namrata Langhnoja", email: "namratalanghnoja@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-112" },
  { srNo: 128, name: "Dhaval Patel", email: "dhavalpatelec@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-113" },
  { srNo: 129, name: "Reena Panchal", email: "reenapanchal@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-114" },
  { srNo: 130, name: "Hardik Tank", email: "hardiktank@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-115" },
  { srNo: 131, name: "Kishor Bamniya", email: "kishorbamniya@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-116" },
  { srNo: 132, name: "Suresh Bharvad", email: "sureshbharvad@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-117" },
  { srNo: 133, name: "Ketan Lad", email: "ketanlad@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-118" },
  { srNo: 134, name: "Ami Gandhi", email: "amigandhi@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-119" },
  { srNo: 135, name: "Kinnar Vaghela", email: "kinnarvaghela@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-120" },
  { srNo: 136, name: "Sanjay Prajapati", email: "sanjayprajapati@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-121" },
  { srNo: 137, name: "Pinky Brahmbhatt", email: "pinkybrahmbhatt@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-122" },
  { srNo: 138, name: "Chandulal Vithalani", email: "chandulalvithalani@gmail.com", password: "password123", department: "Electronics & Communication Engineering", cabinNo: "EC-123" },

  // Information Technology (16 faculty)
  { srNo: 139, name: "Bhavesh Prajapati", email: "bhaveshprajapati@gmail.com", password: "password123", department: "Information Technology", cabinNo: "IT-101", isAvailable: true },
  { srNo: 140, name: "Bakul Panchal", email: "bakulpanchal@gmail.com", password: "password123", department: "Information Technology", cabinNo: "IT-102" },
  { srNo: 141, name: "Swati Patel", email: "swatipatel@gmail.com", password: "password123", department: "Information Technology", cabinNo: "IT-103" },
  { srNo: 142, name: "Pradip Patel", email: "pradippatel@gmail.com", password: "password123", department: "Information Technology", cabinNo: "IT-104" },
  { srNo: 143, name: "Ankit Patel", email: "ankitpatel@gmail.com", password: "password123", department: "Information Technology", cabinNo: "IT-105" },
  { srNo: 144, name: "Jahnavi Patel", email: "jahnavipatel@gmail.com", password: "password123", department: "Information Technology", cabinNo: "IT-106" },
  { srNo: 145, name: "Nirjari Desai", email: "nirjaridesai@gmail.com", password: "password123", department: "Information Technology", cabinNo: "IT-107" },
  { srNo: 146, name: "Alka Patel", email: "alkapatel@gmail.com", password: "password123", department: "Information Technology", cabinNo: "IT-108" },
  { srNo: 147, name: "Jaimin Chavda", email: "jaiminchavda@gmail.com", password: "password123", department: "Information Technology", cabinNo: "IT-109" },
  { srNo: 148, name: "Manoj Patel", email: "manojpatel@gmail.com", password: "password123", department: "Information Technology", cabinNo: "IT-110" },
  { srNo: 149, name: "Shital Solanki", email: "shitalsolanki@gmail.com", password: "password123", department: "Information Technology", cabinNo: "IT-111" },
  { srNo: 150, name: "Madhuri Patel", email: "madhuripatel@gmail.com", password: "password123", department: "Information Technology", cabinNo: "IT-112" },
  { srNo: 151, name: "Vidisha Thakkar", email: "vidishathakkar@gmail.com", password: "password123", department: "Information Technology", cabinNo: "IT-113" },
  { srNo: 152, name: "Mehul Parikh", email: "mehulparikh@gmail.com", password: "password123", department: "Information Technology", cabinNo: "IT-114" },
  { srNo: 153, name: "Hiteishi Diwanji", email: "hiteishidiwanji@gmail.com", password: "password123", department: "Information Technology", cabinNo: "IT-115" },
  { srNo: 154, name: "Kuntesh Jani", email: "kunteshjani@gmail.com", password: "password123", department: "Information Technology", cabinNo: "IT-116" },

  // Instrumentation & Control (12 faculty)
  { srNo: 155, name: "Dr. Nilay N Bhuptani – Principal", email: "nilaynbhuptani@gmail.com", password: "password123", department: "Instrumentation & Control", cabinNo: "IC-101", isAvailable: true },
  { srNo: 156, name: "Dr. Manish Thakker – Professor & Head of Department", email: "manishthakker@gmail.com", password: "password123", department: "Instrumentation & Control", cabinNo: "IC-102" },
  { srNo: 157, name: "Dr. Kunal Bhoyania", email: "kunalbhoyania@gmail.com", password: "password123", department: "Instrumentation & Control", cabinNo: "IC-103" },
  { srNo: 158, name: "Dr. Tejas Shah", email: "tejasshah@gmail.com", password: "password123", department: "Instrumentation & Control", cabinNo: "IC-104" },
  { srNo: 159, name: "Mr. Vinodkumar Patel", email: "vinodkumarpatel@gmail.com", password: "password123", department: "Instrumentation & Control", cabinNo: "IC-105" },
  { srNo: 160, name: "Dr. Dipesh Makwana", email: "dipeshmakwana@gmail.com", password: "password123", department: "Instrumentation & Control", cabinNo: "IC-106" },
  { srNo: 161, name: "Harsh Shastri", email: "harshshastri@gmail.com", password: "password123", department: "Instrumentation & Control", cabinNo: "IC-107" },
  { srNo: 162, name: "Mr. Lalitkumar Patel", email: "lalitkumarpatel@gmail.com", password: "password123", department: "Instrumentation & Control", cabinNo: "IC-108" },
  { srNo: 163, name: "Mr. Divyesh Raninga", email: "divyeshraninga@gmail.com", password: "password123", department: "Instrumentation & Control", cabinNo: "IC-109" },
  { srNo: 164, name: "Miss. Chandni Shah", email: "chandnishah@gmail.com", password: "password123", department: "Instrumentation & Control", cabinNo: "IC-110" },
  { srNo: 165, name: "Urmila Suhagiya", email: "urmilasuhagiya@gmail.com", password: "password123", department: "Instrumentation & Control", cabinNo: "IC-111" },
  { srNo: 166, name: "Miss. Nidhi Kanani", email: "nidhikanani@gmail.com", password: "password123", department: "Instrumentation & Control", cabinNo: "IC-112" },

  // Mechanical Engineering (36 faculty)
  { srNo: 167, name: "Mr. Dheeraj Chandra", email: "dheerajchandra@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-101", isAvailable: true },
  { srNo: 168, name: "Dr. Ankitkumar Pambhar", email: "ankitkumarpambhar@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-102" },
  { srNo: 169, name: "Mr. Hiren Patel", email: "hirenpatel@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-103" },
  { srNo: 170, name: "Dr. Altafhussain G. Momin", email: "altafhussaingmomin@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-104" },
  { srNo: 171, name: "Mr. Sachin Bhatt", email: "sachinbhatt@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-105" },
  { srNo: 172, name: "Mr. Pushpak Sheth", email: "pushpaksheth@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-106" },
  { srNo: 173, name: "Miss. Swati Patel", email: "swatipatelme@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-107" },
  { srNo: 174, name: "Dr. Dhavalkumar Patel", email: "dhavalkumarpatel@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-108" },
  { srNo: 175, name: "Mr. Dataniya Jayprakash", email: "dataniyajayprakash@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-109" },
  { srNo: 176, name: "Mr. Kamleshkumar Pansal", email: "kamleshkumarpansal@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-110" },
  { srNo: 177, name: "Dr. Keyur Hirpara", email: "keyurhirpara@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-111" },
  { srNo: 178, name: "Dr. Hiren Gajera", email: "hirengajera@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-112" },
  { srNo: 179, name: "Mr. Krunal Patel", email: "krunalpatel@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-113" },
  { srNo: 180, name: "Mr. Harishkumar Ravat", email: "harishkumarravat@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-114" },
  { srNo: 181, name: "Dr. Nilesh Pancholi", email: "nileshpancholi@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-115" },
  { srNo: 182, name: "Mrs. Niketa Patel", email: "niketapatel@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-116" },
  { srNo: 183, name: "Mr. Praful Jotaniya", email: "prafuljotaniya@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-117" },
  { srNo: 184, name: "Dr. Mrunalkumar Chaudhari", email: "mrunalkumarchaudhari@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-118" },
  { srNo: 185, name: "Harsh Patel", email: "harshpatel@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-119" },
  { srNo: 186, name: "Dr. Monika Vyas", email: "monikavyas@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-120" },
  { srNo: 187, name: "Dr. Samir Shah", email: "samirshah@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-121" },
  { srNo: 188, name: "Mr. Mayur Makwana", email: "mayurmakwana@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-122" },
  { srNo: 189, name: "Dr. Gaurav Sutaria", email: "gauravsutaria@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-123" },
  { srNo: 190, name: "Mr. Nitin Pranami", email: "nitinpranami@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-124" },
  { srNo: 191, name: "Mr. Shahnawazkhan Pathan", email: "shahnawazkhanpathan@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-125" },
  { srNo: 192, name: "Dr. Hemant Trivedi", email: "hemanttrivedi@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-126" },
  { srNo: 193, name: "Abhay Kunte", email: "abhaykunte@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-127" },
  { srNo: 194, name: "Dr. Ashok Patel", email: "ashokpatel@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-128" },
  { srNo: 195, name: "Dr. Dipesh B. Trivedi", email: "dipeshbtrivedi@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-129" },
  { srNo: 196, name: "Dr. Alpesh Mehta", email: "alpeshmehta@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-130" },
  { srNo: 197, name: "Dr. Sachindra Doshi", email: "sachindradoshi@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-131" },
  { srNo: 198, name: "Dr. Anjana Prajapati", email: "anjana.prajapati@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-132" },
  { srNo: 199, name: "Dr. Ketan Vaghosi", email: "ketanvaghosi@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-133" },
  { srNo: 200, name: "Mr. Mahendra Patil", email: "mahendrapatil@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-134" },
  { srNo: 201, name: "Dr. Nisha Bora", email: "nishabora@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-135" },
  { srNo: 202, name: "Mr. Ashwinkumar Patel", email: "ashwinkumarpatel@gmail.com", password: "password123", department: "Mechanical Engineering", cabinNo: "ME-136" },

  // Science & Humanities (13 faculty)
  { srNo: 203, name: "Anjali Bishnoi", email: "anjalibishnoish@gmail.com", password: "password123", department: "Science & Humanities", cabinNo: "SH-101", isAvailable: true },
  { srNo: 204, name: "Purvi Shukla", email: "purvishuklash@gmail.com", password: "password123", department: "Science & Humanities", cabinNo: "SH-102" },
  { srNo: 205, name: "Sandip Bhatt", email: "sandipbhattsh@gmail.com", password: "password123", department: "Science & Humanities", cabinNo: "SH-103" },
  { srNo: 206, name: "Dharti Gohel", email: "dhartigohel@gmail.com", password: "password123", department: "Science & Humanities", cabinNo: "SH-104" },
  { srNo: 207, name: "Mansi Joshi", email: "mansijoshi@gmail.com", password: "password123", department: "Science & Humanities", cabinNo: "SH-105" },
  { srNo: 208, name: "Boni Joshi", email: "bonijoshi@gmail.com", password: "password123", department: "Science & Humanities", cabinNo: "SH-106" },
  { srNo: 209, name: "Dharmesh Patel", email: "dharmeshpatelsh@gmail.com", password: "password123", department: "Science & Humanities", cabinNo: "SH-107" },
  { srNo: 210, name: "Apexa Dharankar", email: "apexadharankar@gmail.com", password: "password123", department: "Science & Humanities", cabinNo: "SH-108" },
  { srNo: 211, name: "Dipak Bhatt", email: "dipakbhatt@gmail.com", password: "password123", department: "Science & Humanities", cabinNo: "SH-109" },
  { srNo: 212, name: "Jignesh Hirpara", email: "jigneshhirpara@gmail.com", password: "password123", department: "Science & Humanities", cabinNo: "SH-110" },
  { srNo: 213, name: "Hiral Raval", email: "hiralraval@gmail.com", password: "password123", department: "Science & Humanities", cabinNo: "SH-111" },
  { srNo: 214, name: "Parth Raval", email: "parthraval@gmail.com", password: "password123", department: "Science & Humanities", cabinNo: "SH-112" },
  { srNo: 215, name: "Vaishali Adhvaryu", email: "vaishaliadhvaryu@gmail.com", password: "password123", department: "Science & Humanities", cabinNo: "SH-113" },

  // Environmental Engineering (9 faculty)
  { srNo: 216, name: "Chetna Patel", email: "chetnapatel@gmail.com", password: "password123", department: "Environmental Engineering", cabinNo: "EN-101", isAvailable: true },
  { srNo: 217, name: "Bina Patel", email: "binapatel@gmail.com", password: "password123", department: "Environmental Engineering", cabinNo: "EN-102" },
  { srNo: 218, name: "Yogesh Gajera", email: "yogeshgajera@gmail.com", password: "password123", department: "Environmental Engineering", cabinNo: "EN-103" },
  { srNo: 219, name: "Dimpi Shah", email: "dimpishah@gmail.com", password: "password123", department: "Environmental Engineering", cabinNo: "EN-104" },
  { srNo: 220, name: "Amruta Kuhikar", email: "amrutakuhikar@gmail.com", password: "password123", department: "Environmental Engineering", cabinNo: "EN-105" },
  { srNo: 221, name: "Vishwa Shah", email: "vishwashah@gmail.com", password: "password123", department: "Environmental Engineering", cabinNo: "EN-106" },
  { srNo: 222, name: "Yagni Rami", email: "yagnirami@gmail.com", password: "password123", department: "Environmental Engineering", cabinNo: "EN-107" },
  { srNo: 223, name: "Gaurang Ban", email: "gaurangban@gmail.com", password: "password123", department: "Environmental Engineering", cabinNo: "EN-108" },
  { srNo: 224, name: "Huma Syed", email: "humasyed@gmail.com", password: "password123", department: "Environmental Engineering", cabinNo: "EN-109" },

  // Plastic Engineering (4 faculty)
  { srNo: 225, name: "Dr. Rupande Desai – Associate Professor & Head of Department", email: "rupandedesai@gmail.com", password: "password123", department: "Plastic Engineering", cabinNo: "PL-101", isAvailable: true },
  { srNo: 226, name: "Mrs. Stuti Shah", email: "stutishah@gmail.com", password: "password123", department: "Plastic Engineering", cabinNo: "PL-102" },
  { srNo: 227, name: "Mr. Kintu Jain", email: "kintujain@gmail.com", password: "password123", department: "Plastic Engineering", cabinNo: "PL-103" },
  { srNo: 228, name: "Mrs. Hetal Shah", email: "hetalshah@gmail.com", password: "password123", department: "Plastic Engineering", cabinNo: "PL-104" }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/faculty_checker', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('Connected to MongoDB');

    // Clear existing data
    await Faculty.deleteMany({});
    console.log('Cleared existing faculty data');

    // Insert new data using save() to trigger password hashing
    for (const data of facultyData) {
      const faculty = new Faculty(data);
      await faculty.save();
    }
    console.log('Faculty data seeded successfully!');

    // Show all faculties
    const faculties = await Faculty.find().select('-password');
    console.log('\nSeeded Faculties:');
    console.log(faculties);

    mongoose.connection.close();
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
}

// Export functions for use in server.js
module.exports = {
  facultyData,
  seedDatabase
};

// Only run if this file is executed directly
if (require.main === module) {
  seedDatabase();
}
