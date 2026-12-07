
let currentAnswer = "";

const firstNames = ["Adam", "Brian", "Carl", "Daniel", "Elliot", "Frank", "Greg", "Hank", "John", "Kevin","Alice", "Beth", "Candice", "Danica", "Elizabeth", "Francesa", "Georgia", "Helen", "Jessica", "Karen", "Maya", "Liam", "Sofia", "Noah", "Luna", "Milo", "Bella"];
const carMakes = ["Toyota", "Honda", "Ford", "Subaru", "Chevy", "Mazda", "Jeep", "Tesla", "Dodge", "Cadillac", "Nissan","Subaru","Mazda","Hyundai","Volkswagen","Mercedes","Audi","Porsche"];
const carModels = ["Mustang", "Siverado","Explorer","Acadia","Yukon","Wrangler","Model 3", "Camry", "Corolla","Civic","Accord","Outback","Forester","Elantra","Sonata","Tucson","Forte","Sportage","Jetta","Corvette","Nova", "Rover", "Cedric", "Celica","Cheyenne","Dakota","Enzo","Sierra","Nevada","Silvia","Montana","Denali","Colorado","Malibu","Durango"]
const dogNames = ["Luna", "Milo", "Bella", "Rover", "Cedric", "Celica","Cheyenne","Dakota","Enzo", "Daisy", "Coco", "Lucy","Ruby", "Willow", "Maggie", "Penny", "Nova", "Sadie", "Willow", "Maggie", "Penny",  "Oreo", "Cookie", "Honey", "Peanut", "Pepper", "Ginger",  "Bear", "Moose", "Duke", "King", "Prince", "Princess" ,"Buddy", "Charlie", "Rocky", "Lady", "Scout", "Rusty","Fido", "Spot", "Lassie", "Benji", "Lucky", "Buster", "Champ","Brandy", "Sandy", "Queenie", "Tippy", "Chester", "Winston", "Walter", "Bonnie", "Chewy", "Benny"]
const varNames = ["prop","key","foo","myvar","fred","bob","ok","eggs","myVariable","abc","xyz","myString","str","myStr","var1","temp","tmp","val","data","item","result","thing","something","idk","whatever","stuff","junk","fact","anything","it","that","part","thingy","gizmo","vibe","container","box","pack","backpack","bin","case","bucket","packet","storage"];

const sampleObjects = [
    {
        varName: "momsCar",
        className: "Car",
        strKey1: "make", strVals1: ["Toyota", "Honda", "Ford", "Subaru"],
        strKey2: "color", strVals2: ["red", "blue", "silver", "black"],
        numKey: "year", numVals: [2019, 2021, 2023, 2025],
        extraKey: "mileage", extraVal: 15000
    },
    {
        varName: "myBuilding",
        className: "Building",
        strKey1: "type", strVals1: ["House", "School", "Shop", "Restaurant"],
        strKey2: "color", strVals2: ["white", "gray", "tan", "brown"],
        numKey: "rooms", numVals: [8, 10, 12, 14],
        extraKey: "temperature", extraVal: 67
    },
    {
        varName: "studentOne",
        className: "Student",
        strKey1: "name", strVals1: ["Maya", "Liam", "Sofia", "Noah", "Alma", "Alice", "Beth", "Carol", "Doris", "Eliza"],
        strKey2: "club", strVals2: ["Robotics", "Drama", "Chess", "Debate"],
        numKey: "grade", numVals: [9, 10, 11, 12],
        extraKey: "gpa", extraVal: 3.8
    },
    {
        varName: "bookA",
        className: "Book",
        strKey1: "title", strVals1: ["Dune", "Hobbit", "1984", "Sapiens"],
        strKey2: "genre", strVals2: ["Sci-Fi", "Fantasy", "Dystopian", "History"],
        numKey: "pages", numVals: [250, 310, 412, 520],
        extraKey: "rating", extraVal: 5
    },
    {
        varName: "playerOne",
        className: "Player",
        strKey1: "username", strVals1: ["PixelAce", "Nova99", "ShadowFox", "SkyWalker", "StarPilot", "SeaCaptain", "VolcanoFighter", "IceSmasher", "FireEater", "RiverWarrior"],
        strKey2: "rank", strVals2: ["Bronze", "Silver", "Gold", "Platinum"],
        numKey: "score", numVals: [100, 250, 400, 550],
        extraKey: "lives", extraVal: 3
    },
    {
        varName: "myPet",
        className: "Pet",
        strKey1: "name", strVals1: ["Buddy", "Luna", "Milo", "Bella", "Doggo", "Pupper", "Chewy", "Benny", "Choppers"],
        strKey2: "species", strVals2: ["dog", "cat", "rabbit", "hamster"],
        numKey: "age", numVals: [2, 4, 6, 8],
        extraKey: "adopted", extraVal: true
    },
    {
        varName: "myMovie",
        className: "Movie",
        strKey1: "title", strVals1: ["Inception", "Avatar", "Up", "Jaws"],
        strKey2: "director", strVals2: ["Nolan", "Cameron", "Docter", "Spielberg"],
        numKey: "runtime", numVals: [148, 162, 96, 124],
        extraKey: "sequel", extraVal: false
    },
    {
        varName: "favSong",
        className: "Song",
        strKey1: "track", strVals1: ["Blinding Lights", "Levitating", "Yellow", "Royals"],
        strKey2: "artist", strVals2: ["The Weeknd", "Dua Lipa", "Coldplay", "Lorde"],
        numKey: "bpm", numVals: [171, 103, 87, 85],
        extraKey: "explicit", extraVal: false
    },
    {
        varName: "dreamTrip",
        className: "Trip",
        strKey1: "city", strVals1: ["Tokyo", "Paris", "Rome", "Seoul"],
        strKey2: "season", strVals2: ["spring", "summer", "fall", "winter"],
        numKey: "days", numVals: [5, 7, 10, 14],
        extraKey: "budget", extraVal: 2400
    },
    {
        varName: "workLaptop",
        className: "Laptop",
        strKey1: "brand", strVals1: ["Apple", "Dell", "Lenovo", "Asus"],
        strKey2: "os", strVals2: ["macOS", "Windows", "Linux", "ChromeOS"],
        numKey: "ram", numVals: [8, 16, 32, 64],
        extraKey: "touchscreen", extraVal: true
    },
    {
        varName: "lunchOrder",
        className: "Meal",
        strKey1: "entree", strVals1: ["Tacos", "Ramen", "Burger", "Salad"],
        strKey2: "drink", strVals2: ["water", "soda", "tea", "lemonade"],
        numKey: "calories", numVals: [550, 680, 740, 420],
        extraKey: "delivered", extraVal: true
    },
    {
        varName: "myPlant",
        className: "Plant",
        strKey1: "species", strVals1: ["Monstera", "Fern", "Cactus", "Orchid"],
        strKey2: "light", strVals2: ["bright", "indirect", "shade", "direct"],
        numKey: "height", numVals: [12, 18, 24, 36],
        extraKey: "watered", extraVal: true
    },
    {
        varName: "proAthlete",
        className: "Athlete",
        strKey1: "sport", strVals1: ["Soccer", "Tennis", "Basketball", "Swimming"],
        strKey2: "team", strVals2: ["Falcons", "Titans", "Sharks", "Wolves"],
        numKey: "jersey", numVals: [7, 10, 23, 42],
        extraKey: "captain", extraVal: true
    },
    {
        varName: "spaceMission",
        className: "Mission",
        strKey1: "target", strVals1: ["Mars", "Moon", "Europa", "Titan"],
        strKey2: "agency", strVals2: ["NASA", "ESA", "JAXA", "SpaceX"],
        numKey: "crew", numVals: [3, 4, 6, 7],
        extraKey: "launched", extraVal: false
    },
    {
        varName: "newCourse",
        className: "Course",
        strKey1: "subject", strVals1: ["Biology", "History", "Algebra", "Art"],
        strKey2: "room", strVals2: ["B204", "A110", "C305", "D102"],
        numKey: "credits", numVals: [1, 2, 3, 4],
        extraKey: "honors", extraVal: true
    },
    {
        varName: "smartPhone",
        className: "Phone",
        strKey1: "model", strVals1: ["Pixel", "iPhone", "Galaxy", "OnePlus"],
        strKey2: "carrier", strVals2: ["Verizon", "AT&T", "T-Mobile", "Mint"],
        numKey: "storage", numVals: [128, 256, 512, 1024],
        extraKey: "battery", extraVal: 88
    }
];

const bugScenarios = [
    {
        lines: [
            "const studentA = {",
            "  name = \"#FIRSTNAME1#\",",
            "  grade: 10,",
            "  gpa: 3.7",
            "};",
            "console.log(studentA.name);"
        ],
        answer: "Line 2: Uses '=' instead of ':' to assign a property inside an object literal (should be name: \"#FIRSTNAME1#\")."
    },
    {
        lines: [
            "const studentA = {",
            "  name: \"#FIRSTNAME1#\",",
            "  grade = 10,",
            "  gpa: 3.7",
            "};",
            "console.log(studentA.name);"
        ],
        answer: "Line 3: Uses '=' instead of ':' to assign a property inside an object literal (should be grade: 10)."
    },
    {
        lines: [
            "const studentB = {",
            "  'name': \"#FIRSTNAME1#\",",
            "  'grade': 11",
            "  'gpa': 3.8",
            "};",
            "console.log(studentB.name);"
        ],
        answer: "Line 3: Missing comma after grade: 11"
    },
    {
        lines: [
            "const studentA = {",
            "  name: \"#FIRSTNAME1#\",",
            "  grade: 10,",
            "  gpa: 3.8",
            ";",
            "console.log(studentA.name);"
        ],
        answer: "Line 4: Missing closing curly bracket"
    },
    {
        lines: [
            "const studentB = {",
            "  'name': \"#FIRSTNAME1#\"",
            "  'grade': 11,",
            "  'gpa': 3.8",
            "};",
            "console.log(studentB.name);"
        ],
        answer: "Line 2: Missing comma after 'name': \"#FIRSTNAME1#\""
    },
    {
        lines: [
            "const studentA = {",
            "  name: \"#FIRSTNAME1#\",",
            "  grade: 10,",
            "  gpa: 3.8",
            ");",
            "console.log(studentA.name);"
        ],
        answer: "Line 5: Missing closing curly bracket (should be };)."
    },
    {
        lines: [
            "const studentB = {",
            "  'name': \"#FIRSTNAME1#\";",
            "  'grade': 12,",
            "  'gpa': 3.9",
            "};",
            "console.log(studentB.name);"
        ],
        answer: "Line 2: Line ends with semicolon, but should end with comma"
    },
    {
        lines: [
            "const studentB = {",
            "  'name': \"#FIRSTNAME1#\",",
            "  'grade': 12;",
            "  'gpa': 3.9",
            "};",
            "console.log(studentB.name);"
        ],
        answer: "Line 3: Line ends with semicolon, but should end with comma"
    },
    {
        lines: [
            "const car = {",
            "  make: \"#CARMAKE#\"",
            "  model: \"#CARMODEL#\",",
            "  owner: \"#FIRSTNAME1#\",",
            "  age_in_years: 5",
            "};",
            "car.owner = \"#FIRSTNAME2#\";",
            "car.age_in_years++;",
            "console.log(car.model);"
        ],
        answer: "Line 2: Missing a comma after \"#CARMAKE#\" to separate the object properties."
    },
    {
        lines: [
            "const car = {",
            "  make: \"#CARMAKE#\",",
            "  model: \"#CARMODEL#\",",
            "  owner: \"#FIRSTNAME1#\"",
            "  age_in_years: 5",
            "};",
            "car.owner = \"#FIRSTNAME2#\";",
            "car.age_in_years++;",
            "console.log(car.model);"
        ],
        answer: "Line 4: Missing a comma after \"#FIRSTNAME1#\" to separate the object properties."
    },
    {
        lines: [
            "const car2 = {",
            "  make: \"#CARMAKE#\",",
            "  model: \"#CARMODEL#\",",
            "  owner: \"#FIRSTNAME1#\",",
            "  age in years: 6",
            "};",
            "car.owner = \"#FIRSTNAME2#\";",
            "car.age_in_years++;",
            "console.log(car.model);"
        ],
        answer: "Line 4: Keys cannot contain spaces without quotation marks. Should use either \"age in years\" or ageInYears or age_in_years as the key."
    },
    {
        lines: [
            "const car2 = {",
            "  car make: \"#CARMAKE#\",",
            "  model: \"#CARMODEL#\",",
            "  owner: \"#FIRSTNAME1#\",",
            "  age_in_years: 6",
            "};",
            "car2.owner = \"#FIRSTNAME2#\";",
            "car2.age_in_years++;",
            "console.log(car2.model);"
        ],
        answer: "Line 2: Keys cannot contain spaces without quotation marks. Should use either \"car make\" or carMake or car_make as the key."
    },
        {
        lines: [
            "const car3 = {",
            "  make: \"#CARMAKE#\",",
            "  model: \"#CARMODEL#\",",
            "  owner: \"#FIRSTNAME1#\",",
            "  age-in-years: 6",
            "};",
            "car.owner = \"#FIRSTNAME2#\";",
            "car.age_in_years++;",
            "console.log(car.model);"
        ],
        answer: "Line 4: Keys cannot contain minus without quotation marks. Should use either \"age-in-years\" or ageInYears or age_in_years as the key."
    },
    {
        lines: [
            "const car3 = {",
            "  car-make: \"#CARMAKE#\",",
            "  model: \"#CARMODEL#\",",
            "  owner: \"#FIRSTNAME1#\",",
            "  age_in_years: 6",
            "};",
            "car3.owner = \"#FIRSTNAME2#\";",
            "car3.age_in_years++;",
            "console.log(car3.model);"
        ],
        answer: "Line 2: Keys cannot contain minus without quotation marks. Should use either \"car-make\" or carMake or car_make as the key."
    },
            {
        lines: [
            "const car4 = {",
            "  make: \"#CARMAKE#\",",
            "  model: \"#CARMODEL#\",",
            "  owner: \"#FIRSTNAME1#\",",
            "  age_in_years: 5",
            "};",
            "car4.owner++;",
            "car4.age_in_years++;",
            "console.log(car4.model);"
        ],
        answer: "Line 7: car4.owner is a String. Using ++ will set the value to be NaN (not a number)"
    },
    {
        lines: [
            "const car4 = {",
            "  make: \"#CARMAKE#\",",
            "  model: \"#CARMODEL#\",",
            "  owner: \"#FIRSTNAME1#\",",
            "  age_in_years: 5",
            "};",
            "car4.owner = \"#FIRSTNAME2#\";",
            "car4.model++;",
            "console.log(car4.model);"
        ],
        answer: "Line 8: car4.model is a String. Using ++ will set the value to be NaN (not a number)"
    },
                {
        lines: [
            "const car = {",
            "  make: \"#CARMAKE#\",",
            "  model: \"#CARMODEL#\",",
            "  owner: \"#FIRSTNAME1#\",",
            "  age_in_years: \"5\"",
            "};",
            "car.owner = '#FIRSTNAME2#';",
            "car.age_in_years++;",
            "console.log(car.model);"
        ],
        answer: "Line 5 and Line 8: age_in_years is a String. Using ++ will set the value to be NaN (not a number)"
    },
    {
        lines: [
            "const book = {",
            "  title: \"#CARMODEL# Legends\",",
            "  author: \"#FIRSTNAME1# Herbert\",",
            "  pages: 412",
            "};",
            "let key = \"author\";",
            "console.log(book.key);"
        ],
        answer: "Line 7: Dot notation looks for a literal property named 'key' (returning undefined). To use the variable, write book[key]."
    },
    {
        lines: [
            "const book = {",
            "  title: \"#CARMODEL# Adventures\",",
            "  author: \"#FIRSTNAME1# Herbert\",",
            "  pages: 412",
            "};",
            "book[pages] = 413;",
            "console.log(book[\"pages\"]);"
        ],
        answer: "Line 6: When using bracket notation, there must be quotes around the property name. Should be book[\"pages\"] = 413;"
    },
        {
        lines: [
            "const book = {",
            "  title: \"#CARMODEL# Legecy\",",
            "  author: \"#FIRSTNAME1# Herbert\",",
            "  pages: 412",
            "};",
            "let key = \"page\";",
            "console.log(book[key]);"
        ],
        answer: "Line 6: The key 'page' does not exist. Should be 'pages'"
    },
    {
        lines: [
            "const book = {",
            "  title: \"#CARMODEL# of Dune\",",
            "  author: \"#FIRSTNAME1# Herbert\",",
            "  pages: 412",
            "};",
            "book.pages += 1;",
            "console.log(pages);"
        ],
        answer: "Line 7: ReferenceError: pages is not defined. Must access the property through the object: console.log(book.pages); or console.log(book[\"pages\"]);"
    },
            {
        lines: [
            "const book = {",
            "  title: \"#CARMODEL# Adventures\",",
            "  author: \"#FIRSTNAME1# Herbert\",",
            "  pages: 412",
            "};",
            "book.pages = 413;",
            "console.log(book[pages]);"
        ],
        answer: "Line 7: When using bracket notation, there must be quotes around the property name. Should be book[\"pages\"]"
    },
                {
        lines: [
            "const book = {",
            "  title: \"#CARMODEL# of Dune\",",
            "  author: \"#FIRSTNAME1# Herbert\",",
            "  pages: 412",
            "};",
            "pages += 1;",
            "console.log(book[\"pages\"]);"
        ],
        answer: "Line 6: The user is trying to update the number of pages in the book. Should be book.pages += 1; or book[\"pages\"] += 1;"
    },
    {
        lines: [
            "const game = {",
            "  title: \"Chess\",",
            "  players: 2,",
            "  rating: 4.9",
            "};",
            "console.log(game[players]);"
        ],
        answer: "Line 6: Bracket notation requires quotes around the property name (game[\"players\"]), otherwise JavaScript looks for an undefined variable named players."
    },
    {
        lines: [
            "const game = {",
            "  title: \"Checkers\",",
            "  players: 2,",
            "  rating: 4.9",
            "};",
            "console.log(game[title]);"
        ],
        answer: "Line 6: Bracket notation requires quotes around the property name (game[\"title\"]), otherwise JavaScript looks for an undefined variable named title."
    },
        {
        lines: [
            "const game: {",
            "  title: \"Chess\",",
            "  players: 2,",
            "  rating: 4.9",
            "};",
            "console.log(game[\"players\"]);"
        ],
        answer: "Line 1: Must use the assignment operator = to store an object in a variable. Should be const game = {"
    },
    {
        lines: [
            "const game = [",
            "  title: \"Checkers\",",
            "  players: 2,",
            "  rating: 4.9",
            "];",
            "console.log(game[players]);"
        ],
        answer: "Line 1 and Line 5: Object literals must be created within curly brackets."
    },
    {
        lines: [
            "const myFriend = {",
            "  name: '#FIRSTNAME1#',",
            "  age: 15",
            "};",
            "const myPet = Object();",
            "myPet.name = '#DOGNAME#';",
            "console.log(myPet.name);"
        ],
        answer: "Line 5: Missing the 'new' keyword when calling the constructor function. Should be const myPet = new Object();"
    },
    {
        lines: [
            "const myFriend = {",
            "  name: '#FIRSTNAME1#'",
            "  age: 15",
            "};",
            "const myPet = new Object();",
            "myPet.name = '#DOGNAME#';",
            "console.log(myPet.name);"
        ],
        answer: "Line 2: Missing comma after name: '#FIRSTNAME1#'"
    },
     {
        lines: [
            "const myFriend = {",
            "  name: '#FIRSTNAME1#',",
            "  age: 15",
            ";",
            "const myPet = new Object();",
            "myPet.name = '#DOGNAME#';",
            "console.log(myPet.name);"
        ],
        answer: "Line 4: Missing closing curly bracket"
    },
         {
        lines: [
            "const myFriend = {",
            "  name: '#FIRSTNAME1#',",
            "  age: 15",
            "};",
            "const myPet = new Object();",
            "myPet.name: '#DOGNAME#';",
            "console.log(myPet.name);"
        ],
        answer: "Line 6: When adding an additional property and value to an object that was already constructed, use the assignment operator =. Should be myPet.name = '#DOGNAME#';"
    },
             {
        lines: [
            "const myPet = new Object();",
            "myPet.name = '#DOGNAME#';",
            "const myFriend = {",
            "  name = '#FIRSTNAME1#',",
            "  age = 15",
            "};",
            "console.log(myPet.name);"
        ],
        answer: "Line 4 and Line 5: Properties and values inside an object literal must be separated by colons. Should be name: '#FIRSTNAME1#'"
    },
    {
        lines: [
            "const player = {",
            "  username: \"#FIRSTNAME1#Coder99\",",
            "  score: 50",
            "};",
            "player = { username: \"#FIRSTNAME1#Coder99\", score: 100 };",
            "console.log(player.score);"
        ],
        answer: "Line 5: Attempts to reassign a 'const' object variable (TypeError). Modify the property directly instead: player.score = 100;"
    },
    {
        lines: [
            "const player = {",
            "  username: \"#FIRSTNAME1#Coder99\",",
            "  score: 50",
            "};",
            "player.score = 100;",
            "player = { username: \"#FIRSTNAME1#Coder99\", score: 150 };",
            "console.log(player.score);"
        ],
        answer: "Line 6: Attempts to reassign a 'const' object variable (TypeError). Modify the property directly instead: player.score = 150;"
    },
    {
        lines: [
            "const player = {",
            "  username, \"#FIRSTNAME1#Coder99\",",
            "  score, 50",
            "};",
            "player.username = \"ImSoSkibidi67\";",
            "console.log(player.score);"
        ],
        answer: "Line 2 and Line 3: Properties and values inside an object literal must be separated by colons. Should be username: \"#FIRSTNAME1#Coder99\""
    },
    {
        lines: [
            "const movie = {",
            "  title: \"Inception\",",
            "  releaseYear: 2010,",
            "  director: \"#FIRSTNAME1# Nolan\"",
            "};",
            "console.log(movie.releaseyear);"
        ],
        answer: "Line 6: Property names are case-sensitive; 'releaseyear' should be 'releaseYear' (returns undefined)."
    },
    {
        lines: [
            "const movie = {",
            "  title: \"Inception\",",
            "  releaseYear: 2010,",
            "  director: \"#FIRSTNAME1# Nolan\"",
            "};",
            "movie.releaseyear = 2012;",
            "console.log(movie.releaseYear);"
        ],
        answer: "Line 6: Property names are case-sensitive; 'releaseyear' creates a brand-new property instead of updating 'releaseYear' (line 7 still outputs 2010)."
    },
    {
        lines: [
            "const laptop = {",
            "  brand: \"Dell\";",
            "  ram: \"16GB\";",
            "  ssd: \"512GB\"",
            "};",
            "console.log(laptop.ram);"
        ],
        answer: "Line 2 and Line 3: Properties inside an object literal must be separated by commas (,), not semicolons (;)."
    },
    {
        lines: [
            "const person1 = {};",
            "person1[\"firstName\"] = \"#FIRSTNAME1#\";",
            "person1[\"lastName\"] = \"#LASTNAME1#\";",
            "console.log(person1.firstName);",
            "// Expected output: \"#FIRSTNAME1#\"",
            "const person2: {",
            "  firstName: \"#FIRSTNAME2#\",",
            "  lastName: \"#LASTNAME2#\"",
            "};",
            "console.log(person2[\"lastName\"]);",
            "// Expected output: \"#LASTNAME2#\""
        ],
        answer: "Line 6: The assignment operator = must be used to store an object literal in a variable"
    },
    {
        lines: [
            "const person1 = ();",
            "person1[\"firstName\"] = \"#FIRSTNAME1#\";",
            "person1[\"lastName\"] = \"#LASTNAME1#\";",
            "console.log(person1.firstName);",
            "// Expected output: \"#FIRSTNAME1#\"",
            "const person2 = {",
            "  firstName: \"#FIRSTNAME2#\",",
            "  lastName: \"#LASTNAME2#\"",
            "};",
            "console.log(person2[\"lastName\"]);",
            "// Expected output: \"#LASTNAME2#\""
        ],
        answer: "Line 1: Curly braces '{}' must be used to create an empty object literal (const person1 = {};), not parentheses '()'."
    },
    {
        lines: [
            "const person1 = {};",
            "person1[\"firstName\"] : \"#FIRSTNAME1#\";",
            "person1[\"lastName\"] = \"#LASTNAME1#\";",
            "console.log(person1.firstName);",
            "// Expected output: \"#FIRSTNAME1#\"",
            "const person2 = {",
            "  firstName: \"#FIRSTNAME2#\",",
            "  lastName: \"#LASTNAME2#\"",
            "};",
            "console.log(person2[\"lastName\"]);",
            "// Expected output: \"#LASTNAME2#\""
        ],
        answer: "Line 2: The assignment operator '=' must be used instead of ':' when assigning a value to a property outside of an object literal."
    },
    {
        lines: [
            "const person1 = {};",
            "person1[firstName] = \"#FIRSTNAME1#\";",
            "person1[\"lastName\"] = \"#LASTNAME1#\";",
            "console.log(person1.firstName);",
            "// Expected output: \"#FIRSTNAME1#\"",
            "const person2 = {",
            "  firstName: \"#FIRSTNAME2#\",",
            "  lastName: \"#LASTNAME2#\"",
            "};",
            "console.log(person2[\"lastName\"]);",
            "// Expected output: \"#LASTNAME2#\""
        ],
        answer: "Line 2: Bracket notation requires quotes around the property name (person1[\"firstName\"]), otherwise JavaScript treats firstName as an undeclared variable."
    },
    {
        lines: [
            "const person1 = {};",
            "person1[\"firstName\"] = \"#FIRSTNAME1#\";",
            "person1[\"lastName\"] = \"#LASTNAME1#\";",
            "console.log(person1.FiRsTnAmE);",
            "// Expected output: \"#FIRSTNAME1#\"",
            "const person2 = {",
            "  firstName: \"#FIRSTNAME2#\",",
            "  lastName: \"#LASTNAME2#\"",
            "};",
            "console.log(person2[\"lastName\"]);",
            "// Expected output: \"#LASTNAME2#\""
        ],
        answer: "Line 4: Property names are case-sensitive; 'FiRsTnAmE' should be 'firstName' (otherwise it outputs undefined instead of \"#FIRSTNAME1#\")."
    },
    {
        lines: [
            "const person1 = {};",
            "person1[\"firstName\"] = \"#FIRSTNAME1#\";",
            "person1[\"lastName\"] = \"#LASTNAME1#\";",
            "console.log(person1.firstName);",
            "// Expected output: \"#FIRSTNAME1#\"",
            "const person2 = {",
            "  firstName: \"#FIRSTNAME2#\",",
            "  lastName: \"#LASTNAME2#\"",
            "};",
            "console.log(person2[lastName]);",
            "// Expected output: \"#LASTNAME2#\""
        ],
        answer: "Line 10: Bracket notation requires quotes around the key name (person2[\"lastName\"]), otherwise JavaScript looks for an undeclared variable named lastName."
    },
        {
        lines: [
            "const person1 = {};",
            "person1[\"firstName\"] = \"#FIRSTNAME1#\";",
            "personTwo[\"lastName\"] = \"#LASTNAME1#\";",
            "console.log(person1.firstName);",
            "// Expected output: \"#FIRSTNAME1#\"",
            "const personTwo = {",
            "  firstName: \"#FIRSTNAME2#\",",
            "  lastName: \"#LASTNAME2#\"",
            "};",
            "console.log(personTwo[\"lastName\"]);",
            "// Expected output: \"#LASTNAME2#\""
        ],
        answer: "Line 3: ReferenceError: personTwo is not defined. The variable personTwo doesn't exist before line 6."
    },
           {
        lines: [
            "const person1 = {};",
            "person1[\"firstName\"] = \"#FIRSTNAME1#\";",
            "person1[\"lastName\"] = \"#LASTNAME1#\";",
            "console.log(person1.firstName);",
            "// Expected output: \"#FIRSTNAME1#\"",
            "const person2 = {",
            "  firstName; \"#FIRSTNAME2#\",",
            "  lastName: \"#LASTNAME2#\"",
            "};",
            "console.log(person2[\"lastName\"]);",
            "// Expected output: \"#LASTNAME2#\""
        ],
        answer: "Line 7: Key/value pair is separated by a semicolon, but should a colon"
    },
    {
        lines: [
            "const profile = new Object();",
            "profile.username = \"elite#FIRSTNAME1#\";",
            "profile.[level] = 5;",
            "console.log(profile);"
        ],
        answer: "Line 3: Invalid syntax combining dot and bracket notation; use profile.level = 5; or profile[\"level\"] = 5;"
    },
    {
        lines: [
            "const profile = new Object();",
            "profile.[username] = \"elite#FIRSTNAME1#\";",
            "profile.level = 5;",
            "console.log(profile);"
        ],
        answer: "Line 2: Invalid syntax combining dot and bracket notation; use profile.username = \"elite#FIRSTNAME1#\"; or profile[\"username\"] = \"elite#FIRSTNAME1#\";"
    },
    {
        lines: [
            "const myBuddy = new Object();",
            "myBuddy.name = '#DOGNAME#';",
            "const myActionFigure = Object();",
            "const myClassmate = {",
            "  name: '#FIRSTNAME1#',",
            "  age: 15",
            "};",
            "console.log(myBuddy.name);"
        ],
        answer: "Line 3: Missing the 'new' keyword when calling the constructor function. Should be const myActionFigure = new Object();"
    },
    {
        lines: [
            "const myBuddy = new Object();",
            "myBuddy.name = '#DOGNAME#';",
            "myBuddy.age: 3;",
            "const myClassmate = {",
            "  name: '#FIRSTNAME1#',",
            "  age: 15",
            "};",
            "console.log(myBuddy.name);"
        ],
        answer: "Line 3: When adding an additional property and value to an object that was already constructed, use the assignment operator =. Should be myBuddy.age = 3;"
    },
    {
        lines: [
            "const user2 = ();",
            "user2[\"firstName\"] = \"#FIRSTNAME2#\";",
            "user2[\"lastName\"] = \"#LASTNAME2#\";",
            "console.log(user2[\"lastName\"]);",
            "// Expected output: \"#LASTNAME2#\"",
            "const user1 = {};",
            "user1[\"firstName\"] = \"#FIRSTNAME1#\";",
            "user1[\"lastName\"] = \"#LASTNAME1#\";",
            "console.log(user1.firstName);",
            "// Expected output: \"#FIRSTNAME1#\""
        ],
        answer: "Line 1: Curly braces '{}' must be used to create an empty object literal (const user2 = {};), not parentheses '()'."
    },
    {
        lines: [
            "const member2 = {",
            "  firstName: \"#FIRSTNAME2#\",",
            "  lastName: \"#LASTNAME2#\"",
            "};",
            "console.log(member2[\"lastName\"]);",
            "// Expected output: \"#LASTNAME2#\"",
            "const member1 = {};",
            "member1[\"firstName\"] = \"#FIRSTNAME1#\";",
            "member1[\"lastName\"] : \"#LASTNAME1#\";",
            "console.log(member1.firstName);",
            "// Expected output: \"#FIRSTNAME1#\""
        ],
        answer: "Line 9: The assignment operator '=' must be used instead of ':' when assigning a value to a property outside of an object literal."
    },
    {
        lines: [
            "const customer2 = {",
            "  firstName: \"#FIRSTNAME2#\",",
            "  lastName: \"#LASTNAME2#\"",
            "};",
            "console.log(customer2[\"lastName\"]);",
            "// Expected output: \"#LASTNAME2#\"",
            "const customer1 = {};",
            "customer1[\"firstName\"] = \"#FIRSTNAME1#\";",
            "customer1[lastName] = \"#LASTNAME1#\";",
            "console.log(customer1.firstName);",
            "// Expected output: \"#FIRSTNAME1#\""
        ],
        answer: "Line 9: Bracket notation requires quotes around the property name (customer1[\"lastName\"]), otherwise JavaScript treats lastName as an undeclared variable."
    },
    {
        lines: [
            "const account2 = {",
            "  firstName: \"#FIRSTNAME2#\",",
            "  lastName; \"#LASTNAME2#\"",
            "};",
            "console.log(account2[\"lastName\"]);",
            "// Expected output: \"#LASTNAME2#\"",
            "const account1 = {};",
            "account1[\"firstName\"] = \"#FIRSTNAME1#\";",
            "account1[\"lastName\"] = \"#LASTNAME1#\";",
            "console.log(account1.firstName);",
            "// Expected output: \"#FIRSTNAME1#\""
        ],
        answer: "Line 3: Key/value pair is separated by a semicolon, but should be a colon"
    },
    {
        lines: [
            "const student = {",
            "  firstName: \"#FIRSTNAME2#\"",
            "  lastName: \"#LASTNAME2#\"",
            "};",
            "console.log(student[\"lastName\"]);",
            "// Expected output: \"#LASTNAME2#\"",
            "const student1 = {};",
            "student1[\"firstName\"] = \"#FIRSTNAME1#\";",
            "student1[\"lastName\"] = \"#LASTNAME1#\";",
            "console.log(student1.firstName);",
            "// Expected output: \"#FIRSTNAME1#\""
        ],
        answer: "Line 2: Missing a comma after \"#FIRSTNAME2#\" to separate the object properties."
    },
    {
        lines: [
            "const employee = {",
            "  firstName = \"#FIRSTNAME2#\",",
            "  lastName: \"#LASTNAME2#\"",
            "};",
            "console.log(employee[\"lastName\"]);",
            "// Expected output: \"#LASTNAME2#\"",
            "const employee1 = {};",
            "employee1[\"firstName\"] = \"#FIRSTNAME1#\";",
            "employee1[\"lastName\"] = \"#LASTNAME1#\";",
            "console.log(employee1.firstName);",
            "// Expected output: \"#FIRSTNAME1#\""
        ],
        answer: "Line 2: Uses '=' instead of ':' to assign a property inside an object literal (should be firstName: \"#FIRSTNAME2#\")."
    },
    {
        lines: [
            "const player = {",
            "  firstName: \"#FIRSTNAME2#\",",
            "  lastName: \"#LASTNAME2#\"",
            "};",
            "console.log(player[\"lastName\"]);",
            "// Expected output: \"#LASTNAME2#\"",
            "const player1 = new Object();",
            "player1[\"firstName\"] = \"#FIRSTNAME1#\";",
            "player1[\"lastName\"] = \"#LASTNAME1#\";",
            "console.log(player1.firstName);",
            "// Expected output: \"#FIRSTNAME1#\"",
            "player1 = {};"
        ],
        answer: "Line 12: Attempts to reassign a 'const' object variable (TypeError)."
    },
    {
        lines: [
            "const contact = {",
            "  firstName: \"#FIRSTNAME2#\",",
            "  lastName: \"#LASTNAME2#\"",
            "};",
            "console.log(contact[\"lastName\"]);",
            "// Expected output: \"#LASTNAME2#\"",
            "const contact1 = Object();",
            "contact1.firstName = \"#FIRSTNAME1#\";",
            "contact1.lastName = \"#LASTNAME1#\";",
            "console.log(contact1[\"firstName\"]);",
            "// Expected output: \"#FIRSTNAME1#\"",
            "console.log(contact2.firstName);"
        ],
        answer: "Line 7: Missing the new keyword. Should be const contact1 = new Object();"
    },
    {
        lines: [
            "const player = {",
            "  firstName: \"#FIRSTNAME2#\",",
            "  lastName: \"#LASTNAME2#\"",
            "};",
            "console.log(player[\"lastName\"]);",
            "// Expected output: \"#LASTNAME2#\"",
            "const player1 = {};",
            "player1[\"firstName\"] == \"#FIRSTNAME1#\";",
            "player1[\"lastName\"] = \"#LASTNAME1#\";",
            "console.log(player1.firstName);",
            "// Expected output: \"#FIRSTNAME1#\""
        ],
        answer: "Line 8: Uses comparison operator '==' instead of assignment operator '=' (so player1.firstName remains undefined instead of \"#FIRSTNAME1#\")."
    },
    {
        lines: [
            "const guest = {",
            "  firstName: \"#FIRSTNAME2#\",",
            "  lastName: \"#LASTNAME2#\"",
            "};",
            "console.log(guest[\"LastName\"]);",
            "// Expected output: \"#LASTNAME2#\"",
            "const guest1 = {};",
            "guest1[\"firstName\"] = \"#FIRSTNAME1#\";",
            "guest1[\"lastName\"] = \"#LASTNAME1#\";",
            "console.log(guest1.firstName);",
            "// Expected output: \"#FIRSTNAME1#\""
        ],
        answer: "Line 5: Property names are case-sensitive; 'LastName' should be 'lastName' (otherwise it outputs undefined instead of \"#LASTNAME2#\")."
    },
    {
        lines: [
            "const profile = {",
            "  firstName: \"#FIRSTNAME2#\",",
            "  lastName: \"#LASTNAME2#\"",
            "};",
            "console.log(profile[\"lastName\"]);",
            "// Expected output: \"#LASTNAME2#\"",
            "const profile1 = [];",
            "profile1[\"firstName\"] = \"#FIRSTNAME1#\";",
            "profile1[\"lastName\"] = \"#LASTNAME1#\";",
            "console.log(profile1.firstName);",
            "// Expected output: \"#FIRSTNAME1#\""
        ],
        answer: "Line 7: Uses square brackets '[]' (which creates an Array) instead of curly braces '{}' to create an empty object literal."
    }
];

generatePractice();

function generatePractice() {
    const selectedTopic = document.getElementById("topicSelect").value;
    const topics = ["literal", "constructor", "access", "modify", "bug"];
    const topic = selectedTopic === "all" ? choice(topics) : selectedTopic;

    const actions = ["will", "does", "would", "might"];
    const targets = ["this code", "the following code", "the following program", "this snippet"];
    const verbs = ["print", "display", "output", "produce"];
    const promptPrefix = `What ${choice(actions)} ${choice(targets)} ${choice(verbs)}?`;

    const template = choice(sampleObjects);
    const val1 = choice(template.strVals1);
    const val2 = choice(template.strVals2);
    const numVal = choice(template.numVals);

    const varName = choice(varNames);

    let question = "";
    let code = "";

    if (topic === "literal") {
        if (Math.random() < 1/4) {
            // Trace output of an object literal property
            question = promptPrefix;
            code = `const ${template.varName} = {\n` +
                   `  ${template.strKey1}: "${val1}",\n` +
                   `  ${template.strKey2}: "${val2}",\n` +
                   `  ${template.numKey}: ${numVal}\n` +
                   `};\n` +
                   `console.log(${template.varName}["${template.strKey2}"]);`;
            currentAnswer = val2;
        } else if (Math.random() < 1/3) {
            // Fill in 1 of 3 lines of an object literal
            const lines = [
                `const ${template.varName} = {`,
                `  ${template.strKey1}: "${val1}",`,
                `  ${template.numKey}: ${numVal}`,
                `};`
            ];
            const missingIdx = getRandomNumber(3);

            question = `Fill in the missing line of code (Line ${missingIdx + 1}) so that '${template.varName}' is created using an object literal with '${template.strKey1}' set to "${val1}" and '${template.numKey}' set to ${numVal}.`;

            const displayLines = [...lines];
            displayLines[missingIdx] = `${missingIdx === 1 ? "  " : ""}// Line ${missingIdx + 1}: Write the missing statement here`;

            code = displayLines.join("\n");
            currentAnswer = lines[missingIdx].trim();    
        } else if (Math.random() < 1/2) {
            // Trace output of an object literal property
            question = promptPrefix;
            code = `const ${template.varName} = {\n` +
                   `  ${template.strKey1}: "${val1}",\n` +
                   `  ${template.strKey2}: "${val2}",\n` +
                   `  ${template.numKey}: ${numVal}\n` +
                   `};\n` +
                   `console.log(${template.varName}.${template.strKey2});`;
            currentAnswer = val2;
        } else {
            // Count properties in an object literal
            question = promptPrefix;
            code = `const ${template.varName} = {\n` +
                   `  ${template.strKey1}: "${val1}",\n` +
                   `  ${template.strKey2}: "${val2}",\n` +
                   `  ${template.numKey}: ${numVal}\n` +
                   `};\n` +
                   `console.log(Object.keys(${template.varName}).length);`;
            currentAnswer = 3;
        }

    } else if (topic === "constructor") {
        
        if (Math.random() < 1/4) {
            // Using new Object() with dot notation
            question = promptPrefix;
            code = `const ${template.varName} = new Object();\n` +
                   `${template.varName}.${template.strKey1} = "${val1}";\n` +
                   `${template.varName}.${template.numKey} = ${numVal};\n` +
                   `console.log(${template.varName}.${template.strKey1});`;
            currentAnswer = val1;
        } else if (Math.random() < 1/3) {
            // Using new Object() with bracket notation
            question = promptPrefix;
            code = `const ${template.varName} = new Object();\n` +
                   `${template.varName}["${template.strKey1}"] = "${val1}";\n` +
                   `${template.varName}["${template.numKey}"] = ${numVal};\n` +
                   `console.log(${template.varName}.${template.numKey});`;
            currentAnswer = numVal;
        } else if (Math.random() < 1/2) {
            // Fill in 1 of the 3 lines using new Object()
            const lines = [
                `const ${template.varName} = new Object();`,
                `${template.varName}.${template.strKey1} = "${val1}";`,
                `${template.varName}.${template.numKey} = ${numVal};`
            ];
            const missingIdx = getRandomNumber(3);

            question = `Fill in the missing line of code (Line ${missingIdx + 1}) so that '${template.varName}' is created using the Object constructor (new Object()) with '${template.strKey1}' set to "${val1}" and '${template.numKey}' set to ${numVal}.`;

            const displayLines = [...lines];
            displayLines[missingIdx] = `// Line ${missingIdx + 1}: Write the missing statement here`;

            code = displayLines.join("\n");
            currentAnswer = lines[missingIdx];
        } else {
            // Unassigned property on new Object() -> undefined
            question = promptPrefix;
            code = `const ${template.varName} = new Object();\n` +
                   `${template.varName}.${template.strKey1} = "${val1}";\n` +
                   `console.log(${template.varName}.${template.strKey2});`;
            currentAnswer = "undefined";
        }

    } else if (topic === "access") {
        question = promptPrefix;
        const randoNum = getRandomNumber(10, 1);
        const baseObj = `const ${template.varName} = {\n` +
                        `  ${template.strKey1}: "${val1}",\n` +
                        `  ${template.strKey2}: "${val2}",\n` +
                        `  ${template.numKey}: ${numVal}\n` +
                        `};\n`;
        if (Math.random() < 1/9) {
            if (Math.random() < 1/3) {
                // Original: Accidental == on an existing property does not overwrite val2
                code = baseObj +
                       `${template.varName}["${template.strKey2}"] == "${varName}";\n` +
                       `console.log(${template.varName}["${template.strKey2}"]);`;
                currentAnswer = val2;
            } else if (Math.random() < 1/2) {
                // Variation 1: Accidental == when trying to add a brand-new property -> undefined
                const formattedExtra = typeof template.extraVal === "string" ? `"${template.extraVal}"` : template.extraVal;
                code = baseObj +
                       `${template.varName}.${template.extraKey} == ${formattedExtra};\n` +
                       `console.log(${template.varName}.${template.extraKey});`;
                currentAnswer = "undefined";
            } else {
                // Variation 2: Accidental == on a numeric property via dot notation -> original numVal remains
                const newNum = numVal + getRandomNumber(10, 1);
                code = baseObj +
                       `${template.varName}.${template.numKey} == ${newNum};\n` +
                       `console.log(${template.varName}.${template.numKey});`;
                currentAnswer = numVal;
            }
        }
        else if (Math.random() < 1/8) {
            // Two similar-looking key names: one holds a string, one holds a number
            const similarPairs = [
                { strK: "brand", numK: "band" },
                { strK: "code", numK: "count" },
                { strK: "color", numK: "column" },
                { strK: "comet", numK: "count" },
                { strK: "grade", numK: "glade" },
                { strK: "label", numK: "level" },
                { strK: "make", numK: "mark" },
                { strK: "model", numK: "medal" },
                { strK: "name", numK: "num" },
                { strK: "place", numK: "plate" },
                { strK: "price", numK: "prize" },
                { strK: "role", numK: "rate" },
                { strK: "score", numK: "scare" },
                { strK: "side", numK: "size" },
                { strK: "state", numK: "stage" },
                { strK: "store", numK: "stone" },
                { strK: "tier", numK: "time" },
                { strK: "tile", numK: "time" },
                { strK: "title", numK: "total" },
                { strK: "username", numK: "usernum" },
            ];
            const pair = choice(similarPairs);
            const offset = getRandomNumber(10, 2);
 
            const similarObj = `const ${varName} = {\n` +
                               `  ${pair.strK}: "${val1}",\n` +
                               `  ${pair.numK}: ${numVal},\n` +
                               `  ${template.strKey2}: "${val2}"\n` +
                               `};\n`;

            if (Math.random() < 1/3) {
                // Access string key + number -> string concatenation (e.g., "1984" + 6 -> "19846")
                const expr = Math.random() < 0.5
                    ? `${varName}["${pair.strK}"] + ${offset}`
                    : `${varName}.${pair.strK} + ${offset}`;
                code = similarObj + `console.log(${expr});`;
                currentAnswer = val1 + offset;
            } else if (Math.random() < 1/2) {
                // Access numeric key + number -> numeric addition (e.g., 250 + 6 -> 256)
                const expr = Math.random() < 0.5
                    ? `${varName}["${pair.numK}"] + ${offset}`
                    : `${varName}.${pair.numK} + ${offset}`;
                code = similarObj + `console.log(${expr});`;
                currentAnswer = numVal + offset;
            } else {
                // Combine both similar keys in one expression (e.g., bookA.num + bookA.name -> "2501984")
                const expr = Math.random() < 0.5
                    ? `${varName}["${pair.numK}"] + ${varName}["${pair.strK}"]`
                    : `${varName}.${pair.numK} + ${varName}.${pair.strK}`;
                code = similarObj + `console.log(${expr});`;
                currentAnswer = numVal + val1;
            }
        }
        else if (Math.random() < 1/7) {
            // Key and variable with the same name
            if (Math.random() < 1/3) {
                // Original: Variable shares name with strKey2, but quotes force literal key lookup -> val2
                code = baseObj +
                       `let ${template.strKey2} = "${varName}";\n` +
                       `console.log(${template.varName}["${template.strKey2}"]);`;
                currentAnswer = val2;
            } else if (Math.random() < 1/2) {
                // Variation 1: Variable holds strKey1, named after strKey2, used WITHOUT quotes -> val1
                code = baseObj +
                       `let ${template.strKey2} = "${template.strKey1}";\n` +
                       `console.log(${template.varName}[${template.strKey2}]);`;
                currentAnswer = val1;
            } else {
                // Variation 2: Dot notation with variable sharing strKey2's name -> ignores variable value, returns val2
                code = baseObj +
                       `let ${template.strKey2} = "${template.strKey1}";\n` +
                       `console.log(${template.varName}.${template.strKey2});`;
                currentAnswer = val2;
            }
        }
        else if (Math.random() < 1/6) {
            // Attempt to access a key that doesn't exist
            if (Math.random() < 1/2) {
                // Dot notation
                code = baseObj + `console.log(${template.varName}.${varName});`;
                currentAnswer = "undefined";
            } else {
                // Bracket notation
                code = baseObj + `console.log(${template.varName}["${varName}"]);`;
                currentAnswer = "undefined";
            }
        }
        else if (Math.random() < 1/5) {
            // Access a number from an array inside an object
            const arrKey = choice(["nums", "points", "values", "stats"]);
            const arrLen = getRandomNumber(5, 3); // 3 or 4 numbers
            const numArr = [];
            for (let i = 0; i < arrLen; i++) {
                numArr.push(getRandomNumber(20, 10));
            }
            const idx = getRandomNumber(arrLen);

            const objWithArray = `const ${template.varName} = {\n` +
                                 `  ${template.strKey1}: "${val1}",\n` +
                                 `  ${template.numKey}: ${numVal},\n` +
                                 `  ${arrKey}: ${JSON.stringify(numArr)}\n` +
                                 `};\n`;

            const accessExpr = Math.random() < 0.5
                ? `${template.varName}.${arrKey}[${idx}]`
                : `${template.varName}["${arrKey}"][${idx}]`;

            code = objWithArray + `console.log(${accessExpr});`;
            currentAnswer = numArr[idx];
        } else if (Math.random() < 1/4) {
            // Dot notation
            code = baseObj + `console.log(${template.varName}.${template.numKey} + ${randoNum});`;
            currentAnswer = numVal + randoNum;
        } else if (Math.random() < 1/3) {
            // Bracket notation with string literal
            code = baseObj + `console.log(${template.varName}["${template.strKey1}"] + ${randoNum});`;
            currentAnswer = val1 + randoNum;
        } else if (Math.random() < 1/2) {
            // Bracket notation using a variable
            code = baseObj +
                   `let ${varName} = "${template.strKey2}";\n` +
                   `console.log(${template.varName}[${varName}]);`;
            currentAnswer = val2;
        } else {
            // Dot notation trap with a variable name -> undefined
            code = baseObj +
                   `let ${varName} = "${template.strKey1}";\n` +
                   `console.log(${template.varName}.${varName});`;
            currentAnswer = "undefined";
        }

    } else if (topic === "modify") {
        question = promptPrefix;
        const baseObj = `const ${template.varName} = {\n` +
                        `  ${template.strKey1}: "${val1}",\n` +
                        `  ${template.strKey2}: "${val2}",\n` +
                        `  ${template.numKey}: ${numVal}\n` +
                        `};\n`;
        if (Math.random() < 1/8) {
            // Pop element out of an array inside an object
            const arrKey = choice(["nums", "points", "values", "stats"]);
            const arrLen = getRandomNumber(5, 3); // 3 or 4 numbers
            const numArr = [];
            for (let i = 0; i < arrLen; i++) {
                numArr.push(getRandomNumber(10, 1));
            }
            

            const objWithArray = `const ${template.varName} = {\n` +
                                 `  ${template.strKey1}: "${val1}",\n` +
                                 `  ${template.numKey}: ${numVal},\n` +
                                 `  ${arrKey}: ${JSON.stringify(numArr)}\n` +
                                 `};\n`;

            const pushStmt = Math.random() < 0.5
                ? `let ${varName} = ${template.varName}.${arrKey}.pop();\n`
                : `let ${varName} = ${template.varName}["${arrKey}"].pop();\n`;

            if (Math.random() < 1/5) {
                // pop twice
                code = objWithArray + pushStmt + `console.log(${template.varName}.${arrKey}.pop());`;
                currentAnswer = numArr[numArr.length - 2];
            }
            else if (Math.random() < 1/4) {
                // get out of bounds item from array
                code = objWithArray + pushStmt + `console.log(${template.varName}.${arrKey}[${arrLen-1}]);`;
                currentAnswer = "undefined";
            }
            else if (Math.random() < 1/3) {
                // log the popped value
                code = objWithArray + pushStmt + `console.log(${varName});`;
                currentAnswer = numArr[numArr.length - 1];
            }
            else if (Math.random() < 1/2) {
                // log the updated length of the array property
                const logStmt = Math.random() < 0.5
                    ? `console.log(${template.varName}.${arrKey}.length);`
                    : `console.log(${template.varName}["${arrKey}"].length);`;
                code = objWithArray + pushStmt + logStmt;
                currentAnswer = arrLen - 1;
            } 
            else {
                // log the object's key count (unchanged at 3)
                code = objWithArray + pushStmt + `console.log(Object.keys(${template.varName}).length);`;
                currentAnswer = 3;
            }
        }
        else if (Math.random() < 1/7) {
            // Add brand new properties dynamically and get key length
            const formattedExtra = typeof template.extraVal === "string" ? `"${template.extraVal}"` : template.extraVal;

            if (Math.random() < 1/3) {
                // Original: Add 1 new property and get key length -> 4
                code = baseObj +
                       `${template.varName}.${template.extraKey} = ${formattedExtra};\n` +
                       `console.log(Object.keys(${template.varName}).length);`;
                currentAnswer = 4;
            } else if (Math.random() < 1/2) {
                // New type 1: Add 2 new properties and get key length -> 5
                code = baseObj +
                       `${template.varName}.${template.extraKey} = ${formattedExtra};\n` +
                       `${template.varName}["verified"] = true;\n` +
                       `console.log(Object.keys(${template.varName}).length);`;
                currentAnswer = 5;
            } else {
                // New type 2: Add 1 new property and update an existing property, then get key length -> 4
                const newVal = template.strVals2.find(v => v !== val2) || "green";
                code = baseObj +
                       `${template.varName}.${template.extraKey} = ${formattedExtra};\n` +
                       `${template.varName}.${template.strKey2} = "${newVal}";\n` +
                       `console.log(Object.keys(${template.varName}).length);`;
                currentAnswer = 4;
            }
        }
        else if (Math.random() < 1/6) {
            const arrKey = choice(["nums", "points", "values", "stats"]);
            const arrLen = getRandomNumber(5, 3); // 3 or 4 numbers
            const numArr = [];
            for (let i = 0; i < arrLen; i++) {
                numArr.push(getRandomNumber(10, 1));
            }
            const idx = getRandomNumber(arrLen);

            const objWithArray = `const ${template.varName} = {\n` +
                                 `  ${template.strKey1}: "${val1}",\n` +
                                 `  ${template.numKey}: ${numVal},\n` +
                                 `  ${arrKey}: ${JSON.stringify(numArr)}\n` +
                                 `};\n`;
            if (Math.random() < 1/3) {
                // Original: Add array element to numKey and log numKey
                const accessExpr = Math.random() < 0.5
                    ? `${template.varName}.${template.numKey} += ${template.varName}.${arrKey}[${idx}];\nconsole.log(${template.varName}.${template.numKey} + " and " + ${template.varName}.${arrKey}[${idx}]);`
                    : `${template.varName}["${template.numKey}"] += ${template.varName}["${arrKey}"][${idx}];\nconsole.log(${template.varName}["${template.numKey}"] + " and " + ${template.varName}["${arrKey}"][${idx}]);`;

                code = objWithArray + accessExpr;
                currentAnswer = (numVal + numArr[idx]) + " and " + numArr[idx];
            } else if (Math.random() < 1/2) {
                // Variation 1: Modify the array element itself using numKey, then log that array element
                const accessExpr = Math.random() < 0.5
                    ? `${template.varName}.${arrKey}[${idx}] += ${template.varName}.${template.numKey};\nconsole.log(${template.varName}.${template.numKey} + " and " + ${template.varName}.${arrKey}[${idx}]);`
                    : `${template.varName}["${arrKey}"][${idx}] += ${template.varName}["${template.numKey}"];\nconsole.log(${template.varName}["${template.numKey}"] + " and " + ${template.varName}["${arrKey}"][${idx}]);`;

                code = objWithArray + accessExpr;
                currentAnswer = numVal + " and " + (numVal + numArr[idx]);
            } else {
                // Variation 2: Subtract an array element from numKey (using .length - 1 for the last item) and log numKey
                const lastIdx = numArr.length - 1;
                const accessExpr = Math.random() < 0.5
                    ? `${template.varName}.${template.numKey} -= ${template.varName}.${arrKey}[${template.varName}.${arrKey}.length - 1];\nconsole.log(${template.varName}.${template.numKey});`
                    : `${template.varName}["${template.numKey}"] -= ${template.varName}["${arrKey}"][${template.varName}["${arrKey}"].length - 1];\nconsole.log(${template.varName}["${template.numKey}"]);`;

                code = objWithArray + accessExpr;
                currentAnswer = numVal - numArr[lastIdx];
            }
        } else if (Math.random() < 1/5) {
            // Push a new element into an array inside an object
            const arrKey = choice(["nums", "points", "values", "stats"]);
            const arrLen = getRandomNumber(6, 3); // 3 to 5 numbers
            const numArr = [];
            for (let i = 0; i < arrLen; i++) {
                numArr.push(getRandomNumber(50, 10));
            }
            const newVal = getRandomNumber(10, 1);

            const objWithArray = `const ${template.varName} = {\n` +
                                 `  ${template.strKey1}: "${val1}",\n` +
                                 `  ${template.numKey}: ${numVal},\n` +
                                 `  ${arrKey}: ${JSON.stringify(numArr)}\n` +
                                 `};\n`;

            const pushStmt = Math.random() < 0.5
                ? `${template.varName}.${arrKey}.push(${newVal});\n`
                : `${template.varName}["${arrKey}"].push(${newVal});\n`;

            if (Math.random() < 1/4) {
                // Push once directly inside console.log() (returns new length)
                const logStmt = Math.random() < 0.5
                    ? `console.log(${template.varName}.${arrKey}.push(${newVal}));`
                    : `console.log(${template.varName}["${arrKey}"].push(${newVal}));`;
                code = objWithArray + logStmt;
                currentAnswer = arrLen + 1;
            } else if (Math.random() < 1/3) {
                // Push twice (second push inside console.log returns new length)
                const secondVal = newVal + getRandomNumber(10, 1);
                const logStmt = Math.random() < 0.5
                    ? `console.log(${template.varName}.${arrKey}.push(${secondVal}));`
                    : `console.log(${template.varName}["${arrKey}"].push(${secondVal}));`;
                code = objWithArray + pushStmt + logStmt;
                currentAnswer = arrLen + 2;
            } else if (Math.random() < 1/2) {
                // Push once, then log the updated length of the array property
                const logStmt = Math.random() < 0.5
                    ? `console.log(${template.varName}.${arrKey}.length);`
                    : `console.log(${template.varName}["${arrKey}"].length);`;
                code = objWithArray + pushStmt + logStmt;
                currentAnswer = arrLen + 1;
            } else {
                // Push once, then log the object's key count (unchanged at 3)
                code = objWithArray + pushStmt + `console.log(Object.keys(${template.varName}).length);`;
                currentAnswer = 3;
            }
        } else if (Math.random() < 1/4) {
            // Update existing string property
            if (Math.random() < 1/3) {
                // Reassign strKey2 directly via dot notation
                const newVal = template.strVals2.find(v => v !== val2) || "green";
                code = baseObj +
                       `${template.varName}.${template.strKey2} = "${newVal}";\n` +
                       `console.log(${template.varName}.${template.strKey2});`;
                currentAnswer = newVal;
            } else if (Math.random() < 1/2) {
                // Concatenate strKey2 + numKey into strKey1, then log strKey1
                code = baseObj +
                       `${template.varName}.${template.strKey1} = ${template.varName}.${template.strKey2} + ${template.varName}.${template.numKey};\n` +
                       `console.log(${template.varName}.${template.strKey1});`;
                currentAnswer = val2 + numVal;
            } else {
                // Concatenate strKey2 + numKey into strKey1, then log strKey2 (unchanged)
                code = baseObj +
                       `${template.varName}.${template.strKey1} = ${template.varName}.${template.strKey2} + ${template.varName}.${template.numKey};\n` +
                       `console.log(${template.varName}.${template.strKey2});`;
                currentAnswer = val2;
            }
        } else if (Math.random() < 1/3) {
            // Update numeric property via += and bracket notation
            if (Math.random() < 1/3) {
                const addAmt = getRandomNumber(6, 1);
                code = baseObj +
                       `${template.varName}["${template.numKey}"] += ${addAmt};\n` +
                       `console.log(${template.varName}.${template.numKey});`;
                currentAnswer = numVal + addAmt;
            } else if (Math.random() < 1/2) {
                // Add "health" property, add it to numKey, then log numKey
                const healthVal = getRandomNumber(25, 5);
                code = baseObj +
                       `${template.varName}["health"] = ${healthVal};\n` +
                       `${template.varName}["${template.numKey}"] += ${template.varName}["health"];\n` +
                       `console.log(${template.varName}["${template.numKey}"]);`;
                currentAnswer = numVal + healthVal;
            } else {
                // Add "health" property, add it to numKey, then log health (unchanged)
                const healthVal = getRandomNumber(25, 5);
                code = baseObj +
                       `${template.varName}["health"] = ${healthVal};\n` +
                       `${template.varName}["${template.numKey}"] += ${template.varName}["health"];\n` +
                       `console.log(${template.varName}["health"]);`;
                currentAnswer = healthVal;
            }
        } else if (Math.random() < 1/2) {
            // Add a brand new property dynamically
            const formattedExtra = typeof template.extraVal === "string" ? `"${template.extraVal}"` : template.extraVal;

            if (Math.random() < 1/3) {
                // Add extraKey via dot notation and log its value
                code = baseObj +
                       `${template.varName}.${template.extraKey} = ${formattedExtra};\n` +
                       `console.log(${template.varName}.${template.extraKey});`;
                currentAnswer = template.extraVal;
            } else if (Math.random() < 1/2) {
                // Add extraKey using a dynamic variable key with bracket notation and log it
                code = baseObj +
                       `let ${varName} = "${template.extraKey}";\n` +
                       `${template.varName}[${varName}] = ${formattedExtra};\n` +
                       `console.log(${template.varName}.${template.extraKey});`;
                currentAnswer = template.extraVal;
            } else {
                // Dot-notation trap when adding a property via a variable name -> undefined
                code = baseObj +
                       `let ${varName} = "${template.extraKey}";\n` +
                       `${template.varName}.${varName} = ${formattedExtra};\n` +
                       `console.log(${template.varName}.${template.extraKey});`;
                currentAnswer = "undefined";
            }
        } else {
            // Delete a property
            if (Math.random() < 1/5) {
                // Delete via bracket notation and log the deleted property -> undefined
                code = baseObj +
                       `let ${varName} = "${template.strKey2}";\n` +
                       `delete ${template.varName}["${varName}"];\n` +
                       `console.log(${template.varName}.${template.strKey2});`;
                currentAnswer = val2;
            }
            else if (Math.random() < 1/4) {
                // Delete via bracket notation and log the deleted property -> undefined
                code = baseObj +
                       `let ${varName} = "${template.strKey2}";\n` +
                       `delete ${template.varName}[${varName}];\n` +
                       `console.log(${template.varName}.${template.strKey2});`;
                currentAnswer = "undefined";
            }
            else if (Math.random() < 1/3) {
                // Delete via dot notation and log the deleted property -> undefined
                code = baseObj +
                       `delete ${template.varName}.${template.strKey2};\n` +
                       `console.log(${template.varName}.${template.strKey2});`;
                currentAnswer = "undefined";
            } else if (Math.random() < 1/2) {
                // Delete via bracket notation and log Object.keys().length -> 2
                code = baseObj +
                       `let ${varName} = "${template.strKey2}";\n` +
                       `delete ${template.varName}[${varName}];\n` +
                       `console.log(Object.keys(${template.varName}).length);`;
                currentAnswer = 2;
            } else {
                // Dot-notation trap when deleting via a variable name -> original value remains
                code = baseObj +
                       `let ${varName} = "${template.strKey2}";\n` +
                       `delete ${template.varName}.${varName};\n` +
                       `console.log(${template.varName}.${template.strKey2});`;
                currentAnswer = val2;
            }
        }
    }else if (topic === "bug") {
        question = "Which line of code contains a bug (or causes an error/unexpected behavior), and why?";
        const bug = choice(bugScenarios);
        const carMake = randomCombo(carMakes);
        const carModel = randomCombo(carModels);
        const name1 = randomCombo(firstNames);
        const name2 = randomCombo(firstNames);
        const lastname1 = choice(firstNames) + "s";
        const lastname2 = choice(firstNames) + "s";
        const dogname = choice(dogNames);
        bug.answer = bug.answer.replace(/#CARMAKE#/g, carMake);
        bug.answer = bug.answer.replace(/#CARMODEL#/g, carModel);
        bug.answer = bug.answer.replace(/#FIRSTNAME1#/g, name1);
        bug.answer = bug.answer.replace(/#LASTNAME1#/g, lastname1);
        bug.answer = bug.answer.replace(/#FIRSTNAME2#/g, name2);
        bug.answer = bug.answer.replace(/#LASTNAME2#/g, lastname2);
        bug.answer = bug.answer.replace(/#DOGNAME#/g, dogname);
        for(let i=0; i< bug.lines.length; i++){
            bug.lines[i] = bug.lines[i].replace(/#CARMAKE#/g, carMake);
            bug.lines[i] = bug.lines[i].replace(/#CARMODEL#/g, carModel);
            bug.lines[i] = bug.lines[i].replace(/#FIRSTNAME1#/g, name1);
            bug.lines[i] = bug.lines[i].replace(/#LASTNAME1#/g, lastname1);
            bug.lines[i] = bug.lines[i].replace(/#FIRSTNAME2#/g, name2);
            bug.lines[i] = bug.lines[i].replace(/#LASTNAME2#/g, lastname2);
            bug.lines[i] = bug.lines[i].replace(/#DOGNAME#/g, dogname);
        }
        code = bug.lines.map((line, idx) => `${idx + 1}: ${line}`).join("\n");
        currentAnswer = bug.answer;
    }

    document.getElementById("question").innerText = question;
    document.getElementById("output").innerText = code;
    document.getElementById("answer").innerText = "";
    document.getElementById("answer").style.display = "none";
}

function randomCombo(fromList){
    const firstIndex = Math.floor(Math.random() * fromList.length);
  let secondIndex = Math.floor(Math.random() * (fromList.length - 1));
  // Shift the second index if it lands on or after the first
  if (secondIndex >= firstIndex) {
    secondIndex += 1;
  }
  return fromList[firstIndex].substring(0,fromList[firstIndex].length/2) + fromList[secondIndex].substring(fromList[firstIndex].length/2);
}

function revealAnswer() {
    const answerElement = document.getElementById("answer");
    answerElement.innerText = "Answer: " + currentAnswer;
    answerElement.style.display = "inline";
}

function getRandomNumber(max, min = 0) {
    return Math.floor(Math.random() * (max - min)) + min;
}

function choice(arr) {
    return arr[getRandomNumber(arr.length)];
}
