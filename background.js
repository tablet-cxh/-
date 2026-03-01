window.onload = function(){
	var backgroundImageUrls = [
		"image/background1.jpg",
	    "image/background2.jpg",
		"image/background3.jpg",
		"image/background4.jpg",
		"image/background5.jpg",
		"image/background6.jpg",
		"image/background7.jpg",
		"image/background8.jpg",
		"image/background9.jpg",
		"image/background10.jpg"
	];
	var randomIndex = Math.floor(Math.random() * backgroundImageUrls.length);

	var container = document.querySelector('body');
	container.style.backgroundImage = "url('" + backgroundImageUrls[randomIndex] + "')";
};
