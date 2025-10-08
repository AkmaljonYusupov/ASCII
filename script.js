document.addEventListener('keydown', event => {
	const key = event.key
	const asciiCode = event.keyCode || event.which
	const output = document.getElementById('output')
	output.textContent = `Tugma: ${key} | ASCII Kod: ${asciiCode}`
})
