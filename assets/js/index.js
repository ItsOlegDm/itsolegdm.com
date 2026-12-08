let currency = {};
document.addEventListener('DOMContentLoaded', () => {
    let url = 'https://lastfm-last-played.biancarosa.com.br/itsolegdm/latest-song';
    let songname = document.querySelector('#songname');
    let song = document.querySelector('#song');
    
    fetch(url)
        .then(function (response) {
            return response.json();
        })
        .then(function (json) {
            song.style.display = "flex";
            songname.innerHTML = '<span id="song_lt">Listening to</span> ' + json['track']['artist']['#text'] + ' - ' + json['track']['name'];
            songname.href = json['track']['url']
        })
        .catch(function (error) {
            song.innerHTML = 'Error loading song: ' + error.message;
        });
})