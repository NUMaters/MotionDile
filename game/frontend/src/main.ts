import { createApp } from 'vue';
import App from './App.vue';
import { initUILayout } from './ui-layout';

createApp(App).mount('#app');
async function startGame() {
  try {
    initUILayout();
    await import('./bootstrapGame');
  } catch (error) {
    console.error('Game startup failed', error);
    const status = document.getElementById('load-text');
    if (status) {
      status.textContent = error instanceof Error && error.message === 'WebGL2Unavailable'
        ? 'このゲームには WebGL 2 が必要です。別のブラウザで開くか、ブラウザのグラフィックアクセラレーションを有効にしてください。'
        : 'ゲームを起動できませんでした。通信状態を確認して、もう一度読み込んでください。';
    }
    document.getElementById('load-retry')?.removeAttribute('hidden');
  }
}

void startGame();
