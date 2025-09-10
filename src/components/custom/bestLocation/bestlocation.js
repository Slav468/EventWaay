import './bestlocation.scss';

class Timer {
  constructor(minutes, displayElement) {
    this.totalSeconds = minutes * 60;
    this.displayElement = displayElement;
    this.intervalId = null;
    this.isRunning = false;
  }

  start() {
    if (this.isRunning) return;

    this.isRunning = true;
    this.intervalId = setInterval(() => {
      this.totalSeconds--;

      if (this.totalSeconds <= 0) {
        this.stop();
        this.updateDisplay();
        return;
      }

      this.updateDisplay();
    }, 1000);
  }

  stop() {
    clearInterval(this.intervalId);
    this.isRunning = false;
  }

  reset(minutes = 5) {
    this.stop();
    this.totalSeconds = minutes * 60;
    this.updateDisplay();
    this.displayElement.classList.remove('expiring');
  }

  updateDisplay() {
    const minutes = Math.floor(this.totalSeconds / 60);
    const seconds = this.totalSeconds % 60;

    this.displayElement.textContent = `${minutes
      .toString()
      .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

    // Меняем стиль когда осталось меньше минуты
    if (this.totalSeconds <= 60) {
      this.displayElement.classList.add('expiring');
    } else {
      this.displayElement.classList.remove('expiring');
    }
  }
}

// Инициализация таймера
const timerElement = document.getElementById('timer');
const timer = new Timer(5, timerElement);

// Запуск таймера
timer.start();
