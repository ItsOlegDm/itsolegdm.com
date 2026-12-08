let currency = {};
document.addEventListener('DOMContentLoaded', () => {
    $(document).on("change", ".radioinput", function () {
        if ($('input[name="paymentType"]:checked').val() == "mono") {
            // Do something...
            $('#userdon').prop('disabled', true);
            $('.select__toggle').attr('data-select', 'none');
            $('.select__toggle').css("background-color", "#383838");
            currency.value = 'UAH';
        } else {
            $('#userdon').prop('disabled', false);
            $('.select__toggle').attr('data-select', 'toggle');
            $('.select__toggle').css("background-color", "#232324");
        };
    });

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