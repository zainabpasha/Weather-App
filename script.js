const data = null;

const xhr = new XMLHttpRequest();
xhr.withCredentials = true;

xhr.addEventListener('readystatechange', function () {
	if (this.readyState === this.DONE) {
		console.log(this.responseText);
	}
});

xhr.open('GET', 'https://forecast9.p.rapidapi.com/');
xhr.setRequestHeader('x-rapidapi-key', 'ff7cba7590mshf1555d9b6dc8c03p197cccjsn3fe4457e1766');
xhr.setRequestHeader('x-rapidapi-host', 'forecast9.p.rapidapi.com');

xhr.send(data);