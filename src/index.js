import './styles.scss';

function changeBg(background) {
    const el = document.querySelector('.bg');
    el.classList.remove('winter', 'summer', 'rainy');
    el.classList.add(background);
}

function onClickWeather(weather, audio) {
    changeBg(weather);

    if (currentAudio && currentAudio !== audio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }

    audio.paused ? audio.play() : audio.pause();
    currentAudio = audio;
}

function setVolume() {
    if (currentAudio) {
        currentAudio.volume = Number(volume.value) / 100;
    }
}

let currentAudio = null;
const volume = document.getElementById('volume');
volume?.addEventListener('input', setVolume);

document.querySelectorAll('.weather-btn').forEach(button => {
    const weather = button.dataset.weather;
    const audio = document.getElementById(`${weather}-sound`);
    button.addEventListener('click', () => onClickWeather(weather, audio));
});

