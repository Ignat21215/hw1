import './App.css'

function App() {
let name = 'Ignat';
let url = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzSVzhFHqy3Bp2KyOaqNk7Ct8FePyH-BW2esvgW59iM7ZeuskD5N3t7tjQ&s=10';
let desc = 'zhirius';
let obj = {
  name: 'gpt',
  url: 'https://chatgpt.com/'
};
let a = 213435253;
let b = 353343454;
let colors = ["Червоний", "Синій", "Зелений"];

  return (
    <main>
      <h1>{name}</h1>
      <p>Ласкаво просимо до нашого сайту!</p>
      <img src={url} alt={desc} />
      <a href={obj.url}></a>
      <p>{a + b}</p>
      <ul>
        {colors.map(x => {
          return <li>{x}</li>
        })}
      </ul>
    </main>
  )
}

export default App
