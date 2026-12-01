// import { useState } from 'react'
// import './App.css'

// function App() {
//   const [player, setPlayer] = useState(null);

//   const [enemy, setEnemy] = useState(null);

//   const [text, setText] = useState("");

//   const [start, setStart] = useState(false);

//   const [number, setNumber] = useState(null)

//   const [hantei, setHantei] = useState(null)

//   const handlegu = () => {
//     setPlayer(0);
//     setEnemy(null);
//     setText("");

//     let number = Math.floor(Math.random() * 3)
//     console.log(number);
//     setEnemy(number);
//     setStart(true);

//   }

//   const handletyoki = () => {
//     setPlayer(1);
//     setEnemy(null);
//     setText("");

//     let number = Math.floor(Math.random() * 3)
//     console.log(number);
//     setEnemy(number);
//     setStart(true);

//   }

//   const handlepa = () => {
//     setPlayer(2);
//     setEnemy(null);
//     setText("");

//     let number = Math.floor(Math.random() * 3)
//     console.log(number);
//     setEnemy(number);
//     setStart(true);

//   }

//   if (start) {
//     if (player === enemy) {
//       setNumber(0)
//     }
//     else if ((player === 0 && enemy === 1) || (player === 1 && enemy === 2) || (player === 2 && enemy === 0)) {
//       setNumber(1)
//     }
//     else {
//       setNumber(2)
//     }
//     setHantei(1)
//     setStart(false);
//   }

//   const handleAiko = () => {
//     if (number === 0) {
//       setNumber(null);
//       setPlayer(null);
//       setEnemy(null);
//       setHantei(null);
//     }

//     else if (number === 2) {
//       setNumber(null);
//       setPlayer(null);
//       setEnemy(null);
//       setHantei(0);
//       setText("お前の負け")
//     }

//     else {
//       setNumber(null);
//       setPlayer(null);
//       setEnemy(null);
//       setHantei(2);
//       setText("たたくことができなかった")
//     }

//   }

//   const handleTataku = () => {
//     if (number === 1) {
//       setNumber(null);
//       setPlayer(null);
//       setEnemy(null);
//       setHantei(0);
//       setText("勝ち！")
//     }

//     else {
//       setNumber(null);
//       setPlayer(null);
//       setEnemy(null);
//       setHantei(0);
//       setText("ルール違反！お前の負け")
//     }

//   }

//   const handleKaburu = () => {
//     if (number === 2) {
//       setNumber(null);
//       setPlayer(null);
//       setEnemy(null);
//       setHantei(2);
//       setText("うまく防げた！！")
//     }

//     else if (number === 1){
//       setNumber(null);
//       setPlayer(null);
//       setEnemy(null);
//       setHantei(2);
//       setText("たたくことができなかった")
//     }

//     else {
//       setNumber(null);
//       setPlayer(null);
//       setEnemy(null);
//       setHantei(0);
//       setText("ルール違反！お前の負け")


//     }
//   }

//   const handleSaisen = () => {
//     setNumber(null);
//     setPlayer(null);
//     setEnemy(null);
//     setHantei(null);
//     setText("");
//   }

//   return (
//     <>
//       <div>
//         <h1>たたいてかぶってじゃんけん</h1>
//       </div>
//       <div>
//         <p>
//           お前{player === 0 && <p>✊</p>} {player === 1 && <p>✌</p>} {player === 2 && <p>✋</p>}
//         </p>
//         <p>
//           相手{enemy === 0 && <p>✊</p>}{enemy === 1 && <p>✌</p>} {enemy === 2 && <p>✋</p>}
//         </p>
//       </div>
//       <div>
//         {hantei === 1 && <div>
//           <button onClick={handleTataku}>叩く</button>
//           <button onClick={handleAiko}>あいこ</button>
//           <button onClick={handleKaburu}>被る</button>
//         </div>}
//         <div>
//           {text}
//         </div>
//       </div>
//       {hantei === null &&
//         <div>
//           <button onClick={handlegu}>グー✊</button>
//           <button onClick={handletyoki}>チョキ✌</button>
//           <button onClick={handlepa}>パー✋</button>
//         </div>
//       }
//       <div>
//         {hantei === 2 && <button onClick={handleSaisen}>続き</button>}
//         {hantei === 0 && <button onClick={handleSaisen}>再戦</button>}
//       </div>
//     </>
//   )
// }

// export default App
import { useState } from 'react'
import './App.css'

function App() {
  const [player, setPlayer] = useState(null);

  const [enemy, setEnemy] = useState(null);

  const [text, setText] = useState("");

  const [start, setStart] = useState(false);

  const [next, setNext] = useState(null);

  const [houkou, setHoukou] = useState(null);

  const [aite, setAite] = useState(null);

  const [count, setCount] = useState(null);

  const handlegu = () => {

    setPlayer(0);
    setEnemy(null);
    setText("");

  }

  const handletyoki = () => {

    setPlayer(1);
    setEnemy(null);
    setText("");

  }

  const handlepa = () => {

    setPlayer(2);
    setEnemy(null);
    setText("");

  }

  const handleGame = () => {

    setText("");
    let number = Math.floor(Math.random() * 3)
    console.log(number);
    setEnemy(number);
    setStart(true);

  }

  if (start) {

    if (player === enemy) {
      setText("あいこで…");
    }
    else if ((player === 0 && enemy === 1) || (player === 1 && enemy === 2) || (player === 2 && enemy === 0)) {
      setText("じゃんけんに勝った！");
      setCount(1)
      setNext(1);
    }
    else if ((player === 0 && enemy === 2) || (player === 1 && enemy === 0) || (player === 2 && enemy === 1)) {
      setText("じゃんけんに負けた…");
      setNext(1);
    }
    else if ((houkou === "↑" && aite === 2) || (houkou === "↓" && aite === 3) || (houkou === "→" && aite === 1) || (houkou === "←" && aite === 0)) {
      if (count === 1) {
        setCount(2)
        setText("あっちむいてほいに勝った！")
        setPlayer("再戦")
      }
      else {
        setCount(2)
        setText("あっちむいてほいに負けた…")
        setPlayer("再戦")
      }
    }

    else {
      setCount(2)
      setText("勝負がつかなかった！！")
      setPlayer("もう一度")
    }

    setStart(false);

  }

  const handleue = () => {
    setPlayer(null);
    setHoukou("↑");
    setEnemy();
    setText("");
    let number = Math.floor(Math.random() * 4)
    console.log(number);
    setAite(number)
    setNext(0)
    setStart(true);
  }

  const handlesite = () => {
    setPlayer(null)
    setHoukou("↓");
    setEnemy("");
    setText("");
    let number = Math.floor(Math.random() * 4)
    console.log(number);
    setAite(number)
    setNext(0)
    setStart(true);
  }

  const handlemigi = () => {
    setPlayer(null)
    setHoukou("→");
    setEnemy("");
    setText("");
    let number = Math.floor(Math.random() * 4)
    console.log(number);
    setAite(number)
    setNext(0)
    setStart(true);
  }

  const handlehidari = () => {
    setPlayer(null)
    setHoukou("←");
    setEnemy("");
    setText("");
    let number = Math.floor(Math.random() * 4)
    console.log(number);
    setAite(number)
    setNext(0)
    setStart(true);
  }

  const handleMouitido = () => {
    setPlayer(null);
    setEnemy(null);
    setText("");
    setStart(false);
    setNext(null);
    setHoukou(null);
    setAite(null);
    setCount(null);

  }

  return (
    <>
      <div>
        <h1>たたいてかぶってじゃんけん</h1>
      </div>
      <div>
        <p>相手</p>
        <p>
          {enemy === 0 && <p>✊</p>}{enemy === 1 && <p>✌</p>} {enemy === 2 && <p>✋</p>}
          {aite === 0 && <p>←</p>}{aite === 1 && <p>→</p>} {aite === 2 && <p>↑</p>}{aite === 3 && <p>↓</p>}
        </p>
        <p>
          {player === 0 && <p>✊</p>} {player === 1 && <p>✌</p>} {player === 2 && <p>✋</p>}{houkou}
        </p>
        <p>あなた</p>
      </div>
      <div>
        {text}
      </div>
      <div>{next === null && <>
        <button onClick={handlegu}>グー✊</button>
        <button onClick={handletyoki}>チョキ✌</button>
        <button onClick={handlepa}>パー✋</button>
        <div>
          <button onClick={handleGame}>勝負</button>
        </div>
      </>
      }
      </div>
      <div>
        {next === 1 && <>
          <button onClick={handleue}>うえ↑</button>
          <button onClick={handlesite}>した↓</button>
          <button onClick={handlemigi}>みぎ→</button>
          <button onClick={handlehidari}>ひだり←</button>
        </>}
      </div>
      <div>
        {count === 2 && <>
          <button onClick={handleMouitido}>{player}</button>
        </>

        }
      </div>
    </>
  )
}

export default App
