const freelancingAds = [
	{
		id: 1,
		topic: "Web Development",
		image: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=600&auto=format&fit=crop&q=60",
		quotes: [
			"Code your own freedom. Build a tech career on your own terms.",
			"Turn coffee into code, and code into a thriving global business.",
		],
		buttonText: "Learn More",
	},
	{
		id: 2,
		topic: "Graphic Design",
		image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&auto=format&fit=crop&q=60",

		quotes: [
			"Don't just look for inspiration create it and get paid for it.",
			"Your creativity is your currency. Design a life you don't need a vacation from.",
		],
		buttonText: "Learn More",
	},
	{
		id: 3,
		topic: "Content Creation",
		image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&auto=format&fit=crop&q=60",
		quotes: [
			"Words have power. Use yours to build brands and buy your independence.",
			"Work from anywhere in the world, one compelling story at a time.",
		],
		buttonText: "Learn More",
	},
	{
		id: 4,
		topic: "Digital Marketing",
		image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=60",
		quotes: [
			"Master the algorithms, command the market, and work on your own schedule.",
			"Help businesses scale while you scale your own personal freedom.",
		],
		buttonText: "Learn More",
	},
	{
		id: 5,
		topic: "UI/UX Design",
		image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600&auto=format&fit=crop&q=60",
		quotes: [
			"Shape how the world interacts with technology from the comfort of your couch.",
			"Great experiences don't happen by accident. Design them, freelance them, love them.",
		],
		buttonText: "Learn More",
	},
	{
		id: 6,
		topic: "Video Editing & Animation",
		image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&auto=format&fit=crop&q=60",
		quotes: [
			"Bring stories to life. Frame your future on your own timeline.",
			"Every cut, every effect, every frame—built by you, owned by you.",
		],
		buttonText: "Learn More",
	},
	{
		id: 7,
		topic: "SEO & Growth Hacking",
		image: "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=600&auto=format&fit=crop&q=60",
		quotes: [
			"Rank at the top of search results while you live at the top of your game.",
			"Drive traffic, scale businesses, and engineer your own digital freedom.",
		],
		buttonText: "Learn More",
	},
	{
		id: 8,
		topic: "Data Science & Analytics",
		image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=60",
		quotes: [
			"Predict trends, find the insights, and command premium freelance rates.",
			"Turn raw data into business gold—entirely on your own schedule.",
		],
		buttonText: "Learn More",
	},
	{
		id: 9,
		topic: "Social Media Management",
		image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&auto=format&fit=crop&q=60",
		quotes: [
			"Monetize the scroll. Build buzzing communities from anywhere in the world.",
			"Turn your passion for social media into a high-paying freelance empire.",
		],
		buttonText: "Learn More",
	},
	{
		id: 10,
		topic: "Cybersecurity Consulting",
		image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&auto=format&fit=crop&q=60",
		quotes: [
			"Protect digital assets globally. Your elite skills, your business rules.",
			"Be the shield businesses need, and name your price in the freelancing market.",
		],
		buttonText: "Learn More",
	},
];
let sum = "";
freelancingAds.forEach(function (card) {
	sum += `<div class="card1">
        <img src="${card.image}" alt="" height="80px" width="220px" />
        <div class="card1-content">
          <h6>${card.topic}</h6>
          <p>${card.quotes[0]}</p>
          <a href="#">${card.buttonText}</a>
        </div>
      </div>`;
});
// let main = document.querySelector("main");
let servicePage = document.querySelector("#service-page");
servicePage.innerHTML = sum;
let service = document.querySelector("#SERVICES");
// service.addEventListener("click", function () {
// 	service.style.display = 'block';
// 	service.style.scale = "0.9";
//     main.style.display = 'none';
// });
