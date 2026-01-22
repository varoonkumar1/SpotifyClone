function scrollArrow() {
    const container = document.getElementById('cards');
    const scrollammount = 900;
    const leftarrow = document.getElementsByClassName('arrow left')[0];
    const rightarrow = document.getElementsByClassName('arrow right')[0];

    leftarrow.addEventListener('click', () => {
        container.scrollBy({ left: -scrollammount, behavior: 'smooth' });
    });

    rightarrow.addEventListener('click', () => {
        container.scrollBy({ left: scrollammount, behavior: 'smooth' });
    });

    function updateArrows() {
        const maxScroll = container.scrollWidth - container.clientWidth;
        // container.scrollWidth -- Total width of all content inside the container, including the part you cannot see.
        // container.clientWidth -- Visible width of the container (what’s currently on screen).

        if (maxScroll <= 0) {
            leftarrow.style.display = 'none';
            rightarrow.style.display = 'none';
            return;
        }

        if (container.scrollLeft <= 0) {
            leftarrow.style.display = 'none';
        }
        else {
            leftarrow.style.display = 'flex';
        }
        if (container.scrollLeft >= maxScroll - 1) {
            rightarrow.style.display = 'none';
        }
        else {
            rightarrow.style.display = 'flex';
        }
    }

    container.addEventListener('scroll', updateArrows);
    window.addEventListener('resize', updateArrows);
    window.addEventListener('load', updateArrows);
}

async function getSongs() {
    // let response = await fetch('/songs/');
    // let rtext = await response.text();
    // let div = document.createElement('div');
    // div.innerHTML = rtext;
    // let as = div.getElementsByClassName('name');
    // for (let a of as) {
    //     if (a.innerText != '..') {
    //         songNames.push(a.innerText);
    //     }
    // }
    songNames = ['Angry_(mood)', 'Bright_(mood)', 'Chill_(mood)', 'cs', 'Dark_(mood)', 'Diljit', 'Funky_(mood)', 'Jazz_(mood)', 'karan%20aujla', 'Love_(mood)', 'ncs', 'Uplifting_(mood)'];
    
    return songNames;
}

async function puttingCardsInContainer(songs) {
    const container = document.getElementById('cards');
    let cards = document.getElementById('cards');
    for (let i = 0; i < songs.length; i++) {
        let response = await fetch(`songs/${songs[i]}/info.json`);
        let ob = await response.json();

        let card = document.createElement('div');
        card.className = 'card round';
        card.innerHTML = ` <div class="ImgPlayButton" style="position: relative;">
                                <div class="play" data-song="${songs[i]}">
                                    <img style="width: 18px; position: relative; left: 1px;"
                                        src="img/playSpotify.svg" alt="">
                                </div>
                                <img src="songs/${songs[i]}/cover.jpg" alt="">
                            </div>
                            <p>${ob.title}</p>
                            <p>${ob.description}</p> `;
        cards.appendChild(card);
    }
}

async function main() {
    scrollArrow();
    let songNames = await getSongs();
    await puttingCardsInContainer(songNames);

    var myAudio = new Audio(`songs/Angry_(mood)/cover.mp3`);

    changeSong(myAudio);
    playButtonClick(myAudio);

    hamburgerClick();
    volumeControl(myAudio);
    prevAndNext(songNames, myAudio);

    mediaPlayer(myAudio);
}
main();



function playPause(audio, button) {
    let playButtonLength = document.getElementsByClassName('play').length;
    let playbutton = document.getElementsByClassName('play')[playButtonLength - 1];
    let Time = 0;

    if (audio.paused && button.querySelector('img').src.includes("playSpotify.svg")) {
        button.querySelector('img').src = "img/pause.svg";
        songTime(audio);
        if (playbutton !== button) {
            playbutton.querySelector('img').src = "img/pause.svg";
            document.getElementsByClassName('playbtn')[0].querySelector('img').src = "img/pause.svg";
        }

        audio.play();
    } else {
        button.querySelector('img').src = "img/playSpotify.svg";
        if (playbutton !== button) {
            playbutton.querySelector('img').src = "img/playSpotify.svg";
            document.getElementsByClassName('playbtn')[0].querySelector('img').src = "img/playSpotify.svg";
        }

        // audio.addEventListener('pause', () => {
        //     if (audio.src) {
        //         localStorage.setItem("currentSong", audio.currentTime);
        //     }
        // });

        audio.pause();
    }
}

function changeSong(currentAudio) {
    let playbuttons = document.getElementById('cards');

    playbuttons.addEventListener('click', (event) => {

        let playButtons = document.getElementsByClassName('play');

        for (let i = 0; i < playButtons.length - 1; i++) {
            if (playButtons[i].getAttribute('data-song') == event.target.getAttribute('data-song')) {
                continue;
            }
            if (playButtons[i].getAttribute('data-song') == event.target.parentElement.getAttribute('data-song')) {
                continue;
            }
            playButtons[i].querySelector('img').src = "img/playSpotify.svg";
        }

        let songName = '';
        if (event.target.classList.contains('play')) {
            songName = event.target.getAttribute('data-song');
            currentAudio.src = `songs/${songName}/cover.mp3`;
            changeImage(songName);
            playPause(currentAudio, event.target.closest('.play'));
        }
        else if (event.target.parentElement.classList.contains('play')) {
            songName = event.target.parentElement.getAttribute('data-song');
            currentAudio.src = `songs/${songName}/cover.mp3`;
            changeImage(songName);
            playPause(currentAudio, event.target.closest('.play'));
        }
    });

}

function playButtonClick(audio) {
    let playButtons = document.getElementsByClassName('play');
    let playbutton = playButtons[playButtons.length - 1];
    let playbutton2 = document.getElementsByClassName('playbtn')[0];

    playbutton.addEventListener('click', () => {

        for (let i = 0; i < playButtons.length; i++) {
            if (playButtons[i].getAttribute('data-song') == audio.src.split('/').slice(-2, -1)[0]) {

                if (audio.paused && playButtons[i].querySelector('img').src.includes("playSpotify.svg")) {
                    playButtons[i].querySelector('img').src = "img/pause.svg";

                } else {
                    playButtons[i].querySelector('img').src = "img/playSpotify.svg";

                }
                break;
            }
        }
        if (audio.paused) {
            playbutton2.querySelector('img').src = "img/pause.svg";
        }
        else {
            playbutton2.querySelector('img').src = "img/playSpotify.svg";
        }

        playPause(audio, playbutton);
    });
    document.addEventListener('keydown', (event) => {
        if (event.code === 'Space') {
            for (let i = 0; i < playButtons.length; i++) {
                if (playButtons[i].getAttribute('data-song') == audio.src.split('/').slice(-2, -1)[0]) {

                    if (audio.paused && playButtons[i].querySelector('img').src.includes("playSpotify.svg")) {
                        playButtons[i].querySelector('img').src = "img/pause.svg";
                    } else {
                        playButtons[i].querySelector('img').src = "img/playSpotify.svg";
                    }
                    break;
                }
            }
            if (audio.paused) {
                playbutton2.querySelector('img').src = "img/pause.svg";
            }
            else {
                playbutton2.querySelector('img').src = "img/playSpotify.svg";
            }
            playPause(audio, playbutton);
        }
    });
}

async function changeImage(songName) {
    let song = document.getElementsByClassName('playbar')[0].getElementsByClassName('song')[0];
    let img = song.getElementsByTagName('img')[0];
    let songTitle = song.getElementsByTagName('p')[0];
    let songDesc = song.getElementsByTagName('p')[1];

    let song2 = document.getElementsByClassName('full')[0].getElementsByClassName('song')[0];
    let img2 = song2.getElementsByTagName('img')[0];
    let songTitle2 = song2.parentElement.getElementsByTagName('p')[0];
    let songDesc2 = song2.parentElement.getElementsByTagName('p')[1];

    let response = await fetch(`songs/${songName}/info.json`);
    let ob = await response.json();

    img.src = `songs/${songName}/cover.jpg`;
    songTitle.textContent = ob.title;
    songDesc.textContent = ob.description;

    img2.src = `songs/${songName}/cover.jpg`;
    songTitle2.textContent = ob.title;
    songDesc2.textContent = ob.description;
}

function songTime(audio) {
    audio.addEventListener('timeupdate', () => {

        formatCurTime = formatTime(audio.currentTime);
        formatDurTime = formatTime(audio.duration);

        let curTime = document.getElementsByClassName('currentTime')[0];
        let durTime = document.getElementsByClassName('totalTime')[0];

        let curTime2 = document.getElementsByClassName('currentTime')[1];
        let durTime2 = document.getElementsByClassName('totalTime')[1];

        if (!isNaN(audio.duration)) {
            curTime.textContent = formatCurTime;
            durTime.textContent = formatDurTime;

            curTime2.textContent = formatCurTime;
            durTime2.textContent = formatDurTime;
        }

        document.getElementsByClassName('circle')[0].style.left = (((audio.currentTime / audio.duration) * 99)) + '%';
        document.getElementsByClassName('fillbar')[0].style.width = (audio.currentTime / audio.duration) * 100 + '%';
        document.querySelector('.hiddenbar .fillbar').style.width = (audio.currentTime / audio.duration) * 100 + '%';

        document.getElementsByClassName('circle')[2].style.left = (((audio.currentTime / audio.duration) * 99)) + '%';
        document.getElementsByClassName('fillbar')[3].style.width = (audio.currentTime / audio.duration) * 100 + '%';

        let songBar = document.querySelector('.playbar .songbar .upperbar')
        let songbar2 = document.getElementsByClassName('upperbar')[2];

        function seek(e, bar) {
            const rect = bar.getBoundingClientRect();

            // absolute mouse position
            let x = e.clientX - rect.left;

            // clamp inside bar
            x = Math.max(0, Math.min(x, rect.width));

            const percent = x / rect.width;
            audio.currentTime = percent * audio.duration;
        }
        songBar.addEventListener('click', (e) => {
            seek(e, songBar);
        });

        songbar2.addEventListener('click', (e) => {
            seek(e, songbar2);
        });

    });
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function hamburgerClick() {
    const hamburger = document.getElementsByClassName('hamburger')[0];
    const Leftmenu = document.getElementsByClassName('left')[0];

    hamburger.addEventListener('click', () => {
        Leftmenu.style.left = '0%';

    });

    closeBtn = document.getElementsByClassName('close')[0];
    closeBtn.addEventListener('click', () => {
        Leftmenu.style.left = '-100%';
    });

}

function volumeControl(audio) {

    let volBar = document.querySelector('.volume .upperbar')
    let volbar2 = document.getElementsByClassName('upperbar')[3]
    let volumeIcon = document.querySelector('.volume img');
    let volumeIcon2 = document.getElementsByClassName('volume')[1].getElementsByTagName('img')[0];


    function setVolume(e, bar, Icon) {
        if (audio.muted) {
            audio.muted = false;
            Icon.src = "img/volume.svg";
        }

        const rect = bar.getBoundingClientRect();

        // absolute mouse position
        let x = e.clientX - rect.left;

        // clamp inside bar
        x = Math.max(0, Math.min(x, rect.width));

        const percent = x / rect.width;
        audio.volume = percent;

        document.querySelector('.volbar .circle').style.left = (((audio.volume / 1) * 91)) + '%';
        document.querySelector('.volbar .fillbar').style.width = (audio.volume / 1) * 100 + '%';

        document.getElementsByClassName('volbar')[1].getElementsByClassName('circle')[0].style.left = (((audio.volume / 1) * 91)) + '%';
        document.getElementsByClassName('volbar')[1].getElementsByClassName('fillbar')[0].style.width = (audio.volume / 1) * 100 + '%';
    }

    volBar.addEventListener('click', (e) => {
        setVolume(e, volBar, volumeIcon);

    });

    volbar2.addEventListener('click', (e) => {
        setVolume(e, volbar2, volumeIcon2);
    });


    volumeIcon.addEventListener('click', () => {
        if (audio.muted) {
            audio.muted = false;
            volumeIcon.src = "img/volume.svg";
        } else {
            audio.muted = true;
            volumeIcon.src = "img/mute.svg";
        }
    });
    volumeIcon2.addEventListener('click', () => {
        if (audio.muted) {
            audio.muted = false;
            volumeIcon2.src = "img/volume.svg";
        } else {
            audio.muted = true;
            volumeIcon2.src = "img/mute.svg";
        }
    });
}

function prevAndNext(songs, audio) {
    const prevButton = document.getElementById('prev');
    const nextButton = document.getElementById('next');
    const prevButton2 = document.getElementById('prev2');
    const nextButton2 = document.getElementById('next2');

    prevButton.addEventListener('click', (e) => {
        setPrevNext(e)
    });
    prevButton2.addEventListener('click', (e) => {
        setPrevNext(e)
    });

    nextButton.addEventListener('click', (e) => {
        setPrevNext(e)
    });
    nextButton2.addEventListener('click', (e) => {
        setPrevNext(e)
    });


    function setPrevNext(e) {
        let currentSong = audio.src.split('/').slice(-2, -1)[0].replace('%20', ' ');
        let currentIndex = songs.indexOf(currentSong);
        let pNIndex;

        if (e.target === prevButton.getElementsByTagName('svg')[0] || e.target === prevButton.getElementsByTagName('svg')[0].getElementsByTagName('path')[0] || e.target === prevButton2.getElementsByTagName('svg')[0] || e.target === prevButton2.getElementsByTagName('svg')[0].getElementsByTagName('path')[0]) {
            pNIndex = (currentIndex - 1 + songs.length) % songs.length;
        }
        else {
            pNIndex = (currentIndex + 1) % songs.length;
        }

        audio.src = `songs/${songs[pNIndex]}/cover.mp3`;

        let playButtons = document.getElementsByClassName('play');

        for (let i = 0; i < playButtons.length - 1; i++) {
            if (playButtons[i].getAttribute('data-song') == songs[pNIndex]) {
                playButtons[i].querySelector('img').src = "img/pause.svg";
                continue;
            }
            playButtons[i].querySelector('img').src = "img/playSpotify.svg";
        }

        changeImage(songs[pNIndex]);
        audio.play();
        songTime(audio);

        let playbutton = document.getElementsByClassName('play')[playButtons.length - 1];
        playbutton.querySelector('img').src = "img/pause.svg";

        let playbutton2 = document.getElementsByClassName('playbtn')[0];
        playbutton2.querySelector('img').src = "img/pause.svg";
    }
}

function mediaPlayer(audio) {
    let playbar = document.getElementsByClassName('playbar')[0];
    let song = document.getElementsByClassName('song')[0];
    let playMenu = document.getElementsByClassName('full')[0];
    let inside = document.getElementsByClassName('inside')[0];

    song.addEventListener('click', () => {
        if (window.innerWidth <= 650) {
            document.querySelector('.right').style.display = "none";
            playbar.style.display = "none";
            playMenu.classList.add('show');
            inside.classList.add('showinside');
        }
    });

    let downArrow = playMenu.getElementsByClassName('down')[0];

    downArrow.addEventListener('click', (e) => {
        setTimeout(() => {
            document.querySelector('.right').style.display = "block";
            playbar.style.display = "flex";
        }, 200);
        playMenu.classList.remove('show');
        inside.classList.remove('showinside');
    });


    let playbutton = playMenu.getElementsByClassName('playbtn')[0];
    let playButtons = document.getElementsByClassName('play');

    playbutton.addEventListener('click', () => {

        for (let i = 0; i < playButtons.length - 1; i++) {
            if (playButtons[i].getAttribute('data-song') == audio.src.split('/').slice(-2, -1)[0]) {

                if (audio.paused && playButtons[i].querySelector('img').src.includes("playSpotify.svg")) {
                    playButtons[i].querySelector('img').src = "img/pause.svg";

                } else {
                    playButtons[i].querySelector('img').src = "img/playSpotify.svg";

                }
                break;
            }
        }

        playPause(audio, playbutton);
        songTime(audio);
    });

}