// ===========================================
// NUTRITRACK PRO - NUTRITION ENGINE
// ===========================================

const $ = id => document.getElementById(id);

const today = new Date().toLocaleDateString("en-CA");

const nutrients = [
    {key:"protein",name:"Protein",unit:"g",icon:"🥚",color:"#b39aff"},
    {key:"fiber",name:"Fibre",unit:"g",icon:"🌾",color:"#ffc17e"},
    {key:"calcium",name:"Calcium",unit:"mg",icon:"🥛",color:"#76b8ff"},
    {key:"iron",name:"Iron",unit:"mg",icon:"🥬",color:"#68d9a8"},
    {key:"vitaminC",name:"Vitamin C",unit:"mg",icon:"🍊",color:"#ffad9d"},
    {key:"vitaminA",name:"Vitamin A",unit:"µg",icon:"🥕",color:"#f3a75d"},
    {key:"vitaminB12",name:"Vitamin B12",unit:"µg",icon:"🥚",color:"#c3a0ff"},
    {key:"potassium",name:"Potassium",unit:"mg",icon:"🍌",color:"#a4d69b"}
];

// Approximate values per 100g of food.
// Actual values vary with variety, preparation and brand.

const foods = [
    {id:"egg",name:"Boiled egg",emoji:"🥚",group:"Protein foods",diet:["Eggetarian","Vegetarian","Non-vegetarian","No preference"],protein:12.6,fiber:0,calcium:56,iron:1.2,vitaminC:0,vitaminA:160,vitaminB12:1.1,potassium:126},
    {id:"paneer",name:"Paneer",emoji:"🧀",group:"Dairy",diet:["Vegetarian","Eggetarian","Non-vegetarian","No preference"],protein:18,fiber:0,calcium:200,iron:0.2,vitaminC:0,vitaminA:210,vitaminB12:0.8,potassium:138},
    {id:"milk",name:"Milk",emoji:"🥛",group:"Dairy",diet:["Vegetarian","Eggetarian","Non-vegetarian","No preference"],protein:3.3,fiber:0,calcium:120,iron:0,vitaminC:0,vitaminA:46,vitaminB12:0.5,potassium:150},
    {id:"curd",name:"Plain curd",emoji:"🥣",group:"Dairy",diet:["Vegetarian","Eggetarian","Non-vegetarian","No preference"],protein:3.5,fiber:0,calcium:121,iron:0.1,vitaminC:0,vitaminA:27,vitaminB12:0.4,potassium:155},
    {id:"dal",name:"Cooked lentils / dal",emoji:"🍲",group:"Protein foods",diet:["Vegetarian","Vegan","Eggetarian","Non-vegetarian","No preference"],protein:9,fiber:7.9,calcium:19,iron:3.3,vitaminC:1.5,vitaminA:2,vitaminB12:0,potassium:369},
    {id:"chickpea",name:"Boiled chickpeas",emoji:"🫘",group:"Protein foods",diet:["Vegetarian","Vegan","Eggetarian","Non-vegetarian","No preference"],protein:8.9,fiber:7.6,calcium:49,iron:2.9,vitaminC:1.3,vitaminA:1,vitaminB12:0,potassium:291},
    {id:"soy",name:"Cooked soybeans",emoji:"🫘",group:"Protein foods",diet:["Vegetarian","Vegan","Eggetarian","Non-vegetarian","No preference"],protein:18.2,fiber:6,calcium:102,iron:5.1,vitaminC:0,vitaminA:1,vitaminB12:0,potassium:515},
    {id:"chicken",name:"Cooked chicken breast",emoji:"🍗",group:"Protein foods",diet:["Non-vegetarian","No preference"],protein:31,fiber:0,calcium:15,iron:1,vitaminC:0,vitaminA:13,vitaminB12:0.3,potassium:256},
    {id:"rice",name:"Cooked white rice",emoji:"🍚",group:"Grains",diet:["Vegetarian","Vegan","Eggetarian","Non-vegetarian","No preference"],protein:2.7,fiber:0.4,calcium:10,iron:0.2,vitaminC:0,vitaminA:0,vitaminB12:0,potassium:35},
    {id:"roti",name:"Whole wheat roti",emoji:"🫓",group:"Grains",diet:["Vegetarian","Vegan","Eggetarian","Non-vegetarian","No preference"],protein:9,fiber:6,calcium:30,iron:3.5,vitaminC:0,vitaminA:0,vitaminB12:0,potassium:280},
    {id:"oats",name:"Oats",emoji:"🥣",group:"Grains",diet:["Vegetarian","Vegan","Eggetarian","Non-vegetarian","No preference"],protein:13.2,fiber:10.1,calcium:52,iron:4.3,vitaminC:0,vitaminA:0,vitaminB12:0,potassium:362},
    {id:"banana",name:"Banana",emoji:"🍌",group:"Fruits",diet:["Vegetarian","Vegan","Eggetarian","Non-vegetarian","No preference"],protein:1.1,fiber:2.6,calcium:5,iron:0.3,vitaminC:8.7,vitaminA:3,vitaminB12:0,potassium:358},
    {id:"orange",name:"Orange",emoji:"🍊",group:"Fruits",diet:["Vegetarian","Vegan","Eggetarian","Non-vegetarian","No preference"],protein:0.9,fiber:2.4,calcium:40,iron:0.1,vitaminC:53,vitaminA:11,vitaminB12:0,potassium:181},
    {id:"guava",name:"Guava",emoji:"🍈",group:"Fruits",diet:["Vegetarian","Vegan","Eggetarian","Non-vegetarian","No preference"],protein:2.6,fiber:5.4,calcium:18,iron:0.3,vitaminC:228,vitaminA:31,vitaminB12:0,potassium:417},
    {id:"spinach",name:"Cooked spinach",emoji:"🥬",group:"Vegetables",diet:["Vegetarian","Vegan","Eggetarian","Non-vegetarian","No preference"],protein:2.9,fiber:2.4,calcium:136,iron:3.6,vitaminC:9.8,vitaminA:524,vitaminB12:0,potassium:466},
    {id:"carrot",name:"Carrot",emoji:"🥕",group:"Vegetables",diet:["Vegetarian","Vegan","Eggetarian","Non-vegetarian","No preference"],protein:0.9,fiber:2.8,calcium:33,iron:0.3,vitaminC:5.9,vitaminA:835,vitaminB12:0,potassium:320},
    {id:"broccoli",name:"Broccoli",emoji:"🥦",group:"Vegetables",diet:["Vegetarian","Vegan","Eggetarian","Non-vegetarian","No preference"],protein:2.8,fiber:2.6,calcium:47,iron:0.7,vitaminC:89,vitaminA:31,vitaminB12:0,potassium:316},
    {id:"almond",name:"Almonds",emoji:"🥜",group:"Other",diet:["Vegetarian","Vegan","Eggetarian","Non-vegetarian","No preference"],protein:21.2,fiber:12.5,calcium:269,iron:3.7,vitaminC:0,vitaminA:0,vitaminB12:0,potassium:733},
    {id:"tofu",name:"Firm tofu",emoji:"🧊",group:"Protein foods",diet:["Vegetarian","Vegan","Eggetarian","Non-vegetarian","No preference"],protein:17.3,fiber:2.3,calcium:350,iron:5.4,vitaminC:0,vitaminA:0,vitaminB12:0,potassium:237}
];

// ===========================================
// STORAGE
// ===========================================

let profile = JSON.parse(localStorage.getItem("nutriProProfile")) || {
    name:"",
    age:"",
    height:"",
    weight:"",
    activity:"Mostly sitting",
    diet:"Vegetarian",
    allergies:""
};

let daily = JSON.parse(localStorage.getItem("nutriPro_" + today)) || {
    entries:[],
    water:0
};

let chart = null;

function saveDaily(){
    localStorage.setItem("nutriPro_" + today, JSON.stringify(daily));
}

function saveProfile(){
    localStorage.setItem("nutriProProfile", JSON.stringify(profile));
}

// ===========================================
// PROFILE
// ===========================================

function loadProfile(){
    $("name").value = profile.name;
    $("age").value = profile.age;
    $("height").value = profile.height;
    $("weight").value = profile.weight;
    $("activity").value = profile.activity;
    $("diet").value = profile.diet;
    $("allergies").value = profile.allergies;

    updateProfileUI();
}

function updateProfileUI(){
    const name = profile.name.trim() || "there";

    $("welcomeName").textContent = name;
    $("sideName").textContent = profile.name || "Your profile";
    $("avatar").textContent = profile.name
        ? profile.name.charAt(0).toUpperCase()
        : "U";
}

$("profileForm").addEventListener("submit", event => {
    event.preventDefault();

    const age = Number($("age").value);
    const height = Number($("height").value);
    const weight = Number($("weight").value);

    if (age && (age < 1 || age > 120)) {
        alert("Please enter a valid age.");
        return;
    }

    if (height && (height < 50 || height > 250)) {
        alert("Please enter a valid height.");
        return;
    }

    if (weight && (weight < 10 || weight > 300)) {
        alert("Please enter a valid weight.");
        return;
    }

    profile = {
        name:$("name").value.trim(),
        age:$("age").value,
        height:$("height").value,
        weight:$("weight").value,
        activity:$("activity").value,
        diet:$("diet").value,
        allergies:$("allergies").value.trim()
    };

    saveProfile();
    updateProfileUI();
    renderFoodOptions();
    renderSuggestions();

    alert("Profile saved successfully!");
});

// ===========================================
// FOOD DATABASE
// ===========================================

function renderFoodOptions(){
    const select = $("foodSelect");

    const options = foods.filter(food =>
        food.diet.includes(profile.diet || "Vegetarian")
    );

    select.innerHTML = options.map(food =>
        `<option value="${food.id}">${food.emoji} ${food.name}</option>`
    ).join("");

    updateFoodPreview();
}

function getSelectedFood(){
    return foods.find(food => food.id === $("foodSelect").value);
}

function calculateNutrients(food, grams){
    const result = {};

    nutrients.forEach(n => {
        result[n.key] = food[n.key] * grams / 100;
    });

    return result;
}

function updateFoodPreview(){
    const food = getSelectedFood();

    if (!food) return;

    const grams = Math.max(0, Number($("portion").value) || 0);
    const values = calculateNutrients(food, grams);

    $("foodPreview").innerHTML = `
        <strong>${escapeHTML(food.name)}</strong> · ${grams}g<br>
        Protein: ${values.protein.toFixed(1)}g ·
        Fibre: ${values.fiber.toFixed(1)}g<br>
        Calcium: ${values.calcium.toFixed(0)}mg ·
        Iron: ${values.iron.toFixed(1)}mg<br>
        Vitamin C: ${values.vitaminC.toFixed(1)}mg ·
        Vitamin A: ${values.vitaminA.toFixed(0)}µg
    `;
}

$("foodSelect").addEventListener("change", updateFoodPreview);
$("portion").addEventListener("input", updateFoodPreview);

// ===========================================
// ADD FOOD
// ===========================================

$("foodForm").addEventListener("submit", event => {
    event.preventDefault();

    const food = getSelectedFood();
    const grams = Number($("portion").value);

    if (!food || !Number.isFinite(grams) || grams < 1 || grams > 2000){
        alert("Enter a portion between 1g and 2000g.");
        return;
    }

    const values = calculateNutrients(food, grams);

    daily.entries.push({
        id:Date.now(),
        foodId:food.id,
        name:food.name,
        emoji:food.emoji,
        group:food.group,
        grams,
        meal:$("mealType").value,
        values
    });

    saveDaily();
    renderAll();

    $("portion").value = 100;
    updateFoodPreview();
});

function deleteFood(id){
    daily.entries = daily.entries.filter(item => item.id !== id);
    saveDaily();
    renderAll();
}

// ===========================================
// CALCULATE DAILY TOTALS
// ===========================================

function getTotals(){
    const totals = {};

    nutrients.forEach(n => totals[n.key] = 0);

    daily.entries.forEach(entry => {
        nutrients.forEach(n => {
            totals[n.key] += Number(entry.values[n.key]) || 0;
        });
    });

    return totals;
}

// ===========================================
// FOOD JOURNAL DISPLAY
// ===========================================

function renderFoodLog(){
    const container = $("foodLog");

    if(!daily.entries.length){
        container.innerHTML = `<p class="note">No food recorded yet. Add your first entry above.</p>`;
        return;
    }

    container.innerHTML = daily.entries.slice().reverse().map(entry => `
        <div class="food-item">
            <div>
                <strong>${entry.emoji} ${escapeHTML(entry.name)}</strong>
                <small>${entry.grams}g · ${escapeHTML(entry.meal)} · ${escapeHTML(entry.group)}</small><br>
                <small>Protein: ${entry.values.protein.toFixed(1)}g</small>
            </div>
            <button class="delete" onclick="deleteFood(${entry.id})">✕</button>
        </div>
    `).join("");
}

// ===========================================
// NUTRIENT DASHBOARD
// ===========================================

function renderNutrients(){
    const totals = getTotals();

    $("nutrientGrid").innerHTML = nutrients.map(n => `
        <div class="nutrient-card">
            <span class="nutrient-icon">${n.icon}</span>
            <small>${n.name}</small>
            <h3>${formatValue(totals[n.key])} <small>${n.unit}</small></h3>
            <p>Estimated amount logged</p>
        </div>
    `).join("");

    $("proteinTotal").textContent = totals.protein.toFixed(1);
}

function formatValue(value){
    if(value >= 1000) return value.toLocaleString("en-IN", {maximumFractionDigits:0});
    return value.toFixed(1);
}

// ===========================================
// NUTRIENT CHART
// ===========================================

function renderChart(){
    if(typeof Chart === "undefined") return;

    const totals = getTotals();

    const keys = ["protein","fiber","calcium","iron","vitaminC","vitaminA","vitaminB12","potassium"];

    if(chart) chart.destroy();

    chart = new Chart($("nutrientChart"), {
        type:"bar",
        data:{
            labels:nutrients.map(n => n.name),
            datasets:[{
                label:"Amount logged",
                data:keys.map(key => totals[key]),
                backgroundColor:nutrients.map(n => n.color),
                borderRadius:6
            }]
        },
        options:{
            responsive:true,
            maintainAspectRatio:false,
            plugins:{
                legend:{display:false},
                tooltip:{enabled:true}
            },
            scales:{
                x:{
                    ticks:{color:"#aab8cc",font:{size:10}},
                    grid:{display:false}
                },
                y:{
                    beginAtZero:true,
                    ticks:{color:"#aab8cc"},
                    grid:{color:"rgba(255,255,255,.06)"}
                }
            }
        }
    });
}

// ===========================================
// SMART FOOD SUGGESTIONS
// ===========================================

// Suggestions identify nutrients that are not well represented
// in the current food log. They do NOT diagnose deficiencies.

const nutrientSources = [
    {
        key:"protein",
        label:"Protein sources",
        foods:["dal","chickpea","soy","paneer","egg","tofu"],
        reason:"Add variety with pulses, beans, dairy, eggs or tofu."
    },
    {
        key:"fiber",
        label:"Fibre-rich foods",
        foods:["oats","chickpea","roti","banana","guava"],
        reason:"Whole grains, pulses, fruits and vegetables provide fibre."
    },
    {
        key:"calcium",
        label:"Calcium sources",
        foods:["milk","curd","paneer","tofu","spinach"],
        reason:"Consider dairy or suitable fortified alternatives and tofu."
    },
    {
        key:"iron",
        label:"Iron-containing foods",
        foods:["dal","chickpea","spinach","soy","roti"],
        reason:"Pulses and leafy greens contain iron. Vitamin C foods can help the body absorb plant-based iron."
    },
    {
        key:"vitaminC",
        label:"Vitamin C sources",
        foods:["orange","guava","broccoli"],
        reason:"Include citrus fruits, guava or vegetables such as broccoli."
    },
    {
        key:"vitaminA",
        label:"Vitamin A sources",
        foods:["carrot","spinach","egg"],
        reason:"Carrots and leafy vegetables provide carotenoids that the body can convert to vitamin A."
    },
    {
        key:"vitaminB12",
        label:"Vitamin B12 sources",
        foods:["milk","curd","egg","chicken"],
        reason:"Dairy, eggs and animal foods contain B12. Vegans can discuss reliable fortified foods or supplements with a professional."
    },
    {
        key:"potassium",
        label:"Potassium sources",
        foods:["banana","spinach","chickpea","orange"],
        reason:"Fruit, vegetables and pulses can add potassium to your meals."
    }
];

function renderSuggestions(){
    const totals = getTotals();
    const loggedGroups = new Set(daily.entries.map(e => e.group));

    const suggestions = nutrientSources.filter(source => {
        const sourceFoods = source.foods.map(id => foods.find(f => f.id === id));
        const represented = daily.entries.some(entry =>
            sourceFoods.some(food => food && food.id === entry.foodId)
        );

        return !represented;
    });

    const container = $("suggestionList");

    if(suggestions.length === 0){
        container.innerHTML = `
            <div class="panel">
                <h3>Good food variety today!</h3>
                <p class="note">Your logged foods represent a range of nutrient sources. Keep eating a varied diet.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = suggestions.map(source => {
        const options = source.foods
            .map(id => foods.find(food => food.id === id))
            .filter(food => food && food.diet.includes(profile.diet || "Vegetarian"));

        const safeOptions = options.filter(food => !isExcluded(food));

        const example = safeOptions[0];

        return `
            <div class="suggestion">
                <div class="emoji">🌱</div>
                <h3>${source.label}</h3>
                <p>${source.reason}</p>
                <small>${example ? "Try: " + escapeHTML(example.name) : "Explore suitable fortified or varied food sources."}</small>
            </div>
        `;
    }).join("");
}

function isExcluded(food){
    const terms = (profile.allergies || "")
        .toLowerCase()
        .split(/[,;]+/)
        .map(word => word.trim())
        .filter(Boolean);

    return terms.some(term =>
        term.length > 2 &&
        (food.name + " " + food.id).toLowerCase().includes(term)
    );
}

// ===========================================
// HYDRATION
// ===========================================

$("addWater").addEventListener("click", () => {
    daily.water++;
    saveDaily();
    updateDashboard();
});

$("removeWater").addEventListener("click", () => {
    if(daily.water > 0){
        daily.water--;
        saveDaily();
        updateDashboard();
    }
});

// ===========================================
// DASHBOARD
// ===========================================

function updateDashboard(){
    const totals = getTotals();

    $("proteinTotal").textContent = totals.protein.toFixed(1);
    $("foodCount").textContent = daily.entries.length;
    $("groupCount").textContent = new Set(daily.entries.map(e => e.group)).size;
    $("waterTotal").textContent = daily.water;
    $("waterBig").textContent = daily.water;
}

// ===========================================
// FITNESS AND MOVEMENT IDEAS
// ===========================================

const workouts = [
    {
        name:"Walking",
        type:"Cardio",
        level:"All levels",
        emoji:"🚶",
        description:"Comfortable outdoor or indoor walking. Adjust pace to how you feel."
    },
    {
        name:"Cycling",
        type:"Cardio",
        level:"All levels",
        emoji:"🚴",
        description:"A fun way to build cardiovascular fitness at a comfortable pace."
    },
    {
        name:"Swimming",
        type:"Cardio",
        level:"All levels",
        emoji:"🏊",
        description:"Low-impact movement. Swim in a supervised, safe environment."
    },
    {
        name:"Bodyweight squats",
        type:"Strength",
        level:"Beginner",
        emoji:"🦵",
        description:"Practice controlled movement with a comfortable range of motion."
    },
    {
        name:"Wall push-ups",
        type:"Strength",
        level:"Beginner",
        emoji:"💪",
        description:"A beginner-friendly upper-body movement using a stable wall."
    },
    {
        name:"Resistance band rows",
        type:"Strength",
        level:"Beginner",
        emoji:"🏋️",
        description:"Use a suitable resistance band and focus on controlled technique."
    },
    {
        name:"Plank practice",
        type:"Strength",
        level:"Intermediate",
        emoji:"🧘",
        description:"Practice a comfortable core-strengthening position without straining."
    },
    {
        name:"Yoga",
        type:"Flexibility",
        level:"All levels",
        emoji:"🧘",
        description:"Explore gentle mobility, balance and breathing exercises."
    },
    {
        name:"Dynamic stretching",
        type:"Flexibility",
        level:"All levels",
        emoji:"🤸",
        description:"Use gentle, controlled movements to prepare for activity."
    },
    {
        name:"Badminton",
        type:"Sports",
        level:"All levels",
        emoji:"🏸",
        description:"A social activity that combines coordination and movement."
    },
    {
        name:"Football",
        type:"Sports",
        level:"All levels",
        emoji:"⚽",
        description:"Enjoy team play, movement and coordination."
    },
    {
        name:"Basketball",
        type:"Sports",
        level:"All levels",
        emoji:"🏀",
        description:"Practice shooting, passing and movement at your own pace."
    }
];

function renderWorkout(){
    const type = $("fitnessType").value;
    const level = $("fitnessLevel").value;

    let results = workouts.filter(workout =>
        type === "Balanced" || workout.type === type
    );

    if(level === "Beginner"){
        results = results.filter(workout =>
            workout.level === "Beginner" || workout.level === "All levels"
        );
    }

    if(level === "Experienced"){
        results = results.filter(workout =>
            workout.level === "Intermediate" || workout.level === "All levels"
        );
    }

    $("workoutList").innerHTML = results.map(workout => `
        <div class="workout">
            <div class="emoji">${workout.emoji}</div>
            <h3>${workout.name}</h3>
            <p>${workout.description}</p>
            <small>${workout.type} · ${workout.level}</small>
        </div>
    `).join("");
}

$("generateWorkout").addEventListener("click", renderWorkout);

// ===========================================
// DATE AND NAVIGATION
// ===========================================

function goTo(id){
    $(id).scrollIntoView({behavior:"smooth"});
}

document.querySelectorAll(".nav").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".nav").forEach(item =>
            item.classList.remove("active")
        );
        link.classList.add("active");
    });
});

function escapeHTML(value){
    return String(value).replace(/[&<>"']/g, char => ({
        "&":"&amp;",
        "<":"&lt;",
        ">":"&gt;",
        '"':"&quot;",
        "'":"&#39;"
    })[char]);
}

// ===========================================
// MAIN RENDER FUNCTION
// ===========================================

function renderAll(){
    renderFoodLog();
    renderNutrients();
    renderSuggestions();
    updateDashboard();
    renderChart();
}

function initialize(){
    $("dateText").textContent = new Date().toLocaleDateString("en-IN",{
        weekday:"long",
        day:"numeric",
        month:"long",
        year:"numeric"
    }).toUpperCase();

    $("todayPill").textContent = today;

    loadProfile();
    renderFoodOptions();
    renderWorkout();
    renderAll();
}

initialize();