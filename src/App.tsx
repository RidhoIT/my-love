import React, { useState, useEffect, useRef } from 'react';

const App: React.FC = () => {
  const [birthdate, setBirthdate] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [showLoveWords, setShowLoveWords] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const loveMessages = [
    "Sayang, kamu tau nggak? Setiap kali aku bangun pagi, hal pertama yang aku pikirkan adalah wajahmu. Kamu itu bukan cuma seseorang yang aku cintai, tapi kamu adalah rumah tempat hatiku merasa paling tenang. Terima kasih sudah menjadi alasan terbaikku untuk percaya bahwa cinta yang tulus itu nyata.",

    "Aku nggak akan pernah bosan bilang kalau kamu itu istimewa. Bukan karena kamu sempurna, tapi karena kamu punya cara unik untuk membuat segala sesuatu terasa lebih bermakna. Senyummu bisa mengubah hari terburukku jadi hari yang indah, dan pelukanmu adalah tempat paling aman di dunia ini.",

    "Kalau ada yang tanya apa definisi bahagia menurutku, jawabannya sederhana: kamu. Kamu yang ketawa sampai mata menyipit, kamu yang ngambek lucu, kamu yang selalu mendukungku bahkan ketika aku meragukan diriku sendiri. Bersamamu, aku belajar bahwa cinta sejati itu bukan tentang menemukan orang yang sempurna, tapi tentang melihat seseorang dengan sempurna.",

    "Sayang, aku mau kamu tahu kalau setiap detik bersamamu adalah anugerah yang nggak pernah aku anggap remeh. Kamu mengajariku arti keikhlasan, kesabaran, dan cinta yang tanpa syarat. Di mata orang lain mungkin kita biasa aja, tapi bagiku, kita adalah kisah cinta terindah yang pernah ada.",

    "Hari-hari tanpamu terasa seperti langit tanpa bintang - gelap dan hampa. Tapi bersamamu, hidup ini terasa seperti taman bunga yang selalu mekar, penuh warna dan kehangatan. Aku bersyukur Tuhan mempertemukan kita, karena cinta kita adalah mukjizat kecil yang membuat segalanya jadi bermakna.",

    "Kamu tau nggak kenapa aku selalu bilang 'aku cinta kamu' setiap hari? Bukan karena kebiasaan, tapi karena perasaan ini terus tumbuh dan nggak pernah berhenti mengejutkanku. Setiap hari aku menemukan alasan baru untuk jatuh cinta lagi sama kamu. Kamu adalah keajaiban yang Tuhan kirim untukku.",

    "Kalau nanti kita sudah tua dan rambut kita memutih, aku yakin aku akan tetap jatuh cinta sama cara kamu tertawa, sama cara kamu peduli, sama cara kamu mencintaiku tanpa syarat. Karena cinta sejati itu nggak pernah menua, dia malah semakin indah seiring berjalannya waktu.",

    "Fathisyahany Ediandra, kamu adalah jawaban dari semua doa yang pernah aku panjatkan. Kamu adalah bukti bahwa Tuhan begitu menyayangiku sampai Dia memberikan yang terbaik untukku. Aku berjanji akan selalu melindungi, menghargai, dan mencintaimu dengan segenap hatiku sampai napas terakhirku."
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.volume = 0.3;
        audioRef.current.play().then(() => {
          setIsMusicPlaying(true);
        }).catch(e => {
          console.log('Autoplay prevented by browser');
        });
      }
    }, 1000);

    const petalInterval = setInterval(() => {
      createPetal();
    }, 300);

    const heartInterval = setInterval(() => {
      createHeart();
    }, 2000);

    const butterflyInterval = setInterval(() => {
      createButterfly();
    }, 10000);

    for (let i = 0; i < 30; i++) {
      setTimeout(() => createPetal(), i * 300);
    }
    for (let i = 0; i < 5; i++) {
      setTimeout(() => createButterfly(), i * 1000);
    }
    for (let i = 0; i < 10; i++) {
      setTimeout(() => createHeart(), i * 500);
    }

    return () => {
      clearTimeout(timer);
      clearInterval(petalInterval);
      clearInterval(heartInterval);
      clearInterval(butterflyInterval);
    };
  }, []);

  const createPetal = () => {
    const petal = document.createElement('div');
    petal.className = 'petal';

    const startPosition = Math.random() * window.innerWidth;
    petal.style.left = `${startPosition}px`;
    petal.style.top = '-50px';

    const duration = Math.random() * 5 + 5;
    petal.style.animationDuration = `${duration}s`;

    const size = Math.random() * 10 + 10;
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;

    const swayDuration = Math.random() * 3 + 2;
    petal.style.animation = `fall ${duration}s linear, sway ${swayDuration}s ease-in-out infinite`;

    document.body.appendChild(petal);

    setTimeout(() => {
      petal.remove();
    }, duration * 1000);
  };

  const createButterfly = () => {
    const butterfly = document.createElement('div');
    butterfly.className = 'butterfly';

    const startPositionX = Math.random() * window.innerWidth;
    const startPositionY = Math.random() * window.innerHeight;
    butterfly.style.left = `${startPositionX}px`;
    butterfly.style.top = `${startPositionY}px`;

    const duration = Math.random() * 10 + 10;
    butterfly.style.animationDuration = `${duration}s`;

    document.body.appendChild(butterfly);

    setTimeout(() => {
      butterfly.remove();
    }, duration * 1000);
  };

  const createHeart = () => {
    const heart = document.createElement('div');
    heart.className = 'heart';

    const positionX = Math.random() * window.innerWidth;
    const positionY = Math.random() * window.innerHeight;
    heart.style.left = `${positionX}px`;
    heart.style.top = `${positionY}px`;

    const duration = Math.random() * 3 + 3;
    heart.style.animationDuration = `${duration}s`;

    const size = Math.random() * 10 + 15;
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, duration * 1000);
  };

  const createSparkle = (x: number, y: number) => {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = `${x}px`;
    sparkle.style.top = `${y}px`;

    document.body.appendChild(sparkle);

    setTimeout(() => {
      sparkle.remove();
    }, 1500);
  };

  const handleMusicToggle = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
        setIsMusicPlaying(false);
      } else {
        audioRef.current.play();
        setIsMusicPlaying(true);
      }
    }
  };

  const handleCheck = () => {
    const targetDate = '2004-01-24';

    if (birthdate === targetDate) {
      setMessage('💖 Fathisyahany Ediandra 💖');
      setMessageType('success');
      setShowLoveWords(true);

      for (let i = 0; i < 20; i++) {
        setTimeout(() => {
          createPetal();
          createHeart();

          const container = document.querySelector('.input-container');
          if (container) {
            const rect = container.getBoundingClientRect();
            const x = rect.left + Math.random() * rect.width;
            const y = rect.top + Math.random() * rect.height;
            createSparkle(x, y);
          }
        }, i * 200);
      }
    } else {
      setMessage('❌ Anda bukan orang yang saya cari');
      setMessageType('error');
      setShowLoveWords(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;600;700&family=Poppins:wght@300;400;500;600;700&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Poppins', sans-serif;
          overflow-x: hidden;
          height: 100vh;
          background: linear-gradient(135deg, #ff9a9e 0%, #fad0c4 25%, #ffeaa7 50%, #fab1a0 75%, #ff7675 100%);
          background-size: 400% 400%;
          animation: gradientShift 10s ease infinite;
          position: relative;
        }

        @keyframes gradientShift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .container {
          position: relative;
          width: 100%;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          z-index: 10;
          padding: 20px;
        }

        /* ANIMATION ELEMENTS */
        .petal {
          position: fixed;
          width: 15px;
          height: 15px;
          background: linear-gradient(135deg, #ffb6c1, #ff8fa3);
          border-radius: 50% 10% 50% 10%;
          opacity: 0.8;
          z-index: 3;
          pointer-events: none;
          box-shadow: 0 2px 4px rgba(255, 182, 193, 0.3);
        }

        @keyframes fall {
          0% {
            transform: translateY(-100px) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.8;
          }
          90% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(calc(100vh + 100px)) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes sway {
          0%, 100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(30px);
          }
          75% {
            transform: translateX(-30px);
          }
        }

        .butterfly {
          position: fixed;
          width: 30px;
          height: 30px;
          background: linear-gradient(45deg, #ff6b9d, #c44569);
          border-radius: 50% 10% 50% 10%;
          z-index: 4;
          pointer-events: none;
          box-shadow: 0 2px 8px rgba(255, 107, 157, 0.4);
          animation: fly 15s linear infinite;
        }

        .butterfly::before {
          content: '';
          position: absolute;
          width: 25px;
          height: 25px;
          background: linear-gradient(45deg, #ff6b9d, #c44569);
          border-radius: 50% 10% 50% 10%;
          top: -10px;
          left: 2px;
          opacity: 0.8;
        }

        @keyframes fly {
          0% {
            transform: translate(0, 0) rotate(0deg) scale(1);
          }
          25% {
            transform: translate(200px, -100px) rotate(20deg) scale(1.1);
          }
          50% {
            transform: translate(-100px, -200px) rotate(-20deg) scale(0.9);
          }
          75% {
            transform: translate(300px, -50px) rotate(10deg) scale(1.1);
          }
          100% {
            transform: translate(0, 0) rotate(0deg) scale(1);
          }
        }

        .heart {
          position: fixed;
          width: 20px;
          height: 20px;
          background: #ff69b4;
          z-index: 5;
          pointer-events: none;
          animation: float 6s ease-in-out infinite;
          transform: rotate(45deg);
        }

        .heart::before,
        .heart::after {
          content: '';
          width: 20px;
          height: 20px;
          background: #ff69b4;
          border-radius: 50%;
          position: absolute;
        }

        .heart::before {
          left: -10px;
          top: 0;
        }

        .heart::after {
          top: -10px;
          left: 0;
        }

        @keyframes float {
          0%, 100% {
            transform: rotate(45deg) translateY(0) scale(1);
            opacity: 0.7;
          }
          50% {
            transform: rotate(45deg) translateY(-20px) scale(1.2);
            opacity: 1;
          }
        }

        .sparkle {
          position: fixed;
          width: 6px;
          height: 6px;
          background: radial-gradient(circle, #fff 0%, #ffeb3b 50%, transparent 70%);
          border-radius: 50%;
          z-index: 6;
          pointer-events: none;
          animation: sparkleAnimation 1.5s ease-out infinite;
        }

        @keyframes sparkleAnimation {
          0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
          }
          50% {
            transform: scale(1.5) rotate(180deg);
            opacity: 0.8;
          }
          100% {
            transform: scale(0) rotate(360deg);
            opacity: 0;
          }
        }

        /* MAIN CONTENT */
        .input-container {
          background: rgba(255, 255, 255, 0.95);
          padding: 50px 40px;
          border-radius: 25px;
          box-shadow: 
            0 20px 40px rgba(0, 0, 0, 0.15),
            0 10px 20px rgba(0, 0, 0, 0.1),
            inset 0 1px 0 rgba(255, 255, 255, 0.8);
          text-align: center;
          z-index: 10;
          max-width: 650px;
          width: 100%;
          backdrop-filter: blur(20px);
          border: 2px solid rgba(255, 255, 255, 0.3);
          animation: containerFadeIn 1.2s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .input-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255, 107, 157, 0.5), transparent);
        }

        @keyframes containerFadeIn {
          0% {
            opacity: 0;
            transform: translateY(30px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        h1 {
          font-family: 'Dancing Script', cursive;
          color: #d63384;
          margin-bottom: 35px;
          font-size: 42px;
          font-weight: 700;
          text-shadow: 3px 3px 6px rgba(214, 51, 132, 0.2);
          position: relative;
        }

        h1::after {
          content: '💕';
          position: absolute;
          top: -10px;
          right: -30px;
          font-size: 24px;
          animation: heartPulse 2s ease-in-out infinite;
        }

        @keyframes heartPulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.2);
          }
        }

        .input-group {
          margin-bottom: 30px;
          position: relative;
        }

        label {
          display: block;
          margin-bottom: 12px;
          color: #333;
          font-weight: 600;
          font-size: 18px;
          text-align: left;
        }

        input {
          width: 100%;
          padding: 18px 20px;
          border: 2px solid #ffb6c1;
          border-radius: 15px;
          font-size: 16px;
          font-family: 'Poppins', sans-serif;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          background: rgba(255, 255, 255, 0.9);
          color: #333;
        }

        input:focus {
          outline: none;
          border-color: #ff6b9d;
          box-shadow: 
            0 0 0 4px rgba(255, 107, 157, 0.2),
            0 5px 15px rgba(255, 107, 157, 0.1);
          transform: translateY(-2px);
          background: rgba(255, 255, 255, 1);
        }

        button {
          background: linear-gradient(135deg, #ff6b9d 0%, #ff8fa3 50%, #ff6b9d 100%);
          color: white;
          border: none;
          padding: 18px 40px;
          border-radius: 50px;
          cursor: pointer;
          font-size: 18px;
          font-weight: 600;
          font-family: 'Poppins', sans-serif;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 
            0 6px 20px rgba(255, 107, 157, 0.4),
            inset 0 1px 0 rgba(255, 255, 255, 0.3);
          position: relative;
          overflow: hidden;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          transition: left 0.5s;
        }

        button:hover {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 
            0 10px 30px rgba(255, 107, 157, 0.5),
            inset 0 1px 0 rgba(255, 255, 255, 0.4);
        }

        button:hover::before {
          left: 100%;
        }

        button:active {
          transform: translateY(-1px) scale(1.01);
        }

        .message {
          margin-top: 30px;
          padding: 20px 25px;
          border-radius: 15px;
          font-size: 20px;
          font-weight: 600;
          animation: messageSlideIn 0.6s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        @keyframes messageSlideIn {
          0% {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .error {
          background: linear-gradient(135deg, #f8d7da, #f5c6cb);
          color: #721c24;
          border: 2px solid #f5c6cb;
        }

        .success {
          background: linear-gradient(135deg, #d4edda, #c3e6cb);
          color: #155724;
          border: 2px solid #c3e6cb;
        }

        .love-words {
          margin-top: 30px;
          font-style: italic;
          color: #d63384;
          font-size: 16px;
          line-height: 1.8;
          animation: loveWordsFadeIn 1s ease-out;
          text-shadow: 1px 1px 2px rgba(214, 51, 132, 0.1);
          text-align: left;
          max-height: 450px;
          overflow-y: auto;
          padding: 25px;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.4), rgba(255, 182, 193, 0.2));
          border-radius: 20px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 182, 193, 0.3);
          box-shadow: inset 0 2px 10px rgba(255, 182, 193, 0.2);
        }

        @keyframes loveWordsFadeIn {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .love-words::-webkit-scrollbar {
          width: 8px;
        }

        .love-words::-webkit-scrollbar-track {
          background: rgba(255, 182, 193, 0.2);
          border-radius: 10px;
        }

        .love-words::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #ff6b9d, #ff8fa3);
          border-radius: 10px;
        }

        .love-message {
          margin-bottom: 25px;
          padding: 20px;
          background: linear-gradient(135deg, rgba(255, 182, 193, 0.3), rgba(255, 255, 255, 0.4));
          border-radius: 15px;
          border-left: 5px solid #ff6b9d;
          box-shadow: 0 3px 10px rgba(255, 107, 157, 0.2);
          opacity: 0;
          transform: translateY(20px);
          animation: loveMessageSlideIn 0.8s ease-out forwards;
          position: relative;
          overflow: hidden;
        }

        .love-message::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, #ff6b9d, #ff8fa3, #ff6b9d);
          opacity: 0.6;
        }

        @keyframes loveMessageSlideIn {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .music-control {
          position: fixed;
          top: 25px;
          right: 25px;
          z-index: 1000;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 182, 193, 0.9));
          padding: 18px;
          border-radius: 50px;
          box-shadow: 
            0 8px 25px rgba(0, 0, 0, 0.15),
            inset 0 1px 0 rgba(255, 255, 255, 0.5);
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          font-size: 24px;
          color: #ff6b9d;
          border: 2px solid rgba(255, 182, 193, 0.3);
          backdrop-filter: blur(10px);
        }

        .music-control:hover {
          transform: scale(1.15) rotate(5deg);
          background: linear-gradient(135deg, rgba(255, 255, 255, 1), rgba(255, 182, 193, 1));
          box-shadow: 
            0 12px 35px rgba(0, 0, 0, 0.2),
            inset 0 1px 0 rgba(255, 255, 255, 0.7);
        }

        .music-control:active {
          transform: scale(1.05) rotate(2deg);
        }

        /* RESPONSIVE DESIGN */
        @media (max-width: 768px) {
          .container {
            padding: 15px;
          }

          .input-container {
            padding: 35px 25px;
            width: 100%;
            margin: 15px;
          }
          
          h1 {
            font-size: 36px;
            margin-bottom: 25px;
          }
          
          h1::after {
            right: -25px;
            font-size: 20px;
          }
          
          label {
            font-size: 16px;
          }
          
          input {
            padding: 15px 18px;
            font-size: 16px;
          }
          
          button {
            padding: 15px 30px;
            font-size: 16px;
          }
          
          .love-words {
            font-size: 15px;
            max-height: 350px;
            padding: 20px;
          }
          
          .message {
            font-size: 18px;
            padding: 18px 20px;
          }
          
          .music-control {
            top: 20px;
            right: 20px;
            padding: 15px;
            font-size: 20px;
          }
        }

        @media (max-width: 480px) {
          .input-container {
            padding: 30px 20px;
            border-radius: 20px;
          }
          
          h1 {
            font-size: 30px;
          }
          
          .love-words {
            font-size: 14px;
            padding: 15px;
            max-height: 300px;
          }
          
          .love-message {
            padding: 15px;
            margin-bottom: 20px;
          }
        }
      `}</style>

      <div className="music-control" onClick={handleMusicToggle} title="Kontrol Musik">
        {isMusicPlaying ? '🔊' : '🔇'}
      </div>

      <audio ref={audioRef} loop>
        <source src="/assets/multo-cup-of-joe.mp3" type="audio/mpeg" />
      </audio>

      <div className="container">
        <div className="input-container">
          <h1>My Love</h1>
          <div className="input-group">
            <label htmlFor="birthdate">💖 Masukkan Tanggal Lahir Anda:</label>
            <input
              type="date"
              id="birthdate"
              value={birthdate}
              onChange={(e) => setBirthdate(e.target.value)}
              placeholder="DD/MM/YYYY"
            />
          </div>
          <button onClick={handleCheck}>🔍 Cek</button>

          {message && (
            <div className={`message ${messageType}`}>
              {message}
            </div>
          )}

          {showLoveWords && (
            <div className="love-words">
              {loveMessages.map((msg, index) => (
                <div
                  key={index}
                  className="love-message"
                  style={{
                    animationDelay: `${index * 0.2}s`
                  }}
                >
                  💖 {msg}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default App;