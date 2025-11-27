(function() {
  const letterBtn = document.getElementById('letterBtn');
  const letter = document.getElementById('letter');
  const letterModalEl = document.getElementById('letterModal');
  const letterModal = new bootstrap.Modal(letterModalEl, {});
  const brodyVideo = document.getElementById('brody-video');
  const backgroundAudio = document.getElementById('background-audio');
  const videos = document.querySelectorAll('video');

  // --- Audio Control ---

  // Start background audio on the first user interaction
  const playAudioOnInteraction = () => {
    if (backgroundAudio.paused) {
      backgroundAudio.play().catch(e => console.error("Audio playback failed:", e));
    }
    // Remove the listener after it has been triggered once
    document.body.removeEventListener('click', playAudioOnInteraction);
  };

  document.body.addEventListener('click', playAudioOnInteraction);

  // Helper function to check if any video is currently playing
  const isAnyVideoPlaying = () => {
    let isPlaying = false;
    videos.forEach(video => {
      if (!video.paused) {
        isPlaying = true;
      }
    });
    return isPlaying;
  };

  // Add event listeners to all videos to manage background audio
  videos.forEach(video => {
    // When a video starts playing, pause the background audio
    video.addEventListener('play', () => {
      if (!backgroundAudio.paused) {
        backgroundAudio.pause();
      }
    });

    // When a video is paused or ends, check if we should resume the audio
    const onVideoStop = () => {
      if (!isAnyVideoPlaying() && backgroundAudio.paused) {
        backgroundAudio.play().catch(e => console.error("Audio playback failed:", e));
      }
    };

    video.addEventListener('pause', onVideoStop);
    video.addEventListener('ended', onVideoStop);
  });


  // --- Letter Modal Logic ---
  letterBtn.addEventListener('click', function(e) {
    e.preventDefault();
    letter.classList.add('slide-up');

    setTimeout(() => {
      letterModal.show();

      try {
        brodyVideo.currentTime = 0;
        brodyVideo.play();
      } catch (e) {}
      setTimeout(() => {
        letter.classList.remove('slide-up');
      }, 800);
    }, 600);
  });

  letterModalEl.addEventListener('hidden.bs.modal', function() {
    try {
      brodyVideo.pause();
      brodyVideo.currentTime = 0;
    } catch (e) {}
  });


  // --- Smooth Scrolling ---
  document.querySelectorAll('a.nav-link[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  });

  // --- Intersection Observer for Animations ---
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  });

  document.querySelectorAll('.fade-up').forEach(el => {
    observer.observe(el);
  });

})();
