let battle_text = document.getElementById("battle-text")
let vs_text = document.getElementById("vs-text")
let player_vs_image = document.getElementById("player-vs-image")
let cpu_vs_image = document.getElementById("cpu-vs-image")
let cpu_choice = document.getElementById("cpu-choice")
let result_message = document.getElementById("result-message")

function game_logic(event) {
	let id = event.currentTarget.id;
	let player_element = "fire"
	let cpu_element = "grass"
	let result = "draw"

	//PLAYER CHOICE LOGIC
	if (id == "player-fire-image") {
		player_element = "fire"
		player_vs_image.src = "images/fire.png"
	}
	else if (id == "player-water-image") {
		player_element = "water"
		player_vs_image.src = "images/water.png"
	}
	else {
		player_element = "grass"
		player_vs_image.src = "images/grass.png"
	}

	//CPU CHOICE LOGIC
	cpu_element_number = Math.floor(Math.random() * 3);
	if (cpu_element_number == 0){
		cpu_element = "fire"
		cpu_choice.src = "images/fire.png"
		cpu_vs_image.src = "images/fire.png"
	}
	else if (cpu_element_number == 1){
		cpu_element = "water"
		cpu_choice.src = "images/water.png"
		cpu_vs_image.src = "images/water.png"
	}
	else {
		cpu_element = "grass"
		cpu_choice.src = "images/grass.png"
		cpu_vs_image.src = "images/grass.png"
	}
	cpu_choice.style.display = "flex"

	//ELEMENT COMPARISON LOGIC
	if (player_element == "fire"){
		if (cpu_element == "fire"){
			result = 'draw'
		}
		else if (cpu_element == "water"){
			result = 'lose'
		}
		else {
			result = 'win'
		}
	}
	else if (player_element == "water"){
		if (cpu_element == "fire"){
			result = 'win'
		}
		else if (cpu_element == "water"){
			result = 'draw'
		}
		else {
			result = 'lose'
		}
	}
	else {
		if (cpu_element == "fire"){
			result = 'lose'
		}
		else if (cpu_element == "water"){
			result = 'win'
		}
		else {
			result = 'draw'
		}}
	
	//RESULTS
	if (result == 'win'){
		result_message.innerHTML = 'CONGRATULATIONS, <span style="color: rgb(44, 102, 160)">YOU WON</span>!';
	}
	else if (result == 'lose'){
		result_message.innerHTML = 'TOO BAD, <span style="color: rgb(160, 44, 44)">YOU LOST</span>!';
	}
	else {
		result_message.innerHTML = 'SAME ELEMENTS, <span style="color: rgb(44, 160, 63);">IT\'S A TIE</span>!';
	}

	//SHOW RESULTS TEXT
	player_vs_image.style.display = "flex"
	cpu_vs_image.style.display = "flex"
	battle_text.style.display = "flex"
	vs_text.style.display = "flex"
}

document.querySelectorAll(".player-choice").forEach(imagem => {
	imagem.addEventListener("click", game_logic);
});