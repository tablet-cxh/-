let write = () =>{
	if(words.length>0){
		let span = document.createElement("span")
		let del = words.shift()
		let opc = 0
		span.innerHTML = del
		main.appendChild(span)
		let fade = setInterval(() =>{
			opc++
			span.style.opacity = opc/10
			span.style.color = "transparent"
			span.style.textShadow = "0 0 5px #57606f,0 0 10px #57606f,0 0 4px #57606f,0 0 12px #ffa502"
			span.style.filter = 'blur(${(10/opc-1)}px)'
			if(opc>=10){
				clearInterval(fade)
				span.style.color = "#2f3542"
			}
		},50)
	}
}