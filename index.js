if (window.autoScrollInterval) {
    clearInterval(window.autoScrollInterval);
    window.autoScrollInterval = null;
    console.log("Auto-scroll stopped.");
} else {
    const scrollStep = 2;
    const intervalTime = 15;
    const pauseTime = 2000;
    let scrollingDown = true;
    let isPaused = false;

    window.autoScrollInterval = setInterval(() => {
        if (isPaused) return;

        if (scrollingDown) {
            window.scrollBy(0, scrollStep);
            
            const isAtBottom = (window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 2;
            
            if (isAtBottom) {
              isPaused = true;
              setTimeout(() => {
                  scrollingDown = false;
                  isPaused = false;
              }, pauseTime);
            }
        } else {
            window.scrollBy(0, -scrollStep);
            
            if (window.scrollY <= 0) {
                isPaused = true;
                setTimeout(() => {
                    scrollingDown = true;
                    isPaused = false;
                }, pauseTime);
            }
        }
    }, intervalTime);
    
    console.log("Auto-scroll started");
}