//generates data from this js file instead of hard coding on HTML file
const skills =[
    {
        id:1,
        title: "Guitar Lessons",
        teacher: "Alex M.",
        category: "Music",
        price: 125,
        rating: 4.8,
        distance:2
    },
    {
        id:2,
        title: "Pottery Workshop",
        teacher: "Studio Clay",
        category: "Art",
        price: 140,
        rating: 4.6,
        distance: 5
    },
    {
        id:3,
        title: "Softsys Tech",
        teacher: "Tyrese M.",
        category: "Tech",
        price: 220,
        rating: 4,
        distance: 10
    },
    {
        id:4,
        title: "WorkIt Fitness",
        teacher: "Busi",
        category: "Fitness",
        price: 200,
        rating: 4.5,
        distance: 16
    },
    {
        id:5,
        title: "Dijong tse monante",
        teacher: "Monate Chef",
        category: "Cooking",
        price: 140,
        rating: 4,
        distance: 2
    },
    {
        id:6,
        title: "Pottery Workshop",
        teacher: "Studio Clay",
        category: "Art",
        price: 40,
        rating: 4.6,
        distance: 5
    },
    {
        id:7,
        title: "Easy Manderin",
        teacher: "Tommy Him",
        category: "Languages",
        price: 340,
        rating: 5,
        distance: 30
    },
    {
        id:8,
        title: "Maths Easy",
        teacher: "Tumi L.",
        category: "Tutoring",
        price: 100,
        rating: 4.6,
        distance: 3
    },
];

//Rendering skills dynamically 
const container = document.getElementById(`skills`);
skills.foreach( skill =>{
    const card = document.createElement("div");
    card.className = "skill-card";

    card.innerHTML = `
    <h3>${skill.title}</h3>
    <p>by ${skill.teacher}</p>
    <p>*${skill.rating}.${skill.distance}km away</p>
    <p>R${skill.price}</p>
    <button onclick = "openSkill(${skill.id})">View</button>`;

    container.appendChild(card);
});